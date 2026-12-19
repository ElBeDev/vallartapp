import Foundation
import CoreLocation
import SwiftUI

// MARK: - Sitio
// La app y la web son la misma guía: las fotos de respaldo y los botones de reserva salen del sitio.
enum Site {
    static let url = URL(string: "https://puertovallartamagico.com")!
    static let name = "Vallarta Mágico"

    /// Foto editorial de la web (Wikimedia Commons, con crédito en /creditos).
    static func photo(_ key: String) -> String { "\(url.absoluteString)/fotos/\(key).jpg" }

    /// Las fotos de la web, del tamaño que hace falta (las reduce el propio sitio, como en sus páginas). Las
    /// originales miden 1600 px y tardan en las tarjetas chicas. Las demás fotos quedan igual.
    static func sized(_ photo: String, for size: CGSize) -> String {
        let prefix = "\(url.absoluteString)/fotos/"
        guard photo.hasPrefix(prefix), size.width > 0 else { return photo }
        let pixels = max(size.width, size.height * 4 / 3) * 3 * 0.8
        let width = [384, 640, 828, 1080, 1200].first { CGFloat($0) >= pixels } ?? 1920
        return "\(url.absoluteString)/_next/image?url=%2Ffotos%2F\(photo.dropFirst(prefix.count))&w=\(width)&q=75"
    }

    /// Botón de una ficha: pasa por /ir/<slug>/<canal> de la web, que pone el enlace de afiliado con el
    /// ref_code en el sid y cuenta el clic (web/lib/clics.ts). `src=app` distingue los clics de la app.
    static func go(_ slug: String, _ channel: String) -> URL {
        var c = URLComponents(url: url.appendingPathComponent("ir/\(slug)/\(channel)"), resolvingAgainstBaseURL: false)!
        c.queryItems = [URLQueryItem(name: "src", value: "app")] + (AppLang.isSpanish ? [] : [URLQueryItem(name: "lang", value: "en")])
        return c.url!
    }

    /// La misma página en la web (para compartir).
    static func placeURL(_ slug: String) -> URL {
        url.appendingPathComponent(AppLang.isSpanish ? "lugar/\(slug)" : "en/place/\(slug)")
    }
}

// MARK: - ListingCategory
// rawValue = lo que guarda la base (`category`); nombres y fotos como /que-hacer de la web.
enum ListingCategory: String, CaseIterable, Codable, Identifiable {
    case hotels         = "Hotels"
    case restaurants    = "Restaurants"
    case activities     = "Activities"
    case yachts         = "Yacht Rentals"
    case beaches        = "Beaches"
    case bars           = "Bars & Nightlife"
    case spas           = "Spas & Wellness"
    case shopping       = "Shopping"
    case rentals        = "Car & Moto Rental"
    case events         = "Events"

    var id: String { rawValue }

    /// Las que se muestran como categorías (Events es una pestaña aparte).
    static var browsable: [ListingCategory] { allCases.filter { $0 != .events } }

    var name: String {
        switch self {
        case .hotels:      return tr("Hoteles", "Hotels")
        case .restaurants: return tr("Restaurantes", "Restaurants")
        case .activities:  return tr("Tours y actividades", "Tours & activities")
        case .yachts:      return tr("Yates y lanchas", "Yachts & boats")
        case .beaches:     return tr("Playas", "Beaches")
        case .bars:        return tr("Bares y vida nocturna", "Bars & nightlife")
        case .spas:        return tr("Spas y bienestar", "Spas & wellness")
        case .shopping:    return tr("Compras", "Shopping")
        case .rentals:     return tr("Renta de autos y motos", "Car & scooter rentals")
        case .events:      return tr("Eventos", "Events")
        }
    }

    /// Nombre corto para chips y tarjetas chicas.
    var shortName: String {
        switch self {
        case .activities: return tr("Tours", "Tours")
        case .yachts:     return tr("Yates", "Yachts")
        case .bars:       return tr("Bares", "Bars")
        case .spas:       return tr("Spas", "Spas")
        case .rentals:    return tr("Autos", "Rentals")
        default:          return name
        }
    }

    var singular: String {
        switch self {
        case .hotels:      return "Hotel"
        case .restaurants: return tr("Restaurante", "Restaurant")
        case .activities:  return "Tour"
        case .yachts:      return tr("Yate", "Yacht")
        case .beaches:     return tr("Playa", "Beach")
        case .bars:        return "Bar"
        case .spas:        return "Spa"
        case .shopping:    return tr("Tienda", "Shop")
        case .rentals:     return tr("Renta", "Rental")
        case .events:      return tr("Evento", "Event")
        }
    }

    var blurb: String {
        switch self {
        case .hotels:      return tr("Boutique, todo incluido y frente al mar, de Mismaloya a Punta de Mita.", "Boutique, all-inclusive and beachfront, from Mismaloya to Punta de Mita.")
        case .restaurants: return tr("Mariscos, tacos, cocina de autor y mesas con los pies en la arena.", "Seafood, tacos, chef-driven kitchens and tables with your feet in the sand.")
        case .activities:  return tr("Islas Marietas, ballenas, canopy, snorkel, surf y caminatas.", "Marieta Islands, whales, ziplines, snorkeling, surfing and hikes.")
        case .yachts:      return tr("Renta privada para recorrer la bahía, pescar o ver el atardecer.", "Private charters to explore the bay, go fishing or watch the sunset.")
        case .beaches:     return tr("Urbanas, escondidas, de surf y solo en lancha.", "Town beaches, hidden coves, surf breaks and boat-access only.")
        case .bars:        return tr("Azoteas, mezcalerías, antros del malecón y la Zona Romántica.", "Rooftops, mezcal bars, Malecón clubs and the Zona Romántica.")
        case .spas:        return tr("Masajes, temazcal, yoga y retiros frente al mar.", "Massages, temazcal, yoga and beachfront retreats.")
        case .shopping:    return tr("Arte huichol, mercados, galerías y diseño local.", "Huichol art, markets, galleries and local design.")
        case .rentals:     return tr("Para llegar a la sierra y a la Riviera Nayarit a tu ritmo.", "To reach the Sierra and the Riviera Nayarit at your own pace.")
        case .events:      return ""
        }
    }

    /// Foto de la tarjeta (CATEGORY_PHOTO de web/app/[lang]/que-hacer/page.tsx).
    var photoKey: String {
        switch self {
        case .hotels:      return "nuevo-vallarta"
        case .restaurants: return "pescado-zarandeado"
        case .activities:  return "islas-marietas"
        case .yachts:      return "marina-vallarta"
        case .beaches:     return "mismaloya"
        case .bars:        return "malecon-atardecer"
        case .spas:        return "san-pancho"
        case .shopping:    return "sayulita-pueblo"
        case .rentals:     return "rio-ameca"
        case .events:      return "malecon-palmeras"
        }
    }

    var icon: String {
        switch self {
        case .restaurants: return "fork.knife"
        case .bars:        return "wineglass.fill"
        case .hotels:      return "bed.double.fill"
        case .activities:  return "figure.surfing"
        case .yachts:      return "sailboat.fill"
        case .rentals:     return "car.fill"
        case .events:      return "calendar"
        case .beaches:     return "sun.max.fill"
        case .shopping:    return "bag.fill"
        case .spas:        return "leaf.fill"
        }
    }

    /// Plataformas de reserva en el orden de los botones (web/lib/cta.ts). Booking solo en hoteles.
    var bookingPlatforms: [Platform] {
        switch self {
        case .hotels: return [.booking, .expedia, .hotelscom, .vrbo]
        case .activities, .yachts, .spas, .rentals: return [.civitatis, .getyourguide, .viator, .expedia, .discovercars]
        default: return []
        }
    }
}

// MARK: - Platform (listing_links.platform)
enum Platform: String, CaseIterable, Codable {
    case booking, expedia, hotelscom, vrbo, civitatis, getyourguide, viator, discovercars

    var label: String {
        switch self {
        case .booking:      return "Booking.com"
        case .expedia:      return "Expedia"
        case .hotelscom:    return "Hoteles.com"
        case .vrbo:         return "Vrbo"
        case .civitatis:    return "Civitatis"
        case .getyourguide: return "GetYourGuide"
        case .viator:       return "Viator"
        case .discovercars: return "Discover Cars"
        }
    }
}

// MARK: - Neighborhood
// rawValue = lo que guarda la base. Las 12 de siempre y las que agregó la web (data/fichas/LEEME.md).
enum Neighborhood: String, CaseIterable, Codable {
    case centro          = "centro"
    case zonaRomantica   = "zonaRomantica"
    case marina          = "marina"
    case hotelZone       = "hotelZone"
    case nuevaVallarta   = "nuevaVallarta"
    case bucerías        = "bucerías"
    case laCruz          = "laCruz"
    case puntaMita       = "puntaMita"
    case sayulita        = "sayulita"
    case sanPancho       = "sanPancho"
    case yelapa          = "yelapa"
    case mismaloya       = "mismaloya"
    case bocaDeTomatlan  = "bocaDeTomatlan"
    case lasAnimas       = "lasAnimas"
    case quimixto        = "quimixto"
    case majahuitas      = "majahuitas"
    case islasMarietas   = "islasMarietas"
    case loDeMarcos      = "loDeMarcos"
    case guayabitos      = "guayabitos"
    case sanSebastian    = "sanSebastian"
    case mascota         = "mascota"
    case talpa           = "talpa"
    case elTuito         = "elTuito"
    case sierra          = "sierra"

    /// Acepta también las filas viejas con el nombre ("Zona Romántica") o sin acento ("bucerias").
    init(db value: String?) {
        let raw = value ?? ""
        if let exact = Neighborhood(rawValue: raw) { self = exact; return }
        let key = raw.folding(options: [.diacriticInsensitive, .caseInsensitive], locale: nil)
            .filter { $0.isLetter }
        self = Neighborhood.allCases.first { n in
            n.rawValue.folding(options: [.diacriticInsensitive, .caseInsensitive], locale: nil).filter { $0.isLetter } == key
                || n.displayName.folding(options: [.diacriticInsensitive, .caseInsensitive], locale: nil).filter { $0.isLetter } == key
        } ?? .centro
    }

    var displayName: String {
        switch self {
        case .centro:         return tr("Centro", "Downtown")
        case .zonaRomantica:  return "Zona Romántica"
        case .marina:         return "Marina Vallarta"
        case .hotelZone:      return tr("Zona Hotelera", "Hotel Zone")
        case .nuevaVallarta:  return "Nuevo Vallarta"
        case .bucerías:       return "Bucerías"
        case .laCruz:         return "La Cruz de Huanacaxtle"
        case .puntaMita:      return "Punta de Mita"
        case .sayulita:       return "Sayulita"
        case .sanPancho:      return "San Pancho"
        case .yelapa:         return "Yelapa"
        case .mismaloya:      return "Mismaloya"
        case .bocaDeTomatlan: return "Boca de Tomatlán"
        case .lasAnimas:      return "Las Ánimas"
        case .quimixto:       return "Quimixto"
        case .majahuitas:     return "Majahuitas"
        case .islasMarietas:  return tr("Islas Marietas", "Marieta Islands")
        case .loDeMarcos:     return "Lo de Marcos"
        case .guayabitos:     return "Rincón de Guayabitos"
        case .sanSebastian:   return "San Sebastián del Oeste"
        case .mascota:        return "Mascota"
        case .talpa:          return "Talpa de Allende"
        case .elTuito:        return "El Tuito"
        case .sierra:         return tr("Sierra", "Sierra")
        }
    }

    /// Foto del destino en la web (lib/destinations.ts): respaldo de las fichas sin foto propia.
    var photoKey: String {
        switch self {
        case .centro:         return "templo-de-guadalupe"
        case .zonaRomantica:  return "zona-romantica"
        case .marina:         return "marina-vallarta"
        case .hotelZone:      return "bahia-de-banderas"
        case .nuevaVallarta:  return "nuevo-vallarta"
        case .bucerías:       return "bucerias"
        case .laCruz:         return "la-cruz-de-huanacaxtle"
        case .puntaMita:      return "punta-de-mita"
        case .sayulita:       return "sayulita-dron"
        case .sanPancho:      return "san-pancho"
        case .yelapa:         return "yelapa"
        case .mismaloya:      return "mismaloya"
        case .bocaDeTomatlan: return "boca-de-tomatlan"
        case .lasAnimas:      return "las-animas"
        case .quimixto:       return "quimixto"
        case .majahuitas:     return "lancha-majahuitas"
        case .islasMarietas:  return "islas-marietas"
        case .loDeMarcos:     return "lo-de-marcos"
        case .guayabitos:     return "guayabitos"
        case .sanSebastian:   return "san-sebastian-del-oeste"
        case .mascota:        return "mascota"
        case .talpa:          return "talpa-de-allende"
        case .elTuito:        return "el-tuito"
        case .sierra:         return "rio-mascota"
        }
    }

    /// Las zonas que se muestran en los filtros (las que tienen fichas).
    static var filterable: [Neighborhood] { allCases }
}

// MARK: - PriceRange
enum PriceRange: Int, Codable, CaseIterable {
    case free     = 0
    case budget   = 1
    case moderate = 2
    case upscale  = 3
    case luxury   = 4

    var symbol: String {
        switch self {
        case .free:     return tr("Gratis", "Free")
        case .budget:   return "$"
        case .moderate: return "$$"
        case .upscale:  return "$$$"
        case .luxury:   return "$$$$"
        }
    }
}

// MARK: - PhotoCredit (listings.photo_credits)
struct PhotoCredit: Codable, Hashable {
    var url: String
    var author: String?
    var license: String?
    var source: String?
}

// MARK: - Listing
struct Listing: Identifiable, Codable, Hashable {
    let id: UUID
    var slug: String = ""
    var refCode: String?
    var name: String
    var category: ListingCategory
    var neighborhood: Neighborhood
    var address: String
    var latitude: Double
    var longitude: Double
    var hasLocation: Bool = true
    /// Descripción en el idioma de la app (description_es / description_en; si falta, description).
    var description: String
    var photos: [String]
    var photoCredits: [PhotoCredit] = []
    var rating: Double
    var reviewCount: Int
    var priceRange: PriceRange
    var phone: String?
    var website: String?
    var instagram: String?
    var facebook: String?
    var operatorName: String?
    var tags: [String]
    var isPremium: Bool      = false
    var isFeatured: Bool     = false
    var isOpen: Bool         = true
    var openHours: String?
    var isLGBTFriendly: Bool = false
    /// Corroborada en el navegador (plan de fichas): solo estas van a "Recomendados".
    var isVerified: Bool     = false
    /// Página del lugar en cada plataforma (listing_links), sin afiliado: el botón pasa por la web.
    var links: [Platform: String] = [:]

    /// Foto propia o, si no tiene, la de su destino (como la web).
    var heroPhoto: String { photos.first ?? Site.photo(neighborhood.photoKey) }
    var hasOwnPhoto: Bool { !photos.isEmpty }
    var showsRating: Bool { reviewCount > 0 && rating > 0 }

    var coordinate: CLLocationCoordinate2D {
        CLLocationCoordinate2D(latitude: latitude, longitude: longitude)
    }

    static func == (lhs: Listing, rhs: Listing) -> Bool { lhs.id == rhs.id }
    func hash(into hasher: inout Hasher) { hasher.combine(id) }
}

// MARK: - Botones de una ficha (web/lib/cta.ts)
struct ListingAction: Identifiable {
    enum Kind { case booking, contact, secondary }
    let id: String          // canal: booking, viator, whatsapp, web, mapa, instagram, facebook
    let label: String
    let icon: String
    let kind: Kind
    let url: URL
}

extension Listing {
    var actions: [ListingAction] {
        guard !slug.isEmpty else { return [] }
        var out: [ListingAction] = []
        let isHotel = category == .hotels
        for platform in category.bookingPlatforms {
            let has = links[platform] != nil || (isHotel && (platform == .booking || platform == .expedia))
            guard has else { continue }
            let first = !out.contains { $0.kind == .booking }
            let label: String
            if isHotel {
                label = first ? tr("Ver precios en \(platform.label)", "See prices on \(platform.label)") : tr("Comparar en \(platform.label)", "Compare on \(platform.label)")
            } else {
                label = tr("Reservar en \(platform.label)", "Book on \(platform.label)")
            }
            out.append(ListingAction(id: platform.rawValue, label: label, icon: isHotel ? "bed.double.fill" : "ticket.fill", kind: .booking, url: Site.go(slug, platform.rawValue)))
        }
        if phone != nil {
            out.append(ListingAction(id: "whatsapp", label: tr("Escribir por WhatsApp", "Message on WhatsApp"), icon: "message.fill", kind: .contact, url: Site.go(slug, "whatsapp")))
        }
        if website != nil {
            let books = category == .activities || category == .yachts
            out.append(ListingAction(id: "web", label: books ? tr("Reservar en su sitio", "Book on their website") : tr("Sitio web", "Website"), icon: "globe", kind: .contact, url: Site.go(slug, "web")))
        }
        if hasLocation {
            out.append(ListingAction(id: "mapa", label: tr("Cómo llegar", "Directions"), icon: "arrow.triangle.turn.up.right.diamond.fill", kind: .secondary, url: Site.go(slug, "mapa")))
        }
        if instagram != nil {
            out.append(ListingAction(id: "instagram", label: "Instagram", icon: "camera.fill", kind: .secondary, url: Site.go(slug, "instagram")))
        }
        if facebook != nil {
            out.append(ListingAction(id: "facebook", label: "Facebook", icon: "person.2.fill", kind: .secondary, url: Site.go(slug, "facebook")))
        }
        return out
    }
}

// MARK: - Event
struct Event: Identifiable, Codable, Hashable {
    let id: UUID
    var slug: String?
    /// Título, descripción y periodicidad en el idioma de la app (*_es / *_en; si falta, la columna de siempre).
    var title: String
    var description: String
    var neighborhood: Neighborhood
    var address: String
    var latitude: Double
    var longitude: Double
    var startDate: Date
    var endDate: Date
    var isPublic: Bool
    /// nil = no se sabe (no se dice ni gratis ni con boleto).
    var isFree: Bool?
    var ticketPrice: Double?
    var ticketURL: String?
    var photos: [String]
    var tags: [String]
    var organizer: String
    var phone: String?
    var instagram: String?
    var isPremium: Bool      = false
    var isFeatured: Bool     = false
    var isLGBTFriendly: Bool = false
    var isRecurring: Bool    = false
    var recurrenceLabel: String?

    var heroPhoto: String { photos.first ?? Site.photo(neighborhood.photoKey) }

    var formattedDate: String {
        if isRecurring, let label = recurrenceLabel { return label }
        let f = DateFormatter()
        f.locale = AppLang.locale
        f.timeZone = TimeZone(identifier: "America/Mexico_City")
        f.setLocalizedDateFormatFromTemplate(hasTime ? "EEEEdMMMMjmm" : "EEEEdMMMM")
        return f.string(from: startDate)
    }

    /// Los que no traen hora se guardan a medianoche (data/eventos/LEEME.md).
    var hasTime: Bool {
        var cal = Calendar(identifier: .gregorian)
        cal.timeZone = TimeZone(identifier: "America/Mexico_City")!
        let c = cal.dateComponents([.hour, .minute], from: startDate)
        return !(c.hour == 0 && c.minute == 0)
    }

    var dayNumber: String {
        var cal = Calendar(identifier: .gregorian)
        cal.timeZone = TimeZone(identifier: "America/Mexico_City")!
        return String(cal.component(.day, from: startDate))
    }

    var monthShort: String {
        let f = DateFormatter()
        f.locale = AppLang.locale
        f.timeZone = TimeZone(identifier: "America/Mexico_City")
        f.dateFormat = "MMM"
        return f.string(from: startDate).replacingOccurrences(of: ".", with: "").uppercased()
    }

    var monthTitle: String {
        let f = DateFormatter()
        f.locale = AppLang.locale
        f.timeZone = TimeZone(identifier: "America/Mexico_City")
        f.setLocalizedDateFormatFromTemplate("MMMMyyyy")
        let s = f.string(from: startDate)
        return s.prefix(1).uppercased() + s.dropFirst()
    }

    var webURL: URL? {
        guard let slug else { return nil }
        return Site.url.appendingPathComponent(AppLang.isSpanish ? "eventos/\(slug)" : "en/events/\(slug)")
    }

    static func == (lhs: Event, rhs: Event) -> Bool { lhs.id == rhs.id }
    func hash(into hasher: inout Hasher) { hasher.combine(id) }
}

// MARK: - Review
struct Review: Identifiable, Codable {
    let id: UUID
    var listingID: UUID
    var authorName: String
    var authorAvatar: String
    var rating: Double
    var text: String
    var date: Date
    var photos: [String]
    var userID: UUID? = nil

    var formattedDate: String {
        let f = DateFormatter()
        f.locale = AppLang.locale
        f.dateStyle = .medium
        return f.string(from: date)
    }
}

// MARK: - AppUser
struct AppUser: Identifiable, Codable {
    let id: UUID
    var name: String
    var email: String
    var avatar: String
    var isBusinessOwner: Bool
    var savedListingIDs: [UUID]
    var joinedDate: Date
}
