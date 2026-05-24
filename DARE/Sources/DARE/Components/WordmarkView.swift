import SwiftUI

// "DARE." logo — the period is in the accent color
struct WordmarkView: View {
    let theme: AppTheme
    var size: CGFloat = 24

    var body: some View {
        HStack(spacing: 0) {
            Text("DARE")
                .font(DareFonts.serif(size, weight: .semibold))
                .foregroundStyle(theme.ink)
            Text(".")
                .font(DareFonts.serif(size, weight: .semibold))
                .foregroundStyle(theme.accent)
        }
    }
}
