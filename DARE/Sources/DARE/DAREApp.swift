import SwiftUI

@main
struct DAREApp: App {
    @State private var appState = AppState()

    var body: some Scene {
        WindowGroup {
            RootView()
                .environment(appState)
                .preferredColorScheme(appState.theme.id == "noir" ? .dark : .light)
        }
    }
}
