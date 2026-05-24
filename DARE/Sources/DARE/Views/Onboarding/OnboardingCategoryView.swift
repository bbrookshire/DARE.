import SwiftUI

// Walks through each category (7 steps), collecting checklist + photo items
struct OnboardingCategoryView: View {
    @Environment(AppState.self) private var state
    let categories: [ChecklistCategory]
    @Binding var categoryIndex: Int
    @Binding var checkedItems: [String: [CheckedItem]]
    @Binding var capturedItems: [String: [CheckedItem]]
    let mode: OnboardingMode
    let onFinish: () -> Void
    let onBack: () -> Void

    private var category: ChecklistCategory { categories[categoryIndex] }
    private var isLast: Bool { categoryIndex == categories.count - 1 }
    private var pieceCount: Int {
        let checked  = checkedItems.values.flatMap { $0 }.count
        let captured = capturedItems.values.flatMap { $0 }.count
        return checked + captured
    }

    var body: some View {
        let theme = state.theme

        VStack(spacing: 0) {
            // Progress header
            progressHeader(theme: theme)

            ScrollView {
                VStack(alignment: .leading, spacing: 24) {
                    // Category headline
                    VStack(alignment: .leading, spacing: 6) {
                        MonoCap(text: category.id.uppercased(), color: theme.accent, size: 10)
                        EditorialHeadline(text: "Any \(category.label.lowercased())?", size: 28, color: theme.ink)
                        Text("Tick what you own from the list. Photograph anything that wants its own picture.")
                            .font(DareFonts.sans(13))
                            .foregroundStyle(theme.muted)
                    }

                    // Checklist section (always visible)
                    ChecklistSection(
                        category: category,
                        checked: Binding(
                            get: { checkedItems[category.id] ?? [] },
                            set: { checkedItems[category.id] = $0 }
                        ),
                        theme: theme
                    )

                    // Photo section (always visible)
                    PhotoSection(
                        category: category,
                        captured: Binding(
                            get: { capturedItems[category.id] ?? [] },
                            set: { capturedItems[category.id] = $0 }
                        ),
                        theme: theme,
                        leadPhoto: category.defaultMode == "photo" && mode == .mixed
                    )

                    Spacer(minLength: 40)
                }
                .padding(.horizontal, 24)
                .padding(.top, 20)
                .padding(.bottom, 120)
            }

            // Navigation footer
            navFooter(theme: theme)
        }
        .background(theme.bg.ignoresSafeArea())
    }

    // MARK: - Progress Header

    private func progressHeader(theme: AppTheme) -> some View {
        VStack(spacing: 0) {
            HStack(alignment: .center) {
                Button(action: onBack) {
                    Image(systemName: "arrow.left")
                        .font(.system(size: 16, weight: .light))
                        .foregroundStyle(theme.ink)
                }
                Spacer()
                WordmarkView(theme: theme, size: 20)
                Spacer()
                MonoCap(text: "\(categoryIndex + 1) / \(categories.count) · \(pieceCount) PIECES",
                        color: theme.muted, size: 9)
            }
            .padding(.horizontal, 24)
            .padding(.vertical, 14)

            // Progress segments
            HStack(spacing: 3) {
                ForEach(0..<categories.count, id: \.self) { i in
                    RoundedRectangle(cornerRadius: 2)
                        .fill(i <= categoryIndex ? theme.accent : theme.rule)
                        .frame(height: 3)
                }
            }
            .padding(.horizontal, 24)
            .padding(.bottom, 12)

            Rectangle().fill(theme.rule).frame(height: 0.5)
        }
        .background(theme.bg)
    }

    // MARK: - Nav Footer

    private func navFooter(theme: AppTheme) -> some View {
        VStack(spacing: 0) {
            Rectangle().fill(theme.rule).frame(height: 0.5)
            HStack(spacing: 12) {
                if !isLast {
                    PillButton(label: "NEXT — \(categories[categoryIndex + 1].label.uppercased()) →",
                               variant: .primary, theme: theme) {
                        withAnimation(.easeInOut(duration: 0.3)) { categoryIndex += 1 }
                    }
                    .frame(maxWidth: .infinity)
                } else {
                    PillButton(label: "FINISH · DARE ME",
                               variant: .primary, theme: theme) {
                        onFinish()
                    }
                    .frame(maxWidth: .infinity)
                }
            }
            .padding(.horizontal, 24)
            .padding(.vertical, 16)
            .background(theme.bg)
        }
    }
}

// MARK: - Checklist Section

struct ChecklistSection: View {
    let category: ChecklistCategory
    @Binding var checked: [CheckedItem]
    let theme: AppTheme
    @State private var colorPickerFor: String? = nil

    private var checkedNames: Set<String> { Set(checked.map { $0.name }) }

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            MonoCap(text: "TICK WHAT YOU OWN", color: theme.muted, size: 9)

            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 8), count: 2), spacing: 8) {
                ForEach(category.options, id: \.self) { option in
                    itemButton(option)
                }
            }
        }
    }

    private func itemButton(_ option: String) -> some View {
        let isPicked = checkedNames.contains(option)
        let pickedItem = checked.first { $0.name == option }

        return VStack(spacing: 0) {
            Button {
                withAnimation(.easeInOut(duration: 0.15)) {
                    if isPicked {
                        checked.removeAll { $0.name == option }
                        if colorPickerFor == option { colorPickerFor = nil }
                    } else {
                        checked.append(CheckedItem(name: option, colorHex: "D4C5A9"))
                        colorPickerFor = option
                    }
                }
            } label: {
                HStack(spacing: 8) {
                    if isPicked, let item = pickedItem {
                        Circle()
                            .fill(Color(hex: item.colorHex))
                            .frame(width: 10, height: 10)
                            .overlay(Circle().strokeBorder(Color.black.opacity(0.1), lineWidth: 0.5))
                    }
                    Text(option)
                        .font(DareFonts.sans(12, weight: isPicked ? .medium : .regular))
                        .foregroundStyle(isPicked ? theme.ink : theme.muted)
                        .lineLimit(1)
                        .minimumScaleFactor(0.8)
                    Spacer()
                }
                .padding(.horizontal, 10)
                .padding(.vertical, 9)
                .background(isPicked ? theme.card : Color.clear)
                .clipShape(RoundedRectangle(cornerRadius: 6))
                .overlay(
                    RoundedRectangle(cornerRadius: 6)
                        .strokeBorder(isPicked ? theme.accent.opacity(0.3) : theme.rule, lineWidth: 1)
                )
            }
            .buttonStyle(.plain)

            // Color picker (appears below when item is checked)
            if isPicked && colorPickerFor == option {
                colorPicker(for: option)
                    .padding(.top, 6)
                    .transition(.opacity.combined(with: .move(edge: .top)))
            }
        }
    }

    private func colorPicker(for option: String) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            MonoCap(text: "WHAT COLOR IS YOURS?", color: theme.faint, size: 8)
            LazyVGrid(columns: Array(repeating: GridItem(.fixed(28), spacing: 6), count: 6), spacing: 6) {
                ForEach(colorSwatches) { swatch in
                    let isSelected = checked.first { $0.name == option }?.colorHex == swatch.hex
                    Button {
                        if let idx = checked.firstIndex(where: { $0.name == option }) {
                            checked[idx] = CheckedItem(name: option, colorHex: swatch.hex)
                        }
                    } label: {
                        Circle()
                            .fill(swatch.color)
                            .frame(width: 28, height: 28)
                            .overlay(
                                Circle()
                                    .strokeBorder(isSelected ? theme.ink : Color.clear, lineWidth: 2)
                                    .padding(-2)
                            )
                            .overlay(Circle().strokeBorder(Color.black.opacity(0.08), lineWidth: 0.5))
                    }
                    .buttonStyle(.plain)
                }
            }
        }
        .padding(10)
        .background(theme.card)
        .clipShape(RoundedRectangle(cornerRadius: 6))
    }
}

// MARK: - Photo Section

struct PhotoSection: View {
    let category: ChecklistCategory
    @Binding var captured: [CheckedItem]
    let theme: AppTheme
    let leadPhoto: Bool
    @State private var isExpanded: Bool = false

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            // Header (collapsible)
            Button {
                withAnimation(.easeInOut(duration: 0.2)) { isExpanded.toggle() }
            } label: {
                HStack {
                    MonoCap(
                        text: captured.isEmpty
                            ? "+ PHOTOGRAPH SPECIFIC \(category.label.uppercased())"
                            : "PHOTOGRAPHED",
                        color: theme.muted, size: 9
                    )
                    Spacer()
                    if !captured.isEmpty {
                        MonoCap(text: "\(captured.count) CAPTURED", color: theme.accent, size: 9)
                    }
                    Image(systemName: isExpanded ? "chevron.up" : "chevron.down")
                        .font(.system(size: 10, weight: .light))
                        .foregroundStyle(theme.faint)
                }
                .padding(.vertical, 4)
            }
            .buttonStyle(.plain)

            // Rationale
            if leadPhoto {
                Text(category.rationale)
                    .font(DareFonts.serif(13))
                    .italic()
                    .foregroundStyle(theme.muted)
            }

            // Thumbnails row
            if !captured.isEmpty {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        ForEach(captured) { item in
                            VStack(spacing: 4) {
                                ZStack(alignment: .topTrailing) {
                                    RoundedRectangle(cornerRadius: 4)
                                        .fill(Color(hex: item.colorHex))
                                        .frame(width: 60, height: 60)
                                    Button {
                                        captured.removeAll { $0.id == item.id }
                                    } label: {
                                        Circle()
                                            .fill(Color.white)
                                            .frame(width: 18, height: 18)
                                            .overlay(
                                                Image(systemName: "xmark")
                                                    .font(.system(size: 8, weight: .bold))
                                                    .foregroundStyle(Color(hex: "1A1715"))
                                            )
                                            .offset(x: 6, y: -6)
                                    }
                                    .buttonStyle(.plain)
                                }
                                MonoCap(text: item.name, color: theme.faint, size: 8)
                                    .lineLimit(1)
                                    .frame(width: 60)
                            }
                        }
                    }
                }
            }

            // Expanded viewfinder
            if isExpanded {
                viewfinder
                    .transition(.opacity.combined(with: .move(edge: .top)))
            }
        }
    }

    private var viewfinder: some View {
        ZStack {
            RoundedRectangle(cornerRadius: 8)
                .fill(Color(hex: "16140F"))
                .frame(height: 180)

            VStack(spacing: 12) {
                RoundedRectangle(cornerRadius: 4)
                    .strokeBorder(Color.white.opacity(0.2), style: StrokeStyle(lineWidth: 1, dash: [6]))
                    .frame(width: 140, height: 120)
                    .overlay {
                        VStack(spacing: 4) {
                            MonoCap(text: "FRAME · \(category.label.uppercased())", color: Color.white.opacity(0.5), size: 8)
                            MonoCap(text: "against a blank wall", color: Color.white.opacity(0.3), size: 8)
                        }
                    }

                Button {
                    // Simulate capture — in production: open camera
                    let mockItem = CheckedItem(name: "\(category.label) piece", colorHex: "C4B89A")
                    captured.append(mockItem)
                    isExpanded = false
                } label: {
                    Circle()
                        .fill(Color.white)
                        .frame(width: 52, height: 52)
                        .overlay {
                            Image(systemName: "camera")
                                .font(.system(size: 22, weight: .light))
                                .foregroundStyle(Color(hex: "16140F"))
                        }
                }
                .buttonStyle(.plain)
            }
        }
    }
}
