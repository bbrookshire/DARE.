import SwiftUI

struct ItemDetailView: View {
    @Environment(AppState.self) private var state
    let item: ClothingItem

    // Outfits that feature this item
    private var relatedOutfits: [Outfit] {
        state.outfits.filter { $0.itemIDs.contains(item.id) }
    }

    var body: some View {
        let theme = state.theme

        ScrollView {
            VStack(alignment: .leading, spacing: 0) {
                // Large tile hero
                HStack {
                    Spacer()
                    ItemTile(item: item, size: 200)
                    Spacer()
                }
                .padding(.top, 28)
                .padding(.bottom, 24)

                VStack(alignment: .leading, spacing: 20) {
                    // Name
                    EditorialHeadline(text: item.name, size: 28, color: theme.ink)

                    // Stats row
                    HStack(spacing: 0) {
                        statCell(value: "×\(item.wears)", label: "WORN", theme: theme)
                        Divider().frame(height: 36).overlay(theme.rule)
                        statCell(value: "\(relatedOutfits.count)", label: "IN LOOKS", theme: theme)
                        Divider().frame(height: 36).overlay(theme.rule)
                        statCell(value: item.lastWorn, label: "LAST", theme: theme)
                    }
                    .background(theme.card)
                    .clipShape(RoundedRectangle(cornerRadius: 6))

                    // Cost info
                    HStack {
                        VStack(alignment: .leading, spacing: 3) {
                            MonoCap(text: "COST", color: theme.faint, size: 9)
                            MonoCap(
                                text: "$\(Int(item.cost))",
                                color: theme.ink,
                                size: 14
                            )
                        }
                        Spacer()
                        VStack(alignment: .trailing, spacing: 3) {
                            MonoCap(text: "$/WEAR", color: theme.faint, size: 9)
                            MonoCap(
                                text: item.wears > 0 ? String(format: "$%.2f", item.cost / Double(item.wears)) : "—",
                                color: theme.ink,
                                size: 14
                            )
                        }
                    }
                    .padding(.vertical, 4)
                    .overlay(alignment: .bottom) { Rectangle().fill(theme.rule).frame(height: 0.5) }

                    // Outfits featuring this piece
                    if !relatedOutfits.isEmpty {
                        VStack(alignment: .leading, spacing: 10) {
                            MonoCap(text: "APPEARS IN", color: theme.muted, size: 9)
                            ScrollView(.horizontal, showsIndicators: false) {
                                HStack(spacing: 12) {
                                    ForEach(relatedOutfits) { outfit in
                                        outfitCard(outfit: outfit, theme: theme)
                                    }
                                }
                            }
                        }
                    }

                    // Primary CTA
                    PillButton(label: "DARE ME WITH THIS PIECE", variant: .primary, theme: theme) {
                        // Filter dares to feature this item
                        if let idx = state.outfits.firstIndex(where: { $0.itemIDs.contains(item.id) }) {
                            state.currentOutfitIndex = idx
                            state.currentTab = .today
                        }
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.top, 8)
                }
                .padding(.horizontal, 24)
                .padding(.bottom, 120)
            }
        }
        .background(theme.bg.ignoresSafeArea())
        .navigationBarTitleDisplayMode(.inline)
        .toolbarBackground(theme.bg, for: .navigationBar)
    }

    private func statCell(value: String, label: String, theme: AppTheme) -> some View {
        VStack(spacing: 4) {
            EditorialHeadline(text: value, size: 22, color: theme.ink, alignment: .center)
            MonoCap(text: label, color: theme.faint, size: 8)
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 14)
    }

    private func outfitCard(outfit: Outfit, theme: AppTheme) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            FlatLayView(items: outfit.items(from: state.closet), tileSize: 42, gap: 4)
            MonoCap(text: outfit.name.uppercased(), color: theme.muted, size: 8)
                .lineLimit(1)
        }
        .padding(10)
        .background(theme.card)
        .clipShape(RoundedRectangle(cornerRadius: 6))
        .frame(width: 130)
    }
}
