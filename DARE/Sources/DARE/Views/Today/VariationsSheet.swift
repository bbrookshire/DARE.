import SwiftUI

struct VariationsSheet: View {
    @Environment(AppState.self) private var state
    @Environment(\.dismiss) private var dismiss

    private let letters = ["A", "B", "C"]

    var body: some View {
        let theme = state.theme
        let variations = state.currentVariations

        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 0) {
                    // Header
                    VStack(alignment: .leading, spacing: 6) {
                        MonoCap(text: "THREE WAYS TO MEET THIS DARE", color: theme.accent, size: 10)
                        EditorialHeadline(text: state.currentOutfit.dare, size: 20, color: theme.ink)
                    }
                    .padding(.horizontal, 24)
                    .padding(.top, 28)
                    .padding(.bottom, 20)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .overlay(alignment: .bottom) {
                        Rectangle().fill(theme.rule).frame(height: 0.5)
                    }

                    if variations.isEmpty {
                        Text("No variations for this dare yet.")
                            .font(DareFonts.serif(16))
                            .foregroundStyle(theme.muted)
                            .padding(24)
                    } else {
                        VStack(spacing: 0) {
                            ForEach(Array(variations.enumerated()), id: \.element.id) { i, v in
                                variationRow(v, letter: letters[safe: i] ?? "—", theme: theme)
                                Rectangle().fill(theme.rule).frame(height: 0.5)
                            }
                        }
                    }

                    Spacer(minLength: 40)
                }
            }
            .background(theme.bg.ignoresSafeArea())
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Done") { dismiss() }
                        .font(DareFonts.mono(11))
                        .foregroundStyle(theme.ink)
                }
            }
        }
    }

    private func variationRow(_ v: OutfitVariation, letter: String, theme: AppTheme) -> some View {
        Button {
            dismiss()
        } label: {
            HStack(spacing: 14) {
                // Letter indicator
                EditorialHeadline(text: letter, size: 28, color: theme.accent)
                    .frame(width: 28)

                // Item tiles row
                HStack(spacing: 6) {
                    ForEach(v.items(from: state.closet)) { item in
                        ItemTile(item: item, size: 54)
                    }
                }

                Spacer()

                // Name + note
                VStack(alignment: .trailing, spacing: 4) {
                    EditorialHeadline(text: v.name, size: 14, color: theme.ink)
                    MonoCap(text: v.note, color: theme.muted, size: 9)
                }
            }
            .padding(.horizontal, 24)
            .padding(.vertical, 16)
        }
        .buttonStyle(.plain)
    }
}

// Safe array subscript
private extension Array {
    subscript(safe index: Int) -> Element? {
        guard index >= 0 && index < count else { return nil }
        return self[index]
    }
}
