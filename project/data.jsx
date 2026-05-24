// data.jsx — Closet items, outfits, dares, special issues, voice, stats.
// All visuals are SVG placeholders. Each item has a `swatch` (dominant color)
// and a `shape` (silhouette code) so we can render a stylized icon stand-in.

// ─── Closet inventory ──────────────────────────────────────────────────────
const CLOSET_ITEMS = [
  { id: 'i01', name: 'Cream silk camisole', type: 'Top',       shape: 'tank',    swatch: '#EBE3D2', wears: 14, lastWorn: 'Mar 12', cost: 48,  added: 'Jul 2023' },
  { id: 'i02', name: 'Ivory cotton tee',    type: 'Top',       shape: 'tee',     swatch: '#F0EBDD', wears: 41, lastWorn: 'May 18', cost: 22,  added: 'Jan 2022' },
  { id: 'i03', name: 'Sage button-down',    type: 'Top',       shape: 'shirt',   swatch: '#A8B098', wears: 19, lastWorn: 'Apr 02', cost: 68,  added: 'Mar 2023' },
  { id: 'i04', name: 'Black ribbed knit',   type: 'Top',       shape: 'knit',    swatch: '#26221F', wears: 28, lastWorn: 'May 09', cost: 54,  added: 'Oct 2022' },
  { id: 'i05', name: 'Brick wool blazer',   type: 'Outerwear', shape: 'blazer',  swatch: '#A65538', wears: 7,  lastWorn: 'Feb 24', cost: 215, added: 'Sep 2022' },
  { id: 'i06', name: 'Camel trench',        type: 'Outerwear', shape: 'blazer',  swatch: '#B89674', wears: 22, lastWorn: 'May 03', cost: 280, added: 'Nov 2021' },
  { id: 'i07', name: 'Slip dress, ink',     type: 'Dress',     shape: 'dress',   swatch: '#1F1C1B', wears: 9,  lastWorn: 'Apr 28', cost: 95,  added: 'Mar 2023' },
  { id: 'i08', name: 'Sundress, ecru',      type: 'Dress',     shape: 'dress',   swatch: '#E8DEC6', wears: 4,  lastWorn: 'Aug 20', cost: 78,  added: 'Jun 2024' },
  { id: 'i09', name: 'Wide-leg denim',      type: 'Bottom',    shape: 'jeans',   swatch: '#6E83A0', wears: 36, lastWorn: 'May 19', cost: 110, added: 'Feb 2023' },
  { id: 'i10', name: 'Chocolate trouser',   type: 'Bottom',    shape: 'trouser', swatch: '#5B4233', wears: 11, lastWorn: 'Apr 14', cost: 92,  added: 'Oct 2023' },
  { id: 'i11', name: 'Pleated midi skirt',  type: 'Bottom',    shape: 'skirt',   swatch: '#8A6A4E', wears: 6,  lastWorn: 'Mar 30', cost: 65,  added: 'Sep 2023' },
  { id: 'i12', name: 'White leather sneaker', type: 'Shoes',   shape: 'sneak',   swatch: '#EEEAE0', wears: 88, lastWorn: 'May 17', cost: 120, added: 'May 2022' },
  { id: 'i13', name: 'Cognac ankle boot',   type: 'Shoes',     shape: 'boot',    swatch: '#8C5A35', wears: 31, lastWorn: 'Apr 21', cost: 185, added: 'Oct 2021' },
  { id: 'i14', name: 'Black mary jane',     type: 'Shoes',     shape: 'heel',    swatch: '#1A1715', wears: 12, lastWorn: 'May 02', cost: 145, added: 'Nov 2023' },
  { id: 'i15', name: 'Straw market tote',   type: 'Bag',       shape: 'bag',     swatch: '#D4B477', wears: 18, lastWorn: 'May 14', cost: 58,  added: 'Apr 2024' },
  { id: 'i16', name: 'Tortoise sunglasses', type: 'Accessory', shape: 'glasses', swatch: '#6B4423', wears: 47, lastWorn: 'May 19', cost: 95,  added: 'Jun 2022' },
  { id: 'i17', name: 'Gold rope chain',     type: 'Accessory', shape: 'ring',    swatch: '#C9A35A', wears: 62, lastWorn: 'May 18', cost: 38,  added: 'Feb 2022' },
  { id: 'i18', name: 'Silk hair scarf',     type: 'Accessory', shape: 'scarf',   swatch: '#9A4F3E', wears: 8,  lastWorn: 'Apr 18', cost: 32,  added: 'Mar 2024' },
];

// ─── Outfits that fulfill specific dares ───────────────────────────────────
// `dare` is the creative prompt (the user-facing headline).
// `name` is the editor's internal title (small text below).
// `defense` is the 2-3 marginalia notes — framed as the editor's defense of why this look meets the dare.
const OUTFITS = [
  {
    id: 'o01',
    dare: 'Silk where you\'d normally put cotton.',
    name: 'The Quiet Hour',
    defense: ['cami under wool, not under a tee', 'tuck loose, never neat', 'a gold sliver at the throat'],
    items: ['i01', 'i10', 'i14', 'i17'],
    palette: ['#EBE3D2', '#5B4233', '#1A1715', '#C9A35A'],
    mood: 'considered', difficulty: 'soft',
    weather: '64° · overcast', occasion: 'gallery opening',
    firstPairing: true,
  },
  {
    id: 'o02',
    dare: 'Wear a color you only wear once a year.',
    name: 'Borrowed from a Painter',
    defense: ['the blazer does the talking', 'roll sleeves once', 'tortoise reads warm against brick'],
    items: ['i02', 'i05', 'i09', 'i12', 'i16'],
    palette: ['#F0EBDD', '#A65538', '#6E83A0', '#EEEAE0'],
    mood: 'spirited', difficulty: 'bold',
    weather: '71° · breezy', occasion: 'lunch / wandering',
    firstPairing: false,
  },
  {
    id: 'o03',
    dare: 'Let a dress do the work of three pieces.',
    name: 'Sunday, but on Purpose',
    defense: ['scarf at the wrist, not the neck', 'boots, not sandals', 'tote half-full of nothing'],
    items: ['i08', 'i13', 'i15', 'i18'],
    palette: ['#E8DEC6', '#8C5A35', '#D4B477', '#9A4F3E'],
    mood: 'unhurried', difficulty: 'soft',
    weather: '76° · sun', occasion: 'market / afternoon',
    firstPairing: true,
  },
  {
    id: 'o04',
    dare: 'Black on black, undone by a single object.',
    name: 'A Severe Romance',
    defense: ['knit half-tucked', 'pleats moving', 'one warm metal against all the dark'],
    items: ['i04', 'i11', 'i14', 'i17'],
    palette: ['#26221F', '#8A6A4E', '#1A1715', '#C9A35A'],
    mood: 'composed', difficulty: 'bold',
    weather: '62° · evening', occasion: 'dinner / late',
    firstPairing: true,
  },
  {
    id: 'o05',
    dare: 'Structure on top. Softness below.',
    name: 'Trench, Reconsidered',
    defense: ['slip below, structure above', 'belt knotted, never buckled', 'white sole grounds it'],
    items: ['i07', 'i06', 'i12', 'i16'],
    palette: ['#1F1C1B', '#B89674', '#EEEAE0', '#6B4423'],
    mood: 'cinematic', difficulty: 'bold',
    weather: '58° · grey', occasion: 'travel day',
    firstPairing: false,
  },
  {
    id: 'o06',
    dare: 'Two muted colors, next to each other.',
    name: 'Greenhouse Afternoon',
    defense: ['shirt over, not in', 'denim cuffed once', 'straw warms the cool'],
    items: ['i03', 'i09', 'i12', 'i15'],
    palette: ['#A8B098', '#6E83A0', '#EEEAE0', '#D4B477'],
    mood: 'gentle', difficulty: 'soft',
    weather: '69° · soft sun', occasion: 'errands / studio',
    firstPairing: false,
  },
];

// ─── Dare variations — multiple outfits that meet the same prompt ──────────
// Used on the "Three ways to meet today's dare" screen. Each variation
// references a dare prompt + a different set of items from the closet that
// also satisfies it.
const VARIATIONS = {
  // for o01's dare: "Silk where you'd normally put cotton."
  o01: [
    { name: 'The Quiet Hour',  items: ['i01', 'i10', 'i14', 'i17'], note: 'silk under wool, tucked loose' },
    { name: 'Slip & Trench',   items: ['i07', 'i06', 'i12', 'i17'], note: 'slip where a tee would go' },
    { name: 'Cami & Denim',    items: ['i01', 'i09', 'i12', 'i18'], note: 'cami where a tee would go' },
  ],
  o02: [
    { name: 'Borrowed from a Painter', items: ['i02', 'i05', 'i09', 'i12'], note: 'brick blazer, tee underneath' },
    { name: 'Brick on Brick',          items: ['i05', 'i18', 'i10', 'i13'], note: 'blazer + scarf, both warm' },
    { name: 'Brick Inverted',          items: ['i03', 'i05', 'i11', 'i13'], note: 'sage under, brick over' },
  ],
  o03: [
    { name: 'Sunday, but on Purpose', items: ['i08', 'i13', 'i15', 'i18'], note: 'sundress, boots, tote' },
    { name: 'Ink, Trenched',          items: ['i07', 'i06', 'i14', 'i17'], note: 'slip + trench, no shirt' },
    { name: 'Bare Ecru',              items: ['i08', 'i12', 'i17'],         note: 'sundress, white sneaker' },
  ],
  o04: [
    { name: 'A Severe Romance', items: ['i04', 'i11', 'i14', 'i17'], note: 'knit, skirt, chain' },
    { name: 'Knit & Trouser',   items: ['i04', 'i10', 'i14', 'i17'], note: 'all dark; one chain' },
    { name: 'Slip in Shadow',   items: ['i07', 'i14', 'i17'],         note: 'slip + heel + chain' },
  ],
  o05: [
    { name: 'Trench, Reconsidered', items: ['i07', 'i06', 'i12', 'i16'], note: 'slip below, coat above' },
    { name: 'Camel & Denim',        items: ['i02', 'i06', 'i09', 'i12'], note: 'tee + trench + denim' },
    { name: 'Soft Knit, Soft Skirt', items: ['i04', 'i06', 'i11', 'i13'], note: 'knit, coat, pleats' },
  ],
  o06: [
    { name: 'Greenhouse Afternoon', items: ['i03', 'i09', 'i12', 'i15'], note: 'sage + denim' },
    { name: 'Sage & Trouser',       items: ['i03', 'i10', 'i13', 'i15'], note: 'sage + chocolate' },
    { name: 'Camel + Cream',        items: ['i02', 'i06', 'i11', 'i12'], note: 'camel coat + cream tee' },
  ],
};

// ─── Lookbook entries (worn / brave moments) ───────────────────────────────
const LOOKBOOK = [
  { date: 'May 19', outfitId: 'o06', note: 'studio + coffee with M.', daredAt: 'Tuesday morning' },
  { date: 'May 17', outfitId: 'o02', note: 'first warm day',           daredAt: 'Sunday morning' },
  { date: 'May 14', outfitId: 'o03', note: 'farmers market',           daredAt: 'Thursday morning' },
  { date: 'May 09', outfitId: 'o04', note: 'dinner at Lyle',           daredAt: 'Saturday morning' },
  { date: 'May 03', outfitId: 'o05', note: 'train to NY',              daredAt: 'Sunday morning' },
  { date: 'Apr 28', outfitId: 'o05', note: 'gallery, evening',         daredAt: 'Friday evening' },
];

// ─── Weekly planner ────────────────────────────────────────────────────────
const WEEK = [
  { day: 'Mon', date: 20, outfitId: 'o01', label: 'gallery opening', planned: true },
  { day: 'Tue', date: 21, outfitId: 'o06', label: 'studio',           planned: true },
  { day: 'Wed', date: 22, outfitId: null,  label: 'open',             planned: false },
  { day: 'Thu', date: 23, outfitId: 'o03', label: 'market am',        planned: true },
  { day: 'Fri', date: 24, outfitId: null,  label: 'open',             planned: false },
  { day: 'Sat', date: 25, outfitId: 'o04', label: 'dinner / Lyle',    planned: true },
  { day: 'Sun', date: 26, outfitId: null,  label: 'open',             planned: false },
];

// ─── Voice presets — playful/conspiratorial register ───────────────────────
const VOICES = {
  playful: {
    label: 'Playful',
    intro:    'TODAY\'S DARE',
    accept:   'I\'LL WEAR IT',
    variants: 'SHOW ME OPTIONS',
    another:  'DARE ME AGAIN',
    statusFirst: 'a brand-new pairing for you',
    statusReturn: (n) => `you\'ve done this one ${n}× — still good`,
  },
  soft: {
    label: 'Soft',
    intro:    'YOUR LOOK FOR TODAY',
    accept:   'WEAR THIS',
    variants: 'OTHER WAYS',
    another:  'TRY SOMETHING ELSE',
    statusFirst: 'this would be a first',
    statusReturn: (n) => `worn ${n}× before`,
  },
  bold: {
    label: 'Bold',
    intro:    'GO ON, THEN',
    accept:   'ACCEPT THE DARE',
    variants: 'THREE WAYS',
    another:  'HARDER',
    statusFirst: 'never worn this combination',
    statusReturn: (n) => `repeat (${n} times)`,
  },
};

// ─── Stats — bravery, not cost ─────────────────────────────────────────────
const STATS = {
  itemsOwned: 18,
  firstPairings: 47,
  firstPairingsGoal: 100,
  combosUntried: 265,
  daresAccepted: 47,
  daresShown: 64,
  braveStreak: 12,           // days in a row of accepting the dare
  longestStreak: 23,
  monthsBraver: '4 months brave',
  // Kept as a small data point but no longer the headline
  costPerWearAvg: 4.12,
  unspentYTD: 1840,
  // Most-and-least worn — soft narrative, not optimization
  topItem: { id: 'i12', wears: 88 },
  loneliest: { id: 'i11', wears: 6, lastWorn: 'Mar 30' },
};

// ─── Special Issues — themed dare packs (monetization surface) ─────────────
const SPECIAL_ISSUES = [
  {
    id: 'iss01',
    title: 'The Wedding Guest Issue',
    subtitle: '12 dares, one wardrobe, one summer of weddings.',
    dares: 12,
    price: '$4',
    paid: false,
    cover: { tone: '#E8DEC6', accent: '#9A4F3E', mono: '4 WEDDINGS · 12 DARES' },
    no: '03',
  },
  {
    id: 'iss02',
    title: 'The Color Block Issue',
    subtitle: 'Fourteen days of wearing the one color you keep avoiding.',
    dares: 14,
    price: '$4',
    paid: true,    // already subscribed
    cover: { tone: '#A65538', accent: '#EBE3D2', mono: 'ONE COLOR · 14 DARES' },
    no: '07',
  },
  {
    id: 'iss03',
    title: 'The Travel Issue',
    subtitle: 'Seven days. Seven dares. One carry-on.',
    dares: 7,
    price: '$3',
    paid: false,
    cover: { tone: '#B89674', accent: '#1F1C1B', mono: '7 DAYS · ONE BAG' },
    no: '12',
  },
  {
    id: 'iss04',
    title: 'The 30-Day First-Pairing Challenge',
    subtitle: 'A new combination every day, none of them repeated.',
    dares: 30,
    price: '$6',
    paid: false,
    cover: { tone: '#26221F', accent: '#C9A35A', mono: '30 DAYS · 30 FIRSTS' },
    no: '15',
  },
  {
    id: 'iss05',
    title: 'The All-Black Issue',
    subtitle: 'Black on black on black. Fifteen ways.',
    dares: 15,
    price: '$4',
    paid: false,
    cover: { tone: '#1A1715', accent: '#A8B098', mono: 'NOIR · 15 DARES' },
    no: '08',
  },
];

// ─── Onboarding categories — checklist OR photo mode per category ──────────
// `defaultMode` defines what the Mixed onboarding mode uses for each category.
// Clothing → checklist (basics are interchangeable; a "white tee" is a white tee).
// Shoes/bags/accessories → photo (these have personality; generic labels lose info).
// The user can toggle per category in the flow.
const CHECKLIST_CATEGORIES = [
  {
    id: 'tops',     label: 'Tops',       icon: '◍', defaultMode: 'checklist',
    rationale: 'basics are interchangeable',
    options: [
      'White tee', 'Black tee', 'Cream silk camisole', 'Ribbed tank',
      'White button-down', 'Sage button-down', 'Black turtleneck',
      'Cashmere crewneck', 'Striped Breton', 'Linen blouse',
      'Oversized shirt', 'Wool sweater',
    ],
  },
  {
    id: 'bottoms',  label: 'Bottoms',    icon: '◫', defaultMode: 'checklist',
    rationale: 'cut + color is enough',
    options: [
      'Wide-leg denim', 'Skinny jeans', 'Black trouser', 'Chocolate trouser',
      'Pleated midi skirt', 'Mini skirt', 'White denim', 'Linen trouser',
      'Bell-bottom jeans', 'Cargo pant',
    ],
  },
  {
    id: 'dresses',  label: 'Dresses',    icon: '◊', defaultMode: 'checklist',
    rationale: 'silhouette + color reads',
    options: [
      'Black slip dress', 'Sundress, ecru', 'Wrap dress', 'Shirt dress',
      'Maxi dress', 'Black mini', 'Linen dress',
    ],
  },
  {
    id: 'outerwear',label: 'Outerwear',  icon: '☐', defaultMode: 'checklist',
    rationale: 'shape + tone tells the story',
    options: [
      'Camel trench', 'Wool blazer', 'Denim jacket', 'Leather jacket',
      'Cashmere coat', 'Puffer', 'Bomber',
    ],
  },
  {
    id: 'shoes',    label: 'Shoes',      icon: '◗', defaultMode: 'photo',
    rationale: 'the specific pair has character',
    options: [
      'White leather sneaker', 'Black mary jane', 'Cognac ankle boot',
      'Loafer', 'Ballet flat', 'Birkenstock', 'Heeled mule',
      'Knee-high boot', 'White sneaker',
    ],
  },
  {
    id: 'bags',     label: 'Bags',       icon: '⌐', defaultMode: 'photo',
    rationale: 'shape and worn-in-ness matter',
    options: [
      'Straw market tote', 'Crossbody', 'Black tote', 'Clutch',
      'Bucket bag', 'Mini bag',
    ],
  },
  {
    id: 'accessories',label: 'Accessories',icon: '○', defaultMode: 'photo',
    rationale: 'jewelry + frames are personal',
    options: [
      'Tortoise sunglasses', 'Black sunglasses', 'Gold rope chain',
      'Silver hoops', 'Silk hair scarf', 'Leather belt',
      'Wide belt', 'Bracelet stack',
    ],
  },
];

// ─── Onboarding mode presets ───────────────────────────────────────────────
const ONBOARDING_MODES = [
  {
    id: 'checklist',
    label: 'Quick checklist',
    subtitle: '5 minutes. Pick from a list. No camera.',
    time: '~5 min',
    detail: 'Best if you want to get to the dares fast and your closet is mostly basics.',
  },
  {
    id: 'mixed',
    label: 'Mixed',
    subtitle: 'Checklist your clothes. Photograph the pieces with character.',
    time: '~15 min',
    detail: 'Recommended. Clothing items get the checklist (faster); shoes, bags, and accessories get a real photo (since those pieces are more about the specific object).',
    recommended: true,
  },
  {
    id: 'photo',
    label: 'Photograph everything',
    subtitle: 'Take a picture of every piece. Most detailed.',
    time: '~45 min',
    detail: 'Best if you love your closet visually and want every piece to look like itself.',
  },
];

// Common color swatches offered after ticking an item
const COLOR_SWATCHES = [
  { name: 'Ivory',     hex: '#F0EBDD' },
  { name: 'Cream',     hex: '#EBE3D2' },
  { name: 'Camel',     hex: '#B89674' },
  { name: 'Sand',      hex: '#D4B477' },
  { name: 'Brick',     hex: '#A65538' },
  { name: 'Cognac',    hex: '#8C5A35' },
  { name: 'Chocolate', hex: '#5B4233' },
  { name: 'Sage',      hex: '#A8B098' },
  { name: 'Navy',      hex: '#3D4B5C' },
  { name: 'Slate',     hex: '#6E83A0' },
  { name: 'Ink',       hex: '#1A1715' },
  { name: 'White',     hex: '#EEEAE0' },
];

// ─── Helpers ───────────────────────────────────────────────────────────────
const itemById   = (id) => CLOSET_ITEMS.find(i => i.id === id);
const outfitById = (id) => OUTFITS.find(o => o.id === id);

// Expose to window so other Babel scripts can read them.
Object.assign(window, {
  CLOSET_ITEMS, OUTFITS, VARIATIONS, LOOKBOOK, WEEK, VOICES, STATS,
  SPECIAL_ISSUES, CHECKLIST_CATEGORIES, COLOR_SWATCHES, ONBOARDING_MODES,
  itemById, outfitById,
});
