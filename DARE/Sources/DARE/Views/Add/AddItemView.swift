import SwiftUI
import PhotosUI

struct AddItemView: View {
    @Environment(AppState.self) private var state
    @Environment(\.dismiss) private var dismiss

    @State private var selectedType: ItemType = .top
    @State private var selectedSubtype: String = ""
    @State private var selectedColorHex: String = "D4C5A9"
    @State private var photoItem: PhotosPickerItem? = nil
    @State private var photoImage: Image? = nil
    @State private var itemName: String = ""
    @State private var detectedType: String = "Top — Knit"
    @State private var detectedColor: String = "Cream"
    @State private var detectedFormality: String = "Smart casual"
    @State private var detectedSeason: String = "All-season"

    var body: some View {
        let theme = state.theme

        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 24) {
                    // Photo capture area
                    photoCaptureSection(theme: theme)

                    // AI detection preview
                    detectionSection(theme: theme)

                    // Manual overrides
                    manualSection(theme: theme)

                    // Save CTA
                    PillButton(label: "SAVE TO CLOSET", variant: .primary, theme: theme) {
                        saveItem()
                        dismiss()
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.top, 8)

                    // Checklist skip
                    Button {
                        dismiss()
                    } label: {
                        MonoCap(
                            text: "Don't want to photograph? Skip and use the checklist →",
                            color: theme.muted, size: 9
                        )
                    }
                    .buttonStyle(.plain)
                    .frame(maxWidth: .infinity)
                }
                .padding(.horizontal, 22)
                .padding(.top, 16)
                .padding(.bottom, 40)
            }
            .background(theme.bg.ignoresSafeArea())
            .navigationTitle("")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button("Cancel") { dismiss() }
                        .font(DareFonts.mono(11))
                        .foregroundStyle(theme.ink)
                }
                ToolbarItem(placement: .navigationBarTrailing) {
                    HStack {
                        WordmarkView(theme: theme, size: 18)
                    }
                }
            }
        }
    }

    // MARK: - Camera / Photo Section

    private func photoCaptureSection(theme: AppTheme) -> some View {
        VStack(spacing: 12) {
            MonoCap(text: "FRAME THE PIECE", color: theme.muted, size: 10)

            ZStack {
                RoundedRectangle(cornerRadius: 8)
                    .fill(Color(hex: "16140F"))
                    .frame(height: 260)

                if let img = photoImage {
                    img
                        .resizable()
                        .scaledToFit()
                        .clipShape(RoundedRectangle(cornerRadius: 8))
                        .frame(height: 260)
                } else {
                    VStack(spacing: 16) {
                        // Dashed frame inside
                        RoundedRectangle(cornerRadius: 4)
                            .strokeBorder(Color.white.opacity(0.2), style: StrokeStyle(lineWidth: 1, dash: [6]))
                            .frame(width: 180, height: 200)
                            .overlay {
                                VStack(spacing: 8) {
                                    MonoCap(text: "AGAINST A BLANK WALL", color: Color.white.opacity(0.4), size: 8)
                                    MonoCap(text: "AI WILL TAG IT", color: Color.white.opacity(0.25), size: 8)
                                }
                            }

                        // Camera button
                        PhotosPicker(selection: $photoItem, matching: .images) {
                            Circle()
                                .fill(Color.white)
                                .frame(width: 52, height: 52)
                                .overlay {
                                    Image(systemName: "camera")
                                        .font(.system(size: 22, weight: .light))
                                        .foregroundStyle(Color(hex: "16140F"))
                                }
                        }
                    }
                }
            }

            MonoCap(text: "OR UPLOAD FROM CAMERA ROLL", color: theme.muted, size: 9)
                .frame(maxWidth: .infinity)
        }
        .onChange(of: photoItem) {
            Task {
                if let data = try? await photoItem?.loadTransferable(type: Data.self),
                   let uiImage = UIImage(data: data) {
                    photoImage = Image(uiImage: uiImage)
                    // In production: run Vision framework classification here
                }
            }
        }
    }

    // MARK: - AI Detection

    private func detectionSection(theme: AppTheme) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            MonoCap(text: "WE'LL DETECT", color: theme.muted, size: 9)

            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 10), count: 4), spacing: 10) {
                detectionCell(label: "TYPE",      value: detectedType,     theme: theme)
                detectionCell(label: "COLOR",     value: detectedColor,    theme: theme)
                detectionCell(label: "FORMALITY", value: detectedFormality, theme: theme)
                detectionCell(label: "SEASON",    value: detectedSeason,   theme: theme)
            }
        }
    }

    private func detectionCell(label: String, value: String, theme: AppTheme) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            MonoCap(text: label, color: theme.faint, size: 8)
            Text(value)
                .font(DareFonts.sans(12, weight: .medium))
                .foregroundStyle(theme.ink)
                .lineLimit(2)
        }
        .padding(10)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(theme.card)
        .clipShape(RoundedRectangle(cornerRadius: 6))
    }

    // MARK: - Manual Fields

    private func manualSection(theme: AppTheme) -> some View {
        VStack(alignment: .leading, spacing: 16) {
            MonoCap(text: "CONFIRM OR ADJUST", color: theme.muted, size: 9)

            // Name field
            VStack(alignment: .leading, spacing: 6) {
                MonoCap(text: "NAME", color: theme.faint, size: 9)
                TextField("e.g. Cream silk camisole", text: $itemName)
                    .font(DareFonts.sans(15))
                    .foregroundStyle(theme.ink)
                    .padding(12)
                    .background(theme.card)
                    .clipShape(RoundedRectangle(cornerRadius: 6))
            }

            // Type picker
            VStack(alignment: .leading, spacing: 6) {
                MonoCap(text: "TYPE", color: theme.faint, size: 9)
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 6) {
                        ForEach(ItemType.allCases) { type in
                            Button {
                                selectedType = type
                            } label: {
                                MonoCap(
                                    text: type.rawValue.uppercased(),
                                    color: selectedType == type ? state.theme.bg : state.theme.muted,
                                    size: 9
                                )
                                .padding(.horizontal, 12)
                                .padding(.vertical, 7)
                                .background(selectedType == type ? state.theme.ink : Color.clear)
                                .clipShape(Capsule())
                                .overlay(Capsule().strokeBorder(state.theme.rule, lineWidth: 1))
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
            }

            // Color picker
            VStack(alignment: .leading, spacing: 8) {
                MonoCap(text: "COLOR", color: theme.faint, size: 9)
                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 8), count: 6), spacing: 8) {
                    ForEach(colorSwatches) { swatch in
                        Button {
                            selectedColorHex = swatch.hex
                        } label: {
                            Circle()
                                .fill(swatch.color)
                                .frame(width: 32, height: 32)
                                .overlay(
                                    Circle()
                                        .strokeBorder(selectedColorHex == swatch.hex ? theme.ink : Color.clear, lineWidth: 2)
                                        .padding(-3)
                                )
                                .overlay(
                                    Circle()
                                        .strokeBorder(Color.black.opacity(0.08), lineWidth: 0.5)
                                )
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
        }
    }

    // MARK: - Save

    private func saveItem() {
        // In production: save to Supabase with photo URL
        // For now: add a mock item to closet
        let newItem = ClothingItem(
            id: "i\(state.closet.count + 1)",
            name: itemName.isEmpty ? "\(selectedType.rawValue) — new" : itemName,
            type: selectedType,
            shape: .tee,
            swatchHex: selectedColorHex,
            wears: 0,
            lastWorn: "—",
            cost: 0,
            added: "May 2026"
        )
        state.closet.append(newItem)
    }
}
