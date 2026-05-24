import SwiftUI
import Observation

@Observable
@MainActor
class AppState {
    // Navigation
    var currentTab: AppTab = .today
    var isOnboarding: Bool = true
    var selectedItemID: String? = nil
    var closetPath: NavigationPath = NavigationPath()
    var looksPath: NavigationPath = NavigationPath()

    // Today
    var currentOutfitIndex: Int = 0
    var showVariations: Bool = false

    // Settings
    var theme: AppTheme = .paper
    var voice: DareVoice = .playful
    var isSubscriber: Bool = false

    // Data
    var closet: [ClothingItem] = sampleCloset
    var outfits: [Outfit] = sampleOutfits
    var lookbook: [LookbookEntry] = sampleLookbook
    var stats: UserStats = sampleStats
    var week: [WeekDay] = sampleWeek
    var specialIssues: [SpecialIssue] = sampleSpecialIssues

    // Onboarding
    var onboardingMode: OnboardingMode = .mixed

    // Computed
    var currentOutfit: Outfit { outfits[currentOutfitIndex % outfits.count] }

    var currentVariations: [OutfitVariation] {
        sampleVariations[currentOutfit.id] ?? []
    }

    func item(id: String) -> ClothingItem? {
        closet.first { $0.id == id }
    }

    func outfit(id: String) -> Outfit? {
        outfits.first { $0.id == id }
    }

    func nextDare() {
        withAnimation(.easeInOut(duration: 0.3)) {
            currentOutfitIndex = (currentOutfitIndex + 1) % outfits.count
        }
    }

    func acceptDare() {
        // In production: log to Supabase, update stats
        currentTab = .today
    }

    func finishOnboarding() {
        withAnimation(.easeInOut(duration: 0.4)) {
            isOnboarding = false
        }
    }

    func selectItem(_ id: String) {
        selectedItemID = id
    }

    // Issue number displayed in masthead (e.g. "NO. 47")
    var issueNumber: String {
        let n = stats.daresAccepted
        return String(format: "NO. %02d", n)
    }

    // Formatted today string (e.g. "MAY 24")
    var todayString: String {
        let formatter = DateFormatter()
        formatter.dateFormat = "MMM d"
        return formatter.string(from: Date()).uppercased()
    }
}
