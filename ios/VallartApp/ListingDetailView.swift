import SwiftUI
import MapKit

// MARK: - ListingDetailView
// La ficha de un lugar con el diseño de /lugar/<slug> de la web: héroe con foto, botones de reserva que
// pasan por la web (afiliado + conteo de clics), descripción en el idioma de la app, mapa y reseñas.
struct ListingDetailView: View {
    let listing: Listing
    @StateObject private var auth = AuthService.shared
    @State private var reviews: [Review] = []
    @State private var reviewsLoaded = false
    @AppStorage(ReviewModeration.blockedKey) private var blockedUserIDs = ""
    @Environment(\.dismiss) private var dismiss
    @Environment(\.openURL) private var openURL

    private var visibleReviews: [Review] {
        let blocked = ReviewModeration.blockedSet(blockedUserIDs)
        return reviews.filter { review in
            guard let uid = review.userID else { return true }
            return !blocked.contains(uid.uuidString)
        }
    }
    @State private var showWriteReview = false
    private let repo: ListingRepositoryProtocol = SupabaseListingRepository.shared

    var isSaved: Bool { auth.isSaved(listing.id) }

    private var shareURL: URL { listing.slug.isEmpty ? Site.url : Site.placeURL(listing.slug) }

    var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: 0) {
                heroSection

                VStack(alignment: .leading, spacing: AppTheme.Spacing.lg) {
                    metaSection
                    if !listing.actions.isEmpty { actionsSection }
                    if !listing.description.isEmpty { descriptionSection }
                    if !listing.tags.isEmpty { FlowTagsView(tags: listing.tags) }
                    infoSection
                    if listing.hasLocation { locationSection }
                    zoneLink
                    if let credit = listing.photoCredits.first, listing.hasOwnPhoto { creditView(credit) }
                    reviewsSection
                    Spacer(minLength: AppTheme.Spacing.xxl)
                }
                .padding(.horizontal, AppTheme.Spacing.md)
                .padding(.top, AppTheme.Spacing.lg)
            }
        }
        .background(AppTheme.Colors.arena.ignoresSafeArea())
        .ignoresSafeArea(edges: .top)
        .toolbar(.hidden, for: .navigationBar)
        .overlay(alignment: .top) { floatingBar }
        .sheet(isPresented: $showWriteReview) {
            WriteReviewView(listing: listing) { newReview in
                reviews.insert(newReview, at: 0)
            }
        }
        .task {
            if !reviewsLoaded {
                reviews = (try? await repo.fetchReviews(for: listing.id)) ?? []
                reviewsLoaded = true
            }
        }
    }

    // MARK: Botones flotantes (blanco sobre círculo noche: se leen sobre la foto y sobre arena)
    private var floatingBar: some View {
        HStack {
            CircleIconButton(icon: "chevron.left", label: tr("Atrás", "Back")) { dismiss() }
            Spacer()
            ShareLink(item: shareURL, subject: Text(listing.name), message: Text(listing.name)) {
                CircleIcon(icon: "square.and.arrow.up")
            }
            .accessibilityLabel(tr("Compartir", "Share"))
            CircleIconButton(icon: isSaved ? "heart.fill" : "heart", label: isSaved ? tr("Quitar de guardados", "Remove from saved") : tr("Guardar", "Save"),
                             tint: isSaved ? AppTheme.Colors.mango : .white) {
                Haptic.medium()
                Task { await auth.toggleSaved(listingID: listing.id) }
            }
        }
        .padding(.horizontal, AppTheme.Spacing.md)
        .padding(.top, 4)
    }

    // MARK: Hero
    private var heroSection: some View {
        ZStack(alignment: .bottomLeading) {
            Group {
                if listing.photos.count > 1 {
                    TabView {
                        ForEach(listing.photos, id: \.self) { url in
                            RemoteImage(url: url, fallback: Site.photo(listing.neighborhood.photoKey))
                        }
                    }
                    .tabViewStyle(.page(indexDisplayMode: .always))
                } else {
                    RemoteImage(url: listing.heroPhoto, fallback: Site.photo(listing.neighborhood.photoKey))
                }
            }
            .frame(height: 400)
            .frame(maxWidth: .infinity)

            LinearGradient(stops: [
                .init(color: AppTheme.Colors.noche.opacity(0.55), location: 0),
                .init(color: .clear, location: 0.25),
                .init(color: AppTheme.Colors.noche.opacity(0.35), location: 0.5),
                .init(color: AppTheme.Colors.noche.opacity(0.75), location: 0.7),
                .init(color: AppTheme.Colors.noche.opacity(0.92), location: 1),
            ], startPoint: .top, endPoint: .bottom)
            .allowsHitTesting(false)

            VStack(alignment: .leading, spacing: 8) {
                EyebrowText(text: "\(listing.category.singular) · \(listing.neighborhood.displayName)", color: AppTheme.Colors.mango)
                Text(listing.name)
                    .font(AppTheme.Font.display(32))
                    .foregroundStyle(.white)
                    .lineLimit(3)
                    .minimumScaleFactor(0.8)
                HStack(spacing: 6) {
                    if listing.isPremium || listing.isFeatured {
                        BadgeView(text: listing.isPremium ? tr("Recomendado", "Recommended") : tr("Destacado", "Featured"), color: AppTheme.Colors.mango, textColor: AppTheme.Colors.noche)
                    }
                    if listing.isVerified {
                        BadgeView(text: tr("Verificado", "Verified"), color: AppTheme.Colors.selva, textColor: .white)
                    }
                    if listing.isLGBTFriendly {
                        BadgeView(text: "LGBT+", color: AppTheme.Colors.bugambilia, textColor: .white)
                    }
                }
            }
            .padding(.horizontal, AppTheme.Spacing.md)
            .padding(.bottom, 28)
        }
        .frame(height: 400)
        .clipShape(UnevenRoundedRectangle(bottomLeadingRadius: AppTheme.Radius.hero, bottomTrailingRadius: AppTheme.Radius.hero))
    }

    // MARK: Meta (precio, calificación, operador)
    private var metaSection: some View {
        HStack(spacing: 12) {
            if listing.category != .beaches {
                Text(listing.priceRange.symbol)
                    .font(AppTheme.Font.label(15))
                    .foregroundStyle(AppTheme.Colors.noche)
            }
            if listing.showsRating {
                HStack(spacing: 4) {
                    StarRatingView(rating: listing.rating, size: 12)
                    Text(String(format: "%.1f · %d %@", listing.rating, listing.reviewCount, tr("reseñas", "reviews")))
                        .font(AppTheme.Font.caption(13))
                        .foregroundStyle(AppTheme.Colors.tinta)
                }
            }
            if let op = listing.operatorName, !op.isEmpty, [.activities, .yachts].contains(listing.category) {
                Text(tr("Opera: ", "Run by: ") + op)
                    .font(AppTheme.Font.caption(13))
                    .foregroundStyle(AppTheme.Colors.tinta)
                    .lineLimit(1)
            }
            Spacer(minLength: 0)
        }
    }

    // MARK: Botones (como placeCtas de la web)
    private var actionsSection: some View {
        let actions = listing.actions
        let main = actions.filter { $0.kind != .secondary }
        let small = actions.filter { $0.kind == .secondary }
        return VStack(alignment: .leading, spacing: 10) {
            ForEach(Array(main.enumerated()), id: \.element.id) { index, action in
                Button { openURL(action.url) } label: {
                    Label(action.label, systemImage: action.icon)
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(ActionStyle(primary: index == 0))
            }
            if !small.isEmpty {
                HStack(spacing: 8) {
                    ForEach(small) { action in
                        Button { openURL(action.url) } label: {
                            Label(action.label, systemImage: action.icon)
                                .font(AppTheme.Font.label(13))
                                .foregroundStyle(AppTheme.Colors.noche)
                                .padding(.horizontal, 12)
                                .padding(.vertical, 9)
                                .background(AppTheme.Colors.white)
                                .clipShape(Capsule())
                                .overlay(Capsule().stroke(AppTheme.Colors.linea, lineWidth: 1))
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
            if main.contains(where: { $0.kind == .booking }) {
                Text(tr("Si reservas desde aquí, la plataforma nos paga una comisión y a ti te cuesta lo mismo.", "If you book through these links the platform pays us a commission, at no extra cost to you."))
                    .font(AppTheme.Font.caption(12))
                    .foregroundStyle(AppTheme.Colors.tinta)
            }
        }
    }

    // MARK: Descripción
    private var descriptionSection: some View {
        VStack(alignment: .leading, spacing: AppTheme.Spacing.sm) {
            SectionHeaderView(title: tr("Sobre el lugar", "About this place"), subtitle: "")
            Text(listing.description)
                .font(AppTheme.Font.body(17))
                .foregroundStyle(AppTheme.Colors.noche)
                .lineSpacing(5)
                .fixedSize(horizontal: false, vertical: true)
        }
    }

    // MARK: Datos
    private var infoSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            if !listing.address.isEmpty {
                InfoRow(icon: "mappin.circle.fill", text: listing.address)
            }
            if let hours = listing.openHours, !hours.isEmpty {
                InfoRow(icon: "clock.fill", text: hours)
            }
            if let phone = listing.phone, !phone.isEmpty {
                InfoRow(icon: "phone.fill", text: phone)
            }
            if let ig = listing.instagram, !ig.isEmpty {
                InfoRow(icon: "camera.fill", text: ig)
            }
        }
        .padding(AppTheme.Spacing.md)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(AppTheme.Colors.white)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.xl))
        .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.xl).stroke(AppTheme.Colors.linea, lineWidth: 1))
    }

    // MARK: Mapa
    private var locationSection: some View {
        VStack(alignment: .leading, spacing: AppTheme.Spacing.sm) {
            SectionHeaderView(title: tr("Dónde está", "Where it is"), subtitle: listing.neighborhood.displayName)
            let region = MKCoordinateRegion(center: listing.coordinate, span: MKCoordinateSpan(latitudeDelta: 0.012, longitudeDelta: 0.012))
            Map(initialPosition: .region(region)) {
                Annotation(listing.name, coordinate: listing.coordinate) {
                    MapPinView(listing: listing, isSelected: true)
                }
            }
            .frame(height: 190)
            .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.xl))
            .disabled(true)
            Button { openURL(Site.go(listing.slug, "mapa")) } label: {
                Label(tr("Cómo llegar", "Get directions"), systemImage: "arrow.triangle.turn.up.right.diamond.fill")
                    .frame(maxWidth: .infinity)
            }
            .buttonStyle(SecondaryButtonStyle(fullWidth: true))
            .disabled(listing.slug.isEmpty)
        }
    }

    private var zoneLink: some View {
        NavigationLink(destination: ZoneView(zone: listing.neighborhood)) {
            HStack {
                VStack(alignment: .leading, spacing: 3) {
                    EyebrowText(text: tr("Conoce la zona", "Explore the area"))
                    Text(listing.neighborhood.displayName)
                        .font(AppTheme.Font.title(17))
                        .foregroundStyle(AppTheme.Colors.noche)
                }
                Spacer()
                Image(systemName: "chevron.right")
                    .font(.system(size: 14, weight: .semibold))
                    .foregroundStyle(AppTheme.Colors.tinta)
            }
            .guideCard()
        }
        .buttonStyle(.plain)
    }

    private func creditView(_ credit: PhotoCredit) -> some View {
        Text(tr("Foto", "Photo") + ": " + [credit.author, credit.license].compactMap { $0 }.filter { !$0.isEmpty }.joined(separator: " · "))
            .font(AppTheme.Font.caption(11))
            .foregroundStyle(AppTheme.Colors.tinta)
    }

    // MARK: Reseñas
    private var reviewsSection: some View {
        VStack(alignment: .leading, spacing: AppTheme.Spacing.sm) {
            HStack(alignment: .bottom) {
                SectionHeaderView(title: tr("Reseñas", "Reviews"), subtitle: "")
                Button { showWriteReview = true } label: {
                    Label(tr("Escribir", "Write"), systemImage: "square.and.pencil")
                        .font(AppTheme.Font.label(14))
                        .foregroundStyle(AppTheme.Colors.noche)
                }
            }
            if visibleReviews.isEmpty {
                VStack(spacing: AppTheme.Spacing.sm) {
                    Text(reviewsLoaded ? tr("Todavía no hay reseñas. ¿Ya fuiste?", "No reviews yet. Have you been?") : tr("Cargando reseñas…", "Loading reviews…"))
                        .font(AppTheme.Font.body())
                        .foregroundStyle(AppTheme.Colors.tinta)
                    if reviewsLoaded {
                        Button(tr("Escribe la primera", "Write the first one")) { showWriteReview = true }
                            .buttonStyle(PrimaryButtonStyle())
                    }
                }
                .frame(maxWidth: .infinity)
                .padding(AppTheme.Spacing.lg)
                .background(AppTheme.Colors.white)
                .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.xl))
                .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.xl).stroke(AppTheme.Colors.linea, lineWidth: 1))
            } else {
                ForEach(visibleReviews.prefix(5)) { review in
                    ReviewRowView(review: review)
                }
            }
        }
    }
}

/// Botón de la ficha: el primero mango con texto noche; los demás con borde noche.
struct ActionStyle: ButtonStyle {
    let primary: Bool
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(AppTheme.Font.button(15))
            .foregroundStyle(AppTheme.Colors.noche)
            .padding(.vertical, 14)
            .padding(.horizontal, 16)
            .background(primary ? (configuration.isPressed ? AppTheme.Colors.mango2 : AppTheme.Colors.mango) : AppTheme.Colors.white)
            .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))
            .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.md).stroke(primary ? Color.clear : AppTheme.Colors.noche, lineWidth: 1.5))
            .opacity(configuration.isPressed && !primary ? 0.7 : 1)
    }
}

// MARK: - Botón redondo flotante (blanco sobre noche al 60 %)
struct CircleIcon: View {
    let icon: String
    var tint: Color = .white
    var body: some View {
        Image(systemName: icon)
            .font(.system(size: 16, weight: .semibold))
            .foregroundStyle(tint)
            .frame(width: 40, height: 40)
            .background(AppTheme.Colors.noche.opacity(0.6))
            .clipShape(Circle())
    }
}

struct CircleIconButton: View {
    let icon: String
    let label: String
    var tint: Color = .white
    let action: () -> Void
    var body: some View {
        Button(action: action) { CircleIcon(icon: icon, tint: tint) }
            .buttonStyle(.plain)
            .accessibilityLabel(label)
    }
}

// MARK: - PlacesListView (categoría o zona, como /que-hacer/<categoria> y /destinos/<zona>)
struct CategoryListView: View {
    let category: ListingCategory
    var body: some View { PlacesListView(mode: .category(category)) }
}

struct PlacesListView: View {
    enum Mode: Hashable {
        case category(ListingCategory)
        case neighborhood(Neighborhood)
    }
    let mode: Mode
    @State private var listings: [Listing] = []
    @State private var isLoading = true
    @State private var selectedNeighborhood: Neighborhood? = nil
    @State private var selectedCategory: ListingCategory? = nil
    @Environment(\.dismiss) private var dismiss
    private let repo: ListingRepositoryProtocol = SupabaseListingRepository.shared

    private var title: String {
        switch mode {
        case .category(let c): return c.name
        case .neighborhood(let n): return n.displayName
        }
    }
    private var lead: String {
        switch mode {
        case .category(let c): return c.blurb
        case .neighborhood: return tr("Dónde dormir, comer y qué hacer en esta zona.", "Where to stay, eat and what to do around here.")
        }
    }
    private var photo: String {
        switch mode {
        case .category(let c): return Site.photo(c.photoKey)
        case .neighborhood(let n): return Site.photo(n.photoKey)
        }
    }
    private var kicker: String {
        switch mode {
        case .category: return tr("Qué hacer", "Things to do")
        case .neighborhood: return tr("Destino", "Destination")
        }
    }

    private var filtered: [Listing] {
        listings.filter {
            (selectedNeighborhood == nil || $0.neighborhood == selectedNeighborhood) &&
            (selectedCategory == nil || $0.category == selectedCategory)
        }
    }

    private var neighborhoods: [Neighborhood] {
        Array(Set(listings.map(\.neighborhood))).sorted { $0.displayName < $1.displayName }
    }
    private var categories: [ListingCategory] {
        ListingCategory.browsable.filter { c in listings.contains { $0.category == c } }
    }

    var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: AppTheme.Spacing.md) {
                header
                filterBar
                if isLoading {
                    ForEach(0..<4, id: \.self) { _ in ListingRowSkeleton() }
                        .padding(.horizontal, AppTheme.Spacing.md)
                } else if filtered.isEmpty {
                    EmptyStateView(icon: "mappin.slash", title: tr("No hay lugares con estos filtros", "No places match these filters"), message: "") {
                        Button(tr("Quitar filtros", "Clear filters")) { selectedNeighborhood = nil; selectedCategory = nil }
                            .buttonStyle(PrimaryButtonStyle())
                    }
                } else {
                    Text(String(format: tr("%d lugares", "%d places"), filtered.count))
                        .font(AppTheme.Font.caption(13))
                        .foregroundStyle(AppTheme.Colors.tinta)
                        .padding(.horizontal, AppTheme.Spacing.md)
                    LazyVStack(spacing: AppTheme.Spacing.md) {
                        ForEach(filtered) { listing in
                            NavigationLink(destination: ListingDetailView(listing: listing)) {
                                PlaceCard(listing: listing)
                            }
                            .buttonStyle(.plain)
                        }
                    }
                    .padding(.horizontal, AppTheme.Spacing.md)
                }
            }
            .padding(.bottom, AppTheme.Spacing.xxl)
        }
        .background(AppTheme.Colors.arena.ignoresSafeArea())
        .ignoresSafeArea(edges: .top)
        .toolbar(.hidden, for: .navigationBar)
        .overlay(alignment: .topLeading) {
            CircleIconButton(icon: "chevron.left", label: tr("Atrás", "Back")) { dismiss() }
                .padding(.horizontal, AppTheme.Spacing.md)
                .padding(.top, 4)
        }
        .task {
            switch mode {
            case .category(let c):
                listings = (try? await repo.fetchByCategory(c)) ?? []
            case .neighborhood(let n):
                listings = (try? await repo.search(query: "", category: nil, neighborhood: n, openOnly: true, lgbtOnly: false, priceRange: nil)) ?? []
            }
            isLoading = false
        }
    }

    private var header: some View {
        ZStack(alignment: .bottomLeading) {
            RemoteImage(url: photo)
                .frame(height: 300)
            PhotoScrim()
            VStack(alignment: .leading, spacing: 6) {
                EyebrowText(text: kicker, color: AppTheme.Colors.mango)
                Text(title)
                    .font(AppTheme.Font.display(34))
                    .foregroundStyle(.white)
                Text(lead)
                    .font(AppTheme.Font.body(15))
                    .foregroundStyle(.white.opacity(0.9))
            }
            .padding(AppTheme.Spacing.md)
            .padding(.bottom, 12)
        }
        .frame(height: 300)
        .clipShape(UnevenRoundedRectangle(bottomLeadingRadius: AppTheme.Radius.hero, bottomTrailingRadius: AppTheme.Radius.hero))
    }

    @ViewBuilder private var filterBar: some View {
        switch mode {
        case .category:
            if neighborhoods.count > 1 {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        FilterChip(title: tr("Todas las zonas", "All areas"), isSelected: selectedNeighborhood == nil) { selectedNeighborhood = nil }
                        ForEach(neighborhoods, id: \.self) { hood in
                            FilterChip(title: hood.displayName, isSelected: selectedNeighborhood == hood) {
                                selectedNeighborhood = selectedNeighborhood == hood ? nil : hood
                            }
                        }
                    }
                    .padding(.horizontal, AppTheme.Spacing.md)
                }
            }
        case .neighborhood:
            if categories.count > 1 {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        FilterChip(title: tr("Todo", "All"), isSelected: selectedCategory == nil) { selectedCategory = nil }
                        ForEach(categories) { c in
                            FilterChip(title: c.shortName, icon: c.icon, isSelected: selectedCategory == c) {
                                selectedCategory = selectedCategory == c ? nil : c
                            }
                        }
                    }
                    .padding(.horizontal, AppTheme.Spacing.md)
                }
            }
        }
    }
}

// MARK: - EmptyStateView
struct EmptyStateView<Actions: View>: View {
    let icon: String
    let title: String
    let message: String
    @ViewBuilder var actions: Actions

    var body: some View {
        VStack(spacing: AppTheme.Spacing.md) {
            Image(systemName: icon)
                .font(.system(size: 44, weight: .semibold))
                .foregroundStyle(AppTheme.Colors.mango2)
            Text(title)
                .font(AppTheme.Font.headline(20))
                .foregroundStyle(AppTheme.Colors.noche)
                .multilineTextAlignment(.center)
            if !message.isEmpty {
                Text(message)
                    .font(AppTheme.Font.body(15))
                    .foregroundStyle(AppTheme.Colors.tinta)
                    .multilineTextAlignment(.center)
            }
            actions
        }
        .frame(maxWidth: .infinity)
        .padding(AppTheme.Spacing.xl)
    }
}

// MARK: - ReviewRowView
// Report / block for user-generated reviews (App Store guideline 1.2).
// Blocks are per-device; reports go to support by email.
enum ReviewModeration {
    static let blockedKey = "blockedReviewUserIDs"

    static func blockedSet(_ raw: String) -> Set<String> {
        Set(raw.split(separator: ",").map(String.init))
    }

    static func reportURL(for review: Review) -> URL? {
        var c = URLComponents()
        c.scheme = "mailto"
        c.path = AppConfig.supportEmail
        c.queryItems = [
            URLQueryItem(name: "subject", value: "Report review \(review.id.uuidString)"),
            URLQueryItem(name: "body", value: "Review by \(review.authorName):\n\"\(review.text)\"\n\nReason: ")
        ]
        return c.url
    }
}

struct ReviewRowView: View {
    let review: Review
    @AppStorage(ReviewModeration.blockedKey) private var blockedUserIDs = ""
    @Environment(\.openURL) private var openURL
    @State private var showBlockConfirm = false

    private var canBlock: Bool {
        guard let uid = review.userID else { return false }
        return uid != AuthService.shared.currentUserID
    }

    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.Spacing.sm) {
            HStack {
                Image(systemName: review.authorAvatar)
                    .font(.system(size: 32))
                    .foregroundStyle(AppTheme.Colors.selva)
                VStack(alignment: .leading, spacing: 2) {
                    Text(review.authorName)
                        .font(AppTheme.Font.label())
                        .foregroundStyle(AppTheme.Colors.noche)
                    Text(review.formattedDate)
                        .font(AppTheme.Font.caption())
                        .foregroundStyle(AppTheme.Colors.tinta)
                }
                Spacer()
                HStack(spacing: 2) {
                    StarRatingView(rating: review.rating, size: 10)
                    Text(String(format: "%.1f", review.rating))
                        .font(AppTheme.Font.caption())
                        .foregroundStyle(AppTheme.Colors.noche)
                }
                Menu {
                    Button {
                        if let url = ReviewModeration.reportURL(for: review) { openURL(url) }
                    } label: {
                        Label(String(localized: "review.report"), systemImage: "flag")
                    }
                    if canBlock {
                        Button(role: .destructive) { showBlockConfirm = true } label: {
                            Label(String(localized: "review.block"), systemImage: "hand.raised")
                        }
                    }
                } label: {
                    Image(systemName: "ellipsis")
                        .font(.system(size: 14, weight: .semibold))
                        .foregroundStyle(AppTheme.Colors.tinta)
                        .frame(width: 28, height: 28)
                        .contentShape(Rectangle())
                }
                .accessibilityLabel(String(localized: "review.options"))
            }
            Text(review.text)
                .font(AppTheme.Font.body())
                .foregroundStyle(AppTheme.Colors.noche)
                .lineSpacing(4)
        }
        .padding(AppTheme.Spacing.md)
        .background(AppTheme.Colors.white)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.lg))
        .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.lg).stroke(AppTheme.Colors.linea, lineWidth: 1))
        .confirmationDialog(String(localized: "review.block.title"), isPresented: $showBlockConfirm, titleVisibility: .visible) {
            Button(String(localized: "review.block"), role: .destructive) {
                guard let uid = review.userID?.uuidString else { return }
                var blocked = ReviewModeration.blockedSet(blockedUserIDs)
                blocked.insert(uid)
                blockedUserIDs = blocked.joined(separator: ",")
                Haptic.success()
            }
        } message: {
            Text(String(localized: "review.block.message"))
        }
    }
}

// MARK: - InfoRow
struct InfoRow: View {
    let icon: String
    let text: String
    var color: Color = AppTheme.Colors.mango2

    var body: some View {
        HStack(alignment: .top, spacing: 10) {
            Image(systemName: icon)
                .font(.system(size: 15, weight: .semibold))
                .frame(width: 20)
                .foregroundStyle(color)
            Text(text)
                .font(AppTheme.Font.body(15))
                .foregroundStyle(AppTheme.Colors.noche)
                .fixedSize(horizontal: false, vertical: true)
        }
    }
}

// MARK: - Swipe para regresar aunque la barra de navegación esté oculta
extension UINavigationController: @retroactive UIGestureRecognizerDelegate {
    override open func viewDidLoad() {
        super.viewDidLoad()
        interactivePopGestureRecognizer?.delegate = self
    }
    public func gestureRecognizerShouldBegin(_ gestureRecognizer: UIGestureRecognizer) -> Bool {
        viewControllers.count > 1
    }
}
