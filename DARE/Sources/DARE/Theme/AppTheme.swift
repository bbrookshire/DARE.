import SwiftUI

struct AppTheme: Identifiable {
    let id: String
    let label: String
    let bg: Color
    let card: Color
    let ink: Color
    let muted: Color
    let faint: Color
    let accent: Color
    let accent2: Color
    let rule: Color

    static let paper = AppTheme(
        id: "paper", label: "Paper · Light",
        bg: Color(hex: "F2EDE3"), card: Color(hex: "F8F4EA"),
        ink: Color(hex: "1A1715"),
        muted: Color(hex: "1A1715").opacity(0.55),
        faint: Color(hex: "1A1715").opacity(0.30),
        accent: Color(hex: "B5503A"), accent2: Color(hex: "7B8266"),
        rule: Color(hex: "1A1715").opacity(0.15)
    )

    static let noir = AppTheme(
        id: "noir", label: "Noir · Dark",
        bg: Color(hex: "16140F"), card: Color(hex: "1F1C16"),
        ink: Color(hex: "F1ECDE"),
        muted: Color(hex: "F1ECDE").opacity(0.55),
        faint: Color(hex: "F1ECDE").opacity(0.30),
        accent: Color(hex: "D9A55C"), accent2: Color(hex: "A89077"),
        rule: Color(hex: "F1ECDE").opacity(0.15)
    )

    static let earth = AppTheme(
        id: "earth", label: "Earth · Warm",
        bg: Color(hex: "EAE2D0"), card: Color(hex: "F1EAD8"),
        ink: Color(hex: "322519"),
        muted: Color(hex: "322519").opacity(0.55),
        faint: Color(hex: "322519").opacity(0.30),
        accent: Color(hex: "8E6A3C"), accent2: Color(hex: "6F7B5A"),
        rule: Color(hex: "322519").opacity(0.15)
    )

    static let all: [AppTheme] = [.paper, .noir, .earth]
}
