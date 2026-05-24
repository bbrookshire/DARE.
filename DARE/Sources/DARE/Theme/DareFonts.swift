import SwiftUI

// MARK: - Font helpers
// Add Cormorant Garamond, JetBrains Mono, and DM Sans .ttf files to your
// Xcode project under Resources/ and declare them in Info.plist under
// "Fonts provided by application". The functions below fall back to system
// fonts if the custom ones aren't registered yet.

enum DareFonts {
    // Cormorant Garamond Italic — editorial headlines
    static func serif(_ size: CGFloat, weight: Font.Weight = .regular) -> Font {
        let name: String
        switch weight {
        case .semibold, .bold, .heavy, .black:
            name = "CormorantGaramond-SemiBoldItalic"
        case .medium:
            name = "CormorantGaramond-MediumItalic"
        case .light:
            name = "CormorantGaramond-LightItalic"
        default:
            name = "CormorantGaramond-Italic"
        }
        return UIFont(name: name, size: size) != nil
            ? Font.custom(name, size: size)
            : Font.system(size: size, weight: weight, design: .serif).italic()
    }

    // JetBrains Mono — labels, captions, mono data
    static func mono(_ size: CGFloat, weight: Font.Weight = .regular) -> Font {
        let name = weight == .medium ? "JetBrainsMono-Medium" : "JetBrainsMono-Regular"
        return UIFont(name: name, size: size) != nil
            ? Font.custom(name, size: size)
            : Font.system(size: size, weight: weight, design: .monospaced)
    }

    // DM Sans — body copy, UI text
    static func sans(_ size: CGFloat, weight: Font.Weight = .regular) -> Font {
        let name: String
        switch weight {
        case .semibold, .bold:  name = "DMSans-SemiBold"
        case .medium:           name = "DMSans-Medium"
        default:                name = "DMSans-Regular"
        }
        return UIFont(name: name, size: size) != nil
            ? Font.custom(name, size: size)
            : Font.system(size: size, weight: weight)
    }
}
