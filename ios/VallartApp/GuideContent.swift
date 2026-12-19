import Foundation
import SwiftUI
import UIKit

// El contenido editorial de la web (destinos, guías, rutas, "Planea tu viaje", tours y clima). Lo publica
// puertovallartamagico.com en /contenido/v1/<idioma>.json (web/lib/contenido.ts): se escribe una vez y sale
// en los dos lados. Plan: docs/app-ios/plan-1.2.md.
//
// La app abre con la última copia guardada (o la incluida en Assets, si es la primera vez), pide la nueva y
// la cambia solo si llegó completa. Los campos que no conoce se ignoran.

// MARK: - Modelos
struct GuideContent: Decodable {
    struct Region: Decodable, Identifiable {
        let key: String, name: String, blurb: String
        var id: String { key }
    }
    struct Faq: Decodable, Hashable { let q: String, a: String }
    struct ArticleRef: Decodable, Hashable { let section: String, slug: String }
    struct OutLink: Decodable { let platform: String, kicker: String, label: String, note: String?, cta: String }
    struct Climate: Decodable { let month: String, max: Int, min: Int, rain: String, note: String? }
    struct HotelDestination: Decodable, Hashable { let value: String, label: String }
    struct Photo: Decodable { let url: String, alt: String, author: String, license: String, source: String }

    let version: Int
    let lang: String
    let regions: [Region]
    let topDestinations: [String]
    let featuredGuides: [String]?
    let destinations: [GuideDestination]
    let articles: [GuideArticle]
    let links: [String: OutLink]
    let climate: [Climate]
    let hotelDestinations: [HotelDestination]
    let photos: [String: Photo]

    static func decode(_ data: Data, lang: String) throws -> GuideContent {
        let c = try JSONDecoder().decode(GuideContent.self, from: data)
        guard c.version == 1, c.lang == lang, !c.destinations.isEmpty, !c.articles.isEmpty else { throw URLError(.cannotParseResponse) }
        return c
    }
}

struct GuideDestination: Decodable, Identifiable {
    let slug: String
    let name: String
    let region: String
    let photo: String
    let tagline: String
    let intro: [String]
    let highlights: [String]
    let howToGet: String
    let distance: String
    let idealFor: [String]
    let url: String
    /// Valores de `neighborhood` de la base, en minúsculas y sin acentos.
    let zones: [String]
    let faqs: [GuideContent.Faq]
    let outLinks: [String]
    let expedia: String?
    let hotelSearch: String
    let hotelsNearby: Bool
    let guides: [GuideContent.ArticleRef]
    var id: String { slug }

    var neighborhoods: [Neighborhood] { Neighborhood.allCases.filter { zones.contains($0.zoneKey) } }
}

struct GuideArticle: Decodable, Identifiable {
    struct Place: Decodable, Hashable { let slug: String, name: String, text: String, open: Bool? }
    struct Block: Decodable { let h: String?, p: [String]?, list: [String]?, tip: String?, places: [Place]? }
    struct Stop: Decodable { let name: String, text: String, destination: String?, time: String? }
    struct Link: Decodable, Hashable { let label: String, path: String, url: String }

    let slug: String
    let section: String
    let kind: String?
    let kicker: String
    let title: String
    let description: String
    let photo: String
    let url: String
    let blocks: [Block]
    let stops: [Stop]
    let links: [Link]
    /// Lleva buscador de hoteles. Booking prohíbe salir junto a contenido de alcohol: se respeta siempre.
    let booking: Bool
    let climate: Bool
    let outLinks: [String]
    let relatedTitle: String?
    let relatedPlaces: [String]
    var id: String { "\(section)/\(slug)" }
}

extension Neighborhood {
    /// "zonaRomantica" → "zonaromantica", "bucerías" → "bucerias" (como `zones` en el contenido).
    var zoneKey: String {
        rawValue.folding(options: [.diacriticInsensitive, .caseInsensitive], locale: nil).filter(\.isLetter)
    }
}

// MARK: - GuideStore
@MainActor
final class GuideStore: ObservableObject {
    static let shared = GuideStore()

    @Published private(set) var content: GuideContent?
    private var lastCheck: Date?
    private let lang = AppLang.code

    private init() {
        let saved = (try? Data(contentsOf: Self.fileURL(lang))).flatMap { try? GuideContent.decode($0, lang: lang) }
        content = saved ?? NSDataAsset(name: "guia-\(lang)").flatMap { try? GuideContent.decode($0.data, lang: lang) }
    }

    private nonisolated static func fileURL(_ lang: String) -> URL {
        URL.applicationSupportDirectory.appendingPathComponent("guia-v1-\(lang).json")
    }

    private var remoteURL: URL {
        var base = Site.url
#if DEBUG
        // Pruebas: `-guideBase http://localhost:3001` lee el contenido de otro servidor.
        if let other = UserDefaults.standard.string(forKey: "guideBase").flatMap(URL.init(string:)) { base = other }
#endif
        return base.appendingPathComponent("contenido/v1/\(lang).json")
    }

    /// Pide el contenido nuevo (como mucho cada 10 minutos). Si falla o llega dañado, se queda el que hay.
    func refresh(force: Bool = false) async {
        if !force, let lastCheck, Date().timeIntervalSince(lastCheck) < 600 { return }
        lastCheck = Date()
        let lang = self.lang
        var request = URLRequest(url: remoteURL, cachePolicy: .reloadRevalidatingCacheData, timeoutInterval: 20)
        request.setValue("application/json", forHTTPHeaderField: "Accept")
        do {
            let (data, response) = try await URLSession.shared.data(for: request)
            guard (response as? HTTPURLResponse)?.statusCode == 200 else { throw URLError(.badServerResponse) }
            let fresh = try await Task.detached(priority: .utility) {
                let c = try GuideContent.decode(data, lang: lang)
                let file = Self.fileURL(lang)
                try? FileManager.default.createDirectory(at: file.deletingLastPathComponent(), withIntermediateDirectories: true)
                try? data.write(to: file, options: .atomic)
                return c
            }.value
            content = fresh
        } catch {
            lastCheck = nil
#if DEBUG
            print("[guía] se queda la copia que hay:", error)
#endif
        }
    }

    // MARK: Consultas
    func destination(_ slug: String) -> GuideDestination? { content?.destinations.first { $0.slug == slug } }
    func destination(for zone: Neighborhood) -> GuideDestination? { content?.destinations.first { $0.zones.contains(zone.zoneKey) } }
    func destinations(in region: String) -> [GuideDestination] { content?.destinations.filter { $0.region == region } ?? [] }
    func article(_ section: String, _ slug: String) -> GuideArticle? { content?.articles.first { $0.section == section && $0.slug == slug } }
    func articles(_ section: String, kind: String? = nil) -> [GuideArticle] {
        content?.articles.filter { $0.section == section && (kind == nil || $0.kind == kind) } ?? []
    }
    func regionName(_ key: String) -> String { content?.regions.first { $0.key == key }?.name ?? "" }
    func photoURL(_ key: String) -> String { content?.photos[key]?.url ?? Site.photo(key) }

    var topDestinations: [GuideDestination] { (content?.topDestinations ?? []).compactMap(destination) }
    var featuredGuides: [GuideArticle] { (content?.featuredGuides ?? []).compactMap { article("guias", $0) } }

    /// Destinos y artículos para el buscador: todas las palabras tienen que estar en el título o la descripción.
    func search(_ query: String) -> (destinations: [GuideDestination], articles: [GuideArticle]) {
        let fold = { (s: String) in s.folding(options: [.diacriticInsensitive, .caseInsensitive], locale: nil) }
        let words = fold(query).split(separator: " ").map(String.init)
        guard let content, !words.isEmpty, query.trimmingCharacters(in: .whitespaces).count >= 2 else { return ([], []) }
        let matches = { (text: String) in let t = fold(text); return words.allSatisfy(t.contains) }
        return (content.destinations.filter { matches("\($0.name) \($0.tagline)") },
                content.articles.filter { matches("\($0.title) \($0.kicker) \($0.description)") })
    }
}

// MARK: - Salidas por la web (afiliado + conteo). `src=app-<pantalla>`: web/lib/salida.ts
extension Site {
    private static func outURL(_ path: String, _ items: [URLQueryItem]) -> URL {
        var c = URLComponents(url: url.appendingPathComponent(path), resolvingAgainstBaseURL: false)!
        c.queryItems = items + (AppLang.isSpanish ? [] : [URLQueryItem(name: "lang", value: "en")])
        return c.url!
    }

    /// Tours, traslados, autos y comparadores: /ir/x/<clave>.
    static func out(_ key: String, from screen: String) -> URL {
        outURL("ir/x/\(key)", [URLQueryItem(name: "src", value: "app-\(screen)")])
    }

    /// Buscador de hoteles: /reservar, que arma la búsqueda de Booking.
    static func hotels(_ place: String, checkin: Date, checkout: Date, adults: Int, children: Int, rooms: Int, from screen: String) -> URL {
        let f = DateFormatter()
        f.calendar = Calendar(identifier: .gregorian)
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"
        return outURL("reservar", [
            URLQueryItem(name: "destino", value: place),
            URLQueryItem(name: "llegada", value: f.string(from: checkin)),
            URLQueryItem(name: "salida", value: f.string(from: checkout)),
            URLQueryItem(name: "adultos", value: String(adults)),
            URLQueryItem(name: "ninos", value: String(children)),
            URLQueryItem(name: "cuartos", value: String(rooms)),
            URLQueryItem(name: "src", value: "app-\(screen)"),
        ])
    }
}
