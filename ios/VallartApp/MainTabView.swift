import SwiftUI

// MARK: - MainTabView
/// Índices de las pestañas (también los usa -screenshotTab en ios/scripts/screenshots.sh).
enum MainTab {
    static let explore = 0, guide = 1, map = 2, events = 3, profile = 4
}

struct MainTabView: View {
    @State private var selectedTab = MainTab.explore
    /// Una sola fuente de lugares para la portada
    @StateObject private var exploreVM = ExploreViewModel()
    @EnvironmentObject private var push: PushNotificationService

    var body: some View {
        TabView(selection: $selectedTab) {
            ExploreView(vm: exploreVM, selectedTab: $selectedTab)
                .tabItem { Label(tr("Explorar", "Explore"), systemImage: "safari.fill") }
                .tag(MainTab.explore)

            GuideHomeView()
                .tabItem { Label(tr("Guía", "Guide"), systemImage: "book.fill") }
                .tag(MainTab.guide)

            MapExploreView()
                .tabItem { Label(tr("Mapa", "Map"), systemImage: "map.fill") }
                .tag(MainTab.map)

            EventsView()
                .tabItem { Label(tr("Eventos", "Events"), systemImage: "calendar") }
                .tag(MainTab.events)

            ProfileView()
                .tabItem { Label(tr("Perfil", "Profile"), systemImage: "person.fill") }
                .badge(push.unreadCount > 0 ? push.unreadCount : 0)
                .tag(MainTab.profile)
        }
        .tint(AppTheme.Colors.noche)
        .task { await GuideStore.shared.refresh() }
        .sheet(item: $push.pendingDeepLink) { target in
            DeepLinkDetailView(target: target)
        }
#if DEBUG
        // App Store screenshots: `-screenshotTab <n>` / `-screenshotListing <uuid>` launch arguments
        .onAppear {
            let args = UserDefaults.standard
            selectedTab = args.integer(forKey: "screenshotTab")
            if let id = args.string(forKey: "screenshotListing").flatMap(UUID.init(uuidString:)) {
                push.pendingDeepLink = .listing(id)
            }
            if let id = args.string(forKey: "screenshotEvent").flatMap(UUID.init(uuidString:)) {
                push.pendingDeepLink = .event(id)
            }
        }
#endif
    }
}

// MARK: - DeepLinkDetailView
// Fetches listing or event by ID and presents the appropriate detail view.
struct DeepLinkDetailView: View {
    let target: DeepLinkTarget
    @State private var listing: Listing?
    @State private var event: Event?
    @State private var isLoading = true
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            Group {
                if isLoading {
                    ProgressView()
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                        .background(AppTheme.Colors.arena)
                } else if let listing {
                    ListingDetailView(listing: listing)
                } else if let event {
                    EventDetailView(event: event)
                } else {
                    VStack(spacing: AppTheme.Spacing.md) {
                        Image(systemName: "exclamationmark.triangle")
                            .font(.system(size: 48))
                            .foregroundStyle(AppTheme.Colors.tinta)
                        Text(tr("No encontramos este contenido", "Content not found"))
                            .font(AppTheme.Font.headline())
                            .foregroundStyle(AppTheme.Colors.noche)
                    }
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    .background(AppTheme.Colors.arena)
                }
            }
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button(tr("Cerrar", "Close")) { dismiss() }
                        .foregroundStyle(AppTheme.Colors.noche)
                }
            }
        }
        .task { await fetchContent() }
    }

    private func fetchContent() async {
        switch target {
        case .listing(let id):
            listing = try? await SupabaseListingRepository.shared.fetchByID(id)
        case .event(let id):
            event = try? await SupabaseEventRepository.shared.fetchByID(id)
        }
        isLoading = false
    }
}
