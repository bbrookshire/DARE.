import SwiftUI

// Root onboarding container — shows welcome, then category steps
struct OnboardingView: View {
    @Environment(AppState.self) private var state
    @State private var mode: OnboardingMode? = nil
    @State private var categoryIndex: Int = 0
    @State private var checkedItems: [String: [CheckedItem]] = [:]   // categoryID → items
    @State private var capturedItems: [String: [CheckedItem]] = [:]   // categoryID → items

    var body: some View {
        if mode == nil {
            OnboardingWelcomeView(onPick: { m in
                withAnimation(.easeInOut(duration: 0.3)) { mode = m }
            }, onSkip: {
                state.finishOnboarding()
            })
            .environment(state)
        } else {
            OnboardingCategoryView(
                categories: checklistCategories,
                categoryIndex: $categoryIndex,
                checkedItems: $checkedItems,
                capturedItems: $capturedItems,
                mode: mode!,
                onFinish: {
                    state.finishOnboarding()
                },
                onBack: {
                    if categoryIndex > 0 {
                        withAnimation { categoryIndex -= 1 }
                    } else {
                        withAnimation { mode = nil }
                    }
                }
            )
            .environment(state)
        }
    }
}

// MARK: - Welcome Screen

struct OnboardingWelcomeView: View {
    @Environment(AppState.self) private var state
    let onPick: (OnboardingMode) -> Void
    let onSkip: () -> Void

    var body: some View {
        let theme = state.theme

        ScrollView {
            VStack(alignment: .leading, spacing: 0) {
                // Wordmark
                HStack {
                    WordmarkView(theme: theme, size: 28)
                    Spacer()
                }
                .padding(.horizontal, 28)
                .padding(.top, 60)
                .padding(.bottom, 32)

                // Headline
                VStack(alignment: .leading, spacing: 8) {
                    MonoCap(text: "GETTING STARTED", color: theme.muted, size: 10)
                    EditorialHeadline(
                        text: "First, tell us what you own.",
                        size: 36, color: theme.ink
                    )
                    Text("You can always add more later — or photograph a piece instead of ticking it.")
                        .font(DareFonts.sans(14))
                        .foregroundStyle(theme.muted)
                        .padding(.top, 4)
                }
                .padding(.horizontal, 28)
                .padding(.bottom, 36)

                // Mode cards
                VStack(spacing: 12) {
                    ForEach(OnboardingMode.allCases, id: \.rawValue) { m in
                        modeCard(m, theme: theme)
                    }
                }
                .padding(.horizontal, 28)

                // Skip
                Button(action: onSkip) {
                    MonoCap(text: "SKIP — I JUST WANT TO LOOK AROUND →", color: theme.faint, size: 9)
                }
                .buttonStyle(.plain)
                .frame(maxWidth: .infinity)
                .padding(.top, 28)
                .padding(.bottom, 40)
            }
        }
        .background(theme.bg.ignoresSafeArea())
    }

    private func modeCard(_ m: OnboardingMode, theme: AppTheme) -> some View {
        let isRecommended = m == .mixed
        return Button { onPick(m) } label: {
            VStack(alignment: .leading, spacing: 10) {
                HStack(alignment: .top) {
                    EditorialHeadline(text: m.title, size: 20, color: theme.ink)
                    Spacer()
                    if isRecommended {
                        MonoCap(text: "RECOMMENDED", color: theme.bg, size: 8)
                            .padding(.horizontal, 8)
                            .padding(.vertical, 4)
                            .background(theme.accent)
                            .clipShape(Capsule())
                    }
                }

                MonoCap(text: m.time, color: theme.accent, size: 9)
                MonoCap(text: m.subtitle, color: theme.muted, size: 9)

                Text(m.detail)
                    .font(DareFonts.sans(12))
                    .foregroundStyle(theme.muted)
                    .lineLimit(3)
            }
            .padding(18)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(isRecommended ? theme.card : theme.bg)
            .clipShape(RoundedRectangle(cornerRadius: 8))
            .overlay(
                RoundedRectangle(cornerRadius: 8)
                    .strokeBorder(isRecommended ? theme.accent.opacity(0.4) : theme.rule, lineWidth: 1)
            )
        }
        .buttonStyle(.plain)
    }
}
