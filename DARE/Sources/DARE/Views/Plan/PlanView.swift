import SwiftUI

struct PlanView: View {
    @Environment(AppState.self) private var state

    var body: some View {
        let theme = state.theme
        let stats  = state.stats

        ScrollView {
            VStack(alignment: .leading, spacing: 0) {
                // Header
                HStack {
                    EditorialHeadline(text: "The plan.", size: 26, color: theme.ink)
                    Spacer()
                }
                .padding(.horizontal, 22)
                .padding(.top, 16)
                .padding(.bottom, 20)
                .overlay(alignment: .bottom) { Rectangle().fill(theme.rule).frame(height: 0.5) }

                VStack(alignment: .leading, spacing: 28) {
                    // Challenge progress
                    challengeCard(stats: stats, theme: theme)

                    // Week view
                    VStack(alignment: .leading, spacing: 12) {
                        MonoCap(text: "THIS WEEK", color: theme.muted, size: 10)
                        VStack(spacing: 0) {
                            ForEach(state.week) { day in
                                weekDayRow(day: day, theme: theme)
                                if day.id != state.week.last?.id {
                                    Rectangle().fill(theme.rule).frame(height: 0.5)
                                        .padding(.leading, 56)
                                }
                            }
                        }
                        .background(theme.card)
                        .clipShape(RoundedRectangle(cornerRadius: 8))
                    }

                    // Stats grid
                    statsGrid(stats: stats, theme: theme)
                }
                .padding(.horizontal, 22)
                .padding(.top, 24)
                .padding(.bottom, 120)
            }
        }
        .background(theme.bg.ignoresSafeArea())
    }

    // MARK: - Challenge Card

    private func challengeCard(stats: UserStats, theme: AppTheme) -> some View {
        VStack(alignment: .leading, spacing: 14) {
            MonoCap(text: "THE CHALLENGE", color: theme.accent, size: 9)
            EditorialHeadline(
                text: "100 first pairings.\nNothing new bought.",
                size: 22,
                color: theme.ink
            )

            // Progress bar
            GeometryReader { geo in
                ZStack(alignment: .leading) {
                    RoundedRectangle(cornerRadius: 2)
                        .fill(theme.rule)
                        .frame(height: 4)
                    RoundedRectangle(cornerRadius: 2)
                        .fill(theme.accent)
                        .frame(width: geo.size.width * CGFloat(stats.progress), height: 4)
                }
            }
            .frame(height: 4)

            HStack {
                MonoCap(
                    text: "\(stats.firstPairings) OF \(stats.firstPairingsGoal) FIRSTS · \(stats.braveStreak)-DAY STREAK",
                    color: theme.muted, size: 9
                )
                Spacer()
                MonoCap(
                    text: "\(Int(stats.progress * 100))%",
                    color: theme.accent, size: 9
                )
            }
        }
        .padding(18)
        .background(theme.card)
        .clipShape(RoundedRectangle(cornerRadius: 8))
    }

    // MARK: - Week Day Row

    private func weekDayRow(day: WeekDay, theme: AppTheme) -> some View {
        HStack(spacing: 12) {
            // Day label + date number
            VStack(alignment: .center, spacing: 2) {
                MonoCap(text: day.weekday, color: theme.faint, size: 8)
                EditorialHeadline(text: day.date, size: 24, color: theme.ink, alignment: .center)
            }
            .frame(width: 44)

            if let outfitID = day.outfitID, let outfit = state.outfit(id: outfitID) {
                // Planned outfit
                HStack(spacing: 10) {
                    FlatLayView(items: outfit.items(from: state.closet), tileSize: 38, gap: 4)
                    VStack(alignment: .leading, spacing: 3) {
                        MonoCap(text: outfit.occasion.uppercased(), color: theme.faint, size: 8)
                        Text(outfit.dare)
                            .font(DareFonts.serif(13))
                            .foregroundStyle(theme.muted)
                            .lineLimit(2)
                    }
                    Spacer()
                }
            } else {
                // Open slot
                HStack {
                    RoundedRectangle(cornerRadius: 4)
                        .strokeBorder(theme.rule, style: StrokeStyle(lineWidth: 1, dash: [4]))
                        .frame(height: 44)
                        .overlay {
                            MonoCap(text: "OPEN — DARE YOURSELF", color: theme.faint, size: 9)
                        }
                }
            }
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 10)
    }

    // MARK: - Stats Grid

    private struct StatCell: Identifiable {
        let id = UUID()
        let label: String
        let value: String
    }

    private func statsGrid(stats: UserStats, theme: AppTheme) -> some View {
        let cells = [
            StatCell(label: "FIRST PAIRINGS", value: "\(stats.firstPairings) / \(stats.firstPairingsGoal)"),
            StatCell(label: "LONGEST STREAK", value: "\(stats.longestStreak) days"),
            StatCell(label: "STILL UNTRIED",  value: "\(stats.combosUntried) combinations"),
            StatCell(label: "NOT SPENT",      value: "$\(Int(stats.unspentYTD)) on new clothes"),
        ]

        return LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 12), count: 2), spacing: 12) {
            ForEach(cells) { cell in
                VStack(alignment: .leading, spacing: 6) {
                    MonoCap(text: cell.label, color: theme.faint, size: 9)
                    EditorialHeadline(text: cell.value, size: 18, color: theme.ink)
                }
                .padding(14)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(theme.card)
                .clipShape(RoundedRectangle(cornerRadius: 6))
            }
        }
    }
}
