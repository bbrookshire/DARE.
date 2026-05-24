import SwiftUI

// Renders an outfit as a flat-lay grid of item tiles, each slightly rotated
struct FlatLayView: View {
    let items: [ClothingItem]
    var tileSize: CGFloat = 88
    var gap: CGFloat = 8
    var onItemTap: ((ClothingItem) -> Void)? = nil

    private let rotations: [Double] = [-1.1, 0.8, 1.2, -0.9, 0.5, -1.4]
    private var columns: Int { items.count > 4 ? 3 : 2 }

    var body: some View {
        let cols = columns
        let rows = (items.count + cols - 1) / cols

        VStack(spacing: gap) {
            ForEach(0..<rows, id: \.self) { row in
                HStack(spacing: gap) {
                    ForEach(0..<cols, id: \.self) { col in
                        let idx = row * cols + col
                        if idx < items.count {
                            let item = items[idx]
                            ItemTile(
                                item: item,
                                size: tileSize,
                                rotation: rotations[idx % rotations.count],
                                onTap: onItemTap != nil ? { onItemTap?(item) } : nil
                            )
                        } else {
                            Color.clear.frame(width: tileSize, height: tileSize)
                        }
                    }
                }
            }
        }
    }
}
