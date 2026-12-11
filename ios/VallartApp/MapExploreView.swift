import SwiftUI
import Combine
import MapKit

// MARK: - MapExploreView
// Como /mapa de la web: todos los lugares con coordenadas, filtro por categoría y tarjeta de vista previa.
struct MapExploreView: View {
    @State private var allListings: [Listing] = []
    @State private var isLoadingPins = false
    @State private var selectedCategory: ListingCategory? = nil
    @State private var selectedListing: Listing? = nil
    @State private var cameraPosition: MapCameraPosition = .region(
        MKCoordinateRegion(
            center: CLLocationCoordinate2D(latitude: 20.70, longitude: -105.30),
            span: MKCoordinateSpan(latitudeDelta: 0.42, longitudeDelta: 0.42)
        )
    )

    private let repo: ListingRepositoryProtocol = SupabaseListingRepository.shared

    private var visibleListings: [Listing] {
        let located = allListings.filter(\.hasLocation)
        guard let cat = selectedCategory else { return located }
        return located.filter { $0.category == cat }
    }

    var body: some View {
        NavigationStack {
            ZStack(alignment: .bottom) {
                Map(position: $cameraPosition) {
                    UserAnnotation()
                    ForEach(visibleListings) { listing in
                        Annotation(listing.name, coordinate: listing.coordinate, anchor: .bottom) {
                            MapPinView(listing: listing, isSelected: selectedListing?.id == listing.id)
                                .onTapGesture {
                                    selectedListing = listing
                                    withAnimation {
                                        cameraPosition = .region(MKCoordinateRegion(
                                            center: listing.coordinate,
                                            span: MKCoordinateSpan(latitudeDelta: 0.03, longitudeDelta: 0.03)
                                        ))
                                    }
                                }
                        }
                        .annotationTitles(.hidden)
                    }
                }
                .mapStyle(.standard(pointsOfInterest: .excludingAll))
                .mapControls {
                    MapUserLocationButton()
                    MapCompass()
                }
                .onTapGesture { selectedListing = nil }

                if let listing = selectedListing {
                    NavigationLink(destination: ListingDetailView(listing: listing)) {
                        MapPreviewCard(listing: listing)
                    }
                    .buttonStyle(.plain)
                    .padding(AppTheme.Spacing.md)
                    .transition(.move(edge: .bottom).combined(with: .opacity))
                }
            }
            .safeAreaInset(edge: .top, spacing: 0) { filterBar }
            .toolbar(.hidden, for: .navigationBar)
            .animation(.spring(duration: 0.3), value: selectedListing?.id)
            .task { await loadAllListings() }
        }
    }

    /// Barra de filtros sobre fondo arena (nunca material transparente: se leía mal sobre el mapa).
    private var filterBar: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(alignment: .firstTextBaseline) {
                Text(tr("Mapa de la bahía", "Map of the bay"))
                    .font(AppTheme.Font.headline(22))
                    .foregroundStyle(AppTheme.Colors.noche)
                Spacer()
                if isLoadingPins {
                    ProgressView().tint(AppTheme.Colors.noche)
                } else {
                    Text(String(format: tr("%d lugares", "%d places"), visibleListings.count))
                        .font(AppTheme.Font.caption(13))
                        .foregroundStyle(AppTheme.Colors.tinta)
                }
            }
            .padding(.horizontal, AppTheme.Spacing.md)
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 8) {
                    FilterChip(title: tr("Todo", "All"), isSelected: selectedCategory == nil) {
                        selectedCategory = nil
                        selectedListing = nil
                    }
                    ForEach(ListingCategory.browsable) { cat in
                        FilterChip(title: cat.shortName, icon: cat.icon, isSelected: selectedCategory == cat) {
                            selectedCategory = selectedCategory == cat ? nil : cat
                            selectedListing = nil
                        }
                    }
                }
                .padding(.horizontal, AppTheme.Spacing.md)
            }
        }
        .padding(.vertical, 10)
        .background(AppTheme.Colors.arena)
        .overlay(alignment: .bottom) { Rectangle().fill(AppTheme.Colors.linea).frame(height: 1) }
    }

    private func loadAllListings() async {
        guard allListings.isEmpty else { return }
        isLoadingPins = true
        allListings = (try? await repo.fetchPage(offset: 0, limit: 1000)) ?? []
        isLoadingPins = false
    }
}

// MARK: - MapPinView (ícono blanco sobre el color de la categoría, con borde blanco)
struct MapPinView: View {
    let listing: Listing
    var isSelected = false

    var body: some View {
        Image(systemName: listing.category.icon)
            .font(.system(size: isSelected ? 16 : 12, weight: .bold))
            .foregroundStyle(.white)
            .frame(width: isSelected ? 42 : 30, height: isSelected ? 42 : 30)
            .background(isSelected ? AppTheme.Colors.noche : listing.category.color)
            .clipShape(Circle())
            .overlay(Circle().stroke(.white, lineWidth: 2))
            .shadow(color: .black.opacity(0.25), radius: 3, y: 2)
            .accessibilityLabel(listing.name)
    }
}

// MARK: - MapPreviewCard
struct MapPreviewCard: View {
    let listing: Listing

    var body: some View {
        HStack(spacing: AppTheme.Spacing.md) {
            RemoteImage(url: listing.heroPhoto, fallback: Site.photo(listing.neighborhood.photoKey))
                .frame(width: 84, height: 84)
                .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.md))

            VStack(alignment: .leading, spacing: 4) {
                EyebrowText(text: listing.category.singular)
                Text(listing.name)
                    .font(AppTheme.Font.title(17))
                    .foregroundStyle(AppTheme.Colors.noche)
                    .lineLimit(2)
                PlaceMetaRow(listing: listing)
            }
            Spacer(minLength: 0)
            Image(systemName: "chevron.right")
                .font(.system(size: 14, weight: .semibold))
                .foregroundStyle(AppTheme.Colors.noche)
        }
        .padding(12)
        .background(AppTheme.Colors.white)
        .clipShape(RoundedRectangle(cornerRadius: AppTheme.Radius.xl))
        .overlay(RoundedRectangle(cornerRadius: AppTheme.Radius.xl).stroke(AppTheme.Colors.linea, lineWidth: 1))
        .shadow(color: .black.opacity(0.12), radius: 10, y: 4)
    }
}
