import Foundation

// MARK: - AppConfig
// Single place for branding and public URLs, so a rename only touches this file
// (plus APP_DISPLAY_NAME in the Xcode build settings).
enum AppConfig {
    static let appName      = "VallartApp"
    static let tagline      = "Puerto Vallarta in your pocket"
    static let supportEmail = "elbedev90@gmail.com"

    // Flip on once the Google provider has OAuth credentials in Supabase Auth.
    static let googleSignInEnabled = false

    // El enlace por correo necesita SMTP en GoTrue (docs/PROYECTO.md, sección 8). Sin él no llega nada.
    static let magicLinkEnabled = false

    // Public site served by the admin panel (Next.js). Must be live before App Review.
    static let webBaseURL   = URL(string: "https://panel.puertovallartamagico.com")!

    static var privacyURL:  URL { webBaseURL.appendingPathComponent("privacy") }
    static var termsURL:    URL { webBaseURL.appendingPathComponent("terms") }
    static var supportURL:  URL { webBaseURL.appendingPathComponent("support") }
    static var businessURL: URL { webBaseURL.appendingPathComponent("business/login") }
    static var supportMailURL: URL { URL(string: "mailto:\(supportEmail)")! }
    static var businessContactURL: URL { URL(string: "mailto:\(supportEmail)?subject=List%20my%20business")! }
}
