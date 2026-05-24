// the-dare-engine.jsx — Design document content: principles, families,
// generation logic, failure modes. Rendered by The Dare Engine.html.

// ─── Principles: what makes a great DARE ───────────────────────────────────
const PRINCIPLES = [
  {
    no: '01',
    title: 'Specific enough to act on. Vague enough to surprise.',
    body: '"Wear blue" is too vague. "Wear the brick blazer with the sundress" is just a recommendation in a costume. The sweet spot is a constraint with multiple solutions — a rule the user can satisfy in three different ways from their closet.',
  },
  {
    no: '02',
    title: 'A creative move, not a recommendation.',
    body: 'A dare uses second person, present tense, and gives a reason to act. Compare: "we suggest the silk camisole today" (recommendation) vs "today: silk where you\'d normally put cotton" (dare). One is service. The other is invitation.',
  },
  {
    no: '03',
    title: 'A defensible "why."',
    body: 'Every dare comes with the editor\'s note. Three short fragments. Not "you\'ll look good" — but "silk against wool / tuck loose / a gold sliver at the throat." The defense is the value-add. It teaches taste.',
  },
  {
    no: '04',
    title: 'Provably solvable from this closet.',
    body: 'Dares are generated, not pre-written. The engine verifies a real outfit exists in the user\'s actual closet before serving. A dare with no solution is worse than no dare. If the closet can\'t meet it, the family is skipped.',
  },
  {
    no: '05',
    title: 'Stays surprising over time.',
    body: 'No family repeats within 7 days. No anchor item within 14. A bravery curve that ramps slowly — 60% soft, 30% bold, 10% wild. The wild ones are the ones screenshotted and shared.',
  },
];

// ─── The Seven Families ────────────────────────────────────────────────────
const FAMILIES = [
  {
    id: 'color', no: '01',
    name: 'The Color Rule',
    tagline: 'Make the palette the dare.',
    description: 'A constraint or invitation about color. The most accessible family — color is easy to grasp, hard to master. Useful daily without ever feeling repetitive, since the palette space is enormous and every wardrobe has its underused colors.',
    examples: [
      'A color you only wear once a year.',
      'Two muted colors, next to each other.',
      'Ton-sur-ton — three shades of the same color.',
      'One bright thing in an otherwise quiet outfit.',
      'A color you usually save for accessories, but bigger.',
    ],
    logic: {
      reads: 'closet items, swatch hues, wear timestamps',
      rules: 'anchor color has < 5 wears in last 365 days · at least 2 complementary pieces exist · not used in last 14 days',
      writes: 'anchor item · 2–3 neutrals or supporting tones · defense referencing the color move',
    },
    sampleDareOutfit: 'o02', // brick blazer
  },
  {
    id: 'texture', no: '02',
    name: 'The Material Clash',
    tagline: 'Make the fabric the dare.',
    description: 'Pairing fabrics in unexpected ways — silk with denim, leather with linen, knit with chiffon. The dare is in the *tactile* logic, not the visual. Most users dress in one texture register; clashes teach dimension.',
    examples: [
      'Silk where you\'d normally put cotton.',
      'Leather with linen.',
      'Something soft against something structured.',
      'A knit, a denim, a metal.',
      'Wool that touches skin.',
    ],
    logic: {
      reads: 'item.fabric tags (from AI tagging or checklist)',
      rules: 'at least 2 pieces with contrasting texture families · not paired in last 30 days · outfit composability check',
      writes: 'two pieces from clashing fabrics · third piece as bridge · defense citing tactile contrast',
    },
    sampleDareOutfit: 'o01', // silk cami + wool blazer
  },
  {
    id: 'constraint', no: '03',
    name: 'The Limitation',
    tagline: 'A hard rule that forces creativity.',
    description: 'Constraint dares remove options on purpose. "Three pieces. No more." "Nothing you wore this week." "One color." The point is exactly that the user has to work within a fence. Wordle-like; the limit IS the game.',
    examples: [
      'Three pieces. No more.',
      'Nothing you wore this week.',
      'One color. Just one.',
      'Only pieces from before 2023.',
      'Top tucked, bottom loose. Or vice versa.',
    ],
    logic: {
      reads: 'recent wear history (for "nothing you wore"), purchase dates, item count by category',
      rules: 'constraint must be satisfiable · solution must exist with at least 3 distinct outfits',
      writes: 'constraint statement · sample outfit meeting it · defense framing the constraint as creative move',
    },
    sampleDareOutfit: 'o03', // dress doing work of three pieces
  },
  {
    id: 'swap', no: '04',
    name: 'The Role Reversal',
    tagline: 'Move a piece out of its usual context.',
    description: 'Take a piece designed for X and use it for Y. A slip as a top, a dress under something, workwear for not-work, an evening piece in the morning. The dare names the original function and the new role.',
    examples: [
      'A dress under something.',
      'A slip as a top.',
      'Workwear, but for not-work.',
      'An evening piece in the morning.',
      'A hat indoors.',
    ],
    logic: {
      reads: 'item type, formality tag, time-of-day metadata',
      rules: 'role-swap must be physically possible · piece must have a clear "original use" tag',
      writes: 'swap statement · outfit with the piece in its new role · defense naming the move',
    },
    sampleDareOutfit: 'o05', // slip dress under trench
  },
  {
    id: 'shape', no: '05',
    name: 'The Silhouette Game',
    tagline: 'Play with proportion.',
    description: 'Dares about shape and silhouette — oversized over narrow, structure on top, no waistline visible, long-over-longer. Less common in daily styling, which is exactly why it surprises. Best when paired with a single defining piece.',
    examples: [
      'Structure on top, softness below.',
      'Oversized over something narrow.',
      'A long thing over a longer thing.',
      'No waistline visible.',
      'The highest part of your closet meets the lowest.',
    ],
    logic: {
      reads: 'item silhouette tags (loose / fitted / oversized), cut',
      rules: 'silhouette types must contrast · at least 2 valid pairings exist',
      writes: 'silhouette rule · top + bottom satisfying it · defense citing proportion',
    },
    sampleDareOutfit: 'o05', // structured trench, soft slip
  },
  {
    id: 'reference', no: '06',
    name: 'The Citation',
    tagline: 'A dare written as homage.',
    description: 'A dare that names a person, place, or scene. "Joan Didion in the 70s." "A French postwoman." "Someone at a gallery opening alone." The reference is the brief — the user fills in their own interpretation from their closet. Often the most memorable family.',
    examples: [
      'Joan Didion in the 70s.',
      'A French postwoman.',
      'Someone at a gallery opening, alone.',
      'As if you just got off a train.',
      'Like you\'re going to disappoint someone.',
    ],
    logic: {
      reads: 'closet inventory, palette · cross-reference editorial library of "looks" (curated dataset)',
      rules: 'closet must contain pieces matching the reference\'s palette/silhouette signature · explanation visible on demand',
      writes: 'reference name · best outfit-match from closet · defense reading the reference into the look',
    },
    sampleDareOutfit: 'o04', // severe romance — Didion-coded
  },
  {
    id: 'anchor', no: '07',
    name: 'The Single Object',
    tagline: 'Build the outfit around one piece.',
    description: 'A dare that begins with a specific item — usually one with a story. The piece you bought and didn\'t wear. Your loneliest piece. The most expensive thing you own. The thing you wore on a first date. Inventory becomes biography.',
    examples: [
      'The piece you bought and didn\'t wear.',
      'A chain that does the talking.',
      'Your loneliest piece — the one with the dust.',
      'The most expensive thing you own.',
      'The piece you wore on a first date.',
    ],
    logic: {
      reads: 'item.wears, item.added, item.cost, item.lastWorn, optional user notes',
      rules: 'anchor must satisfy the chosen anchor-rule (loneliest, most expensive, etc) · supporting outfit must exist',
      writes: 'anchor naming · outfit built around it · defense centering the anchor',
    },
    sampleDareOutfit: 'o04', // pleated skirt as the lonely anchor
  },
];

// ─── Cadence rules ─────────────────────────────────────────────────────────
const CADENCE_RULES = [
  { rule: 'No family repeats within 7 days', why: 'Variety. Prevents "another color one" fatigue.' },
  { rule: 'No anchor item within 14 days', why: 'The same blazer can\'t headline two weeks running.' },
  { rule: '60% soft / 30% bold / 10% wild',  why: 'A bravery curve. Most days are achievable; rare days are screenshot-worthy.' },
  { rule: 'Weather + occasion override',     why: 'Calendar-aware. Wedding tomorrow? Today\'s dare prepares the wardrobe.' },
  { rule: 'User-rejection signal',           why: 'Three "another dare" taps in one week → preference modal asks which families to favor.' },
  { rule: 'Themed weeks every six',          why: 'One week per six is single-family — a Color Block week, a Citation week. Doubles as Special Issue promotion.' },
];

// ─── Failure modes ─────────────────────────────────────────────────────────
const FAILURE_MODES = [
  {
    when: 'Empty or sparse closet',
    do: 'Don\'t serve dares yet. Surface an onboarding nudge ("add 8 more pieces and we\'ll get going"). The promise is integrity — a bad dare is worse than no dare.',
  },
  {
    when: 'Missing category required by dare',
    do: 'Skip the family. A "structure on top, softness below" dare requires outerwear; no outerwear, no dare from this family today.',
  },
  {
    when: 'Every solution already worn this week',
    do: 'Fall back to Constraint family — "nothing you wore this week" is the meta-dare that gracefully handles this case.',
  },
  {
    when: 'User rejects 3 dares in a row',
    do: 'Pause auto-serving. Show "what kind of dares do you want today?" → 4 family chips. Reads the user\'s mood, then resumes.',
  },
  {
    when: 'AI confidence low on closet tagging',
    do: 'Lean toward Color and Constraint families — they rely on minimal metadata. Avoid Texture, Reference, and Anchor until tagging matures.',
  },
];

Object.assign(window, { PRINCIPLES, FAMILIES, CADENCE_RULES, FAILURE_MODES });
