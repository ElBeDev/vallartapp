import SwiftUI
import Combine

// MARK: - SearchView
struct SearchView: View {
    @StateObject private var vm = SearchViewModel()

    var body: some View {
        NavigationStack {
            ZStack {
                AppTheme.Colors.arena.ignoresSafeArea()

                VStack(spacing: 0) {
                    // Search bar
                    searchBar
                        .padding(AppTheme.Spacing.md)

                    // Active filters
                    if vm.hasActiveFilters {
                        activeFiltersBar
                            .padding(.horizontal, AppTheme.Spacing.md)
                            .padding(.bottom, AppTheme.Spacing.sm)
                    }

            // Results
            if vm.query.isEmpty && !vm.hasActiveFilters {
                browseByCategory
            } else if vm.isLoading {
                ScrollView(showsIndicators: false) {
                    LazyVStack(spacing: AppTheme.Spacing.sm) {
                        ForEach(0..<6, id: \.self) { _ in
                            ListingRowSkeleton()
                                .padding(.horizontal, AppTheme.Spacing.md)
                        }
                    }
                    .padding(.top, AppTheme.Spacing.sm)
                }
            } else if vm.results.isEmpty {
                        emptyState
                    } else {
                        resultsList
                    }
                }
            }
            .navigationTitle(tr("Buscar", "Search"))
            .navTitleMode(.large)
            .sheet(isPresented: $vm.showingFilters) {
                FilterSheetView(vm: vm)
            }
        }
    }

    private var searchBar: some View {
        HStack(spacing: AppTheme.Spacing.sm) {
            HStack(spacing: AppTheme.Spacing.sm) {
                Image(systemName: "magnifyingglass")
                    .foregroundStyle(AppTheme.Colors.tinta)
                TextField(tr("Tacos, playas, yates, Sayulita…", "Tacos, beaches, yachts, Sayulita…"), text: $vm.query)
                    .foregroundStyle(AppTheme.Colors.noche)
                    .submitLabel(.search)
                    .font(AppTheme.Font.body())
                if !vm.query.isEmpty {
                    Button { vm.query = "" } label: {
                        Image(systemName: "xmark.circle.fill")
                            .foregroundStyle(AppTheme.Colors.tinta)
                    }
                    .accessibilityLabel(tr("Borrar búsqueda", "Clear search"))
                }
            }
            .padding(14)
            .background(AppTheme.Colors.white)
            .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))
            .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.md).stroke(AppTheme.Colors.linea, lineWidth: 1))

            Button { vm.showingFilters = true } label: {
                Image(systemName: "slider.horizontal.3")
                    .font(.system(size: 18, weight: .medium))
                    .foregroundStyle(AppTheme.Colors.noche)
                    .frame(width: 50, height: 50)
                    .background(vm.hasActiveFilters ? AppTheme.Colors.mango : AppTheme.Colors.white)
                    .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))
                    .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.md).stroke(vm.hasActiveFilters ? AppTheme.Colors.mango : AppTheme.Colors.linea, lineWidth: 1))
            }
            .accessibilityLabel(tr("Filtros", "Filters"))
        }
    }

    private var activeFiltersBar: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: AppTheme.Spacing.xs) {
                if let cat = vm.selectedCategory {
                    ActiveFilterChip(text: cat.shortName) { vm.selectedCategory = nil }
                }
                if let neighborhood = vm.selectedNeighborhood {
                    ActiveFilterChip(text: neighborhood.displayName) { vm.selectedNeighborhood = nil }
                }
                if vm.openNowOnly {
                    ActiveFilterChip(text: tr("Abierto", "Open")) { vm.openNowOnly = false }
                }
                if vm.lgbtFriendlyOnly {
                    ActiveFilterChip(text: "LGBT+") { vm.lgbtFriendlyOnly = false }
                }
                if let price = vm.selectedPriceRange {
                    ActiveFilterChip(text: price.symbol) { vm.selectedPriceRange = nil }
                }
            }
        }
    }

    private var browseByCategory: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: 0) {
                if !vm.recentSearches.isEmpty {
                    VStack(alignment: .leading, spacing: AppTheme.Spacing.sm) {
                        HStack {
                            Text(tr("Recientes", "Recent"))
                                .font(AppTheme.Font.headline())
                                .foregroundStyle(AppTheme.Colors.noche)
                            Spacer()
                            Button(tr("Borrar", "Clear")) { vm.clearRecentSearches() }
                                .font(AppTheme.Font.caption())
                                .foregroundStyle(AppTheme.Colors.tinta)
                        }
                        .padding(.horizontal, AppTheme.Spacing.md)

                        ScrollView(.horizontal, showsIndicators: false) {
                            HStack(spacing: AppTheme.Spacing.xs) {
                                ForEach(vm.recentSearches, id: \.self) { term in
                                    Button { vm.query = term } label: {
                                        Label(term, systemImage: "clock")
                                            .font(AppTheme.Font.label())
                                            .foregroundStyle(AppTheme.Colors.noche)
                                            .padding(.horizontal, AppTheme.Spacing.md)
                                            .padding(.vertical, AppTheme.Spacing.sm)
                                            .background(AppTheme.Colors.white)
                                            .clipShape(Capsule())
                                            .overlay(Capsule().stroke(AppTheme.Colors.linea, lineWidth: 1))
                                    }
                                }
                            }
                            .padding(.horizontal, AppTheme.Spacing.md)
                        }
                    }
                    .padding(.top, AppTheme.Spacing.md)
                    .padding(.bottom, AppTheme.Spacing.md)
                }

                SectionHeaderView(title: tr("Explora por categoría", "Browse by category"), subtitle: tr("Qué hacer", "Things to do"))
                    .padding(.horizontal, AppTheme.Spacing.md)
                    .padding(.top, AppTheme.Spacing.sm)
                LazyVGrid(columns: [GridItem(.flexible(), spacing: 12), GridItem(.flexible(), spacing: 12)],
                          spacing: 12) {
                    ForEach(ListingCategory.browsable) { cat in
                        NavigationLink(destination: CategoryListView(category: cat)) {
                            CategoryGridCard(category: cat, height: 110)
                        }
                        .buttonStyle(.plain)
                    }
                }
                .padding(AppTheme.Spacing.md)
                .padding(.bottom, AppTheme.Spacing.xxl)
            }
        }
    }

    private var resultsList: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: AppTheme.Spacing.sm) {
                Text(String(format: tr("%d resultados", "%d results"), vm.results.count))
                    .font(AppTheme.Font.caption())
                    .foregroundStyle(AppTheme.Colors.tinta)
                    .padding(.horizontal, AppTheme.Spacing.md)

                LazyVStack(spacing: AppTheme.Spacing.sm) {
                    ForEach(vm.results) { listing in
                        NavigationLink(destination: ListingDetailView(listing: listing)) {
                            ListingRowView(listing: listing)
                        }
                        .buttonStyle(.plain)
                        .padding(.horizontal, AppTheme.Spacing.md)
                    }
                }
            }
            .padding(.bottom, AppTheme.Spacing.xxl)
        }
    }

    private var emptyState: some View {
        VStack(spacing: AppTheme.Spacing.md) {
            Image(systemName: "magnifyingglass")
                .font(.system(size: 48))
                .foregroundStyle(AppTheme.Colors.tinta)
            Text(tr("No encontramos nada", "No results found"))
                .font(AppTheme.Font.headline())
                .foregroundStyle(AppTheme.Colors.noche)
            Text(tr("Prueba con otras palabras o quita filtros", "Try different keywords or filters"))
                .font(AppTheme.Font.body())
                .foregroundStyle(AppTheme.Colors.tinta)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
    }
}

// MARK: - SearchViewModel
class SearchViewModel: ObservableObject {
    @Published var query: String = "" { didSet { scheduleSearch() } }
    @Published var selectedCategory: ListingCategory? = nil { didSet { Task { await runSearch() } } }
    @Published var selectedNeighborhood: Neighborhood? = nil { didSet { Task { await runSearch() } } }
    @Published var openNowOnly: Bool = false { didSet { Task { await runSearch() } } }
    @Published var lgbtFriendlyOnly: Bool = false { didSet { Task { await runSearch() } } }
    @Published var selectedPriceRange: PriceRange? = nil { didSet { Task { await runSearch() } } }
    @Published var showingFilters: Bool = false
    @Published var results: [Listing] = []
    @Published var isLoading = false

    private let repo: ListingRepositoryProtocol = SupabaseListingRepository.shared
    private var searchTask: Task<Void, Never>?

    @Published private(set) var recentSearches: [String] = UserDefaults.standard.stringArray(forKey: "recentSearches") ?? []

    var hasActiveFilters: Bool {
        selectedCategory != nil || selectedNeighborhood != nil || openNowOnly || lgbtFriendlyOnly || selectedPriceRange != nil
    }

    // Debounce 0.35s on query changes
    private func scheduleSearch() {
        searchTask?.cancel()
        searchTask = Task {
            try? await Task.sleep(nanoseconds: 350_000_000)
            guard !Task.isCancelled else { return }
            await runSearch()
        }
    }

    @MainActor
    func runSearch() async {
        guard !query.isEmpty || hasActiveFilters else { results = []; return }
        isLoading = true
        do {
            results = try await repo.search(
                query: query,
                category: selectedCategory,
                neighborhood: selectedNeighborhood,
                openOnly: openNowOnly,
                lgbtOnly: lgbtFriendlyOnly,
                priceRange: selectedPriceRange
            )
            if !query.isEmpty { saveRecentSearch(query) }
        } catch {
            results = []
        }
        isLoading = false
    }

    private func saveRecentSearch(_ term: String) {
        let t = term.trimmingCharacters(in: .whitespaces)
        guard t.count >= 2 else { return }
        var list = recentSearches
        list.removeAll { $0.lowercased() == t.lowercased() }
        list.insert(t, at: 0)
        recentSearches = Array(list.prefix(8))
        UserDefaults.standard.set(recentSearches, forKey: "recentSearches")
    }

    func clearRecentSearches() {
        recentSearches = []
        UserDefaults.standard.removeObject(forKey: "recentSearches")
    }
}

// MARK: - FilterSheetView
struct FilterSheetView: View {
    @ObservedObject var vm: SearchViewModel
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            Form {
                Section(tr("Categoría", "Category")) {
                    Picker(tr("Categoría", "Category"), selection: $vm.selectedCategory) {
                        Text(tr("Todas", "All")).tag(Optional<ListingCategory>.none)
                        ForEach(ListingCategory.browsable) { cat in
                            Label(cat.name, systemImage: cat.icon).tag(Optional(cat))
                        }
                    }
                    .pickerStyle(.menu)
                }

                Section(tr("Zona", "Area")) {
                    Picker(tr("Zona", "Area"), selection: $vm.selectedNeighborhood) {
                        Text(tr("Todas", "All")).tag(Optional<Neighborhood>.none)
                        ForEach(Neighborhood.allCases.sorted { $0.displayName < $1.displayName }, id: \.self) { hood in
                            Text(hood.displayName).tag(Optional(hood))
                        }
                    }
                    .pickerStyle(.menu)
                }

                Section(tr("Precio", "Price")) {
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: AppTheme.Spacing.xs) {
                            FilterChip(title: tr("Cualquiera", "Any"), isSelected: vm.selectedPriceRange == nil) {
                                vm.selectedPriceRange = nil
                            }
                            ForEach(PriceRange.allCases, id: \.self) { price in
                                FilterChip(title: price.symbol, isSelected: vm.selectedPriceRange == price) {
                                    vm.selectedPriceRange = vm.selectedPriceRange == price ? nil : price
                                }
                            }
                        }
                    }
                    .listRowInsets(EdgeInsets(top: 8, leading: 16, bottom: 8, trailing: 16))
                    .listRowBackground(Color.clear)
                }

                Section(tr("Opciones", "Options")) {
                    Toggle("LGBT+ friendly", isOn: $vm.lgbtFriendlyOnly)
                        .tint(AppTheme.Colors.selva)
                }

                Section {
                    Button(tr("Quitar todos los filtros", "Clear all filters"), role: .destructive) {
                        vm.selectedCategory = nil
                        vm.selectedNeighborhood = nil
                        vm.openNowOnly = false
                        vm.lgbtFriendlyOnly = false
                        vm.selectedPriceRange = nil
                    }
                }
            }
            .scrollContentBackground(.hidden)
            .background(AppTheme.Colors.arena)
            .navigationTitle(tr("Filtros", "Filters"))
            .navTitleMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button(tr("Aplicar", "Apply")) { dismiss() }
                        .fontWeight(.semibold)
                        .foregroundStyle(AppTheme.Colors.noche)
                }
            }
        }
    }
}
