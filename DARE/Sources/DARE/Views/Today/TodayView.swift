import SwiftUI

struct TodayView: View {
    @Environment(AppState.self) private var state

    var body: some View {
        let theme = state.theme
        let outfit = state.currentOutfit
        let voice  = state.voice
        let items  = outfit.items(from: state.closet)

        ScrollView {
            VStack(alignment: .leading, spacing: 0) {
                // Masthead
                mastheadSection(theme: theme)

                VStack(alignment: .leading, spacing: 24) {
                    // Intro label + badges
                    HStack(spacing: 10) {
                        MonoCap(text: voice.intro, color: theme.accent, size: 10)
                        difficultyBadge(outfit: outfit, theme: theme)
                        Spacer()
                        if state.isSubscriber {
                            MonoCap(text: "SUBSCRIBER EDITION", color: theme.muted, size: 9)
                        }
                    }

                    // The dare headline
                    EditorialHeadline(text: outfit.dare, size: 34, color: theme.ink, lineSpacing: 1.1)

                    // Editor's note
                    editorNote(outfit: outfit, theme: theme)

                    // Flat-lay
                    FlatLayView(
                        items: items,
                        tileSize: 96,
                        onItemTap: { item in
                            state.selectItem(item.id)
                            state.currentTab = .closet
                            state.closetPath.append(item.id)
                        }
                    )
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 8)

                    // Defense notes (marginalia)
                    defenseSection(outfit: outfit, theme: theme)

                    // Status + palette
                    statusSection(outfit: outfit, theme: theme)

                    // CTAs
                    ctaSection(voice: voice, theme: theme)

                    // Progress footer
                    progressFooter(theme: theme)
                }
                .padding(.horizontal, 24)
                .padding(.top, 20)
                .padding(.bottom, 120)
            }
        }
        .background(theme.bg.ignoresSafeArea())
        .sheet(isPresented: Binding(
            get: { state.showVariations },
            set: { state.showVariations = $0 }
        )) {
            VariationsSheet()
                .environment(state)
                .presentationDetents([.medium, .large])
                .presentationDragIndicator(.visible)
        }
    }

    // MARK: - Sub-sections

    private func mastheadSection(theme: AppTheme) -> some View {
        HStack(alignment: .center) {
            WordmarkView(theme: theme, size: 26)
            Spacer()
            MonoCap(text: "\(state.issueNumber) · \(state.todayString)", color: theme.muted, size: 10)
        }
        .padding(.horizontal, 24)
        .padding(.vertical, 16)
        .overlay(alignment: .bottom) {
            Rectangle().fill(theme.rule).frame(height: 0.5)
        }
    }

    private func difficultyBadge(outfit: Outfit, theme: AppTheme) -> some View {
        MonoCap(text: outfit.difficulty.uppercased(), color: theme.muted, size: 9)
            .padding(.horizontal, 8)
            .padding(.vertical, 4)
            .background(theme.rule)
            .clipShape(Capsule())
    }

    private func editorNote(outfit: Outfit, theme: AppTheme) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            MonoCap(text: "EDITOR'S ANSWER", color: theme.faint, size: 9)
            EditorialHeadline(text: outfit.name, size: 20, weight: .medium, color: theme.muted)
            MonoCap(text: "A way to do it from what you own", color: theme.faint, size: 9)
        }
    }

    private func defenseSection(outfit: Outfit, theme: AppTheme) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            ForEach(Array(outfit.defense.enumerated()), id: \.offset) { i, note in
                HStack(alignment: .top, spacing: 10) {
                    MonoCap(text: String(format: "%02d", i + 1), color: theme.faint, size: 9)
                    Text(note)
                        .font(DareFonts.serif(15))
                        .foregroundStyle(theme.muted)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }
        }
        .padding(.vertical, 12)
        .padding(.horizontal, 14)
        .background(theme.card)
        .clipShape(RoundedRectangle(cornerRadius: 6))
    }

    private func statusSection(outfit: Outfit, theme: AppTheme) -> some View {
        HStack(spacing: 16) {
            VStack(alignment: .leading, spacing: 4) {
                MonoCap(
                    text: outfit.firstPairing ? "FIRST PAIRING" : "WORN BEFORE",
                    color: outfit.firstPairing ? theme.accent : theme.muted,
                    size: 9
                )
                Text(outfit.firstPairing
                     ? state.voice.statusFirst
                     : state.voice.statusReturn(3))
                    .font(DareFonts.serif(13))
                    .foregroundStyle(theme.muted)
            }
            Spacer()
            // Palette swatches
            HStack(spacing: 4) {
                ForEach(outfit.palette, id: \.self) { color in
                    Circle()
                        .fill(color)
                        .frame(width: 14, height: 14)
                        .overlay(Circle().strokeBorder(Color.black.opacity(0.08), lineWidth: 0.5))
                }
            }
        }
        .padding(.vertical, 12)
        .overlay(alignment: .top)    { Rectangle().fill(theme.rule).frame(height: 0.5) }
        .overlay(alignment: .bottom) { Rectangle().fill(theme.rule).frame(height: 0.5) }
    }

    private func ctaSection(voice: DareVoice, theme: AppTheme) -> some View {
        VStack(spacing: 12) {
            PillButton(label: voice.accept, variant: .primary, theme: theme) {
                state.acceptDare()
            }
            .frame(maxWidth: .infinity)

            HStack(spacing: 12) {
                PillButton(label: voice.variants, variant: .secondary, theme: theme) {
                    state.showVariations = true
                }
                .frame(maxWidth: .infinity)
            }

            Button {
                state.nextDare()
            } label: {
                MonoCap(text: "↻  \(voice.another)", color: theme.muted, size: 10)
            }
            .buttonStyle(.plain)
            .frame(maxWidth: .infinity)
        }
    }

    private func progressFooter(theme: AppTheme) -> some View {
        HStack {
            MonoCap(
                text: "\(state.stats.firstPairings) OF \(state.stats.firstPairingsGoal) FIRST PAIRINGS · \(state.stats.braveStreak)-DAY STREAK",
                color: theme.faint,
                size: 9
            )
        }
        .padding(.top, 4)
    }
}
