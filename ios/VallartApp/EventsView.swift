import SwiftUI
import Combine

// MARK: - EventsView
// Como /eventos de la web: los de fecha agrupados por mes y después "Cada semana y cada temporada".
struct EventsView: View {
    @StateObject private var vm = EventsViewModel()

    var body: some View {
        NavigationStack {
            ScrollView(showsIndicators: false) {
                VStack(alignment: .leading, spacing: 24) {
                    header
                    filterBar
                    if vm.isLoading {
                        VStack(spacing: 10) { ForEach(0..<5, id: \.self) { _ in EventRowSkeleton() } }
                            .padding(.horizontal, AppTheme.Spacing.md)
                    } else if vm.filteredEvents.isEmpty {
                        EmptyStateView(icon: "calendar.badge.exclamationmark",
                                       title: tr("No hay eventos con este filtro", "No events match this filter"),
                                       message: tr("Prueba con otro o revisa más tarde: el calendario se actualiza cada semana.", "Try another one or check back later: the calendar is updated every week.")) {
                            Button(tr("Ver todos", "See all")) { vm.filter = .all }
                                .buttonStyle(PrimaryButtonStyle())
                        }
                    } else {
                        ForEach(vm.monthGroups, id: \.title) { group in
                            section(title: group.title, subtitle: nil, events: group.events)
                        }
                        if !vm.recurring.isEmpty {
                            section(title: tr("Cada semana y cada temporada", "Every week and every season"),
                                    subtitle: tr("Mercados, recorridos de arte y lo que se repite mientras dura la temporada.", "Markets, art walks and the things that repeat all season long."),
                                    events: vm.recurring)
                        }
                    }
                }
                .padding(.bottom, AppTheme.Spacing.xxl)
            }
            .background(AppTheme.Colors.arena.ignoresSafeArea())
            .refreshable { await vm.applyFilter() }
            .toolbar(.hidden, for: .navigationBar)
        }
    }

    private var header: some View {
        VStack(alignment: .leading, spacing: 6) {
            EyebrowText(text: tr("Eventos", "Events"))
            Text(tr("Qué pasa en la bahía", "What’s on around the bay"))
                .font(AppTheme.Font.display(34))
                .foregroundStyle(AppTheme.Colors.noche)
            Text(tr("Fiestas, conciertos, mercados y festivales de Puerto Vallarta y la Riviera Nayarit.", "Festivals, concerts, markets and celebrations in Puerto Vallarta and the Riviera Nayarit."))
                .font(AppTheme.Font.body(15))
                .foregroundStyle(AppTheme.Colors.tinta)
        }
        .padding(.horizontal, AppTheme.Spacing.md)
        .padding(.top, AppTheme.Spacing.md)
    }

    private var filterBar: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                FilterChip(title: tr("Todos", "All"), isSelected: vm.filter == .all) { vm.filter = .all }
                FilterChip(title: tr("Esta semana", "This week"), icon: "calendar", isSelected: vm.filter == .thisWeek) { vm.filter = .thisWeek }
                FilterChip(title: tr("Gratis", "Free"), isSelected: vm.filter == .free) { vm.filter = .free }
                FilterChip(title: "LGBT+", isSelected: vm.filter == .lgbt) { vm.filter = .lgbt }
            }
            .padding(.horizontal, AppTheme.Spacing.md)
        }
    }

    private func section(title: String, subtitle: String?, events: [Event]) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            Text(title)
                .font(AppTheme.Font.headline(24))
                .foregroundStyle(AppTheme.Colors.noche)
            if let subtitle {
                Text(subtitle)
                    .font(AppTheme.Font.body(14))
                    .foregroundStyle(AppTheme.Colors.tinta)
            }
            VStack(spacing: 10) {
                ForEach(events) { event in
                    NavigationLink(destination: EventDetailView(event: event)) {
                        EventRowView(event: event)
                    }
                    .buttonStyle(.plain)
                }
            }
        }
        .padding(.horizontal, AppTheme.Spacing.md)
    }
}

// MARK: - EventDetailView (como /eventos/<slug>)
struct EventDetailView: View {
    let event: Event
    @Environment(\.dismiss) private var dismiss
    @Environment(\.openURL) private var openURL

    var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: 0) {
                hero
                VStack(alignment: .leading, spacing: AppTheme.Spacing.lg) {
                    factsCard
                    if !event.description.isEmpty {
                        VStack(alignment: .leading, spacing: 8) {
                            SectionHeaderView(title: tr("De qué se trata", "What it’s about"), subtitle: "")
                            Text(event.description)
                                .font(AppTheme.Font.body(17))
                                .foregroundStyle(AppTheme.Colors.noche)
                                .lineSpacing(5)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                    }
                    if !event.tags.isEmpty { FlowTagsView(tags: event.tags) }
                    if let urlStr = event.ticketURL, let url = URL(string: urlStr) {
                        Button { openURL(url) } label: {
                            Label(tr("Comprar boletos", "Buy tickets"), systemImage: "ticket.fill")
                                .frame(maxWidth: .infinity)
                        }
                        .buttonStyle(PrimaryButtonStyle(fullWidth: true))
                    }
                    if let ig = event.instagram, let url = URL(string: "https://instagram.com/\(ig.replacingOccurrences(of: "@", with: ""))") {
                        Button { openURL(url) } label: {
                            Label(tr("Instagram del organizador", "Organizer’s Instagram"), systemImage: "camera.fill")
                                .frame(maxWidth: .infinity)
                        }
                        .buttonStyle(SecondaryButtonStyle(fullWidth: true))
                    }
                }
                .padding(.horizontal, AppTheme.Spacing.md)
                .padding(.top, AppTheme.Spacing.lg)
                .padding(.bottom, AppTheme.Spacing.xxl)
            }
        }
        .background(AppTheme.Colors.arena.ignoresSafeArea())
        .ignoresSafeArea(edges: .top)
        .toolbar(.hidden, for: .navigationBar)
        .overlay(alignment: .top) {
            HStack {
                CircleIconButton(icon: "chevron.left", label: tr("Atrás", "Back")) { dismiss() }
                Spacer()
                if let url = event.webURL {
                    ShareLink(item: url, subject: Text(event.title), message: Text(event.title)) {
                        CircleIcon(icon: "square.and.arrow.up")
                    }
                    .accessibilityLabel(tr("Compartir", "Share"))
                }
            }
            .padding(.horizontal, AppTheme.Spacing.md)
            .padding(.top, 4)
        }
    }

    private var hero: some View {
        ZStack(alignment: .bottomLeading) {
            RemoteImage(url: event.heroPhoto, fallback: Site.photo(event.neighborhood.photoKey))
                .frame(height: 360)
            PhotoScrim()
            VStack(alignment: .leading, spacing: 8) {
                EyebrowText(text: tr("Evento", "Event") + " · " + event.neighborhood.displayName, color: AppTheme.Colors.mango)
                Text(event.title)
                    .font(AppTheme.Font.display(30))
                    .foregroundStyle(.white)
                    .lineLimit(3)
                    .minimumScaleFactor(0.8)
                HStack(spacing: 6) {
                    if event.isFree == true { BadgeView(text: tr("Gratis", "Free"), color: AppTheme.Colors.selva, textColor: .white) }
                    if event.isLGBTFriendly { BadgeView(text: "LGBT+", color: AppTheme.Colors.bugambilia, textColor: .white) }
                }
            }
            .padding(.horizontal, AppTheme.Spacing.md)
            .padding(.bottom, 26)
        }
        .frame(height: 360)
        .clipShape(UnevenRoundedRectangle(bottomLeadingRadius: AppTheme.Radius.hero, bottomTrailingRadius: AppTheme.Radius.hero))
    }

    /// Recuadro de la web: cuándo, dónde, quién organiza y boletos.
    private var factsCard: some View {
        VStack(alignment: .leading, spacing: 12) {
            InfoRow(icon: event.isRecurring ? "repeat" : "calendar", text: event.formattedDate.prefix(1).uppercased() + event.formattedDate.dropFirst())
            let place = [event.address, event.neighborhood.displayName].filter { !$0.isEmpty }.joined(separator: " · ")
            if !place.isEmpty { InfoRow(icon: "mappin.circle.fill", text: place) }
            if !event.organizer.isEmpty { InfoRow(icon: "person.fill", text: event.organizer) }
            if let free = event.isFree {
                InfoRow(icon: "ticket.fill", text: free ? tr("Entrada libre", "Free entry")
                        : event.ticketPrice.map { tr("Desde", "From") + " $\(Int($0)) MXN" } ?? tr("Con boleto", "Ticketed"))
            }
        }
        .padding(AppTheme.Spacing.md)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(AppTheme.Colors.white)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.xl))
        .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.xl).stroke(AppTheme.Colors.linea, lineWidth: 1))
    }
}

// MARK: - EventsViewModel
class EventsViewModel: ObservableObject {
    enum Filter: Equatable { case all, free, thisWeek, lgbt }

    @Published var filter: Filter = .all { didSet { Task { await applyFilter() } } }
    @Published var filteredEvents: [Event] = []
    @Published var isLoading = false

    private let repo: EventRepositoryProtocol = SupabaseEventRepository.shared

    init() { Task { await applyFilter() } }

    /// Los de fecha por mes, en orden.
    var monthGroups: [(title: String, events: [Event])] {
        var out: [(title: String, events: [Event])] = []
        for e in filteredEvents where !e.isRecurring {
            if out.last?.title == e.monthTitle { out[out.count - 1].events.append(e) } else { out.append((e.monthTitle, [e])) }
        }
        return out
    }

    var recurring: [Event] { filteredEvents.filter(\.isRecurring) }

    @MainActor
    func applyFilter() async {
        isLoading = filteredEvents.isEmpty
        do {
            switch filter {
            case .all:      filteredEvents = try await repo.fetchAll()
            case .free:     filteredEvents = try await repo.fetchFiltered(isFree: true, isPublic: nil, isLGBT: nil, withinDays: nil)
            case .thisWeek: filteredEvents = try await repo.fetchFiltered(isFree: nil, isPublic: nil, isLGBT: nil, withinDays: 7)
            case .lgbt:     filteredEvents = try await repo.fetchFiltered(isFree: nil, isPublic: nil, isLGBT: true, withinDays: nil)
            }
        } catch {
            filteredEvents = []
        }
        isLoading = false
    }
}
