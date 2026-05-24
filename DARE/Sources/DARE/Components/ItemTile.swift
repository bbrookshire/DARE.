import SwiftUI

// Core visual component — renders a clothing item as a silhouette tile on paper
struct ItemTile: View {
    let item: ClothingItem
    var size: CGFloat = 72
    var showLabel: Bool = false
    var rotation: Double = 0
    var onTap: (() -> Void)? = nil

    private var dims: ItemShape.Dims { item.shape.dims }

    var body: some View {
        let tile = tileContent
        if let onTap {
            Button(action: onTap) { tile }
                .buttonStyle(.plain)
        } else {
            tile
        }
    }

    private var tileContent: some View {
        ZStack {
            // Paper background with grain
            RoundedRectangle(cornerRadius: 4)
                .fill(Color(hex: "EFE8DA"))
                .overlay(paperGrain)
                .shadow(color: Color.black.opacity(0.06), radius: 2, y: 1)

            // Garment silhouette
            RoundedRectangle(cornerRadius: size * dims.r * dims.w)
                .fill(item.swatch)
                .frame(
                    width:  size * dims.w,
                    height: size * dims.h
                )

            // Kind label inside silhouette
            Text(dims.kind.uppercased())
                .font(DareFonts.mono(size * 0.10))
                .foregroundStyle(Color.readableInk(on: item.swatchHex).opacity(0.35))
                .offset(y: size * 0.06)

            // Item ID at bottom
            if showLabel {
                VStack {
                    Spacer()
                    HStack {
                        Text(item.id.uppercased())
                            .font(DareFonts.mono(size * 0.09))
                            .foregroundStyle(Color(hex: "1A1715").opacity(0.25))
                            .padding(4)
                        Spacer()
                    }
                }
            }
        }
        .frame(width: size, height: size)
        .rotationEffect(.degrees(rotation))
        .overlay(
            RoundedRectangle(cornerRadius: 4)
                .strokeBorder(Color.black.opacity(0.06), lineWidth: 0.5)
        )
    }

    private var paperGrain: some View {
        // Subtle overlay simulates paper texture
        Rectangle()
            .fill(
                LinearGradient(
                    colors: [Color.white.opacity(0.0), Color.white.opacity(0.06), Color.white.opacity(0.0)],
                    startPoint: .topLeading,
                    endPoint: .bottomTrailing
                )
            )
            .clipShape(RoundedRectangle(cornerRadius: 4))
    }
}
