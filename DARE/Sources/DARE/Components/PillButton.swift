import SwiftUI

enum PillVariant { case primary, secondary, ghost }

struct PillButton: View {
    let label: String
    var variant: PillVariant = .primary
    var theme: AppTheme = .paper
    var small: Bool = false
    let action: () -> Void

    private var hPad: CGFloat { small ? 14 : 20 }
    private var vPad: CGFloat { small ? 9  : 13 }
    private var fontSize: CGFloat { small ? 10 : 11 }

    var body: some View {
        Button(action: action) {
            MonoCap(text: label, color: labelColor, size: fontSize)
                .frame(maxWidth: .infinity)
                .padding(.horizontal, hPad)
                .padding(.vertical, vPad)
                .background(bgColor)
                .clipShape(Capsule())
                .overlay(
                    Capsule()
                        .strokeBorder(borderColor, lineWidth: variant == .secondary ? 1 : 0)
                )
        }
        .buttonStyle(.plain)
    }

    private var bgColor: Color {
        switch variant {
        case .primary:   return theme.ink
        case .secondary: return Color.clear
        case .ghost:     return Color.clear
        }
    }

    private var labelColor: Color {
        switch variant {
        case .primary:   return theme.bg
        case .secondary: return theme.ink
        case .ghost:     return theme.muted
        }
    }

    private var borderColor: Color {
        switch variant {
        case .secondary: return theme.rule
        default:         return Color.clear
        }
    }
}
