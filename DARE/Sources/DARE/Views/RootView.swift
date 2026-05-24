import SwiftUI

struct RootView: View {
    @Environment(AppState.self) private var state
    @State private var showAddItem = false

    var body: some View {
        if state.isOnboarding {
            OnboardingView()
                .environment(state)
                .transition(.opacity)
        } else {
            mainApp
        }
    }

    private var mainApp: some View {
        let theme = state.theme

        return ZStack(alignment: .bottom) {
            // Tab content
            Group {
                switch state.currentTab {
                case .today:
                    TodayView()
                        .environment(state)
                case .closet:
                    ClosetView()
                        .environment(state)
                case .looks:
                    LooksView()
                        .environment(state)
                case .plan:
                    PlanView()
                        .environment(state)
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)

            // Bottom nav
            BottomNavView(
                currentTab: Binding(
                    get: { state.currentTab },
                    set: { state.currentTab = $0 }
                ),
                theme: theme,
                onDareTap: {
                    state.currentTab = .today
                    state.nextDare()
                }
            )
        }
        .background(theme.bg.ignoresSafeArea())
        .sheet(isPresented: $showAddItem) {
            AddItemView()
                .environment(state)
        }
    }
}
