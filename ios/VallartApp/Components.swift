import SwiftUI
import Supabase

// Componentes con el diseño de la web (web/components/Cards.tsx). Reglas de color en AppTheme.swift.

// MARK: - ListingCategory color (pines del mapa e íconos; siempre con ícono blanco encima, ≥ 3:1)
extension ListingCategory {
    var color: Color {
        switch self {
        case .hotels:      return AppTheme.Colors.mar
        case .restaurants: return AppTheme.Colors.bugambilia
        case .activities:  return AppTheme.Colors.selva
        case .yachts:      return AppTheme.Colors.mar
        case .beaches:     return AppTheme.Colors.mango2
        case .bars:        return AppTheme.Colors.noche2
        case .spas:        return AppTheme.Colors.selva
        case .shopping:    return AppTheme.Colors.bugambilia
        case .rentals:     return AppTheme.Colors.noche
        case .events:      return AppTheme.Colors.mango2
        }
    }
}

// MARK: - RemoteImage (foto con respaldo: si la propia falla, la del destino)
struct RemoteImage: View {
    let url: String?
    var fallback: String? = nil

    var body: some View {
        GeometryReader { geo in
            AsyncImage(url: URL(string: Site.sized(url ?? fallback ?? "", for: geo.size))) { phase in
                switch phase {
                case .success(let img):
                    img.resizable().scaledToFill()
                        .frame(width: geo.size.width, height: geo.size.height)
                        .clipped()
                case .failure:
                    if let fallback, fallback != url {
                        RemoteImage(url: fallback)
                    } else {
                        AppTheme.Colors.arena2
                    }
                default:
                    AppTheme.Colors.arena2
                }
            }
        }
        .clipped()
    }
}

// MARK: - ListingImageView (compatibilidad: foto de tamaño fijo)
struct ListingImageView: View {
    let urlString: String?
    let width: CGFloat
    let height: CGFloat
    var cornerRadius: CGFloat = 0
    var fallbackColor: Color = AppTheme.Colors.arena2
    var fallbackURL: String? = nil

    var body: some View {
        RemoteImage(url: urlString, fallback: fallbackURL)
            .frame(width: width, height: height)
            .background(fallbackColor.opacity(0.25))
            .clipShape(RoundedRectangle(cornerRadius: cornerRadius))
    }
}

// MARK: - Degradado de la web sobre fotos (de noche al 85 % abajo a transparente arriba)
struct PhotoScrim: View {
    var strength: Double = 0.9
    var body: some View {
        LinearGradient(stops: [
            .init(color: AppTheme.Colors.noche.opacity(strength), location: 0),
            .init(color: AppTheme.Colors.noche.opacity(strength * 0.7), location: 0.45),
            .init(color: AppTheme.Colors.noche.opacity(0.10), location: 0.8),
            .init(color: .clear, location: 1),
        ], startPoint: .bottom, endPoint: .top)
    }
}

// MARK: - PhotoCard (PhotoCard de la web: foto, degradado, eyebrow mango y título blanco)
struct PhotoCard: View {
    let photo: String
    let title: String
    var kicker: String? = nil
    var height: CGFloat = 200

    var body: some View {
        ZStack(alignment: .bottomLeading) {
            RemoteImage(url: photo)
            PhotoScrim()
            VStack(alignment: .leading, spacing: 4) {
                if let kicker {
                    EyebrowText(text: kicker, color: AppTheme.Colors.mango)
                }
                Text(title)
                    .font(AppTheme.Font.headline(21))
                    .foregroundStyle(.white)
                    .multilineTextAlignment(.leading)
                    .lineLimit(2)
            }
            .padding(AppTheme.Spacing.md)
        }
        .frame(height: height)
        .background(AppTheme.Colors.noche)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.xl))
    }
}

// MARK: - CategoryChipView (chip con ícono; filtros)
struct CategoryChipView: View {
    let category: ListingCategory
    let isSelected: Bool

    var body: some View {
        HStack(spacing: 6) {
            Image(systemName: category.icon)
                .font(.system(size: 13, weight: .semibold))
            Text(category.shortName)
                .font(AppTheme.Font.label(14))
        }
        .foregroundStyle(AppTheme.Colors.noche)
        .padding(.horizontal, 14)
        .padding(.vertical, 9)
        .background(isSelected ? AppTheme.Colors.mango : AppTheme.Colors.white)
        .clipShape(Capsule())
        .overlay(Capsule().stroke(isSelected ? AppTheme.Colors.mango : AppTheme.Colors.linea, lineWidth: 1))
    }
}

// MARK: - CategoryGridCard (tarjeta con foto de la categoría, como /que-hacer)
struct CategoryGridCard: View {
    let category: ListingCategory
    var height: CGFloat = 130

    var body: some View {
        PhotoCard(photo: Site.photo(category.photoKey), title: category.name, height: height)
    }
}

// MARK: - StarRatingView
struct StarRatingView: View {
    let rating: Double
    var size: CGFloat = 12
    var color: Color = AppTheme.Colors.mango

    var body: some View {
        HStack(spacing: 2) {
            ForEach(1...5, id: \.self) { i in
                Image(systemName: starName(for: i))
                    .font(.system(size: size))
                    .foregroundStyle(color)
            }
        }
        .accessibilityLabel(String(format: tr("%.1f de 5 estrellas", "%.1f out of 5 stars"), rating))
    }

    private func starName(for i: Int) -> String {
        if Double(i) <= rating { return "star.fill" }
        if Double(i) - 0.5 <= rating { return "star.leadinghalf.filled" }
        return "star"
    }
}

// MARK: - PlaceCard (PlaceCard de la web)
struct PlaceCard: View {
    let listing: Listing
    var width: CGFloat? = nil

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            ZStack(alignment: .topLeading) {
                RemoteImage(url: listing.heroPhoto, fallback: Site.photo(listing.neighborhood.photoKey))
                    .aspectRatio(4 / 3, contentMode: .fit)
                    .opacity(listing.hasOwnPhoto ? 1 : 0.85)
                if listing.isPremium || listing.isFeatured {
                    BadgeView(text: listing.isPremium ? tr("Recomendado", "Recommended") : tr("Destacado", "Featured"),
                              color: AppTheme.Colors.mango, textColor: AppTheme.Colors.noche)
                        .padding(10)
                }
            }
            .background(AppTheme.Colors.arena2)
            .clipped()

            VStack(alignment: .leading, spacing: 4) {
                EyebrowText(text: listing.category.singular)
                Text(listing.name)
                    .font(AppTheme.Font.title(17))
                    .foregroundStyle(AppTheme.Colors.noche)
                    .lineLimit(2)
                    .multilineTextAlignment(.leading)
                if !listing.description.isEmpty {
                    Text(listing.description)
                        .font(AppTheme.Font.body(13))
                        .foregroundStyle(AppTheme.Colors.tinta)
                        .lineLimit(2)
                        .multilineTextAlignment(.leading)
                }
                PlaceMetaRow(listing: listing)
                    .padding(.top, 4)
            }
            .padding(14)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .frame(width: width)
        .background(AppTheme.Colors.white)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.xl))
        .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.xl).stroke(AppTheme.Colors.linea, lineWidth: 1))
    }
}

/// Zona · estrellas (solo si hay reseñas) · precio, en tinta.
struct PlaceMetaRow: View {
    let listing: Listing
    var body: some View {
        HStack(spacing: 10) {
            Label(listing.neighborhood.displayName, systemImage: "mappin.and.ellipse")
                .lineLimit(1)
            if listing.showsRating {
                Label(String(format: "%.1f", listing.rating), systemImage: "star.fill")
            }
            if listing.category != .beaches {
                Text(listing.priceRange.symbol)
            }
        }
        .labelStyle(CompactLabelStyle())
        .font(AppTheme.Font.caption(12))
        .foregroundStyle(AppTheme.Colors.tinta)
    }
}

struct CompactLabelStyle: LabelStyle {
    func makeBody(configuration: Configuration) -> some View {
        HStack(spacing: 3) {
            configuration.icon.font(.system(size: 10, weight: .semibold))
            configuration.title
        }
    }
}

// MARK: - FeaturedCardView (tarjeta de carrusel = PlaceCard de ancho fijo)
struct FeaturedCardView: View {
    let listing: Listing
    var body: some View { PlaceCard(listing: listing, width: 260) }
}

// MARK: - ListingRowView (fila compacta: buscar, perfil, categorías en lista)
struct ListingRowView: View {
    let listing: Listing

    var body: some View {
        HStack(spacing: AppTheme.Spacing.md) {
            RemoteImage(url: listing.heroPhoto, fallback: Site.photo(listing.neighborhood.photoKey))
                .frame(width: 76, height: 76)
                .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))

            VStack(alignment: .leading, spacing: 3) {
                EyebrowText(text: listing.category.singular)
                Text(listing.name)
                    .font(AppTheme.Font.title(16))
                    .foregroundStyle(AppTheme.Colors.noche)
                    .lineLimit(2)
                    .multilineTextAlignment(.leading)
                PlaceMetaRow(listing: listing)
            }
            Spacer(minLength: 0)
            Image(systemName: "chevron.right")
                .font(.system(size: 13, weight: .semibold))
                .foregroundStyle(AppTheme.Colors.tinta)
        }
        .padding(12)
        .background(AppTheme.Colors.white)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.lg))
        .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.lg).stroke(AppTheme.Colors.linea, lineWidth: 1))
    }
}

// MARK: - EventRowView (EventRow de la web: cuadro noche con día y mes en mango)
struct EventRowView: View {
    let event: Event

    var body: some View {
        HStack(spacing: AppTheme.Spacing.md) {
            VStack(spacing: 2) {
                if event.isRecurring {
                    Image(systemName: "repeat")
                        .font(.system(size: 24, weight: .semibold))
                        .foregroundStyle(AppTheme.Colors.mango)
                        .accessibilityLabel(tr("Se repite", "Recurring"))
                } else {
                    Text(event.dayNumber)
                        .font(AppTheme.Font.display(26))
                        .foregroundStyle(.white)
                    Text(event.monthShort)
                        .font(AppTheme.Font.eyebrow(11))
                        .tracking(1.2)
                        .foregroundStyle(AppTheme.Colors.mango)
                }
            }
            .frame(width: 64, height: 64)
            .background(AppTheme.Colors.noche)
            .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))

            VStack(alignment: .leading, spacing: 4) {
                Text(event.title)
                    .font(AppTheme.Font.title(16))
                    .foregroundStyle(AppTheme.Colors.noche)
                    .lineLimit(2)
                    .multilineTextAlignment(.leading)
                Text(eventMeta(event))
                    .font(AppTheme.Font.caption(13))
                    .foregroundStyle(AppTheme.Colors.tinta)
                    .lineLimit(2)
                    .multilineTextAlignment(.leading)
            }
            Spacer(minLength: 0)
        }
        .padding(12)
        .background(AppTheme.Colors.white)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.xl))
        .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.xl).stroke(AppTheme.Colors.linea, lineWidth: 1))
    }
}

/// "Cada miércoles… · Centro · Gratis" (como la web: periodicidad o fecha, zona y si es gratis).
func eventMeta(_ e: Event) -> String {
    var parts = [e.formattedDate.prefix(1).uppercased() + e.formattedDate.dropFirst(), e.neighborhood.displayName]
    if e.isFree == true { parts.append(tr("Gratis", "Free")) }
    return parts.joined(separator: " · ")
}

// MARK: - EventCardView (compatibilidad: la fila de evento)
struct EventCardView: View {
    let event: Event
    var body: some View { EventRowView(event: event).frame(width: 300) }
}

// MARK: - BadgeView
struct BadgeView: View {
    let text: String
    let color: Color
    /// Si no se da, blanco sobre colores oscuros y noche sobre claros.
    var textColor: Color? = nil

    var body: some View {
        Text(text)
            .font(AppTheme.Font.caption(11).weight(.bold))
            .foregroundStyle(resolvedTextColor)
            .padding(.horizontal, 10)
            .padding(.vertical, 4)
            .background(color)
            .clipShape(Capsule())
    }

    private var resolvedTextColor: Color {
        if let override = textColor { return override }
        return color.isLight ? AppTheme.Colors.noche : .white
    }
}

// MARK: - FilterChip
struct FilterChip: View {
    let title: String
    var icon: String? = nil
    let isSelected: Bool
    let action: () -> Void

    var body: some View {
        Button(action: {
            Haptic.light()
            action()
        }) {
            HStack(spacing: 5) {
                if let icon {
                    Image(systemName: icon)
                        .font(.system(size: 11, weight: .semibold))
                }
                Text(title)
                    .font(AppTheme.Font.label(13))
            }
            .foregroundStyle(AppTheme.Colors.noche)
            .padding(.horizontal, 14)
            .padding(.vertical, 8)
            .background(isSelected ? AppTheme.Colors.mango : AppTheme.Colors.white)
            .clipShape(Capsule())
            .overlay(Capsule().stroke(isSelected ? AppTheme.Colors.mango : AppTheme.Colors.linea, lineWidth: 1))
        }
        .buttonStyle(.plain)
    }
}

// MARK: - ActiveFilterChip
struct ActiveFilterChip: View {
    let text: String
    let onRemove: () -> Void

    var body: some View {
        HStack(spacing: 4) {
            Text(text)
                .font(AppTheme.Font.caption(12))
            Button(action: onRemove) {
                Image(systemName: "xmark")
                    .font(.system(size: 10, weight: .bold))
            }
            .accessibilityLabel(tr("Quitar filtro", "Remove filter"))
        }
        .foregroundStyle(AppTheme.Colors.noche)
        .padding(.horizontal, 10)
        .padding(.vertical, 5)
        .background(AppTheme.Colors.mango.opacity(0.25))
        .clipShape(Capsule())
    }
}

// MARK: - SectionHeaderView (eyebrow + título grande, como SectionTitle de la web)
struct SectionHeaderView: View {
    let title: String
    let subtitle: String
    var onDark = false

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            if !subtitle.isEmpty {
                EyebrowText(text: subtitle, color: onDark ? AppTheme.Colors.mango : AppTheme.Colors.tinta)
            }
            Text(title)
                .font(AppTheme.Font.headline(24))
                .foregroundStyle(onDark ? .white : AppTheme.Colors.noche)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

// MARK: - FlowTagsView
struct FlowTagsView: View {
    let tags: [String]

    var body: some View {
        LazyVGrid(
            columns: [GridItem(.adaptive(minimum: 80, maximum: 160))],
            alignment: .leading,
            spacing: AppTheme.Spacing.xs
        ) {
            ForEach(tags, id: \.self) { tag in
                Text(tag)
                    .font(AppTheme.Font.caption())
                    .foregroundStyle(AppTheme.Colors.selva)
                    .padding(.horizontal, AppTheme.Spacing.sm)
                    .padding(.vertical, 4)
                    .background(AppTheme.Colors.selva.opacity(0.1))
                    .clipShape(Capsule())
            }
        }
    }
}

// MARK: - ShimmerView
struct ShimmerView: View {
    @State private var phase: CGFloat = 0

    var body: some View {
        LinearGradient(
            stops: [
                .init(color: AppTheme.Colors.arena2,          location: phase - 0.3),
                .init(color: AppTheme.Colors.white.opacity(0.85), location: phase),
                .init(color: AppTheme.Colors.arena2,          location: phase + 0.3),
            ],
            startPoint: .leading,
            endPoint: .trailing
        )
        .onAppear {
            withAnimation(.linear(duration: 1.2).repeatForever(autoreverses: false)) {
                phase = 1.3
            }
        }
    }
}

// MARK: - FeaturedCardSkeleton
struct FeaturedCardSkeleton: View {
    var body: some View {
        ShimmerView()
            .frame(width: 260, height: 320)
            .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.xl))
    }
}

// MARK: - ListingRowSkeleton
struct ListingRowSkeleton: View {
    var body: some View {
        HStack(spacing: AppTheme.Spacing.md) {
            ShimmerView()
                .frame(width: 64, height: 64)
                .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))
            VStack(alignment: .leading, spacing: AppTheme.Spacing.sm) {
                ShimmerView().frame(height: 14).clipShape(Capsule())
                ShimmerView().frame(width: 160, height: 11).clipShape(Capsule())
                ShimmerView().frame(width: 100, height: 11).clipShape(Capsule())
            }
            Spacer()
        }
        .padding(12)
        .background(AppTheme.Colors.white)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.lg))
        .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.lg).stroke(AppTheme.Colors.linea, lineWidth: 1))
    }
}

// MARK: - EventRowSkeleton
struct EventRowSkeleton: View {
    var body: some View {
        HStack(spacing: AppTheme.Spacing.md) {
            ShimmerView()
                .frame(width: 64, height: 64)
                .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.sm))
            VStack(alignment: .leading, spacing: AppTheme.Spacing.sm) {
                ShimmerView().frame(width: 80, height: 10).clipShape(Capsule())
                ShimmerView().frame(height: 14).clipShape(Capsule())
                ShimmerView().frame(width: 120, height: 11).clipShape(Capsule())
            }
            Spacer()
        }
        .padding(12)
        .background(AppTheme.Colors.white)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.lg))
        .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.lg).stroke(AppTheme.Colors.linea, lineWidth: 1))
    }
}

// MARK: - WriteReviewView
struct WriteReviewView: View {
    let listing: Listing
    let onSubmitted: (Review) -> Void

    @Environment(\.dismiss) private var dismiss
    @StateObject private var auth = AuthService.shared
    @State private var rating: Int = 5
    @State private var reviewText = ""
    @State private var isSubmitting = false
    @State private var errorMessage: String?

    private let repo: ListingRepositoryProtocol = SupabaseListingRepository.shared

    var body: some View {
        NavigationStack {
            ZStack {
                AppTheme.Colors.arena.ignoresSafeArea()
                ScrollView {
                    VStack(alignment: .leading, spacing: AppTheme.Spacing.lg) {

                        // Listing info
                        HStack(spacing: AppTheme.Spacing.sm) {
                            RoundedRectangle(cornerRadius: AppTheme.Radius.sm)
                                .fill(AppTheme.Colors.mango.opacity(0.1))
                                .frame(width: 50, height: 50)
                                .overlay {
                                    Image(systemName: listing.category.icon)
                                        .font(.system(size: 22))
                                        .foregroundStyle(AppTheme.Colors.mango)
                                }
                            VStack(alignment: .leading, spacing: 2) {
                                Text(listing.name)
                                    .font(AppTheme.Font.headline())
                                    .foregroundStyle(AppTheme.Colors.noche)
                                Text(listing.category.name)
                                    .font(AppTheme.Font.caption())
                                    .foregroundStyle(AppTheme.Colors.tinta)
                            }
                        }
                        .padding(AppTheme.Spacing.md)
                        .background(AppTheme.Colors.white)
                        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))

                        // Star rating
                        VStack(alignment: .leading, spacing: AppTheme.Spacing.sm) {
                            Text(tr("Tu calificación", "Your rating"))
                                .font(AppTheme.Font.label())
                                .foregroundStyle(AppTheme.Colors.noche)
                            HStack(spacing: 8) {
                                ForEach(1...5, id: \.self) { star in
                                    Button {
                                        rating = star
                                    } label: {
                                        Image(systemName: star <= rating ? "star.fill" : "star")
                                            .font(.system(size: 36))
                                            .foregroundStyle(star <= rating ? AppTheme.Colors.mango : AppTheme.Colors.tinta.opacity(0.4))
                                    }
                                    .buttonStyle(.plain)
                                }
                            }
                        }
                        .padding(AppTheme.Spacing.md)
                        .background(AppTheme.Colors.white)
                        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))

                        // Review text
                        VStack(alignment: .leading, spacing: AppTheme.Spacing.sm) {
                            Text(tr("Cuéntale a otros cómo te fue", "Tell others about your experience"))
                                .font(AppTheme.Font.label())
                                .foregroundStyle(AppTheme.Colors.noche)
                            TextEditor(text: $reviewText)
                                .font(AppTheme.Font.body())
                                .frame(minHeight: 140)
                                .padding(AppTheme.Spacing.sm)
                                .background(AppTheme.Colors.arena)
                                .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.sm))
                                .overlay {
                                    RoundedRectangle(cornerRadius: AppTheme.Radius.sm)
                                        .strokeBorder(AppTheme.Colors.tinta.opacity(0.3), lineWidth: 1)
                                }
                            Text("\(reviewText.count)/500")
                                .font(AppTheme.Font.caption())
                                .foregroundStyle(AppTheme.Colors.tinta)
                                .frame(maxWidth: .infinity, alignment: .trailing)
                        }
                        .padding(AppTheme.Spacing.md)
                        .background(AppTheme.Colors.white)
                        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))

                        if let err = errorMessage {
                            Text(err)
                                .font(AppTheme.Font.caption())
                                .foregroundStyle(AppTheme.Colors.bugambilia)
                                .padding(.horizontal, AppTheme.Spacing.md)
                        }

                        // Submit button
                        Button {
                            Task { await submit() }
                        } label: {
                            Group {
                                if isSubmitting {
                                    ProgressView().tint(AppTheme.Colors.noche)
                                } else {
                                    Text(tr("Publicar reseña", "Submit review"))
                                        .font(AppTheme.Font.button(16))
                                        .foregroundStyle(reviewText.count >= 10 ? AppTheme.Colors.noche : AppTheme.Colors.tinta)
                                }
                            }
                            .frame(maxWidth: .infinity)
                            .padding(AppTheme.Spacing.md)
                            .background(reviewText.count >= 10 ? AppTheme.Colors.mango : AppTheme.Colors.arena2)
                            .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))
                        }
                        .disabled(reviewText.count < 10 || isSubmitting)
                        .padding(.horizontal, AppTheme.Spacing.md)
                    }
                    .padding(AppTheme.Spacing.md)
                }
            }
            .navigationTitle(tr("Escribir reseña", "Write a review"))
            .navTitleMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button(tr("Cancelar", "Cancel")) { dismiss() }
                        .foregroundStyle(AppTheme.Colors.noche)
                }
            }
        }
    }

    private func submit() async {
        guard let uid = auth.currentUserID else {
            errorMessage = tr("Inicia sesión para escribir una reseña.", "Please sign in to write a review.")
            return
        }
        isSubmitting = true
        errorMessage = nil
        let input = ReviewInput(
            listingID: listing.id,
            userID: uid,
            authorName: auth.profile?.name ?? tr("Viajero", "Traveler"),
            rating: Double(rating),
            text: reviewText.trimmingCharacters(in: .whitespacesAndNewlines)
        )
        do {
            try await repo.submitReview(input)
            // Build a local Review to insert immediately into the list
            let newReview = Review(
                id: UUID(),
                listingID: listing.id,
                authorName: input.authorName,
                authorAvatar: "person.circle.fill",
                rating: input.rating,
                text: input.text,
                date: Date(),
                photos: []
            )
            Haptic.success()
            onSubmitted(newReview)
            dismiss()
        } catch {
            errorMessage = error.localizedDescription
        }
        isSubmitting = false
    }
}

// MARK: - MyReviewsView
struct MyReviewsView: View {
    @StateObject private var auth = AuthService.shared
    @State private var reviews: [Review] = []
    @State private var isLoading = true
    @State private var listingNames: [UUID: String] = [:]

    private let repo: ListingRepositoryProtocol = SupabaseListingRepository.shared

    var body: some View {
        ZStack {
            AppTheme.Colors.arena.ignoresSafeArea()
            if isLoading {
                ProgressView()
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
            } else if reviews.isEmpty {
                emptyState
            } else {
                reviewsList
            }
        }
        .navigationTitle(String(localized: "profile.menu.reviews"))
        .navTitleMode(.large)
        .task {
            await loadReviews()
        }
    }

    // MARK: Empty State
    private var emptyState: some View {
        VStack(spacing: AppTheme.Spacing.md) {
            Image(systemName: "star.slash")
                .font(.system(size: 52))
                .foregroundStyle(AppTheme.Colors.tinta)
            Text(tr("Aún no tienes reseñas", "No reviews yet"))
                .font(AppTheme.Font.headline())
                .foregroundStyle(AppTheme.Colors.noche)
            Text(tr("Visita un lugar y cuenta cómo te fue: tus reseñas ayudan a otros viajeros.", "Visit a place and share your experience: your reviews help other travelers."))
                .font(AppTheme.Font.body())
                .foregroundStyle(AppTheme.Colors.tinta)
                .multilineTextAlignment(.center)
                .padding(.horizontal, AppTheme.Spacing.xl)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
    }

    // MARK: Reviews List
    private var reviewsList: some View {
        List {
            ForEach(reviews) { review in
                MyReviewRowView(
                    review: review,
                    listingName: listingNames[review.listingID] ?? tr("Lugar", "Place")
                )
                .listRowInsets(EdgeInsets(top: AppTheme.Spacing.sm, leading: AppTheme.Spacing.md, bottom: AppTheme.Spacing.sm, trailing: AppTheme.Spacing.md))
                .listRowBackground(Color.clear)
                .listRowSeparator(.hidden)
                .swipeActions(edge: .trailing, allowsFullSwipe: true) {
                    Button(role: .destructive) {
                        Task { await deleteReview(review) }
                    } label: {
                        Label(tr("Borrar", "Delete"), systemImage: "trash.fill")
                    }
                }
            }
        }
        .listStyle(.plain)
        .scrollContentBackground(.hidden)
    }

    // MARK: Data
    private func loadReviews() async {
        isLoading = true
        reviews = await auth.fetchMyReviews()
        // Fetch listing names for all reviews in one batch
        let ids = Set(reviews.map { $0.listingID.uuidString })
        if !ids.isEmpty {
            if let rows = try? await supabase
                .from("listings")
                .select("id, name")
                .in("id", values: Array(ids))
                .execute()
                .value as [ListingNameRow] {
                for row in rows {
                    if let uid = UUID(uuidString: row.id) {
                        listingNames[uid] = row.name
                    }
                }
            }
        }
        isLoading = false
    }

    private func deleteReview(_ review: Review) async {
        do {
            try await supabase
                .from("reviews")
                .delete()
                .eq("id", value: review.id.uuidString)
                .execute()
            reviews.removeAll { $0.id == review.id }
        } catch {
            print("deleteReview error:", error)
        }
    }
}

// Lightweight codable for listing name lookup
private struct ListingNameRow: Codable {
    let id: String
    let name: String
}

// MARK: - MyReviewRowView
struct MyReviewRowView: View {
    let review: Review
    let listingName: String

    var body: some View {
        VStack(alignment: .leading, spacing: AppTheme.Spacing.sm) {
            // Listing name + date header
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text(listingName)
                        .font(AppTheme.Font.label())
                        .foregroundStyle(AppTheme.Colors.noche)
                    Text(review.formattedDate)
                        .font(AppTheme.Font.caption())
                        .foregroundStyle(AppTheme.Colors.tinta)
                }
                Spacer()
                StarRatingView(rating: review.rating, size: 11)
            }
            // Review text
            Text(review.text)
                .font(AppTheme.Font.body())
                .foregroundStyle(AppTheme.Colors.noche.opacity(0.8))
                .lineSpacing(4)
                .lineLimit(4)
        }
        .padding(AppTheme.Spacing.md)
        .background(AppTheme.Colors.white)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))
        .shadow(color: .black.opacity(0.04), radius: 4, y: 2)
    }
}

// MARK: - URL Identifiable (for .sheet(item:))
extension URL: @retroactive Identifiable {
    public var id: String { absoluteString }
}

// MARK: - SafariView
import SafariServices

struct SafariView: UIViewControllerRepresentable {
    let url: URL
    var onDismiss: (() -> Void)? = nil

    func makeUIViewController(context: Context) -> SFSafariViewController {
        let vc = SFSafariViewController(url: url)
        vc.delegate = context.coordinator
        return vc
    }
    func updateUIViewController(_ uiViewController: SFSafariViewController, context: Context) {}

    func makeCoordinator() -> Coordinator { Coordinator(onDismiss: onDismiss) }

    class Coordinator: NSObject, SFSafariViewControllerDelegate {
        let onDismiss: (() -> Void)?
        init(onDismiss: (() -> Void)?) { self.onDismiss = onDismiss }
        func safariViewControllerDidFinish(_ controller: SFSafariViewController) {
            onDismiss?()
        }
    }
}
