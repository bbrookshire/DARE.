// shared.jsx — ItemTile placeholders + shared editorial primitives for ENCORE.
// Keeps SVG simple (per design guidelines): rectangles, ovals, with a swatch
// background and a mono label. Proportions vary by garment "shape" so a dress
// reads taller than a tee, a shoe wider than a ring, etc.

// Shape → tile proportions (relative within a square tile) + caption
const SHAPE_DIMS = {
  tank:    { w: 0.55, h: 0.62, r: 0.06, kind: 'top'   },
  tee:     { w: 0.62, h: 0.55, r: 0.08, kind: 'top'   },
  shirt:   { w: 0.66, h: 0.62, r: 0.06, kind: 'top'   },
  knit:    { w: 0.62, h: 0.65, r: 0.10, kind: 'top'   },
  blazer:  { w: 0.74, h: 0.70, r: 0.06, kind: 'top'   },
  dress:   { w: 0.45, h: 0.80, r: 0.20, kind: 'dress' },
  jeans:   { w: 0.46, h: 0.78, r: 0.06, kind: 'pants' },
  trouser: { w: 0.42, h: 0.78, r: 0.04, kind: 'pants' },
  skirt:   { w: 0.62, h: 0.55, r: 0.04, kind: 'skirt' },
  sneak:   { w: 0.74, h: 0.40, r: 0.35, kind: 'shoe'  },
  boot:    { w: 0.58, h: 0.55, r: 0.18, kind: 'shoe'  },
  heel:    { w: 0.68, h: 0.36, r: 0.45, kind: 'shoe'  },
  bag:     { w: 0.56, h: 0.52, r: 0.10, kind: 'bag'   },
  belt:    { w: 0.80, h: 0.16, r: 0.50, kind: 'acc'   },
  scarf:   { w: 0.66, h: 0.30, r: 0.05, kind: 'acc'   },
  glasses: { w: 0.70, h: 0.22, r: 0.50, kind: 'acc'   },
  ring:    { w: 0.34, h: 0.34, r: 0.50, kind: 'acc'   },
  hat:     { w: 0.70, h: 0.35, r: 0.50, kind: 'acc'   },
};

// Returns light/dark text choice from a hex bg
function readableInk(hex) {
  if (!hex) return '#1A1715';
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.6 ? '#1A1715' : '#F2EDE3';
}

// ItemTile — a flat-lay placeholder for a garment.
// Renders a textured paper background with a silhouette shape in the item's
// swatch color. Tasteful, not photoreal.
function ItemTile({ item, size = 110, label = false, paper = '#EFE8DA', accent = '#B5503A' }) {
  if (!item) return null;
  const dim = SHAPE_DIMS[item.shape] || SHAPE_DIMS.tee;
  const tileW = size, tileH = size;
  const shapeW = tileW * dim.w, shapeH = tileH * dim.h;
  const radius = Math.min(shapeW, shapeH) * dim.r;
  const ink = readableInk(item.swatch);

  return (
    <div style={{
      width: tileW, height: tileH, position: 'relative',
      background: paper, borderRadius: 2,
      overflow: 'hidden', flexShrink: 0,
    }}>
      {/* paper grain — very subtle horizontal stripes */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.025) 0 1px, transparent 1px 4px)',
        pointerEvents: 'none',
      }} />
      {/* the silhouette */}
      <div style={{
        position: 'absolute',
        left: (tileW - shapeW) / 2, top: (tileH - shapeH) / 2,
        width: shapeW, height: shapeH,
        background: item.swatch,
        borderRadius: radius,
        boxShadow: '0 1px 0 rgba(0,0,0,0.08), inset 0 0 0 0.5px rgba(0,0,0,0.06)',
      }}>
        {/* faint label inside, very small */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'JetBrains Mono, ui-monospace, monospace',
          fontSize: Math.max(7, size * 0.06),
          letterSpacing: '0.1em',
          color: ink, opacity: 0.45,
          textTransform: 'uppercase',
          textAlign: 'center', padding: 4,
        }}>{dim.kind}</div>
      </div>
      {label && (
        <div style={{
          position: 'absolute', left: 6, bottom: 4,
          fontFamily: 'JetBrains Mono, ui-monospace, monospace',
          fontSize: 8, letterSpacing: '0.06em',
          color: 'rgba(26,23,21,0.5)',
        }}>{item.id.toUpperCase()}</div>
      )}
    </div>
  );
}

// MonoCap — small uppercase monospace label
function MonoCap({ children, color = 'rgba(26,23,21,0.55)', size = 10, style = {} }) {
  return (
    <span style={{
      fontFamily: 'JetBrains Mono, ui-monospace, monospace',
      fontSize: size, letterSpacing: '0.14em',
      color, textTransform: 'uppercase',
      ...style,
    }}>{children}</span>
  );
}

// EditorialHeadline — italic serif headline
function EditorialHeadline({ children, size = 32, weight = 500, color = '#1A1715', style = {} }) {
  return (
    <h2 style={{
      fontFamily: 'Cormorant Garamond, Cormorant, serif',
      fontSize: size, fontWeight: weight,
      fontStyle: 'italic', lineHeight: 1.05,
      letterSpacing: '-0.01em',
      color, margin: 0,
      textWrap: 'pretty',
      ...style,
    }}>{children}</h2>
  );
}

// PaperBackground — page background with subtle texture
function PaperBackground({ children, tone = '#F2EDE3', style = {} }) {
  return (
    <div style={{
      background: tone, minHeight: '100%', position: 'relative',
      ...style,
    }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `radial-gradient(circle at 30% 20%, rgba(0,0,0,0.025) 0%, transparent 50%),
                          radial-gradient(circle at 70% 80%, rgba(0,0,0,0.02) 0%, transparent 50%)`,
      }} />
      <div style={{ position: 'relative' }}>{children}</div>
    </div>
  );
}

// DateStamp — corner mono datestamp like a polaroid
function DateStamp({ date, style = {} }) {
  return (
    <div style={{
      fontFamily: 'JetBrains Mono, ui-monospace, monospace',
      fontSize: 9, letterSpacing: '0.12em',
      color: 'rgba(26,23,21,0.45)',
      textTransform: 'uppercase',
      ...style,
    }}>{date}</div>
  );
}

// SwatchRow — small color dots showing an outfit's palette
function SwatchRow({ colors, size = 8, gap = 4 }) {
  return (
    <div style={{ display: 'flex', gap }}>
      {colors.map((c, i) => (
        <div key={i} style={{
          width: size, height: size, borderRadius: '50%',
          background: c, boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.12)',
        }} />
      ))}
    </div>
  );
}

Object.assign(window, {
  ItemTile, MonoCap, EditorialHeadline, PaperBackground, DateStamp, SwatchRow,
  readableInk,
});
