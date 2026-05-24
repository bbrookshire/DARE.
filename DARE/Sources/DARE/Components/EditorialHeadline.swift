import SwiftUI

// Cormorant Garamond italic serif — used for dare prompts, outfit names, section heads
struct EditorialHeadline: View {
    let text: String
    var size: CGFloat = 32
    var weight: Font.Weight = .regular
    var color: Color = Color(hex: "1A1715")
    var alignment: TextAlignment = .leading
    var lineSpacing: CGFloat = 1.0

    var body: some View {
        Text(text)
            .font(DareFonts.serif(size, weight: weight))
            .foregroundStyle(color)
            .multilineTextAlignment(alignment)
            .lineSpacing(size * (lineSpacing - 1.0))
            .fixedSize(horizontal: false, vertical: true)
    }
}
