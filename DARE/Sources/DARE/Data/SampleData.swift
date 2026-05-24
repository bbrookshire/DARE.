import Foundation

// MARK: - Sample Closet

let sampleCloset: [ClothingItem] = [
    ClothingItem(id: "i01", name: "Cream silk camisole",    type: .top,       shape: .tank,    swatchHex: "D4C5A9", wears: 14, lastWorn: "May 12", cost: 68,  added: "Jul 2023"),
    ClothingItem(id: "i02", name: "Black ribbed knit",       type: .top,       shape: .knit,    swatchHex: "1A1715", wears: 22, lastWorn: "May 18", cost: 85,  added: "Sep 2022"),
    ClothingItem(id: "i03", name: "White linen shirt",       type: .top,       shape: .shirt,   swatchHex: "F0EBDD", wears: 9,  lastWorn: "Apr 28", cost: 110, added: "Mar 2023"),
    ClothingItem(id: "i04", name: "Sage button-down",        type: .top,       shape: .shirt,   swatchHex: "8B9E7B", wears: 6,  lastWorn: "Apr 03", cost: 95,  added: "Jan 2024"),
    ClothingItem(id: "i05", name: "Tobacco wool blazer",     type: .outerwear, shape: .blazer,  swatchHex: "7C5C36", wears: 31, lastWorn: "May 19", cost: 220, added: "Oct 2021"),
    ClothingItem(id: "i06", name: "Brick linen blazer",      type: .outerwear, shape: .blazer,  swatchHex: "B5503A", wears: 8,  lastWorn: "May 01", cost: 195, added: "Mar 2024"),
    ClothingItem(id: "i07", name: "Chocolate trousers",      type: .bottom,    shape: .trouser, swatchHex: "4A2E1C", wears: 17, lastWorn: "May 15", cost: 145, added: "Feb 2023"),
    ClothingItem(id: "i08", name: "Stone wide-leg jeans",    type: .bottom,    shape: .jeans,   swatchHex: "C4B89A", wears: 11, lastWorn: "May 10", cost: 130, added: "Aug 2023"),
    ClothingItem(id: "i09", name: "Black cigarette trouser", type: .bottom,    shape: .trouser, swatchHex: "1A1715", wears: 28, lastWorn: "May 17", cost: 165, added: "Jun 2022"),
    ClothingItem(id: "i10", name: "Slip dress — ecru",       type: .dress,     shape: .dress,   swatchHex: "EAD9B8", wears: 3,  lastWorn: "Feb 14", cost: 240, added: "Nov 2023"),
    ClothingItem(id: "i11", name: "Midi dress — olive",      type: .dress,     shape: .dress,   swatchHex: "6B7A47", wears: 5,  lastWorn: "Apr 20", cost: 185, added: "Apr 2023"),
    ClothingItem(id: "i12", name: "Cognac block heel",       type: .shoes,     shape: .heel,    swatchHex: "A0653A", wears: 19, lastWorn: "May 16", cost: 210, added: "Sep 2022"),
    ClothingItem(id: "i13", name: "White leather sneaker",   type: .shoes,     shape: .sneak,   swatchHex: "F5F0E8", wears: 38, lastWorn: "May 19", cost: 150, added: "Jan 2022"),
    ClothingItem(id: "i14", name: "Dark suede ankle boot",   type: .shoes,     shape: .boot,    swatchHex: "2D1A0E", wears: 24, lastWorn: "May 08", cost: 285, added: "Oct 2021"),
    ClothingItem(id: "i15", name: "Woven tote — natural",    type: .bag,       shape: .bag,     swatchHex: "C9B68E", wears: 41, lastWorn: "May 19", cost: 90,  added: "Jun 2022"),
    ClothingItem(id: "i16", name: "Mini bag — black",        type: .bag,       shape: .bag,     swatchHex: "1A1715", wears: 7,  lastWorn: "May 11", cost: 120, added: "Dec 2023"),
    ClothingItem(id: "i17", name: "Gold chain necklace",     type: .accessory, shape: .ring,    swatchHex: "C4963C", wears: 33, lastWorn: "May 19", cost: 45,  added: "Mar 2021"),
    ClothingItem(id: "i18", name: "Tortoise sunglasses",     type: .accessory, shape: .glasses, swatchHex: "6B4A2A", wears: 29, lastWorn: "May 18", cost: 55,  added: "Jul 2022"),
]

// MARK: - Sample Outfits

let sampleOutfits: [Outfit] = [
    Outfit(
        id: "o01",
        dare: "Silk where you'd normally put cotton.",
        name: "Soft authority",
        defense: [
            "silk cami grounds the blazer without trying",
            "trouser length — cropped or full — decides the register",
            "no bag softens it further"
        ],
        itemIDs: ["i01", "i05", "i07", "i17"],
        paletteHexes: ["D4C5A9", "7C5C36", "4A2E1C", "C4963C"],
        mood: "considered", difficulty: "soft",
        weather: "64° · overcast", occasion: "gallery opening",
        firstPairing: true
    ),
    Outfit(
        id: "o02",
        dare: "One bold color. Everything else quiet.",
        name: "The brick argument",
        defense: [
            "brick is the argument; the rest is evidence",
            "white + black hold it without competing",
            "gold is the period at the end"
        ],
        itemIDs: ["i06", "i03", "i09", "i12", "i17"],
        paletteHexes: ["B5503A", "F0EBDD", "1A1715", "A0653A", "C4963C"],
        mood: "spirited", difficulty: "bold",
        weather: "68° · partly cloudy", occasion: "work presentation",
        firstPairing: true
    ),
    Outfit(
        id: "o03",
        dare: "Two textures that shouldn't work. Make them.",
        name: "Linen & denim, reconsidered",
        defense: [
            "linen and stone denim share weight without matching",
            "white sneaker is the mediator",
            "tote keeps it from tipping into costume"
        ],
        itemIDs: ["i03", "i08", "i13", "i15"],
        paletteHexes: ["F0EBDD", "C4B89A", "F5F0E8", "C9B68E"],
        mood: "easy", difficulty: "soft",
        weather: "72° · clear", occasion: "weekend errands",
        firstPairing: false
    ),
    Outfit(
        id: "o04",
        dare: "Dress it down until it's yours.",
        name: "Slip with weight",
        defense: [
            "slip dress over ribbed knit is French movie poster",
            "boots make it autumn; sneakers make it now",
            "tortoise is optional but correct"
        ],
        itemIDs: ["i10", "i02", "i14", "i18"],
        paletteHexes: ["EAD9B8", "1A1715", "2D1A0E", "6B4A2A"],
        mood: "considered", difficulty: "bold",
        weather: "58° · cool", occasion: "sunday brunch",
        firstPairing: true
    ),
    Outfit(
        id: "o05",
        dare: "One piece you've been avoiding. Front and center.",
        name: "Olive in charge",
        defense: [
            "olive midi earns the leading role here",
            "white sneaker stops it reading as costume",
            "no top layer — let it breathe"
        ],
        itemIDs: ["i11", "i13", "i15"],
        paletteHexes: ["6B7A47", "F5F0E8", "C9B68E"],
        mood: "considered", difficulty: "soft",
        weather: "70° · sun", occasion: "farmers market",
        firstPairing: true
    ),
    Outfit(
        id: "o06",
        dare: "Formal piece, informal occasion.",
        name: "Sage at rest",
        defense: [
            "sage shirt unbuttoned one too many is the whole mood",
            "stone denim carries the formality",
            "cognac heel makes it a choice, not an accident"
        ],
        itemIDs: ["i04", "i08", "i12", "i17"],
        paletteHexes: ["8B9E7B", "C4B89A", "A0653A", "C4963C"],
        mood: "easy", difficulty: "soft",
        weather: "66° · partly cloudy", occasion: "lunch outside",
        firstPairing: false
    ),
]

// MARK: - Variations

let sampleVariations: [String: [OutfitVariation]] = [
    "o01": [
        OutfitVariation(name: "Tuck and tone", itemIDs: ["i01", "i05", "i09", "i13"], note: "cigarette trouser sharpens it"),
        OutfitVariation(name: "Weekend read",  itemIDs: ["i01", "i08", "i15"],        note: "drop the blazer entirely"),
        OutfitVariation(name: "Silk alone",    itemIDs: ["i01", "i07", "i12", "i16"], note: "let the cami lead"),
    ],
    "o02": [
        OutfitVariation(name: "Brick softened",   itemIDs: ["i06", "i08", "i13"],        note: "denim quiets the drama"),
        OutfitVariation(name: "Brick maximized",  itemIDs: ["i06", "i09", "i14", "i17"], note: "all the weight"),
        OutfitVariation(name: "Brick with white", itemIDs: ["i06", "i03", "i13", "i15"], note: "sneaker changes the register"),
    ],
    "o04": [
        OutfitVariation(name: "Summer version",  itemIDs: ["i10", "i13", "i15"],        note: "slip dress on its own"),
        OutfitVariation(name: "Layered version", itemIDs: ["i10", "i02", "i12", "i18"], note: "heel lifts the whole thing"),
    ],
]

// MARK: - Lookbook

let sampleLookbook: [LookbookEntry] = [
    LookbookEntry(id: "l01", outfitID: "o02", date: "May 19", note: "work presentation — got three compliments", firstPairing: true),
    LookbookEntry(id: "l02", outfitID: "o01", date: "May 17", note: "gallery opening, felt exactly right",       firstPairing: true),
    LookbookEntry(id: "l03", outfitID: "o03", date: "May 15", note: "errands but make it fashion",               firstPairing: false),
    LookbookEntry(id: "l04", outfitID: "o06", date: "May 12", note: "lunch — sage button-down wins again",       firstPairing: false),
    LookbookEntry(id: "l05", outfitID: "o04", date: "May 08", note: "didn't think I'd wear it this much",        firstPairing: true),
    LookbookEntry(id: "l06", outfitID: "o05", date: "Apr 20", note: "the olive moment finally arrived",          firstPairing: true),
]

// MARK: - Stats

let sampleStats = UserStats(
    itemsOwned: 18,
    firstPairings: 47,
    firstPairingsGoal: 100,
    combosUntried: 265,
    daresAccepted: 47,
    daresShown: 64,
    braveStreak: 12,
    longestStreak: 23,
    monthsBraver: "4 months brave",
    costPerWearAvg: 4.12,
    unspentYTD: 1840,
    topItemID: "i15",
    loneliestItemID: "i10"
)

// MARK: - Weekly Plan

let sampleWeek: [WeekDay] = [
    WeekDay(id: "d1", weekday: "MON", date: "19", outfitID: "o02"),
    WeekDay(id: "d2", weekday: "TUE", date: "20", outfitID: "o01"),
    WeekDay(id: "d3", weekday: "WED", date: "21", outfitID: nil),
    WeekDay(id: "d4", weekday: "THU", date: "22", outfitID: "o03"),
    WeekDay(id: "d5", weekday: "FRI", date: "23", outfitID: nil),
    WeekDay(id: "d6", weekday: "SAT", date: "24", outfitID: "o05"),
    WeekDay(id: "d7", weekday: "SUN", date: "25", outfitID: nil),
]

// MARK: - Special Issues

let sampleSpecialIssues: [SpecialIssue] = [
    SpecialIssue(id: "iss01", title: "The Wedding Guest Issue",
                 subtitle: "A wardrobe for someone else's day",
                 dares: 12, price: "$4", paid: false,
                 coverToneHex: "E8D5C0", coverAccentHex: "7C5C36",
                 coverMono: "4 OCCASIONS · 12 DARES", issueNumber: "No. 01"),
    SpecialIssue(id: "iss02", title: "The Color Block Issue",
                 subtitle: "One color you never wear",
                 dares: 14, price: "$3", paid: false,
                 coverToneHex: "B5503A", coverAccentHex: "F2EDE3",
                 coverMono: "7 COLORS · 14 DARES", issueNumber: "No. 02"),
    SpecialIssue(id: "iss03", title: "The Travel Issue",
                 subtitle: "7 days, 7 dares, one carry-on",
                 dares: 7, price: "$3", paid: true,
                 coverToneHex: "4A6B8A", coverAccentHex: "F2EDE3",
                 coverMono: "1 BAG · 7 DARES", issueNumber: "No. 03"),
    SpecialIssue(id: "iss04", title: "30-Day First-Pairing Challenge",
                 subtitle: "A month of firsts from 15 pieces",
                 dares: 30, price: "$6", paid: false,
                 coverToneHex: "1A1715", coverAccentHex: "D9A55C",
                 coverMono: "15 PIECES · 30 DARES", issueNumber: "No. 04"),
    SpecialIssue(id: "iss05", title: "All-Black Everything",
                 subtitle: "Thirty ways to be invisible and seen",
                 dares: 10, price: "$4", paid: false,
                 coverToneHex: "26221F", coverAccentHex: "A89077",
                 coverMono: "1 COLOR · 10 DARES", issueNumber: "No. 05"),
]

// MARK: - Checklist Categories

let checklistCategories: [ChecklistCategory] = [
    ChecklistCategory(id: "tops", label: "Tops", icon: "👕",
                      defaultMode: "checklist",
                      rationale: "Most tops are basics — the label tells the story.",
                      options: ["White tee", "Black tee", "Cream camisole", "Ribbed tank",
                                "White button-down", "Sage button-down", "Black turtleneck",
                                "Cashmere crewneck", "Striped breton", "Silk blouse",
                                "Linen shirt", "Graphic tee"]),
    ChecklistCategory(id: "bottoms", label: "Bottoms", icon: "👖",
                      defaultMode: "checklist",
                      rationale: "Fit matters, but your eye knows a black trouser.",
                      options: ["Black cigarette trouser", "Navy dress pants", "Cream wide-leg",
                                "Stone jeans", "Dark wash jeans", "Light wash jeans", "Black jeans",
                                "Midi skirt", "Mini skirt", "Pleated skirt",
                                "Jogger", "Linen pants"]),
    ChecklistCategory(id: "dresses", label: "Dresses", icon: "👗",
                      defaultMode: "checklist",
                      rationale: "Length and color carry it — a label works fine.",
                      options: ["Black midi dress", "Slip dress — ecru", "Floral midi",
                                "Little black dress", "Shirt dress", "Wrap dress",
                                "Maxi dress", "Mini dress", "Knit dress",
                                "Denim dress"]),
    ChecklistCategory(id: "outerwear", label: "Outerwear", icon: "🧥",
                      defaultMode: "checklist",
                      rationale: "Silhouette and weight are what matter.",
                      options: ["Black blazer", "Camel coat", "Trench coat",
                                "Denim jacket", "Leather jacket", "Puffer coat",
                                "Cardigan", "Wool blazer", "Rain jacket",
                                "Blazer — coloured"]),
    ChecklistCategory(id: "shoes", label: "Shoes", icon: "👠",
                      defaultMode: "photo",
                      rationale: "The specific pair has character. A photograph earns its place.",
                      options: ["White sneaker", "Black sneaker", "White leather loafer",
                                "Ballet flat", "Block heel", "Stiletto", "Ankle boot",
                                "Combat boot", "Sandal — flat", "Sandal — heeled",
                                "Platform shoe", "Mule"]),
    ChecklistCategory(id: "bags", label: "Bags", icon: "👜",
                      defaultMode: "photo",
                      rationale: "Bags earn their photo — the texture and hardware matter.",
                      options: ["Tote bag", "Leather tote", "Mini bag", "Crossbody",
                                "Clutch", "Backpack", "Bucket bag",
                                "Woven bag", "Canvas tote"]),
    ChecklistCategory(id: "accessories", label: "Accessories", icon: "💍",
                      defaultMode: "photo",
                      rationale: "The specific piece is the point.",
                      options: ["Gold chain", "Silver necklace", "Hoop earrings",
                                "Stud earrings", "Sunglasses", "Silk scarf",
                                "Belt", "Watch", "Ring",
                                "Hair clip", "Bracelet"]),
]

// MARK: - Color Swatches

let colorSwatches: [ColorSwatch] = [
    ColorSwatch(id: "white",   name: "White",   hex: "F5F0E8"),
    ColorSwatch(id: "cream",   name: "Cream",   hex: "D4C5A9"),
    ColorSwatch(id: "stone",   name: "Stone",   hex: "C4B89A"),
    ColorSwatch(id: "sand",    name: "Sand",    hex: "C9B68E"),
    ColorSwatch(id: "camel",   name: "Camel",   hex: "A07850"),
    ColorSwatch(id: "tobacco", name: "Tobacco", hex: "7C5C36"),
    ColorSwatch(id: "brick",   name: "Brick",   hex: "B5503A"),
    ColorSwatch(id: "olive",   name: "Olive",   hex: "6B7A47"),
    ColorSwatch(id: "sage",    name: "Sage",    hex: "8B9E7B"),
    ColorSwatch(id: "slate",   name: "Slate",   hex: "6E83A0"),
    ColorSwatch(id: "navy",    name: "Navy",    hex: "1F3048"),
    ColorSwatch(id: "black",   name: "Black",   hex: "1A1715"),
]
