import Foundation
import SwiftUI

// MARK: - Item

enum ItemType: String, CaseIterable, Codable, Identifiable {
    case top = "Top", bottom = "Bottom", dress = "Dress"
    case outerwear = "Outerwear", shoes = "Shoes", bag = "Bag", accessory = "Accessory"
    var id: String { rawValue }
}

enum ItemShape: String, CaseIterable, Codable {
    case tank, tee, shirt, knit, blazer
    case dress, jeans, trouser, skirt
    case sneak, boot, heel
    case bag, glasses, ring, scarf

    struct Dims { let w, h, r: CGFloat; let kind: String }

    var dims: Dims {
        switch self {
        case .tank:    return Dims(w: 0.55, h: 0.62, r: 0.06, kind: "top")
        case .tee:     return Dims(w: 0.68, h: 0.65, r: 0.06, kind: "top")
        case .shirt:   return Dims(w: 0.74, h: 0.68, r: 0.06, kind: "top")
        case .knit:    return Dims(w: 0.74, h: 0.70, r: 0.08, kind: "top")
        case .blazer:  return Dims(w: 0.70, h: 0.74, r: 0.06, kind: "top")
        case .dress:   return Dims(w: 0.45, h: 0.80, r: 0.06, kind: "dress")
        case .jeans:   return Dims(w: 0.60, h: 0.75, r: 0.06, kind: "pants")
        case .trouser: return Dims(w: 0.58, h: 0.75, r: 0.06, kind: "pants")
        case .skirt:   return Dims(w: 0.66, h: 0.60, r: 0.06, kind: "skirt")
        case .sneak:   return Dims(w: 0.74, h: 0.36, r: 0.10, kind: "shoe")
        case .boot:    return Dims(w: 0.58, h: 0.55, r: 0.06, kind: "shoe")
        case .heel:    return Dims(w: 0.70, h: 0.42, r: 0.06, kind: "shoe")
        case .bag:     return Dims(w: 0.68, h: 0.55, r: 0.10, kind: "bag")
        case .glasses: return Dims(w: 0.70, h: 0.34, r: 0.20, kind: "acc")
        case .ring:    return Dims(w: 0.34, h: 0.34, r: 0.50, kind: "acc")
        case .scarf:   return Dims(w: 0.60, h: 0.60, r: 0.30, kind: "acc")
        }
    }
}

struct ClothingItem: Identifiable, Hashable {
    let id: String
    let name: String
    let type: ItemType
    let shape: ItemShape
    let swatchHex: String
    let wears: Int
    let lastWorn: String
    let cost: Double
    let added: String

    var swatch: Color { Color(hex: swatchHex) }

    func hash(into hasher: inout Hasher) { hasher.combine(id) }
    static func == (lhs: ClothingItem, rhs: ClothingItem) -> Bool { lhs.id == rhs.id }
}

// MARK: - Outfit / Dare

struct Outfit: Identifiable {
    let id: String
    let dare: String
    let name: String
    let defense: [String]
    let itemIDs: [String]
    let paletteHexes: [String]
    let mood: String
    let difficulty: String
    let weather: String
    let occasion: String
    let firstPairing: Bool

    var palette: [Color] { paletteHexes.map { Color(hex: $0) } }

    func items(from closet: [ClothingItem]) -> [ClothingItem] {
        itemIDs.compactMap { id in closet.first { $0.id == id } }
    }
}

struct OutfitVariation: Identifiable {
    let id = UUID()
    let name: String
    let itemIDs: [String]
    let note: String
    func items(from closet: [ClothingItem]) -> [ClothingItem] {
        itemIDs.compactMap { id in closet.first { $0.id == id } }
    }
}

// MARK: - Lookbook

struct LookbookEntry: Identifiable {
    let id: String
    let outfitID: String
    let date: String
    let note: String
    let firstPairing: Bool
}

// MARK: - Stats

struct UserStats {
    let itemsOwned: Int
    let firstPairings: Int
    let firstPairingsGoal: Int
    let combosUntried: Int
    let daresAccepted: Int
    let daresShown: Int
    let braveStreak: Int
    let longestStreak: Int
    let monthsBraver: String
    let costPerWearAvg: Double
    let unspentYTD: Double
    let topItemID: String
    let loneliestItemID: String

    var progress: Double { Double(firstPairings) / Double(firstPairingsGoal) }
}

// MARK: - Special Issues

struct SpecialIssue: Identifiable {
    let id: String
    let title: String
    let subtitle: String
    let dares: Int
    let price: String
    let paid: Bool
    let coverToneHex: String
    let coverAccentHex: String
    let coverMono: String
    let issueNumber: String

    var coverTone: Color { Color(hex: coverToneHex) }
    var coverAccent: Color { Color(hex: coverAccentHex) }
}

// MARK: - Weekly Plan

struct WeekDay: Identifiable {
    let id: String
    let weekday: String
    let date: String
    let outfitID: String?
}

// MARK: - Voice

struct DareVoice: Identifiable {
    let id: String
    let label: String
    let intro: String
    let accept: String
    let variants: String
    let another: String
    let statusFirst: String
    let statusReturn: (Int) -> String

    static let playful = DareVoice(
        id: "playful", label: "Playful",
        intro: "TODAY'S DARE",
        accept: "I'LL WEAR IT",
        variants: "SHOW ME OPTIONS",
        another: "DARE ME AGAIN",
        statusFirst: "a brand-new pairing for you",
        statusReturn: { n in "you've done this one \(n)× — still good" }
    )
    static let soft = DareVoice(
        id: "soft", label: "Soft",
        intro: "YOUR DARE TODAY",
        accept: "WEAR THIS",
        variants: "OTHER WAYS",
        another: "TRY ANOTHER",
        statusFirst: "a first for your closet",
        statusReturn: { n in "worn \(n) times before — always works" }
    )
    static let bold = DareVoice(
        id: "bold", label: "Bold",
        intro: "THE DARE",
        accept: "ACCEPT THE DARE",
        variants: "THREE WAYS",
        another: "↻ NEW DARE",
        statusFirst: "untested. do it.",
        statusReturn: { n in "\(n) wears in. still the right call." }
    )
    static let all: [DareVoice] = [.playful, .soft, .bold]
}

// MARK: - Onboarding

enum OnboardingMode: String, CaseIterable {
    case checklist = "checklist"
    case mixed     = "mixed"
    case photo     = "photo"

    var title: String {
        switch self {
        case .checklist: return "Quick checklist."
        case .mixed:     return "Mixed — recommended."
        case .photo:     return "Photograph everything."
        }
    }
    var time: String {
        switch self {
        case .checklist: return "~5 min"
        case .mixed:     return "~15 min"
        case .photo:     return "~45 min"
        }
    }
    var subtitle: String {
        switch self {
        case .checklist: return "Tick what you own, pick a color."
        case .mixed:     return "Checklist for clothes, photos for accessories."
        case .photo:     return "Photograph each piece individually."
        }
    }
    var detail: String {
        switch self {
        case .checklist:
            return "The fastest path to your first dare. You can always add photos later. Works perfectly for basics."
        case .mixed:
            return "Your black tee is a black tee. Your tortoise sunglasses deserve their own picture. This route knows the difference."
        case .photo:
            return "The most personal closet. Takes longer up front, pays off every time an AI suggestion shows you the real piece."
        }
    }
}

struct ChecklistCategory: Identifiable {
    let id: String
    let label: String
    let icon: String
    let defaultMode: String   // "checklist" or "photo"
    let rationale: String
    let options: [String]
}

struct ColorSwatch: Identifiable {
    let id: String
    let name: String
    let hex: String
    var color: Color { Color(hex: hex) }
}

struct CheckedItem: Identifiable {
    let id = UUID()
    let name: String
    var colorHex: String
}

// MARK: - App Tab

enum AppTab: String, CaseIterable {
    case today  = "today"
    case closet = "closet"
    case looks  = "looks"
    case plan   = "plan"
}
