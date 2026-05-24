import SwiftUI

struct BottomNavView: View {
    @Binding var currentTab: AppTab
    let theme: AppTheme
    var onDareTap: () -> Void

    private struct NavItem {
        let tab: AppTab
        let icon: String
        let label: String
    }

    private let leftTabs: [NavItem] = [
        NavItem(tab: .today,  icon: "sparkle",       label: "Today"),
        NavItem(tab: .closet, icon: "square.grid.2x2", label: "Closet"),
    ]
    private let rightTabs: [NavItem] = [
        NavItem(tab: .looks, icon: "book.closed",   label: "Looks"),
        NavItem(tab: .plan,  icon: "calendar",      label: "Plan"),
    ]

    var body: some View {
        VStack(spacing: 0) {
            Divider().overlay(theme.rule)
            HStack(spacing: 0) {
                // Left tabs
                ForEach(leftTabs, id: \.label) { item in
                    navButton(item)
                }

                // Center DARE button
                Button(action: onDareTap) {
                    VStack(spacing: 3) {
                        ZStack {
                            Circle()
                                .fill(theme.ink)
                                .frame(width: 50, height: 50)
                                .shadow(color: theme.ink.opacity(0.25), radius: 8, y: 4)
                            // Inverted wordmark: ink background → bg-colored text
                            HStack(spacing: 0) {
                                Text("DARE")
                                    .font(DareFonts.serif(14, weight: .semibold))
                                    .foregroundStyle(theme.bg)
                                Text(".")
                                    .font(DareFonts.serif(14, weight: .semibold))
                                    .foregroundStyle(theme.accent)
                            }
                        }
                        MonoCap(text: "DARE", color: theme.ink.opacity(0.5), size: 8)
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 8)
                }
                .buttonStyle(.plain)

                // Right tabs
                ForEach(rightTabs, id: \.label) { item in
                    navButton(item)
                }
            }
            .padding(.horizontal, 4)
            .padding(.bottom, 16)
            .background(theme.bg.shadow(.drop(color: Color.black.opacity(0.04), radius: 12, y: -4)))
        }
    }

    @ViewBuilder
    private func navButton(_ item: NavItem) -> some View {
        let isActive = currentTab == item.tab
        Button {
            withAnimation(.easeInOut(duration: 0.15)) { currentTab = item.tab }
        } label: {
            VStack(spacing: 4) {
                Image(systemName: item.icon)
                    .font(.system(size: 20, weight: .light))
                    .foregroundStyle(isActive ? theme.accent : theme.muted)
                MonoCap(text: item.label,
                        color: isActive ? theme.accent : theme.faint,
                        size: 8)
            }
            .frame(maxWidth: .infinity)
            .padding(.vertical, 10)
        }
        .buttonStyle(.plain)
    }
}
