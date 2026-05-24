import SwiftUI

// Monospace uppercase label — used for all data points, captions, and interface labels
struct MonoCap: View {
    let text: String
    var color: Color = Color(hex: "1A1715").opacity(0.55)
    var size: CGFloat = 10
    var tracking: CGFloat = 0.12

    var body: some View {
        Text(text.uppercased())
            .font(DareFonts.mono(size))
            .tracking(size * tracking)
            .foregroundStyle(color)
    }
}
