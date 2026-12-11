import SwiftUI

// MARK: - OnboardingView
// Solo la primera vez. Fotos de la bahía de la web con el degradado noche y la marca, como la portada.
struct OnboardingView: View {
    let onSignUp: () -> Void
    let onGuest: () -> Void
    @State private var currentPage = 0

    private var pages: [OnboardingPage] {[
        OnboardingPage(
            photo: "vallarta-aerea",
            eyebrow: "Puerto Vallarta · Riviera Nayarit",
            title: Site.name,
            subtitle: tr("La Bahía de Banderas como la vive un local: playas, pueblos, sierra y tacos.", "Banderas Bay the way locals live it: beaches, towns, mountains and tacos.")
        ),
        OnboardingPage(
            photo: "sayulita-dron",
            eyebrow: tr("La guía", "The guide"),
            title: tr("Lugares que sí\nrecomendamos", "Places we\nactually recommend"),
            subtitle: tr("Hoteles, restaurantes, tours, yates, playas y bares de toda la bahía, revisados uno por uno.", "Hotels, restaurants, tours, yachts, beaches and bars all around the bay, checked one by one.")
        ),
        OnboardingPage(
            photo: "malecon-atardecer",
            eyebrow: tr("Tu viaje", "Your trip"),
            title: tr("¿Qué\nesperas?", "What are you\nwaiting for?"),
            subtitle: tr("Crea una cuenta gratis para guardar tus favoritos, escribir reseñas y recibir avisos de lo que pasa esta semana.", "Create a free account to save favorites, write reviews and get alerts about what’s on this week.")
        )
    ]}

    var body: some View {
        ZStack {
            TabView(selection: $currentPage) {
                ForEach(0..<pages.count, id: \.self) { index in
                    OnboardingPageView(page: pages[index])
                        .tag(index)
                }
            }
            .tabViewStyle(.page(indexDisplayMode: .never))
            .ignoresSafeArea()

            VStack(spacing: 0) {
                Spacer()
                HStack(spacing: 8) {
                    ForEach(0..<pages.count, id: \.self) { i in
                        Capsule()
                            .fill(i == currentPage ? AppTheme.Colors.mango : Color.white.opacity(0.5))
                            .frame(width: i == currentPage ? 22 : 8, height: 8)
                            .animation(.spring(duration: 0.3), value: currentPage)
                    }
                }
                .padding(.bottom, AppTheme.Spacing.lg)

                if currentPage == pages.count - 1 {
                    VStack(spacing: 10) {
                        Button(action: onSignUp) {
                            Text(tr("Crear cuenta gratis", "Create a free account")).frame(maxWidth: .infinity)
                        }
                        .buttonStyle(PrimaryButtonStyle(fullWidth: true))
                        Button(action: onGuest) {
                            Text(tr("Explorar sin cuenta", "Browse as a guest")).frame(maxWidth: .infinity)
                        }
                        .buttonStyle(SecondaryButtonStyle(color: .white, fullWidth: true))
                    }
                    .padding(.horizontal, AppTheme.Spacing.lg)
                    .padding(.bottom, AppTheme.Spacing.xxl)
                    .transition(.opacity.combined(with: .move(edge: .bottom)))
                } else {
                    Button {
                        withAnimation { currentPage += 1 }
                    } label: {
                        Label(tr("Siguiente", "Next"), systemImage: "arrow.right")
                            .labelStyle(TrailingIconLabelStyle())
                            .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(PrimaryButtonStyle(fullWidth: true))
                    .padding(.horizontal, AppTheme.Spacing.lg)
                    .padding(.bottom, AppTheme.Spacing.xxl)
                }
            }
            .animation(.easeInOut(duration: 0.25), value: currentPage)
        }
        .preferredColorScheme(.light)
    }
}

// MARK: - OnboardingPage model
private struct OnboardingPage {
    let photo: String
    let eyebrow: String
    let title: String
    let subtitle: String
}

// MARK: - OnboardingPageView
private struct OnboardingPageView: View {
    let page: OnboardingPage

    var body: some View {
        ZStack(alignment: .bottomLeading) {
            AppTheme.Colors.noche.ignoresSafeArea()
            RemoteImage(url: Site.photo(page.photo))
                .ignoresSafeArea()
            LinearGradient(stops: [
                .init(color: AppTheme.Colors.noche.opacity(0.35), location: 0),
                .init(color: AppTheme.Colors.noche.opacity(0.2), location: 0.3),
                .init(color: AppTheme.Colors.noche.opacity(0.92), location: 0.75),
                .init(color: AppTheme.Colors.noche, location: 1),
            ], startPoint: .top, endPoint: .bottom)
            .ignoresSafeArea()

            VStack(alignment: .leading, spacing: 12) {
                EyebrowText(text: page.eyebrow, color: AppTheme.Colors.mango)
                Text(page.title)
                    .font(AppTheme.Font.display(46))
                    .foregroundStyle(.white)
                    .minimumScaleFactor(0.7)
                Text(page.subtitle)
                    .font(AppTheme.Font.body(17))
                    .foregroundStyle(.white.opacity(0.9))
                    .fixedSize(horizontal: false, vertical: true)
            }
            .padding(.horizontal, AppTheme.Spacing.lg)
            .padding(.bottom, 200)
        }
    }
}
