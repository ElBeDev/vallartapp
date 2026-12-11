import SwiftUI
import UIKit

// MARK: - AppDelegate — handles APNs token registration callbacks
class AppDelegate: NSObject, UIApplicationDelegate {

    func application(
        _ application: UIApplication,
        didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data
    ) {
        Task { await PushNotificationService.shared.saveToken(deviceToken) }
    }

    func application(
        _ application: UIApplication,
        didFailToRegisterForRemoteNotificationsWithError error: Error
    ) {
        print("APNs registration failed:", error.localizedDescription)
    }
}

// MARK: - App entry point
@main
struct VallartAppApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    init() {
        // 50 MB memory + 250 MB disk so AsyncImage doesn't re-fetch on every navigation
        URLCache.shared = URLCache(memoryCapacity: 50_000_000, diskCapacity: 250_000_000)
        FontRegistry.register()
        Self.styleSystemBars()
    }

    /// Barras de navegación y pestañas con la paleta y las letras de la web (docs/app-ios/rediseno-2026-12.md).
    private static func styleSystemBars() {
        let noche = UIColor(AppTheme.Colors.noche)
        let arena = UIColor(AppTheme.Colors.arena)
        let nav = UINavigationBarAppearance()
        nav.configureWithOpaqueBackground()
        nav.backgroundColor = arena
        nav.shadowColor = UIColor(AppTheme.Colors.linea)
        nav.titleTextAttributes = [.foregroundColor: noche, .font: UIFont(name: "BricolageGrotesque-Bold", size: 17) ?? .boldSystemFont(ofSize: 17)]
        nav.largeTitleTextAttributes = [.foregroundColor: noche, .font: UIFont(name: "BricolageGrotesque-ExtraBold", size: 32) ?? .boldSystemFont(ofSize: 32)]
        UINavigationBar.appearance().standardAppearance = nav
        UINavigationBar.appearance().scrollEdgeAppearance = nav
        UINavigationBar.appearance().compactAppearance = nav
        UINavigationBar.appearance().tintColor = noche

        let tab = UITabBarAppearance()
        tab.configureWithOpaqueBackground()
        tab.backgroundColor = .white
        tab.shadowColor = UIColor(AppTheme.Colors.linea)
        let item = UITabBarItemAppearance()
        let font = UIFont(name: "Figtree-SemiBold", size: 11) ?? .systemFont(ofSize: 11, weight: .semibold)
        item.normal.iconColor = UIColor(AppTheme.Colors.tinta)
        item.normal.titleTextAttributes = [.foregroundColor: UIColor(AppTheme.Colors.tinta), .font: font]
        item.selected.iconColor = noche
        item.selected.titleTextAttributes = [.foregroundColor: noche, .font: font]
        tab.stackedLayoutAppearance = item
        tab.inlineLayoutAppearance = item
        tab.compactInlineLayoutAppearance = item
        UITabBar.appearance().standardAppearance = tab
        UITabBar.appearance().scrollEdgeAppearance = tab
    }
    @StateObject private var auth = AuthService.shared
    @StateObject private var push = PushNotificationService.shared
    @AppStorage("hasSeenOnboarding") private var hasSeenOnboarding = false
    @State private var showLoginAfterOnboarding = false

    var body: some Scene {
        WindowGroup {
            Group {
            if hasSeenOnboarding {
                MainTabView()
                    .environmentObject(auth)
                    .environmentObject(push)
                    .onOpenURL { url in
                        auth.handleURL(url)
                    }
                    .task {
#if DEBUG
                        // No permission alert over App Store screenshots
                        if UserDefaults.standard.object(forKey: "screenshotTab") != nil { return }
#endif
                        await push.requestPermissionAndRegister()
                    }
                    .onChange(of: auth.isLoggedIn) { _, loggedIn in
                        if loggedIn {
                            Task {
                                await push.uploadPendingTokenIfNeeded()
                                await push.loadNotifications()
                            }
                        }
                    }
                    .sheet(isPresented: $showLoginAfterOnboarding) { LoginView() }
            } else {
                OnboardingView(
                    onSignUp: {
                        hasSeenOnboarding = true
                        showLoginAfterOnboarding = true
                    },
                    onGuest: {
                        hasSeenOnboarding = true
                    }
                )
            }
            }
            // Siempre en modo claro, como la web: nada hereda el negro del sistema.
            .preferredColorScheme(.light)
            .tint(AppTheme.Colors.noche)
        }
    }
}
