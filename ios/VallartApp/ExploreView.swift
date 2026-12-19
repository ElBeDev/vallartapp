import SwiftUI
import Combine

// MARK: - ExploreView
// La portada de la app con la estructura de la portada web (web/app/[lang]/page.tsx): héroe con la marca,
// "Qué hacer", "Imperdibles", "Recomendados", "Esta semana en la bahía", el mapa y todos los lugares.
struct ExploreView: View {
    @ObservedObject var vm: ExploreViewModel
    @Binding var selectedTab: Int
    @EnvironmentObject private var push: PushNotificationService
    @State private var showNotifications = false

    @ObservedObject private var guide = GuideStore.shared

    var body: some View {
        NavigationStack {
            ScrollView(showsIndicators: false) {
                VStack(alignment: .leading, spacing: 36) {
                    hero
                    searchLink
                    if let errorMsg = vm.errorMessage { errorBanner(errorMsg) }
                    categoriesSection
                    if !guide.topDestinations.isEmpty { destinationsSection }
                    hotelSection
                    if !guide.featuredGuides.isEmpty { guidesSection }
                    if vm.isLoading || !vm.featuredListings.isEmpty { featuredSection }
                    if !vm.featuredEvents.isEmpty { eventsSection }
                    mapBanner
                    allListingsSection
                }
                .padding(.bottom, AppTheme.Spacing.xxl)
            }
            .debugScroll()
            .background(AppTheme.Colors.arena.ignoresSafeArea())
            .ignoresSafeArea(edges: .top)
            .refreshable {
                await vm.load()
                await guide.refresh()
            }
            .toolbar(.hidden, for: .navigationBar)
#if DEBUG
            // Capturas: `-screenshotCategory Hotels` abre esa categoría.
            .navigationDestination(isPresented: .constant(UserDefaults.standard.string(forKey: "screenshotCategory").flatMap(ListingCategory.init(rawValue:)) != nil)) {
                if let c = UserDefaults.standard.string(forKey: "screenshotCategory").flatMap(ListingCategory.init(rawValue:)) {
                    CategoryListView(category: c)
                }
            }
            // `-screenshotSearch ballenas` abre el buscador con esa palabra.
            .navigationDestination(isPresented: .constant(UserDefaults.standard.string(forKey: "screenshotSearch") != nil)) {
                SearchView(initialQuery: UserDefaults.standard.string(forKey: "screenshotSearch") ?? "")
            }
#endif
            .sheet(isPresented: $showNotifications) {
                NotificationsView()
                    .environmentObject(push)
                    .environmentObject(AuthService.shared)
            }
        }
    }

    // MARK: Héroe (Hero.tsx de la web)
    private var hero: some View {
        ZStack(alignment: .bottomLeading) {
            RemoteImage(url: Site.photo("vallarta-aerea"))
                .frame(height: 520)
            LinearGradient(stops: [
                .init(color: AppTheme.Colors.noche.opacity(0.5), location: 0),
                .init(color: .clear, location: 0.22),
                .init(color: AppTheme.Colors.noche.opacity(0.6), location: 0.42),
                .init(color: AppTheme.Colors.noche.opacity(0.92), location: 1),
            ], startPoint: .top, endPoint: .bottom)

            VStack(alignment: .leading, spacing: 14) {
                EyebrowText(text: "Puerto Vallarta · Riviera Nayarit", color: AppTheme.Colors.mango)
                Text(Site.name)
                    .font(AppTheme.Font.display(54))
                    .foregroundStyle(.white)
                    .lineSpacing(-6)
                    .minimumScaleFactor(0.7)
                Text(tr("La Bahía de Banderas como la vive un local. Playas, pueblos, sierra y tacos: todo a una lancha o una hora de camino.",
                        "Banderas Bay the way locals live it. Beaches, towns, mountains and tacos, all a boat ride or an hour’s drive away."))
                    .font(AppTheme.Font.body(16))
                    .foregroundStyle(.white.opacity(0.9))
                    .fixedSize(horizontal: false, vertical: true)
                Text(tr("Foto: Miguel Naranjo · CC BY-SA 4.0", "Photo: Miguel Naranjo · CC BY-SA 4.0"))
                    .font(AppTheme.Font.caption(10))
                    .foregroundStyle(.white.opacity(0.7))
            }
            .padding(.horizontal, 20)
            .padding(.bottom, 30)
        }
        .frame(height: 520)
        .clipShape(UnevenRoundedRectangle(bottomLeadingRadius: AppTheme.Radius.hero, bottomTrailingRadius: AppTheme.Radius.hero))
        .overlay(alignment: .topTrailing) {
            Button { showNotifications = true } label: {
                CircleIcon(icon: push.unreadCount > 0 ? "bell.badge.fill" : "bell.fill",
                           tint: push.unreadCount > 0 ? AppTheme.Colors.mango : .white)
            }
            .buttonStyle(.plain)
            .accessibilityLabel(tr("Avisos", "Notifications"))
            .padding(.trailing, AppTheme.Spacing.md)
            .padding(.top, 58)
        }
    }

    // MARK: Qué hacer
    private var categoriesSection: some View {
        VStack(alignment: .leading, spacing: 14) {
            SectionHeaderView(title: tr("Escoge tu plan", "Pick your plan"), subtitle: tr("Qué hacer", "Things to do"))
                .padding(.horizontal, AppTheme.Spacing.md)
            LazyVGrid(columns: [GridItem(.flexible(), spacing: 12), GridItem(.flexible(), spacing: 12)], spacing: 12) {
                ForEach(ListingCategory.browsable) { cat in
                    NavigationLink(destination: CategoryListView(category: cat)) {
                        CategoryGridCard(category: cat, height: 120)
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, AppTheme.Spacing.md)
        }
    }

    // MARK: Imperdibles (destinos)
    private var destinationsSection: some View {
        VStack(alignment: .leading, spacing: 14) {
            SectionHeaderView(title: tr("Imperdibles", "Must-sees"), subtitle: tr("Destinos", "Destinations"))
                .padding(.horizontal, AppTheme.Spacing.md)
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 12) {
                    ForEach(guide.topDestinations) { d in
                        DestinationCard(destination: d, kicker: guide.regionName(d.region), height: 280)
                            .frame(width: 220)
                    }
                }
                .padding(.horizontal, AppTheme.Spacing.md)
            }
            Button { selectedTab = MainTab.guide } label: {
                Label(tr("Todos los destinos", "All destinations"), systemImage: "arrow.right")
                    .labelStyle(TrailingIconLabelStyle())
            }
            .buttonStyle(SecondaryButtonStyle())
            .padding(.horizontal, AppTheme.Spacing.md)
        }
    }

    // MARK: Buscar (antes era una pestaña)
    private var searchLink: some View {
        NavigationLink(destination: SearchView()) {
            HStack(spacing: AppTheme.Spacing.sm) {
                Image(systemName: "magnifyingglass")
                Text(tr("Tacos, playas, yates, Sayulita…", "Tacos, beaches, yachts, Sayulita…"))
                    .font(AppTheme.Font.body())
                    .lineLimit(1)
                Spacer(minLength: 0)
            }
            .foregroundStyle(AppTheme.Colors.tinta)
            .padding(16)
            .background(AppTheme.Colors.white)
            .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))
            .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.md).stroke(AppTheme.Colors.linea, lineWidth: 1))
        }
        .buttonStyle(.plain)
        .accessibilityLabel(tr("Buscar", "Search"))
        .padding(.horizontal, AppTheme.Spacing.md)
        .padding(.top, -12)
        .padding(.bottom, -8)
    }

    // MARK: Buscador de hoteles
    private var hotelSection: some View {
        VStack(alignment: .leading, spacing: 14) {
            SectionHeaderView(title: tr("Busca tu hotel", "Find your hotel"), subtitle: tr("¿Qué esperas?", "What are you waiting for?"))
            HotelSearchCard(screen: "portada")
        }
        .padding(.horizontal, AppTheme.Spacing.md)
    }

    // MARK: Guías y "Planea tu viaje"
    private var guidesSection: some View {
        VStack(alignment: .leading, spacing: 10) {
            SectionHeaderView(title: tr("Antes de venir", "Before you come"), subtitle: tr("Guías", "Guides"))
                .padding(.bottom, 4)
            ForEach(guide.featuredGuides + guide.articles("planea").prefix(3)) { ArticleCard(article: $0) }
            Button { selectedTab = MainTab.guide } label: {
                Label(tr("Todas las guías", "All guides"), systemImage: "arrow.right")
                    .labelStyle(TrailingIconLabelStyle())
            }
            .buttonStyle(SecondaryButtonStyle())
            .padding(.top, 4)
        }
        .padding(.horizontal, AppTheme.Spacing.md)
    }

    // MARK: Recomendados
    private var featuredSection: some View {
        VStack(alignment: .leading, spacing: 14) {
            SectionHeaderView(title: tr("Recomendados", "Recommended"), subtitle: tr("Lo que la gente de aquí sí recomienda", "What locals actually recommend"))
                .padding(.horizontal, AppTheme.Spacing.md)
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(alignment: .top, spacing: 12) {
                    if vm.isLoading {
                        ForEach(0..<3, id: \.self) { _ in FeaturedCardSkeleton() }
                    } else {
                        ForEach(vm.featuredListings) { listing in
                            NavigationLink(destination: ListingDetailView(listing: listing)) {
                                FeaturedCardView(listing: listing)
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
                .padding(.horizontal, AppTheme.Spacing.md)
            }
        }
    }

    // MARK: Esta semana
    private var eventsSection: some View {
        VStack(alignment: .leading, spacing: 14) {
            SectionHeaderView(title: tr("Esta semana en la bahía", "This week around the bay"), subtitle: tr("Eventos", "Events"))
            VStack(spacing: 10) {
                ForEach(vm.featuredEvents.prefix(4)) { event in
                    NavigationLink(destination: EventDetailView(event: event)) {
                        EventRowView(event: event)
                    }
                    .buttonStyle(.plain)
                }
            }
            Button {
                selectedTab = MainTab.events
            } label: {
                Label(tr("Todos los eventos", "All events"), systemImage: "arrow.right")
                    .labelStyle(TrailingIconLabelStyle())
            }
            .buttonStyle(SecondaryButtonStyle())
        }
        .padding(.horizontal, AppTheme.Spacing.md)
    }

    // MARK: Mapa (bloque verde de la web)
    private var mapBanner: some View {
        VStack(alignment: .leading, spacing: 12) {
            EyebrowText(text: tr("Mapa", "Map"), color: AppTheme.Colors.mango)
            Text(tr("Explora la bahía en el mapa", "Explore the bay on the map"))
                .font(AppTheme.Font.headline(26))
                .foregroundStyle(.white)
            Text(tr("Todos los lugares de la guía, de Guayabitos a El Tuito.", "Every place in the guide, from Guayabitos to El Tuito."))
                .font(AppTheme.Font.body(15))
                .foregroundStyle(.white.opacity(0.9))
            Button {
                selectedTab = MainTab.map
            } label: {
                Label(tr("Abrir el mapa", "Open the map"), systemImage: "map.fill")
            }
            .buttonStyle(PrimaryButtonStyle())
            .padding(.top, 4)
        }
        .padding(22)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(AppTheme.Colors.selva)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.xl))
        .padding(.horizontal, AppTheme.Spacing.md)
    }

    // MARK: Todos los lugares
    private var allListingsSection: some View {
        VStack(alignment: .leading, spacing: 14) {
            SectionHeaderView(title: tr("Todos los lugares", "All places"), subtitle: tr("La guía completa", "The full guide"))
            LazyVStack(spacing: 10) {
                if vm.isLoading {
                    ForEach(0..<5, id: \.self) { _ in ListingRowSkeleton() }
                } else {
                    ForEach(vm.popularListings) { listing in
                        NavigationLink(destination: ListingDetailView(listing: listing)) {
                            ListingRowView(listing: listing)
                        }
                        .buttonStyle(.plain)
                    }
                    if vm.canLoadMore {
                        HStack { if vm.isLoadingMore { ProgressView().tint(AppTheme.Colors.noche) } }
                            .frame(maxWidth: .infinity)
                            .padding(AppTheme.Spacing.md)
                            .onAppear { Task { await vm.loadNextPage() } }
                    }
                }
            }
        }
        .padding(.horizontal, AppTheme.Spacing.md)
    }

    private func errorBanner(_ message: String) -> some View {
        HStack(alignment: .top, spacing: AppTheme.Spacing.sm) {
            Image(systemName: "wifi.exclamationmark")
                .foregroundStyle(.white)
            VStack(alignment: .leading, spacing: 2) {
                Text(tr("No pudimos cargar la guía", "We couldn’t load the guide"))
                    .font(AppTheme.Font.label(14))
                Text(tr("Revisa tu conexión y desliza hacia abajo para volver a intentar.", "Check your connection and pull down to try again."))
                    .font(AppTheme.Font.caption(12))
            }
            .foregroundStyle(.white)
            Spacer()
            Button {
                withAnimation { vm.errorMessage = nil }
            } label: {
                Image(systemName: "xmark").foregroundStyle(.white)
            }
            .accessibilityLabel(tr("Cerrar", "Close"))
        }
        .padding(AppTheme.Spacing.md)
        .background(AppTheme.Colors.bugambilia)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.lg))
        .padding(.horizontal, AppTheme.Spacing.md)
    }
}

/// "Todos los eventos →": el ícono después del texto.
struct TrailingIconLabelStyle: LabelStyle {
    func makeBody(configuration: Configuration) -> some View {
        HStack(spacing: 6) {
            configuration.title
            configuration.icon
        }
    }
}

// MARK: - ExploreViewModel
class ExploreViewModel: ObservableObject {
    @Published var featuredListings: [Listing] = []
    @Published var featuredEvents: [Event] = []
    @Published var popularListings: [Listing] = []
    @Published var isLoading = false
    @Published var isLoadingMore = false
    @Published var canLoadMore = true
    @Published var errorMessage: String?

    private let pageSize = 20
    private let listingRepo: ListingRepositoryProtocol = SupabaseListingRepository.shared
    private let eventRepo: EventRepositoryProtocol     = SupabaseEventRepository.shared

    init() { Task { await load() } }

    @MainActor
    func load() async {
        isLoading = true
        canLoadMore = true
        errorMessage = nil
        do {
            async let featured  = listingRepo.fetchFeatured()
            async let popular   = listingRepo.fetchPage(offset: 0, limit: pageSize)
            async let events    = eventRepo.fetchFeatured()
            featuredListings  = try await featured
            popularListings   = try await popular
            featuredEvents    = (try? await events) ?? []
            canLoadMore = popularListings.count == pageSize
        } catch {
            errorMessage = error.localizedDescription
        }
        isLoading = false
    }

    @MainActor
    func loadNextPage() async {
        guard !isLoadingMore && canLoadMore else { return }
        isLoadingMore = true
        do {
            let next = try await listingRepo.fetchPage(offset: popularListings.count, limit: pageSize)
            popularListings.append(contentsOf: next)
            canLoadMore = next.count == pageSize
        } catch {}
        isLoadingMore = false
    }
}
