import SwiftUI

struct ClosetView: View {
    @Environment(AppState.self) private var state
    @State private var filter: ItemType? = nil

    private let columns = Array(repeating: GridItem(.flexible(), spacing: 10), count: 3)

    var filteredItems: [ClothingItem] {
        guard let f = filter else { return state.closet }
        return state.closet.filter { $0.type == f }
    }

    var body: some View {
        let theme = state.theme

        NavigationStack(path: Binding(
            get: { state.closetPath },
            set: { state.closetPath = $0 }
        )) {
            GeometryReader { geo in
                let tileSize = (geo.size.width - 64) / 3
                VStack(spacing: 0) {
                    // Header
                    HStack {
                        EditorialHeadline(text: "Your closet.", size: 26, color: theme.ink)
                        Spacer()
                        MonoCap(text: "\(state.closet.count) PIECES", color: theme.muted, size: 10)
                    }
                    .padding(.horizontal, 22)
                    .padding(.top, 16)
                    .padding(.bottom, 12)

                    // Filter tabs
                    filterTabBar(theme: theme)

                    // Grid
                    ScrollView {
                        LazyVGrid(columns: columns, spacing: 10) {
                            ForEach(filteredItems) { item in
                                NavigationLink(value: item.id) {
                                    VStack(spacing: 4) {
                                        ItemTile(item: item, size: tileSize)
                                        MonoCap(text: "×\(item.wears)", color: theme.faint, size: 9)
                                    }
                                }
                                .buttonStyle(.plain)
                            }
                            addButton(theme: theme, size: tileSize)
                        }
                        .padding(.horizontal, 22)
                        .padding(.top, 12)
                        .padding(.bottom, 120)
                    }
                }
                .background(theme.bg.ignoresSafeArea())
            }
            .navigationDestination(for: String.self) { itemID in
                if let item = state.item(id: itemID) {
                    ItemDetailView(item: item)
                        .environment(state)
                }
            }
        }
    }

    private func filterTabBar(theme: AppTheme) -> some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 6) {
                filterChip(label: "ALL", type: nil, theme: theme)
                ForEach(ItemType.allCases) { type in
                    filterChip(label: type.rawValue.uppercased(), type: type, theme: theme)
                }
            }
            .padding(.horizontal, 22)
            .padding(.vertical, 10)
        }
        .overlay(alignment: .bottom) { Rectangle().fill(theme.rule).frame(height: 0.5) }
    }

    private func filterChip(label: String, type: ItemType?, theme: AppTheme) -> some View {
        let isActive = filter == type
        return Button {
            withAnimation(.easeInOut(duration: 0.15)) { filter = type }
        } label: {
            MonoCap(text: label, color: isActive ? theme.bg : theme.muted, size: 9)
                .padding(.horizontal, 12)
                .padding(.vertical, 7)
                .background(isActive ? theme.ink : Color.clear)
                .clipShape(Capsule())
                .overlay(Capsule().strokeBorder(isActive ? Color.clear : theme.rule, lineWidth: 1))
        }
        .buttonStyle(.plain)
    }

    private func addButton(theme: AppTheme, size: CGFloat) -> some View {
        Button {
            // Navigate to Add screen
            state.currentTab = .today // placeholder
        } label: {
            RoundedRectangle(cornerRadius: 4)
                .strokeBorder(theme.rule, style: StrokeStyle(lineWidth: 1, dash: [4]))
                .frame(width: size, height: size)
                .overlay {
                    VStack(spacing: 4) {
                        Image(systemName: "plus")
                            .font(.system(size: 20, weight: .ultraLight))
                            .foregroundStyle(theme.faint)
                        MonoCap(text: "ADD", color: theme.faint, size: 9)
                    }
                }
        }
        .buttonStyle(.plain)
    }
}
