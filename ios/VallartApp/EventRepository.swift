import Foundation
import Supabase

// MARK: - EventRepository Protocol

protocol EventRepositoryProtocol {
    func fetchAll() async throws -> [Event]
    func fetchFeatured() async throws -> [Event]
    func fetchUpcoming(limit: Int) async throws -> [Event]
    func fetchByID(_ id: UUID) async throws -> Event
    func fetchFiltered(isFree: Bool?, isPublic: Bool?, isLGBT: Bool?, withinDays: Int?) async throws -> [Event]
}

// MARK: - Supabase Row

struct EventRow: Codable {
    let id: String
    let slug: String?
    let title: String
    let titleEs: String?
    let titleEn: String?
    let description: String?
    let descriptionEs: String?
    let descriptionEn: String?
    let neighborhood: String?
    let address: String?
    let latitude: Double?
    let longitude: Double?
    let startDate: String?
    let endDate: String?
    let isPublic: Bool?
    let isFree: Bool?
    let ticketPrice: Double?
    let ticketUrl: String?
    let photos: [String]?
    let tags: [String]?
    let organizer: String?
    let phone: String?
    let instagram: String?
    let isPremium: Bool?
    let isFeatured: Bool?
    let isLgbtFriendly: Bool?
    let isRecurring: Bool?
    let recurrenceLabel: String?
    let recurrenceLabelEs: String?
    let recurrenceLabelEn: String?

    enum CodingKeys: String, CodingKey {
        case id, slug, title, description, neighborhood, address
        case latitude, longitude, photos, tags, organizer, phone, instagram
        case titleEs           = "title_es"
        case titleEn           = "title_en"
        case descriptionEs     = "description_es"
        case descriptionEn     = "description_en"
        case startDate         = "start_date"
        case endDate           = "end_date"
        case isPublic          = "is_public"
        case isFree            = "is_free"
        case ticketPrice       = "ticket_price"
        case ticketUrl         = "ticket_url"
        case isPremium         = "is_premium"
        case isFeatured        = "is_featured"
        case isLgbtFriendly    = "is_lgbt_friendly"
        case isRecurring       = "is_recurring"
        case recurrenceLabel   = "recurrence_label"
        case recurrenceLabelEs = "recurrence_label_es"
        case recurrenceLabelEn = "recurrence_label_en"
    }

    /// El texto en el idioma de la app; si falta, el otro idioma; si falta, la columna de siempre.
    private func pick(_ es: String?, _ en: String?, _ base: String?) -> String? {
        let clean = { (s: String?) -> String? in
            guard let t = s?.trimmingCharacters(in: .whitespacesAndNewlines), !t.isEmpty else { return nil }
            return t
        }
        return AppLang.isSpanish ? (clean(es) ?? clean(base) ?? clean(en)) : (clean(en) ?? clean(base) ?? clean(es))
    }

    /// Postgres manda "2026-12-12T00:00:00+00:00" y a veces con fracción de segundo.
    static func date(_ s: String?) -> Date? {
        guard let s else { return nil }
        let f = ISO8601DateFormatter()
        if let d = f.date(from: s) { return d }
        f.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        return f.date(from: s)
    }

    func toEvent() -> Event {
        let start = EventRow.date(startDate) ?? Date()
        return Event(
            id: UUID(uuidString: id) ?? UUID(),
            slug: slug,
            title: pick(titleEs, titleEn, title) ?? title,
            description: pick(descriptionEs, descriptionEn, description) ?? "",
            neighborhood: Neighborhood(db: neighborhood),
            address: address ?? "",
            latitude: latitude ?? 20.6534,
            longitude: longitude ?? -105.2253,
            startDate: start,
            endDate: EventRow.date(endDate) ?? start,
            isPublic: isPublic ?? true,
            isFree: isFree,
            ticketPrice: ticketPrice,
            ticketURL: ticketUrl,
            photos: (photos ?? []).filter { $0.hasPrefix("http") },
            tags: tags ?? [],
            organizer: organizer ?? "",
            phone: phone,
            instagram: instagram,
            isPremium: isPremium ?? false,
            isFeatured: isFeatured ?? false,
            isLGBTFriendly: isLgbtFriendly ?? false,
            isRecurring: isRecurring ?? false,
            recurrenceLabel: (isRecurring ?? false) ? pick(recurrenceLabelEs, recurrenceLabelEn, recurrenceLabel) : nil
        )
    }
}

// MARK: - SupabaseEventRepository

class SupabaseEventRepository: EventRepositoryProtocol {

    static let shared = SupabaseEventRepository()
    private init() {}

    func fetchAll() async throws -> [Event] {
        let rows: [EventRow] = try await supabase
            .from("events")
            .select()
            .eq("is_public", value: true)
            .gte("end_date", value: ISO8601DateFormatter().string(from: Date()))
            .order("start_date", ascending: true)
            .execute()
            .value
        return rows.map { $0.toEvent() }
    }

    func fetchFeatured() async throws -> [Event] {
        let rows: [EventRow] = try await supabase
            .from("events")
            .select()
            .eq("is_public", value: true)
            .eq("is_recurring", value: false)   // "Esta semana" de la portada: los de fecha, no los semanales
            .gte("end_date", value: ISO8601DateFormatter().string(from: Date()))
            .order("is_featured", ascending: false)
            .order("start_date", ascending: true)
            .limit(6)
            .execute()
            .value
        return rows.map { $0.toEvent() }
    }

    func fetchUpcoming(limit: Int = 10) async throws -> [Event] {
        let rows: [EventRow] = try await supabase
            .from("events")
            .select()
            .eq("is_public", value: true)
            .gte("end_date", value: ISO8601DateFormatter().string(from: Date()))
            .order("start_date", ascending: true)
            .limit(limit)
            .execute()
            .value
        return rows.map { $0.toEvent() }
    }

    func fetchByID(_ id: UUID) async throws -> Event {
        let row: EventRow = try await supabase
            .from("events")
            .select()
            .eq("id", value: id.uuidString)
            .single()
            .execute()
            .value
        return row.toEvent()
    }

    func fetchFiltered(
        isFree: Bool? = nil,
        isPublic: Bool? = nil,
        isLGBT: Bool? = nil,
        withinDays: Int? = nil
    ) async throws -> [Event] {
        var builder = supabase
            .from("events")
            .select()
            .eq("is_public", value: true)
            .gte("end_date", value: ISO8601DateFormatter().string(from: Date()))

        if let free = isFree    { builder = builder.eq("is_free",         value: free) }
        if let pub  = isPublic  { builder = builder.eq("is_public",       value: pub)  }
        if let lgbt = isLGBT    { builder = builder.eq("is_lgbt_friendly", value: lgbt) }
        if let days = withinDays {
            let cutoff = Calendar.current.date(byAdding: .day, value: days, to: Date())!
            builder = builder.lte("start_date", value: ISO8601DateFormatter().string(from: cutoff))
        }

        let rows: [EventRow] = try await builder
            .order("start_date", ascending: true)
            .execute()
            .value
        return rows.map { $0.toEvent() }
    }
}
