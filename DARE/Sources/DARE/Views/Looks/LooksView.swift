import SwiftUI

struct LooksView: View {
    @Environment(AppState.self) private var state
    @State private var selectedTab: LooksTab = .worn

    enum LooksTab: String, CaseIterable {
        case worn   = "Worn"
        case firsts = "Firsts"
        case issues = "Issues"
    }

    var body: some View {
        let theme = state.theme

        VStack(spacing: 0) {
            // Header
            HStack {
                EditorialHeadline(text: "Lookbook.", size: 26, color: theme.ink)
                Spacer()
            }
            .padding(.horizontal, 22)
            .padding(.top, 16)
            .padding(.bottom, 12)

            // Tab bar
            HStack(spacing: 0) {
                ForEach(LooksTab.allCases, id: \.rawValue) { tab in
                    tabButton(tab, theme: theme)
                }
            }
            .overlay(alignment: .bottom) { Rectangle().fill(theme.rule).frame(height: 0.5) }

            // Content
            ScrollView {
                switch selectedTab {
                case .worn:
                    lookGrid(entries: state.lookbook, showAll: true, theme: theme)
                case .firsts:
                    lookGrid(entries: state.lookbook.filter { $0.firstPairing }, showAll: false, theme: theme)
                case .issues:
                    issuesNewsstand(theme: theme)
                }
            }
        }
        .background(theme.bg.ignoresSafeArea())
    }

    // MARK: - Sub-views

    private func tabButton(_ tab: LooksTab, theme: AppTheme) -> some View {
        let isActive = selectedTab == tab
        return Button {
            withAnimation(.easeInOut(duration: 0.15)) { selectedTab = tab }
        } label: {
            VStack(spacing: 0) {
                MonoCap(text: tab.rawValue.uppercased(),
                        color: isActive ? theme.ink : theme.muted, size: 10)
                    .padding(.vertical, 12)
                Rectangle()
                    .fill(isActive ? theme.accent : Color.clear)
                    .frame(height: 2)
            }
            .frame(maxWidth: .infinity)
        }
        .buttonStyle(.plain)
    }

    private func lookGrid(entries: [LookbookEntry], showAll: Bool, theme: AppTheme) -> some View {
        LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 12), count: 2), spacing: 12) {
            ForEach(entries) { entry in
                if let outfit = state.outfit(id: entry.outfitID) {
                    lookCard(entry: entry, outfit: outfit, theme: theme)
                }
            }
        }
        .padding(.horizontal, 22)
        .padding(.top, 16)
        .padding(.bottom, 120)
    }

    private func lookCard(entry: LookbookEntry, outfit: Outfit, theme: AppTheme) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            // Flat-lay with slight rotation
            ZStack {
                theme.card
                FlatLayView(items: outfit.items(from: state.closet), tileSize: 56, gap: 6)
                    .padding(12)
            }
            .clipShape(RoundedRectangle(cornerRadius: 6))
            .rotationEffect(.degrees(Double.random(in: -0.8...0.8)))
            .shadow(color: Color.black.opacity(0.08), radius: 6, y: 3)

            // Date
            MonoCap(text: entry.date.uppercased(), color: theme.faint, size: 9)

            // Dare text
            Text(outfit.dare)
                .font(DareFonts.serif(13))
                .foregroundStyle(theme.ink)
                .lineLimit(2)

            // Note
            if !entry.note.isEmpty {
                Text(entry.note)
                    .font(DareFonts.sans(11))
                    .foregroundStyle(theme.muted)
                    .lineLimit(2)
            }

            // First pairing badge
            if entry.firstPairing {
                MonoCap(text: "FIRST PAIRING", color: theme.accent, size: 8)
            }
        }
        .padding(.bottom, 4)
    }

    // MARK: - Issues Newsstand

    private func issuesNewsstand(theme: AppTheme) -> some View {
        VStack(spacing: 16) {
            if !state.isSubscriber {
                subscribePromo(theme: theme)
            }

            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 12), count: 2), spacing: 12) {
                ForEach(state.specialIssues) { issue in
                    IssueCoverView(issue: issue)
                }
            }
            .padding(.horizontal, 22)
            .padding(.bottom, 120)
        }
        .padding(.top, 16)
    }

    private func subscribePromo(theme: AppTheme) -> some View {
        VStack(spacing: 10) {
            Text("Every Special Issue, included.")
                .font(DareFonts.serif(18))
                .foregroundStyle(theme.ink)
            MonoCap(text: "$4/MO OR $40/YR · CANCEL ANYTIME", color: theme.muted, size: 9)
            PillButton(label: "SUBSCRIBE", variant: .primary, theme: theme) {
                state.isSubscriber = true
            }
        }
        .padding(20)
        .frame(maxWidth: .infinity)
        .background(theme.card)
        .clipShape(RoundedRectangle(cornerRadius: 8))
        .padding(.horizontal, 22)
    }
}

// MARK: - Issue Cover

struct IssueCoverView: View {
    let issue: SpecialIssue

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            // Top section (3:2 proportion)
            VStack(alignment: .leading, spacing: 6) {
                MonoCap(text: issue.issueNumber, color: issue.coverAccent.opacity(0.7), size: 9)
                Spacer()
                MonoCap(text: issue.coverMono, color: issue.coverAccent, size: 11)
            }
            .padding(14)
            .frame(maxWidth: .infinity, minHeight: 80, alignment: .topLeading)
            .background(issue.coverTone)

            // Bottom section
            VStack(alignment: .leading, spacing: 4) {
                Rectangle().fill(issue.coverAccent.opacity(0.3)).frame(height: 0.5)
                    .padding(.vertical, 6)

                Text(issue.title)
                    .font(DareFonts.serif(14, weight: .medium))
                    .foregroundStyle(Color(hex: "1A1715"))
                    .lineLimit(2)

                Text(issue.subtitle)
                    .font(DareFonts.sans(11))
                    .foregroundStyle(Color(hex: "1A1715").opacity(0.6))
                    .lineLimit(2)

                HStack {
                    MonoCap(text: "\(issue.dares) DARES", color: Color(hex: "1A1715").opacity(0.4), size: 9)
                    Spacer()
                    MonoCap(
                        text: issue.paid ? "OWNED" : issue.price,
                        color: issue.paid ? Color(hex: "7B8266") : Color(hex: "B5503A"),
                        size: 9
                    )
                }
                .padding(.top, 4)
            }
            .padding(12)
            .background(Color(hex: "F8F4EA"))
        }
        .clipShape(RoundedRectangle(cornerRadius: 6))
        .shadow(color: Color.black.opacity(0.08), radius: 6, y: 3)
    }
}
