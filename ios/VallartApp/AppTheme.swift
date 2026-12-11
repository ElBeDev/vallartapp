import SwiftUI
import CoreText

// MARK: - AppTheme
// El mismo sistema de diseño de puertovallartamagico.com (web/app/globals.css), para que la app y la web
// se vean como una sola marca. Plan y reglas de contraste: docs/app-ios/rediseno-2026-12.md.
//
// Reglas que no se rompen (contraste WCAG, mínimo 4.5:1 para texto):
// - Texto noche o tinta sobre arena/blanco. Texto blanco, arena o mango sobre noche.
// - Botón principal: fondo mango con texto NOCHE (7.5:1). Nunca texto blanco sobre mango (2.3:1).
// - mango2 solo para íconos y detalles grandes, nunca para texto chico.
// - Blanco sobre selva, bugambilia o mar (7–8:1) para insignias y tarjetas de color.
// - La app va siempre en modo claro (Info.plist UIUserInterfaceStyle = Light).
enum AppTheme {

    enum Colors {
        static let arena      = Color(hex: "#f6f4ef")   // fondo de todas las pantallas
        static let arena2     = Color(hex: "#ece8df")   // fondos secundarios, esqueletos
        static let white      = Color.white             // tarjetas y hojas
        static let noche      = Color(hex: "#0e1a2b")   // texto principal y secciones oscuras
        static let noche2     = Color(hex: "#16263c")   // tarjetas sobre noche
        static let tinta      = Color(hex: "#4a5363")   // texto secundario
        static let linea      = Color(hex: "#e3ded3")   // bordes y separadores
        static let mango      = Color(hex: "#f2941a")   // acción (con texto noche)
        static let mango2     = Color(hex: "#d97e08")   // íconos y detalles, no texto chico
        static let selva      = Color(hex: "#1d5945")
        static let bugambilia = Color(hex: "#a3245e")
        static let mar        = Color(hex: "#0b5c84")
    }

    enum Spacing {
        static let xs:  CGFloat = 4
        static let sm:  CGFloat = 8
        static let md:  CGFloat = 16
        static let lg:  CGFloat = 24
        static let xl:  CGFloat = 32
        static let xxl: CGFloat = 48
    }

    enum Radius {
        static let sm:   CGFloat = 8
        static let md:   CGFloat = 12     // botones (rounded-xl de la web)
        static let lg:   CGFloat = 16
        static let xl:   CGFloat = 20     // tarjetas (--radius-xl2)
        static let hero: CGFloat = 36     // esquinas inferiores del héroe (--radius-hero)
        static let full: CGFloat = 999
    }

    /// Bricolage Grotesque para títulos y Figtree para texto, como la web. Si una fuente no cargó,
    /// SwiftUI usa la del sistema con el mismo tamaño. Todas crecen con Dynamic Type.
    enum Font {
        static func display(_ size: CGFloat = 32) -> SwiftUI.Font { .custom("BricolageGrotesque-ExtraBold", size: size, relativeTo: .largeTitle) }
        static func headline(_ size: CGFloat = 20) -> SwiftUI.Font { .custom("BricolageGrotesque-Bold", size: size, relativeTo: .title3) }
        static func title(_ size: CGFloat = 17) -> SwiftUI.Font { .custom("BricolageGrotesque-Bold", size: size, relativeTo: .headline) }
        static func body(_ size: CGFloat = 16) -> SwiftUI.Font { .custom("Figtree-Regular", size: size, relativeTo: .body) }
        static func label(_ size: CGFloat = 14) -> SwiftUI.Font { .custom("Figtree-SemiBold", size: size, relativeTo: .subheadline) }
        static func caption(_ size: CGFloat = 12) -> SwiftUI.Font { .custom("Figtree-Medium", size: size, relativeTo: .caption) }
        static func button(_ size: CGFloat = 15) -> SwiftUI.Font { .custom("Figtree-Bold", size: size, relativeTo: .body) }
        /// "Eyebrow" de la web: mayúsculas chicas con espaciado.
        static func eyebrow(_ size: CGFloat = 11) -> SwiftUI.Font { .custom("Figtree-Bold", size: size, relativeTo: .caption2) }
    }
}

// MARK: - Fuentes (en Assets.xcassets/Fuentes como data sets)
// Se registran al abrir la app; así no hay que listarlas en el Info.plist ni en el proyecto.
enum FontRegistry {
    static let names = [
        "BricolageGrotesque-Medium", "BricolageGrotesque-Bold", "BricolageGrotesque-ExtraBold",
        "Figtree-Regular", "Figtree-Medium", "Figtree-SemiBold", "Figtree-Bold",
    ]

    static func register() {
        for name in names {
            guard let data = NSDataAsset(name: name)?.data,
                  let provider = CGDataProvider(data: data as CFData),
                  let font = CGFont(provider) else { continue }
            CTFontManagerRegisterGraphicsFont(font, nil)
        }
    }
}

// MARK: - Idioma (como tr() de web/lib/i18n.ts)
enum AppLang {
    /// Español si la app corre en español (el idioma del teléfono, entre los que tiene la app).
    static var isSpanish: Bool { (Bundle.main.preferredLocalizations.first ?? "en").hasPrefix("es") }
    static var code: String { isSpanish ? "es" : "en" }
    static var locale: Locale { Locale(identifier: isSpanish ? "es_MX" : "en_US") }
}

/// Texto en el idioma de la app: `tr("Cerca de ti", "Near you")`.
func tr(_ es: String, _ en: String) -> String { AppLang.isSpanish ? es : en }

// MARK: - Botones de la web
/// Botón principal: mango con texto noche (como `.btn` de la web).
struct PrimaryButtonStyle: ButtonStyle {
    var fullWidth = false
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(AppTheme.Font.button())
            .foregroundStyle(AppTheme.Colors.noche)
            .padding(.horizontal, 18)
            .padding(.vertical, 13)
            .frame(maxWidth: fullWidth ? .infinity : nil)
            .background(configuration.isPressed ? AppTheme.Colors.mango2 : AppTheme.Colors.mango)
            .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))
    }
}

/// Botón secundario: borde y texto del mismo color (noche sobre claro, blanco sobre oscuro).
struct SecondaryButtonStyle: ButtonStyle {
    var color: Color = AppTheme.Colors.noche
    var fullWidth = false
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(AppTheme.Font.button())
            .foregroundStyle(color)
            .padding(.horizontal, 18)
            .padding(.vertical, 12)
            .frame(maxWidth: fullWidth ? .infinity : nil)
            .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.md).stroke(color, lineWidth: 1.5))
            .opacity(configuration.isPressed ? 0.7 : 1)
    }
}

// MARK: - Eyebrow
struct EyebrowText: View {
    let text: String
    var color: Color = AppTheme.Colors.tinta
    var body: some View {
        Text(text.uppercased())
            .font(AppTheme.Font.eyebrow())
            .tracking(1.8)
            .foregroundStyle(color)
    }
}

// MARK: - Color from Hex
extension Color {
    init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&int)
        let a, r, g, b: UInt64
        switch hex.count {
        case 3:  (a, r, g, b) = (255, (int >> 8)*17, (int >> 4 & 0xF)*17, (int & 0xF)*17)
        case 6:  (a, r, g, b) = (255, int >> 16, int >> 8 & 0xFF, int & 0xFF)
        case 8:  (a, r, g, b) = (int >> 24, int >> 16 & 0xFF, int >> 8 & 0xFF, int & 0xFF)
        default: (a, r, g, b) = (255, 0, 0, 0)
        }
        self.init(.sRGB,
                  red:     Double(r) / 255,
                  green:   Double(g) / 255,
                  blue:    Double(b) / 255,
                  opacity: Double(a) / 255)
    }
}

// MARK: - Color luminance helper
extension Color {
    /// True cuando el color es claro (luminancia > 0.55): va texto noche encima.
    var isLight: Bool {
        #if canImport(UIKit)
        let uiColor = UIColor(self)
        var r: CGFloat = 0, g: CGFloat = 0, b: CGFloat = 0, a: CGFloat = 0
        uiColor.getRed(&r, green: &g, blue: &b, alpha: &a)
        #elseif canImport(AppKit)
        guard let cgColor = NSColor(self).cgColor.converted(to: CGColorSpace(name: CGColorSpace.sRGB)!, intent: .defaultIntent, options: nil),
              let comps = cgColor.components, comps.count >= 3 else { return false }
        let (r, g, b) = (comps[0], comps[1], comps[2])
        #endif
        let luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b
        return luminance > 0.55
    }
}

// MARK: - Haptic Feedback
#if canImport(UIKit)
import UIKit
enum Haptic {
    static func light()   { UIImpactFeedbackGenerator(style: .light).impactOccurred() }
    static func medium()  { UIImpactFeedbackGenerator(style: .medium).impactOccurred() }
    static func success() { UINotificationFeedbackGenerator().notificationOccurred(.success) }
    static func error()   { UINotificationFeedbackGenerator().notificationOccurred(.error) }
}
#else
enum Haptic {
    static func light()   {}
    static func medium()  {}
    static func success() {}
    static func error()   {}
}
#endif

// MARK: - Cross-platform View modifiers
#if os(iOS) || os(visionOS)
extension View {
    func navTitleMode(_ mode: NavigationBarItem.TitleDisplayMode) -> some View {
        self.navigationBarTitleDisplayMode(mode)
    }
    func inputAutocap(_ style: TextInputAutocapitalization) -> some View {
        self.textInputAutocapitalization(style)
    }
    func iOSKeyboard(_ type: UIKeyboardType) -> some View {
        self.keyboardType(type)
    }
    func navBarHidden(_ hidden: Bool) -> some View {
        self.navigationBarHidden(hidden)
    }
}
#else
/// Fake enums so call sites compile on macOS without scattered #if blocks
enum NavTitleDisplayMode { case large, inline, automatic }
enum AutocapStyle        { case words, never, sentences, characters }
enum KeyboardStyle       { case emailAddress, `default`, numberPad }
extension View {
    func navTitleMode(_ mode: NavTitleDisplayMode) -> some View { self }
    func inputAutocap(_ style: AutocapStyle)       -> some View { self }
    func iOSKeyboard(_ type: KeyboardStyle)        -> some View { self }
    func navBarHidden(_ hidden: Bool)              -> some View { self }
}
#endif
