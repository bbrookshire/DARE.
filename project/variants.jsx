// variants.jsx — Visualization style variants for the Today's Dare hero,
// shown on the design canvas alongside the main interactive prototype.
//
// Each variant renders the same dare (creative prompt + outfit) using a
// different visual treatment of the items: flat-lay, polaroid stack,
// mood-board collage, body-order stack.

// ─── Visualization Style A: Polaroid stack ─────────────────────────────────
function PolaroidStack({ outfit, theme }) {
  const items = outfit.items.map(itemById).filter(Boolean);
  const angles = [-4, 3, -2, 5, -3];
  return (
    <div style={{
      position: 'relative', height: 260, padding: '14px 0',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {items.slice(0, 5).map((it, i) => (
        <div key={it.id} style={{
          position: 'absolute', left: `${15 + i * 14}%`, top: 12 + (i % 2) * 24,
          transform: `rotate(${angles[i]}deg)`,
          background: '#FBF7EC', padding: '8px 8px 16px',
          boxShadow: '0 6px 16px rgba(0,0,0,0.12), 0 0 0 0.5px rgba(0,0,0,0.06)',
        }}>
          <ItemTile item={it} size={78} paper={'#FBF7EC'} />
          <div style={{
            marginTop: 6, fontFamily: 'JetBrains Mono, monospace',
            fontSize: 7, letterSpacing: '0.1em', color: 'rgba(26,23,21,0.5)',
            textTransform: 'uppercase', textAlign: 'center',
          }}>{it.id}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Visualization Style B: Mood-board collage ─────────────────────────────
function MoodCollage({ outfit, theme }) {
  const items = outfit.items.map(itemById).filter(Boolean);
  return (
    <div style={{
      position: 'relative', minHeight: 300, padding: 8, background: theme.card,
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.08) 1px, transparent 1px)',
        backgroundSize: '14px 14px', opacity: 0.4,
      }} />
      <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {items.slice(0, 4).map((it, i) => (
          <div key={it.id} style={{
            transform: i === 0 ? 'rotate(-2deg)' : i === 1 ? 'translateY(20px) rotate(1.5deg)' : i === 2 ? 'rotate(2deg)' : 'translateY(-12px) rotate(-1deg)',
            position: 'relative',
          }}>
            <ItemTile item={it} size={108} paper={theme.bg} />
            <div style={{
              position: 'absolute',
              top: i % 2 === 0 ? -6 : 'auto',
              bottom: i % 2 === 0 ? 'auto' : -6,
              right: i % 2 === 0 ? -10 : 'auto',
              left: i % 2 === 0 ? 'auto' : -10,
              transform: `rotate(${i % 2 === 0 ? 8 : -6}deg)`,
              fontFamily: 'Caveat, "Comic Sans MS", cursive',
              fontSize: 14, color: theme.accent,
              background: theme.bg, padding: '2px 5px',
              whiteSpace: 'nowrap',
            }}>{['+ weight', 'as anchor', '× tortoise', 'soft'][i]}</div>
          </div>
        ))}
      </div>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <path d="M 80 90 Q 120 60 180 80" stroke={theme.ink} strokeWidth="0.75" fill="none" strokeDasharray="2 3" opacity="0.4"/>
        <path d="M 100 200 Q 150 230 200 210" stroke={theme.ink} strokeWidth="0.75" fill="none" strokeDasharray="2 3" opacity="0.4"/>
      </svg>
    </div>
  );
}

// ─── Visualization Style C: Body-order stack ───────────────────────────────
function MannequinStack({ outfit, theme }) {
  const items = outfit.items.map(itemById).filter(Boolean);
  const order = ['Top', 'Dress', 'Outerwear', 'Bottom', 'Shoes', 'Bag', 'Accessory'];
  const sorted = [...items].sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type));
  return (
    <div style={{
      padding: '18px 16px', background: theme.card,
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
      position: 'relative',
    }}>
      <div style={{
        position: 'absolute', left: '50%', top: 16, bottom: 16,
        width: 0.5, background: theme.rule,
      }} />
      {sorted.map((it) => (
        <div key={it.id} style={{
          display: 'flex', alignItems: 'center', gap: 14, width: '100%', zIndex: 1,
        }}>
          <div style={{
            flex: 1, textAlign: 'right', minWidth: 0,
            fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
            fontSize: 13, color: theme.ink, lineHeight: 1.1,
          }}>{it.name}</div>
          <div style={{ background: theme.card, padding: 1 }}>
            <ItemTile item={it} size={48} paper={theme.card} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <MonoCap color={theme.faint} size={7}>{it.type.toUpperCase()}</MonoCap>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── DareCard — a static "Today's Dare" card for canvas variants ───────────
function DareCard({ theme, outfit, voice, Visualization, badge }) {
  return (
    <div style={{
      background: theme.bg, color: theme.ink, padding: '36px 22px 24px',
      fontFamily: 'DM Sans, sans-serif', height: '100%', boxSizing: 'border-box',
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        paddingBottom: 10, borderBottom: `0.5px solid ${theme.rule}`,
      }}>
        <Wordmark theme={theme} size={20} />
        <MonoCap color={theme.muted} size={9}>{badge || 'NO. 47'}</MonoCap>
      </div>

      <div style={{ paddingTop: 12, display: 'flex', justifyContent: 'space-between' }}>
        <MonoCap color={theme.accent} size={9}>{voice.intro}</MonoCap>
        <MonoCap color={theme.muted} size={9}>{outfit.weather}</MonoCap>
      </div>

      <EditorialHeadline size={32} color={theme.ink} style={{ marginTop: 6, lineHeight: 1.05 }}>
        {outfit.dare}
      </EditorialHeadline>

      <div style={{
        marginTop: 8, fontFamily: 'Cormorant Garamond, serif',
        fontStyle: 'italic', fontSize: 14, color: theme.muted, lineHeight: 1.3,
      }}>{outfit.name}. A way to do it from what you own.</div>

      <div style={{ marginTop: 14 }}>
        <Visualization outfit={outfit} theme={theme} />
      </div>

      <div style={{
        marginTop: 14, paddingTop: 12, borderTop: `0.5px solid ${theme.rule}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{
          fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
          fontSize: 13, color: theme.ink,
        }}>{outfit.firstPairing ? voice.statusFirst : voice.statusReturn(2)}</div>
        <SwatchRow colors={outfit.palette} size={9} />
      </div>
    </div>
  );
}

Object.assign(window, {
  PolaroidStack, MoodCollage, MannequinStack, DareCard,
});
