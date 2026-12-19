import Foundation
import Supabase

// MARK: - ListingRepository Protocol
// Swap mock ↔ real by changing which impl the app uses.

protocol ListingRepositoryProtocol {
    func fetchAll() async throws -> [Listing]
    func fetchPage(offset: Int, limit: Int) async throws -> [Listing]
    func fetchFeatured() async throws -> [Listing]
    func fetchTrending(limit: Int) async throws -> [Listing]
    func fetchByCategory(_ category: ListingCategory) async throws -> [Listing]
    func fetchByID(_ id: UUID) async throws -> Listing
    func fetchBySlugs(_ slugs: [String]) async throws -> [Listing]
    func fetchByNeighborhoods(_ zones: [Neighborhood]) async throws -> [Listing]
    func search(query: String, category: ListingCategory?, neighborhood: Neighborhood?, openOnly: Bool, lgbtOnly: Bool, priceRange: PriceRange?) async throws -> [Listing]
    func fetchReviews(for listingID: UUID) async throws -> [Review]
    func fetchReviews(byUserID userID: UUID) async throws -> [Review]
    func submitReview(_ review: ReviewInput) async throws
}

// MARK: - Supabase Row types (snake_case matches DB columns)

struct ListingRow: Codable {
    let id: String
    let slug: String?
    let refCode: String?
    let name: String
    let category: String
    let neighborhood: String?
    let address: String?
    let latitude: Double?
    let longitude: Double?
    let description: String?
    let descriptionEs: String?
    let descriptionEn: String?
    let photos: [String]?
    let photoCredits: [PhotoCredit]?
    let rating: Double?
    let reviewCount: Int?
    let priceRange: Int?
    let phone: String?
    let website: String?
    let instagram: String?
    let facebook: String?
    let operatorName: String?
    let tags: [String]?
    let isPremium: Bool?
    let isFeatured: Bool?
    let isOpen: Bool?
    let openHours: String?
    let isLgbtFriendly: Bool?
    let contentVerified: Bool?
    let listingLinks: [LinkRow]?

    struct LinkRow: Codable { let platform: String; let url: String }

    enum CodingKeys: String, CodingKey {
        case id, slug, name, category, neighborhood, address, latitude, longitude
        case description, photos, rating, phone, website, instagram, facebook, tags
        case refCode         = "ref_code"
        case descriptionEs   = "description_es"
        case descriptionEn   = "description_en"
        case photoCredits    = "photo_credits"
        case reviewCount     = "review_count"
        case priceRange      = "price_range"
        case operatorName    = "operator"
        case isPremium       = "is_premium"
        case isFeatured      = "is_featured"
        case isOpen          = "is_open"
        case openHours       = "open_hours"
        case isLgbtFriendly  = "is_lgbt_friendly"
        case contentVerified = "content_verified"
        case listingLinks    = "listing_links"
    }

    /// Las columnas que lee la app, con los enlaces de cada plataforma (web/lib/data.ts hace lo mismo).
    static let select = "*,listing_links(platform,url)"

    // Convert DB row → app model
    func toListing() -> Listing {
        let es = descriptionEs?.trimmingCharacters(in: .whitespacesAndNewlines)
        let en = descriptionEn?.trimmingCharacters(in: .whitespacesAndNewlines)
        let text = (AppLang.isSpanish ? (es?.isEmpty == false ? es : en) : (en?.isEmpty == false ? en : es)) ?? description ?? ""
        var links: [Platform: String] = [:]
        for l in listingLinks ?? [] { if let p = Platform(rawValue: l.platform) { links[p] = l.url } }
        return Listing(
            id: UUID(uuidString: id) ?? UUID(),
            slug: slug ?? "",
            refCode: refCode,
            name: name.trimmingCharacters(in: .whitespacesAndNewlines),
            category: ListingCategory(rawValue: category) ?? .restaurants,
            neighborhood: Neighborhood(db: neighborhood),
            address: address ?? "",
            latitude: latitude ?? 20.6534,
            longitude: longitude ?? -105.2253,
            hasLocation: latitude != nil && longitude != nil,
            description: text,
            photos: (photos ?? []).filter { $0.hasPrefix("http") },
            photoCredits: photoCredits ?? [],
            rating: rating ?? 0,
            reviewCount: reviewCount ?? 0,
            priceRange: PriceRange(rawValue: priceRange ?? 2) ?? .moderate,
            phone: phone,
            website: website,
            instagram: instagram,
            facebook: facebook,
            operatorName: operatorName,
            tags: tags ?? [],
            isPremium: isPremium ?? false,
            isFeatured: isFeatured ?? false,
            isOpen: isOpen ?? true,
            openHours: openHours,
            isLGBTFriendly: isLgbtFriendly ?? false,
            isVerified: contentVerified ?? false,
            links: links
        )
    }
}

struct ReviewRow: Codable {
    let id: String
    let listingId: String
    let userId: String?
    let authorName: String?
    let rating: Double?
    let text: String?
    let photos: [String]?
    let createdAt: String?

    enum CodingKeys: String, CodingKey {
        case id, rating, text, photos
        case listingId  = "listing_id"
        case userId     = "user_id"
        case authorName = "author_name"
        case createdAt  = "created_at"
    }

    func toReview() -> Review {
        let formatter = ISO8601DateFormatter()
        return Review(
            id: UUID(uuidString: id) ?? UUID(),
            listingID: UUID(uuidString: listingId) ?? UUID(),
            authorName: authorName ?? "Anonymous",
            authorAvatar: "person.circle.fill",
            rating: rating ?? 0,
            text: text ?? "",
            date: formatter.date(from: createdAt ?? "") ?? Date(),
            photos: photos ?? [],
            userID: userId.flatMap(UUID.init(uuidString:))
        )
    }
}

// MARK: - ReviewInput
struct ReviewInput {
    let listingID: UUID
    let userID: UUID
    let authorName: String
    let rating: Double
    let text: String
}

// MARK: - SupabaseListingRepository
class SupabaseListingRepository: ListingRepositoryProtocol {

    static let shared = SupabaseListingRepository()
    private init() {}

    func fetchAll() async throws -> [Listing] {
        let rows: [ListingRow] = try await supabase
            .from("listings")
            .select(ListingRow.select)
            .eq("is_open", value: true)
            .order("is_featured", ascending: false)
            .order("content_verified", ascending: false)
            .order("name", ascending: true)
            .execute()
            .value
        return rows.map { $0.toListing() }
    }

    func fetchPage(offset: Int, limit: Int) async throws -> [Listing] {
        let rows: [ListingRow] = try await supabase
            .from("listings")
            .select(ListingRow.select)
            .eq("is_open", value: true)
            .order("is_featured", ascending: false)
            .order("content_verified", ascending: false)
            .order("name", ascending: true)
            .range(from: offset, to: offset + limit - 1)
            .execute()
            .value
        return rows.map { $0.toListing() }
    }

    func fetchFeatured() async throws -> [Listing] {
        let rows: [ListingRow] = try await supabase
            .from("listings")
            .select(ListingRow.select)
            .eq("is_open", value: true)
            .eq("is_featured", value: true)
            .eq("content_verified", value: true)
            .order("is_premium", ascending: false)
            .order("name", ascending: true)
            .limit(12)
            .execute()
            .value
        return rows.map { $0.toListing() }
    }

    func fetchTrending(limit: Int = 10) async throws -> [Listing] {
        let rows: [ListingRow] = try await supabase
            .from("listings")
            .select(ListingRow.select)
            .eq("is_open", value: true)
            .gte("review_count", value: 1)
            .order("review_count", ascending: false)
            .order("rating", ascending: false)
            .limit(limit)
            .execute()
            .value
        return rows.map { $0.toListing() }
    }

    /// Los lugares que nombra una guía, en el orden pedido. Los cerrados no salen.
    func fetchBySlugs(_ slugs: [String]) async throws -> [Listing] {
        let rows: [ListingRow] = try await supabase
            .from("listings")
            .select(ListingRow.select)
            .eq("is_open", value: true)
            .in("slug", values: slugs)
            .execute()
            .value
        let found = Dictionary(rows.map { $0.toListing() }.map { ($0.slug, $0) }, uniquingKeysWith: { first, _ in first })
        return slugs.compactMap { found[$0] }
    }

    /// Los lugares de un destino, en el mismo orden que la web (premium y destacados primero).
    func fetchByNeighborhoods(_ zones: [Neighborhood]) async throws -> [Listing] {
        let rows: [ListingRow] = try await supabase
            .from("listings")
            .select(ListingRow.select)
            .eq("is_open", value: true)
            .in("neighborhood", values: zones.map(\.rawValue))
            .order("is_premium", ascending: false)
            .order("is_featured", ascending: false)
            .order("content_verified", ascending: false)
            .order("name", ascending: true)
            .execute()
            .value
        return rows.map { $0.toListing() }
    }

    func fetchByCategory(_ category: ListingCategory) async throws -> [Listing] {
        let rows: [ListingRow] = try await supabase
            .from("listings")
            .select(ListingRow.select)
            .eq("is_open", value: true)
            .eq("category", value: category.rawValue)
            .order("is_premium", ascending: false)
            .order("content_verified", ascending: false)
            .order("name", ascending: true)
            .execute()
            .value
        return rows.map { $0.toListing() }
    }

    func fetchByID(_ id: UUID) async throws -> Listing {
        let row: ListingRow = try await supabase
            .from("listings")
            .select(ListingRow.select)
            .eq("is_open", value: true)
            .eq("id", value: id.uuidString)
            .single()
            .execute()
            .value
        return row.toListing()
    }

    func search(
        query: String,
        category: ListingCategory?,
        neighborhood: Neighborhood?,
        openOnly: Bool,
        lgbtOnly: Bool,
        priceRange: PriceRange?
    ) async throws -> [Listing] {
        var builder = supabase
            .from("listings")
            .select(ListingRow.select)
            .eq("is_open", value: true)

        if !query.isEmpty {
            // Case-insensitive partial match across name and description
            let q = query.replacingOccurrences(of: ",", with: " ").replacingOccurrences(of: "(", with: " ").replacingOccurrences(of: ")", with: " ")
            builder = builder.or("name.ilike.%\(q)%,description_es.ilike.%\(q)%,description_en.ilike.%\(q)%")
        }
        if let cat = category {
            builder = builder.eq("category", value: cat.rawValue)
        }
        if let hood = neighborhood {
            builder = builder.eq("neighborhood", value: hood.rawValue)
        }
        if openOnly {
            builder = builder.eq("is_open", value: true)
        }
        if lgbtOnly {
            builder = builder.eq("is_lgbt_friendly", value: true)
        }
        if let price = priceRange {
            builder = builder.eq("price_range", value: price.rawValue)
        }

        let rows: [ListingRow] = try await builder
            .order("is_premium", ascending: false)
            .order("content_verified", ascending: false)
            .order("name", ascending: true)
            .execute()
            .value
        return rows.map { $0.toListing() }
    }

    func fetchReviews(for listingID: UUID) async throws -> [Review] {
        let rows: [ReviewRow] = try await supabase
            .from("reviews")
            .select()
            .eq("listing_id", value: listingID.uuidString)
            .order("created_at", ascending: false)
            .execute()
            .value
        return rows.map { $0.toReview() }
    }

    func fetchReviews(byUserID userID: UUID) async throws -> [Review] {
        let rows: [ReviewRow] = try await supabase
            .from("reviews")
            .select()
            .eq("user_id", value: userID.uuidString)
            .order("created_at", ascending: false)
            .execute()
            .value
        return rows.map { $0.toReview() }
    }

    func submitReview(_ input: ReviewInput) async throws {
        try await supabase
            .from("reviews")
            .insert([
                "listing_id":  input.listingID.uuidString,
                "user_id":     input.userID.uuidString,
                "author_name": input.authorName,
                "rating":      String(input.rating),
                "text":        input.text
            ])
            .execute()

        // Recalculate rating average via RPC (optional — set up in Supabase SQL)
        // try await supabase.rpc("recalculate_rating", params: ["p_listing_id": input.listingID.uuidString]).execute()
    }
}
