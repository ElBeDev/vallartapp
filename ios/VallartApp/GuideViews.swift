import SwiftUI

// Las pantallas de la guía, con el diseño de la web: la pestaña Guía, el destino (/destinos/<slug>) y el
// artículo (/guias, /rutas y /planea). El contenido sale de GuideStore. Plan: docs/app-ios/plan-1.2.md.

// MARK: - Piezas compartidas
/// Encabezado con foto, como PageHero de la web.
struct GuideHero: View {
    let photo: String
    let kicker: String
    let title: String
    let lead: String
    var tags: [String] = []

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            EyebrowText(text: kicker, color: AppTheme.Colors.mango)
            Text(title)
                .font(AppTheme.Font.display(32))
                .foregroundStyle(.white)
                .fixedSize(horizontal: false, vertical: true)
            Text(lead)
                .font(AppTheme.Font.body(16))
                .foregroundStyle(.white.opacity(0.92))
                .fixedSize(horizontal: false, vertical: true)
            if !tags.isEmpty {
                WrapLayout(spacing: 6) {
                    ForEach(tags, id: \.self) { tag in
                        Text(tag)
                            .font(AppTheme.Font.caption(12))
                            .foregroundStyle(.white)
                            .padding(.horizontal, 10)
                            .padding(.vertical, 5)
                            .background(AppTheme.Colors.noche2)
                            .clipShape(Capsule())
                    }
                }
                .padding(.top, 4)
            }
        }
        .padding(.horizontal, AppTheme.Spacing.md)
        .padding(.top, 190)
        .padding(.bottom, 28)
        .frame(maxWidth: .infinity, minHeight: 400, alignment: .bottomLeading)
        .background {
            ZStack {
                RemoteImage(url: photo)
                // El texto puede ser largo: oscuro desde la mitad, para que siempre se lea.
                LinearGradient(stops: [
                    .init(color: AppTheme.Colors.noche.opacity(0.5), location: 0),
                    .init(color: AppTheme.Colors.noche.opacity(0.15), location: 0.22),
                    .init(color: AppTheme.Colors.noche.opacity(0.75), location: 0.5),
                    .init(color: AppTheme.Colors.noche.opacity(0.94), location: 1),
                ], startPoint: .top, endPoint: .bottom)
            }
        }
        .clipShape(UnevenRoundedRectangle(bottomLeadingRadius: AppTheme.Radius.hero, bottomTrailingRadius: AppTheme.Radius.hero))
        .background(GeometryReader { geo in Color.clear.preference(key: HeroBottomKey.self, value: geo.frame(in: .global).maxY) })
    }
}

/// Elementos que pasan al siguiente renglón cuando no caben.
struct WrapLayout: Layout {
    var spacing: CGFloat = 8

    private func rows(_ width: CGFloat, _ subviews: Subviews) -> (frames: [CGRect], height: CGFloat) {
        var frames: [CGRect] = [], x: CGFloat = 0, y: CGFloat = 0, rowHeight: CGFloat = 0
        for view in subviews {
            let size = view.sizeThatFits(ProposedViewSize(width: width, height: nil))
            if x > 0, x + size.width > width { x = 0; y += rowHeight + spacing; rowHeight = 0 }
            frames.append(CGRect(origin: CGPoint(x: x, y: y), size: size))
            x += size.width + spacing
            rowHeight = max(rowHeight, size.height)
        }
        return (frames, y + rowHeight)
    }

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        let width = proposal.width ?? 320
        return CGSize(width: width, height: rows(width, subviews).height)
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        for (view, frame) in zip(subviews, rows(bounds.width, subviews).frames) {
            view.place(at: CGPoint(x: bounds.minX + frame.minX, y: bounds.minY + frame.minY), proposal: ProposedViewSize(frame.size))
        }
    }
}

/// Atrás y compartir, sobre la foto.
struct GuideFloatingBar: View {
    let title: String
    let url: String
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        HStack {
            CircleIconButton(icon: "chevron.left", label: tr("Atrás", "Back")) { dismiss() }
            Spacer()
            if let link = URL(string: url) {
                ShareLink(item: link, subject: Text(title), message: Text(title)) { CircleIcon(icon: "square.and.arrow.up") }
                    .accessibilityLabel(tr("Compartir", "Share"))
            }
        }
        .padding(.horizontal, AppTheme.Spacing.md)
        .padding(.top, 4)
    }
}

extension View {
    /// Tarjeta blanca con borde, como las de la web.
    func guideCard(padding: CGFloat = AppTheme.Spacing.md) -> some View {
        self.padding(padding)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(AppTheme.Colors.white)
            .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.xl))
            .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.xl).stroke(AppTheme.Colors.linea, lineWidth: 1))
    }

    /// Pantalla con encabezado de foto: sin barra del sistema y con los botones flotantes.
    func guideScreen(title: String, url: String) -> some View { modifier(GuideScreen(title: title, url: url)) }
}

/// Dónde termina la foto del encabezado: al pasarla aparece una barra con el título, para que el texto no se
/// encime con la hora ni con los botones.
private struct HeroBottomKey: PreferenceKey {
    static let defaultValue: CGFloat = .infinity
    static func reduce(value: inout CGFloat, nextValue: () -> CGFloat) { value = min(value, nextValue()) }
}

private struct GuideScreen: ViewModifier {
    let title: String
    let url: String
    @State private var pastHero = false

    func body(content: Content) -> some View {
        content
            .debugScroll()
            .background(AppTheme.Colors.arena.ignoresSafeArea())
            .ignoresSafeArea(edges: .top)
            .toolbar(.hidden, for: .navigationBar)
            .onPreferenceChange(HeroBottomKey.self) { bottom in
                let past = bottom < 110
                if past != pastHero { withAnimation(.easeInOut(duration: 0.15)) { pastHero = past } }
            }
            .overlay(alignment: .top) {
                GuideFloatingBar(title: title, url: url)
                    .padding(.bottom, 8)
                    .overlay {
                        Text(title)
                            .font(AppTheme.Font.title(16))
                            .foregroundStyle(AppTheme.Colors.noche)
                            .lineLimit(1)
                            .padding(.horizontal, 68)
                            .padding(.bottom, 4)
                            .opacity(pastHero ? 1 : 0)
                            .accessibilityHidden(true)
                    }
                    .background(alignment: .bottom) {
                        AppTheme.Colors.arena
                            .overlay(alignment: .bottom) { AppTheme.Colors.linea.frame(height: 1) }
                            .ignoresSafeArea(edges: .top)
                            .opacity(pastHero ? 1 : 0)
                    }
            }
    }
}

extension View {
    /// Capturas: `-screenshotScroll 0.5` abre la pantalla a la mitad (0 arriba, 1 abajo).
    @ViewBuilder func debugScroll() -> some View {
#if DEBUG
        if let y = UserDefaults.standard.object(forKey: "screenshotScroll") as? String, let y = Double(y) {
            self.defaultScrollAnchor(UnitPoint(x: 0, y: y))
        } else { self }
#else
        self
#endif
    }
}

struct GuideCarousel<Content: View>: View {
    @ViewBuilder let content: Content
    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(alignment: .top, spacing: 12) { content }
                .padding(.horizontal, AppTheme.Spacing.md)
        }
    }
}

struct DestinationCard: View {
    let destination: GuideDestination
    var kicker: String? = nil
    var height: CGFloat = 240
    @ObservedObject private var store = GuideStore.shared
    var body: some View {
        NavigationLink(destination: DestinationView(destination: destination)) {
            PhotoCard(photo: store.photoURL(destination.photo), title: destination.name, kicker: kicker ?? destination.distance, height: height)
        }
        .buttonStyle(.plain)
    }
}

struct ArticleCard: View {
    let article: GuideArticle
    @ObservedObject private var store = GuideStore.shared
    var body: some View {
        NavigationLink(destination: ArticleView(article: article)) {
            HStack(spacing: AppTheme.Spacing.md) {
                RemoteImage(url: store.photoURL(article.photo))
                    .frame(width: 92, height: 92)
                    .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))
                VStack(alignment: .leading, spacing: 4) {
                    EyebrowText(text: article.kicker)
                    Text(article.title)
                        .font(AppTheme.Font.title(16))
                        .foregroundStyle(AppTheme.Colors.noche)
                        .multilineTextAlignment(.leading)
                        .fixedSize(horizontal: false, vertical: true)
                }
                Spacer(minLength: 0)
            }
            .guideCard(padding: 12)
        }
        .buttonStyle(.plain)
    }
}

/// Tours, traslados y autos de la web (TourLinks.tsx): salen por /ir/x/<clave>, que pone el afiliado.
struct OutLinksSection: View {
    let keys: [String]
    let title: String
    let lead: String
    let screen: String
    @ObservedObject private var store = GuideStore.shared
    @Environment(\.openURL) private var openURL

    var body: some View {
        let links = keys.compactMap { key in store.content?.links[key].map { (key: key, link: $0) } }
        if !links.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                SectionHeaderView(title: title, subtitle: "")
                Text(lead)
                    .font(AppTheme.Font.body(15))
                    .foregroundStyle(AppTheme.Colors.tinta)
                ForEach(links, id: \.key) { item in
                    Button { openURL(Site.out(item.key, from: screen)) } label: {
                        VStack(alignment: .leading, spacing: 5) {
                            EyebrowText(text: item.link.kicker)
                            Text(item.link.label)
                                .font(AppTheme.Font.title(17))
                                .foregroundStyle(AppTheme.Colors.noche)
                                .multilineTextAlignment(.leading)
                            if let note = item.link.note {
                                Text(note)
                                    .font(AppTheme.Font.body(14))
                                    .foregroundStyle(AppTheme.Colors.tinta)
                                    .multilineTextAlignment(.leading)
                            }
                            Label(item.link.cta, systemImage: "arrow.up.right")
                                .labelStyle(TrailingIconLabelStyle())
                                .font(AppTheme.Font.button(14))
                                .foregroundStyle(AppTheme.Colors.noche)
                                .padding(.top, 4)
                        }
                        .guideCard()
                    }
                    .buttonStyle(.plain)
                }
                AffiliateNote()
            }
        }
    }
}

struct AffiliateNote: View {
    var body: some View {
        Text(tr("Enlaces de afiliado: si reservas, recibimos una comisión sin costo extra para ti.", "Affiliate links: if you book, we earn a commission at no extra cost to you."))
            .font(AppTheme.Font.caption(12))
            .foregroundStyle(AppTheme.Colors.tinta)
            .fixedSize(horizontal: false, vertical: true)
    }
}

// MARK: - Buscador de hoteles (BookingWidget.tsx). Booking paga solo si reservan en la misma sesión: va con fechas.
struct HotelSearchCard: View {
    let screen: String
    @State private var place: String
    @State private var checkin: Date
    @State private var checkout: Date
    @State private var adults = 2
    @State private var children = 0
    @State private var rooms = 1
    @Environment(\.dynamicTypeSize) private var largeType
    @ObservedObject private var store = GuideStore.shared
    @Environment(\.openURL) private var openURL

    init(place: String = "Puerto Vallarta", screen: String) {
        self.screen = screen
        _place = State(initialValue: place)
        let start = Calendar.current.date(byAdding: .day, value: 14, to: Calendar.current.startOfDay(for: Date()))!
        _checkin = State(initialValue: start)
        _checkout = State(initialValue: Calendar.current.date(byAdding: .day, value: 3, to: start)!)
    }

    private func next(_ date: Date) -> Date { Calendar.current.date(byAdding: .day, value: 1, to: date)! }

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            // Con letra muy grande no caben lado a lado.
            let row = largeType.isAccessibilitySize ? AnyLayout(VStackLayout(alignment: .leading)) : AnyLayout(HStackLayout())
            row {
                Text(tr("Destino", "Where to"))
                if !largeType.isAccessibilitySize { Spacer() }
                Picker(tr("Destino", "Where to"), selection: $place) {
                    ForEach(store.content?.hotelDestinations ?? [], id: \.value) { Text($0.label).tag($0.value) }
                }
                .pickerStyle(.menu)
                .tint(AppTheme.Colors.noche)
            }
            DatePicker(tr("Llegada", "Check-in"), selection: $checkin, in: Calendar.current.startOfDay(for: Date())..., displayedComponents: .date)
            DatePicker(tr("Salida", "Check-out"), selection: $checkout, in: next(checkin)..., displayedComponents: .date)
            Stepper(tr("Adultos: \(adults)", "Adults: \(adults)"), value: $adults, in: 1...30)
            Stepper(tr("Niños: \(children)", "Children: \(children)"), value: $children, in: 0...10)
            Stepper(tr("Habitaciones: \(rooms)", "Rooms: \(rooms)"), value: $rooms, in: 1...30)
            Button {
                openURL(Site.hotels(place, checkin: checkin, checkout: checkout, adults: adults, children: children, rooms: rooms, from: screen))
            } label: {
                Label(tr("Ver hoteles", "See hotels"), systemImage: "bed.double.fill")
            }
            .buttonStyle(PrimaryButtonStyle(fullWidth: true))
            Text(tr("Precios y disponibilidad en Booking.com. Si reservas, recibimos una comisión sin costo extra para ti.", "Prices and availability on Booking.com. If you book, we earn a commission at no extra cost to you."))
                .font(AppTheme.Font.caption(12))
                .foregroundStyle(AppTheme.Colors.tinta)
                .fixedSize(horizontal: false, vertical: true)
        }
        .font(AppTheme.Font.body(15))
        .foregroundStyle(AppTheme.Colors.noche)
        .guideCard()
        .onChange(of: checkin) { _, date in if checkout <= date { checkout = next(date) } }
    }
}

/// Lugares de la base, en carrusel. No ocupa espacio si no hay (sin internet, por ejemplo).
struct PlacesCarousel: View {
    let title: String
    let listings: [Listing]
    var body: some View {
        if !listings.isEmpty {
            VStack(alignment: .leading, spacing: 12) {
                SectionHeaderView(title: title, subtitle: "").padding(.horizontal, AppTheme.Spacing.md)
                GuideCarousel {
                    ForEach(listings) { listing in
                        NavigationLink(destination: ListingDetailView(listing: listing)) { FeaturedCardView(listing: listing) }
                            .buttonStyle(.plain)
                    }
                }
            }
        }
    }
}

struct PhotoCreditLine: View {
    let key: String
    @ObservedObject private var store = GuideStore.shared
    var body: some View {
        if let p = store.content?.photos[key] {
            Text("\(tr("Foto", "Photo")): \(p.author) · \(p.license)")
                .font(AppTheme.Font.caption(11))
                .foregroundStyle(AppTheme.Colors.tinta)
        }
    }
}

// MARK: - Enlaces internos
/// Una ruta de la web ("/destinos/sayulita") abre su pantalla en la app; lo que no se conoce abre la web.
struct GuidePathLink<Label: View>: View {
    let path: String
    let url: String
    @ViewBuilder let label: Label
    @ObservedObject private var store = GuideStore.shared
    @Environment(\.openURL) private var openURL

    var body: some View {
        let parts = path.split(separator: "/").map(String.init)
        let section = parts.first ?? "", slug = parts.count > 1 ? parts[1] : ""
        if section == "destinos", let d = store.destination(slug) {
            NavigationLink(destination: DestinationView(destination: d)) { label }
        } else if let a = store.article(section, slug) {
            NavigationLink(destination: ArticleView(article: a)) { label }
        } else if section == "que-hacer", let c = ListingCategory(webKey: slug) {
            NavigationLink(destination: CategoryListView(category: c)) { label }
        } else if section == "lugar", !slug.isEmpty {
            NavigationLink(destination: PlaceBySlugView(slug: slug)) { label }
        } else {
            Button { if let u = URL(string: url) { openURL(u) } } label: { label }
        }
    }
}

extension ListingCategory {
    /// Las categorías de /que-hacer/<clave> de la web (web/lib/data.ts).
    init?(webKey: String) {
        let map: [String: ListingCategory] = ["hoteles": .hotels, "restaurantes": .restaurants, "bares": .bars, "tours": .activities, "yates": .yachts, "playas": .beaches, "spas": .spas, "compras": .shopping, "renta-de-autos": .rentals]
        guard let c = map[webKey] else { return nil }
        self = c
    }
}

/// La ficha de un lugar a partir de su slug.
struct PlaceBySlugView: View {
    let slug: String
    @State private var listing: Listing?
    @State private var failed = false

    var body: some View {
        if let listing {
            ListingDetailView(listing: listing)
        } else {
            Group {
                if failed {
                    EmptyStateView(icon: "wifi.exclamationmark", title: tr("No pudimos abrir este lugar", "We couldn’t open this place"),
                                   message: tr("Revisa tu conexión y vuelve a intentar.", "Check your connection and try again.")) {
                        Button(tr("Reintentar", "Try again")) { failed = false }.buttonStyle(PrimaryButtonStyle())
                    }
                } else {
                    ProgressView().tint(AppTheme.Colors.noche)
                        .task {
                            listing = try? await SupabaseListingRepository.shared.fetchBySlugs([slug]).first
                            failed = listing == nil
                        }
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(AppTheme.Colors.arena.ignoresSafeArea())
        }
    }
}

/// El destino completo de una zona; `sierra` no tiene página propia y conserva la lista de lugares.
struct ZoneView: View {
    let zone: Neighborhood
    @ObservedObject private var store = GuideStore.shared
    var body: some View {
        if let d = store.destination(for: zone) { DestinationView(destination: d) } else { PlacesListView(mode: .neighborhood(zone)) }
    }
}

// MARK: - Pestaña Guía
struct GuideHomeView: View {
    @ObservedObject private var store = GuideStore.shared
    @State private var filter = Section.all

    enum Section: String, CaseIterable, Identifiable {
        case all, destinations, guides, routes, plan
        var id: String { rawValue }
        var title: String {
            switch self {
            case .all:          return tr("Todo", "All")
            case .destinations: return tr("Destinos", "Destinations")
            case .guides:       return tr("Guías", "Guides")
            case .routes:       return tr("Rutas", "Routes")
            case .plan:         return tr("Planea", "Plan")
            }
        }
    }
    private func shows(_ s: Section) -> Bool { filter == .all || filter == s }

    var body: some View {
        NavigationStack {
            ScrollView(showsIndicators: false) {
                VStack(alignment: .leading, spacing: 30) {
                    header
                    filterBar
                    if let content = store.content {
                        if shows(.destinations) {
                            ForEach(content.regions) { region in regionSection(region) }
                        }
                        if shows(.guides) {
                            articleSection(tr("Guías", "Guides"), store.articles("guias", kind: "articulo"))
                            articleSection(tr("Según tu viaje", "For your kind of trip"), store.articles("guias", kind: "perfil"))
                        }
                        if shows(.routes) { articleSection(tr("Rutas", "Routes"), store.articles("rutas")) }
                        if shows(.plan) { articleSection(tr("Planea tu viaje", "Plan your trip"), store.articles("planea")) }
                    } else {
                        EmptyStateView(icon: "wifi.exclamationmark", title: tr("No pudimos cargar la guía", "We couldn’t load the guide"), message: "") {
                            Button(tr("Reintentar", "Try again")) { Task { await store.refresh(force: true) } }.buttonStyle(PrimaryButtonStyle())
                        }
                    }
                }
                .padding(.bottom, AppTheme.Spacing.xxl)
            }
            .background(AppTheme.Colors.arena.ignoresSafeArea())
            .refreshable { await store.refresh(force: true) }
            .toolbar(.hidden, for: .navigationBar)
#if DEBUG
            // Capturas: `-screenshotDestination sayulita` y `-screenshotArticle guias/temporada-de-ballenas`.
            .navigationDestination(isPresented: .constant(debugTarget != nil)) { debugTarget }
#endif
        }
        .task { await store.refresh() }
    }

#if DEBUG
    private var debugTarget: AnyView? {
        let args = UserDefaults.standard
        if let d = args.string(forKey: "screenshotDestination").flatMap(store.destination) { return AnyView(DestinationView(destination: d)) }
        let parts = (args.string(forKey: "screenshotArticle") ?? "").split(separator: "/").map(String.init)
        if parts.count == 2, let a = store.article(parts[0], parts[1]) { return AnyView(ArticleView(article: a)) }
        return nil
    }
#endif

    private var header: some View {
        VStack(alignment: .leading, spacing: 6) {
            EyebrowText(text: tr("Guía", "Guide"))
            Text(tr("La bahía, pueblo por pueblo", "The bay, town by town"))
                .font(AppTheme.Font.display(34))
                .foregroundStyle(AppTheme.Colors.noche)
            Text(tr("Destinos, guías y rutas para armar tu viaje. También se leen sin internet.", "Destinations, guides and routes to plan your trip. You can read them offline too."))
                .font(AppTheme.Font.body(15))
                .foregroundStyle(AppTheme.Colors.tinta)
        }
        .padding(.horizontal, AppTheme.Spacing.md)
        .padding(.top, AppTheme.Spacing.md)
    }

    private var filterBar: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                ForEach(Section.allCases) { s in FilterChip(title: s.title, isSelected: filter == s) { filter = s } }
            }
            .padding(.horizontal, AppTheme.Spacing.md)
        }
    }

    private func regionSection(_ region: GuideContent.Region) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            VStack(alignment: .leading, spacing: 4) {
                SectionHeaderView(title: region.name, subtitle: tr("Destinos", "Destinations"))
                Text(region.blurb)
                    .font(AppTheme.Font.body(14))
                    .foregroundStyle(AppTheme.Colors.tinta)
            }
            .padding(.horizontal, AppTheme.Spacing.md)
            GuideCarousel {
                ForEach(store.destinations(in: region.key)) { d in DestinationCard(destination: d).frame(width: 200) }
            }
        }
    }

    private func articleSection(_ title: String, _ articles: [GuideArticle]) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            SectionHeaderView(title: title, subtitle: "")
            VStack(spacing: 10) { ForEach(articles) { ArticleCard(article: $0) } }
        }
        .padding(.horizontal, AppTheme.Spacing.md)
    }
}

// MARK: - Destino (como /destinos/<slug>)
struct DestinationView: View {
    let destination: GuideDestination
    @ObservedObject private var store = GuideStore.shared
    @State private var listings: [Listing] = []
    @State private var events: [Event] = []
    @State private var openFaq: String?
    @Environment(\.openURL) private var openURL

    private var d: GuideDestination { destination }
    private var screen: String { "destino-\(d.slug)" }
    private var byCar: Bool { d.region == "sierra" && d.slug != "san-sebastian-del-oeste" }

    var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: 32) {
                GuideHero(photo: store.photoURL(d.photo), kicker: store.regionName(d.region), title: d.name, lead: d.tagline, tags: d.idealFor)
                VStack(alignment: .leading, spacing: 32) {
                    intro
                    highlights
                    howToGet
                }
                .padding(.horizontal, AppTheme.Spacing.md)

                ForEach(ListingCategory.browsable) { category in
                    PlacesCarousel(title: tr("\(category.name) en \(d.name)", "\(category.name) in \(d.name)"),
                                   listings: Array(listings.filter { $0.category == category }.prefix(8)))
                }
                if listings.count > 8, let zone = d.neighborhoods.first {
                    NavigationLink(destination: PlacesListView(mode: .neighborhood(zone))) {
                        Text(tr("Ver los \(listings.count) lugares", "See all \(listings.count) places"))
                    }
                    .buttonStyle(SecondaryButtonStyle(fullWidth: true))
                    .padding(.horizontal, AppTheme.Spacing.md)
                }

                VStack(alignment: .leading, spacing: 32) {
                    OutLinksSection(keys: d.outLinks,
                                    title: byCar ? tr("Llega a tu ritmo", "Go at your own pace") : tr("Tours a \(d.name)", "Tours to \(d.name)"),
                                    lead: byCar ? tr("A la sierra se llega mejor en auto: compara rentas desde el aeropuerto.", "The mountains are best reached by car: compare rentals from the airport.") : tr("Reserva en línea con operadores de la bahía.", "Book online with operators who work the bay."),
                                    screen: screen)
                    hotels
                    if !events.isEmpty { eventsSection }
                    if !d.faqs.isEmpty { faqs }
                    guides
                }
                .padding(.horizontal, AppTheme.Spacing.md)
                nearby
                PhotoCreditLine(key: d.photo).padding(.horizontal, AppTheme.Spacing.md)
            }
            .padding(.bottom, AppTheme.Spacing.xxl)
        }
        .guideScreen(title: d.name, url: d.url)
        .task {
            guard listings.isEmpty else { return }
            let zones = d.neighborhoods
            async let places = SupabaseListingRepository.shared.fetchByNeighborhoods(zones)
            async let all = SupabaseEventRepository.shared.fetchAll()
            listings = (try? await places) ?? []
            events = Array(((try? await all) ?? []).filter { zones.contains($0.neighborhood) }.prefix(4))
        }
    }

    private var intro: some View {
        VStack(alignment: .leading, spacing: 14) {
            ForEach(d.intro, id: \.self) { GuideText($0) }
        }
    }

    private var highlights: some View {
        VStack(alignment: .leading, spacing: 12) {
            SectionHeaderView(title: tr("Qué hacer", "Things to do"), subtitle: "")
            ForEach(d.highlights, id: \.self) { item in
                HStack(alignment: .firstTextBaseline, spacing: 10) {
                    Image(systemName: "checkmark").font(.system(size: 13, weight: .bold)).foregroundStyle(AppTheme.Colors.selva)
                        .accessibilityHidden(true)
                    GuideText(item, size: 16)
                }
            }
        }
        .guideCard()
    }

    private var howToGet: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(tr("Cómo llegar a \(d.name)", "Getting to \(d.name)"))
                .font(AppTheme.Font.headline(20))
                .foregroundStyle(.white)
            Text(d.howToGet)
                .font(AppTheme.Font.body(15))
                .foregroundStyle(.white.opacity(0.9))
                .lineSpacing(3)
                .fixedSize(horizontal: false, vertical: true)
            Label(d.distance, systemImage: "clock")
                .font(AppTheme.Font.label(14))
                .foregroundStyle(AppTheme.Colors.mango)
        }
        .padding(20)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(AppTheme.Colors.noche)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.xl))
    }

    private var hotels: some View {
        VStack(alignment: .leading, spacing: 12) {
            SectionHeaderView(title: d.hotelsNearby ? tr("Hoteles cerca de \(d.name)", "Hotels near \(d.name)") : tr("Hoteles en \(d.name)", "Hotels in \(d.name)"), subtitle: "")
            HotelSearchCard(place: d.hotelSearch, screen: screen)
            if let key = d.expedia, let link = store.content?.links[key] {
                Button { openURL(Site.out(key, from: screen)) } label: {
                    Label("\(link.label) · Expedia", systemImage: "arrow.up.right").labelStyle(TrailingIconLabelStyle())
                }
                .buttonStyle(SecondaryButtonStyle(fullWidth: true))
            }
        }
    }

    private var eventsSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            SectionHeaderView(title: tr("Eventos en \(d.name)", "Events in \(d.name)"), subtitle: "")
            ForEach(events) { event in
                NavigationLink(destination: EventDetailView(event: event)) { EventRowView(event: event) }.buttonStyle(.plain)
            }
        }
    }

    private var faqs: some View {
        VStack(alignment: .leading, spacing: 12) {
            SectionHeaderView(title: tr("Preguntas frecuentes", "Frequently asked questions"), subtitle: "")
            ForEach(d.faqs, id: \.self) { faq in
                let open = openFaq == faq.q
                VStack(alignment: .leading, spacing: 10) {
                    Button { withAnimation(.easeInOut(duration: 0.2)) { openFaq = open ? nil : faq.q } } label: {
                        HStack(alignment: .top) {
                            Text(faq.q)
                                .font(AppTheme.Font.title(16))
                                .foregroundStyle(AppTheme.Colors.noche)
                                .multilineTextAlignment(.leading)
                            Spacer()
                            Image(systemName: open ? "minus" : "plus").font(.system(size: 14, weight: .bold)).foregroundStyle(AppTheme.Colors.mango2)
                        }
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityHint(open ? tr("Cierra la respuesta", "Closes the answer") : tr("Abre la respuesta", "Opens the answer"))
                    if open { GuideText(faq.a, size: 15, color: AppTheme.Colors.tinta) }
                }
                .guideCard()
            }
        }
    }

    @ViewBuilder private var guides: some View {
        let list = d.guides.compactMap { store.article($0.section, $0.slug) }
        if !list.isEmpty {
            VStack(alignment: .leading, spacing: 12) {
                SectionHeaderView(title: tr("Guías para tu visita", "Guides for your trip"), subtitle: "")
                ForEach(list) { ArticleCard(article: $0) }
            }
        }
    }

    @ViewBuilder private var nearby: some View {
        let list = store.destinations(in: d.region).filter { $0.slug != d.slug }
        if !list.isEmpty {
            VStack(alignment: .leading, spacing: 12) {
                SectionHeaderView(title: tr("Más en \(store.regionName(d.region))", "More in \(store.regionName(d.region))"), subtitle: "")
                    .padding(.horizontal, AppTheme.Spacing.md)
                GuideCarousel { ForEach(list) { DestinationCard(destination: $0, height: 200).frame(width: 180) } }
            }
        }
    }
}

/// Párrafo de la guía.
struct GuideText: View {
    let text: String
    var size: CGFloat
    var color: Color
    init(_ text: String, size: CGFloat = 17, color: Color = AppTheme.Colors.noche) {
        self.text = text; self.size = size; self.color = color
    }
    var body: some View {
        Text(text)
            .font(AppTheme.Font.body(size))
            .foregroundStyle(color)
            .lineSpacing(5)
            .fixedSize(horizontal: false, vertical: true)
            .frame(maxWidth: .infinity, alignment: .leading)
    }
}

// MARK: - Guía, ruta o "Planea" (como ArticleView.tsx)
struct ArticleView: View {
    let article: GuideArticle
    @ObservedObject private var store = GuideStore.shared
    @State private var related: [Listing] = []

    private var a: GuideArticle { article }
    private var screen: String { "\(a.section)-\(a.slug)" }

    var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: 32) {
                GuideHero(photo: store.photoURL(a.photo), kicker: a.kicker, title: a.title, lead: a.description)
                VStack(alignment: .leading, spacing: 28) {
                    ForEach(Array(a.blocks.enumerated()), id: \.offset) { _, block in blockView(block) }
                    if a.climate { climateTable }
                    if !a.stops.isEmpty { stops }
                    if !a.links.isEmpty { links }
                    OutLinksSection(keys: a.outLinks,
                                    title: a.section == "planea" ? tr("Reserva antes de llegar", "Book before you arrive") : tr("Resérvalo con un tour", "Book it as a tour"),
                                    lead: a.section == "planea" ? tr("Traslados y autos que puedes dejar listos desde ahora.", "Transfers and rental cars you can sort out right now.") : tr("Tours con reserva en línea, de operadores que trabajan en la bahía.", "Tours you can book online, run by operators who work the bay."),
                                    screen: screen)
                    if a.booking {
                        VStack(alignment: .leading, spacing: 12) {
                            SectionHeaderView(title: tr("Busca hotel", "Find a hotel"), subtitle: "")
                            HotelSearchCard(screen: screen)
                        }
                    }
                }
                .padding(.horizontal, AppTheme.Spacing.md)
                if let title = a.relatedTitle { PlacesCarousel(title: title, listings: related) }
                PhotoCreditLine(key: a.photo).padding(.horizontal, AppTheme.Spacing.md)
            }
            .padding(.bottom, AppTheme.Spacing.xxl)
        }
        .guideScreen(title: a.title, url: a.url)
        .task {
            guard related.isEmpty, !a.relatedPlaces.isEmpty else { return }
            related = (try? await SupabaseListingRepository.shared.fetchBySlugs(a.relatedPlaces)) ?? []
        }
    }

    private func blockView(_ b: GuideArticle.Block) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            if let h = b.h { SectionHeaderView(title: h, subtitle: "") }
            ForEach(b.p ?? [], id: \.self) { GuideText($0) }
            ForEach(b.list ?? [], id: \.self) { item in
                HStack(alignment: .firstTextBaseline, spacing: 10) {
                    Circle().fill(AppTheme.Colors.mango2).frame(width: 7, height: 7).alignmentGuide(.firstTextBaseline) { $0[.bottom] + 3 }
                        .accessibilityHidden(true)
                    GuideText(item, size: 16)
                }
            }
            ForEach(b.places ?? [], id: \.self) { place in placeRow(place) }
            if let tip = b.tip {
                HStack(alignment: .top, spacing: 12) {
                    Image(systemName: "lightbulb.fill").foregroundStyle(AppTheme.Colors.mango2).accessibilityHidden(true)
                    GuideText(tip, size: 15)
                }
                .padding(AppTheme.Spacing.md)
                .background(AppTheme.Colors.mango.opacity(0.15))
                .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.lg))
            }
        }
    }

    /// Lugar que nombra el texto: abre su ficha si sigue abierto.
    @ViewBuilder private func placeRow(_ place: GuideArticle.Place) -> some View {
        let open = place.open ?? true
        let row = HStack(alignment: .top, spacing: 10) {
            VStack(alignment: .leading, spacing: 4) {
                Text(place.name).font(AppTheme.Font.title(16)).foregroundStyle(AppTheme.Colors.noche)
                GuideText(place.text, size: 15, color: AppTheme.Colors.tinta)
            }
            .multilineTextAlignment(.leading)
            if open { Image(systemName: "chevron.right").font(.system(size: 13, weight: .semibold)).foregroundStyle(AppTheme.Colors.tinta).padding(.top, 4) }
        }
        .guideCard(padding: 14)
        if open {
            NavigationLink(destination: PlaceBySlugView(slug: place.slug)) { row }.buttonStyle(.plain)
        } else {
            row
        }
    }

    private var stops: some View {
        VStack(alignment: .leading, spacing: 20) {
            ForEach(Array(a.stops.enumerated()), id: \.offset) { i, stop in
                HStack(alignment: .top, spacing: 14) {
                    Text("\(i + 1)")
                        .font(AppTheme.Font.title(15))
                        .foregroundStyle(.white)
                        .frame(width: 34, height: 34)
                        .background(AppTheme.Colors.noche)
                        .clipShape(Circle())
                    VStack(alignment: .leading, spacing: 5) {
                        if let time = stop.time { EyebrowText(text: time) }
                        Text(stop.name).font(AppTheme.Font.headline(19)).foregroundStyle(AppTheme.Colors.noche)
                        GuideText(stop.text, size: 16)
                        if let d = stop.destination.flatMap(store.destination) {
                            NavigationLink(destination: DestinationView(destination: d)) {
                                Label(d.name, systemImage: "arrow.right").labelStyle(TrailingIconLabelStyle())
                                    .font(AppTheme.Font.button(14)).foregroundStyle(AppTheme.Colors.noche)
                                    .padding(.vertical, 6)
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
            }
        }
    }

    private var links: some View {
        WrapLayout(spacing: 8) {
            ForEach(a.links, id: \.self) { link in
                GuidePathLink(path: link.path, url: link.url) {
                    Text(link.label)
                        .font(AppTheme.Font.label(14))
                        .foregroundStyle(AppTheme.Colors.noche)
                        .padding(.horizontal, 14)
                        .padding(.vertical, 10)
                        .background(AppTheme.Colors.white)
                        .clipShape(Capsule())
                        .overlay(Capsule().stroke(AppTheme.Colors.linea, lineWidth: 1))
                }
                .buttonStyle(.plain)
            }
        }
    }

    private var climateTable: some View {
        VStack(alignment: .leading, spacing: 0) {
            ForEach(Array((store.content?.climate ?? []).enumerated()), id: \.offset) { i, m in
                if i > 0 { Divider().overlay(AppTheme.Colors.linea) }
                VStack(alignment: .leading, spacing: 3) {
                    HStack {
                        Text(m.month).font(AppTheme.Font.label(15)).foregroundStyle(AppTheme.Colors.noche)
                        Spacer()
                        Text(temperature(m)).font(AppTheme.Font.body(15)).foregroundStyle(AppTheme.Colors.noche)
                    }
                    Text([rain(m.rain), m.note].compactMap { $0 }.joined(separator: " · "))
                        .font(AppTheme.Font.caption(13)).foregroundStyle(AppTheme.Colors.tinta)
                }
                .padding(.vertical, 10)
                .accessibilityElement(children: .combine)
            }
            Text(tr("Mínima y máxima promedio, aproximadas.", "Approximate average lows and highs."))
                .font(AppTheme.Font.caption(12)).foregroundStyle(AppTheme.Colors.tinta).padding(.top, 8)
        }
        .guideCard()
    }

    private func temperature(_ m: GuideContent.Climate) -> String {
        let f = { (c: Int) in Int((Double(c) * 9 / 5 + 32).rounded()) }
        return AppLang.isSpanish ? "\(m.min)–\(m.max) °C" : "\(m.min)–\(m.max) °C (\(f(m.min))–\(f(m.max)) °F)"
    }

    private func rain(_ key: String) -> String? {
        switch key {
        case "nada":  return tr("Sin lluvia", "No rain")
        case "poca":  return tr("Poca lluvia", "Light rain")
        case "media": return tr("Algunas tormentas", "Some storms")
        case "mucha": return tr("Lluvias fuertes", "Heavy rain")
        default:      return nil
        }
    }
}
