// dare.jsx — Main interactive prototype for DARE.
// Today's Dare = a creative prompt + an outfit that fulfills it + variations.
// Editorial typography, playful-conspiratorial voice, no commerce.
//
// Reads CLOSET_ITEMS / OUTFITS / VARIATIONS / LOOKBOOK / WEEK / VOICES /
// STATS / SPECIAL_ISSUES / CHECKLIST_CATEGORIES / COLOR_SWATCHES from window.
// Uses ItemTile, MonoCap, EditorialHeadline, SwatchRow from shared.jsx.

const { useState, useMemo, useEffect, useRef } = React;

// ─── Theme tokens ──────────────────────────────────────────────────────────
const THEMES = {
  paper: {
    name: 'paper', label: 'Paper',
    bg: '#F2EDE3', card: '#F8F4EA',  ink: '#1A1715',
    muted: 'rgba(26,23,21,0.55)', faint: 'rgba(26,23,21,0.3)',
    accent: '#B5503A', accent2: '#7B8266',
    rule: 'rgba(26,23,21,0.15)',
  },
  noir: {
    name: 'noir', label: 'Noir',
    bg: '#16140F', card: '#1F1C16', ink: '#F1ECDE',
    muted: 'rgba(241,236,222,0.55)', faint: 'rgba(241,236,222,0.3)',
    accent: '#D9A55C', accent2: '#A89077',
    rule: 'rgba(241,236,222,0.15)',
  },
  earth: {
    name: 'earth', label: 'Earth',
    bg: '#EAE2D0', card: '#F1EAD8', ink: '#322519',
    muted: 'rgba(50,37,25,0.6)', faint: 'rgba(50,37,25,0.35)',
    accent: '#8E6A3C', accent2: '#6F7B5A',
    rule: 'rgba(50,37,25,0.16)',
  },
};

// ─── Layout primitives ─────────────────────────────────────────────────────
function PageShell({ theme, children, pad = '0 22px' }) {
  return (
    <div style={{
      background: theme.bg, minHeight: '100%', color: theme.ink,
      fontFamily: 'DM Sans, ui-sans-serif, system-ui',
      paddingBottom: 120,
    }}>
      <div style={{ padding: pad }}>{children}</div>
    </div>
  );
}

function Wordmark({ theme, size = 22 }) {
  return (
    <div style={{
      fontFamily: 'Cormorant Garamond, serif',
      fontWeight: 600, fontSize: size,
      letterSpacing: '0.06em', color: theme.ink, lineHeight: 1,
      fontStyle: 'normal',
    }}>DARE<span style={{ color: theme.accent }}>.</span></div>
  );
}

function Masthead({ theme, badge }) {
  return (
    <div style={{
      paddingTop: 52, paddingBottom: 12,
      display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
      borderBottom: `0.5px solid ${theme.rule}`,
    }}>
      <Wordmark theme={theme} />
      <MonoCap color={theme.muted} size={9}>{badge || 'NO. 47 · MAY 20'}</MonoCap>
    </div>
  );
}

function PillButton({ children, onClick, theme, primary = false, small = false, style = {} }) {
  return (
    <button onClick={onClick} style={{
      border: 'none', cursor: 'pointer',
      background: primary ? theme.ink : 'transparent',
      color: primary ? theme.bg : theme.ink,
      boxShadow: primary ? 'none' : `inset 0 0 0 0.75px ${theme.ink}`,
      fontFamily: 'JetBrains Mono, ui-monospace, monospace',
      fontSize: small ? 9 : 10,
      letterSpacing: '0.16em', textTransform: 'uppercase',
      padding: small ? '8px 14px' : '12px 18px',
      borderRadius: 999, lineHeight: 1, fontWeight: 500,
      whiteSpace: 'nowrap',
      ...style,
    }}>{children}</button>
  );
}

// ─── Outfit Flat-lay ───────────────────────────────────────────────────────
function FlatLay({ outfit, theme, size = 'large', onItemTap, items }) {
  const ids = items || outfit.items;
  const list = ids.map(itemById).filter(Boolean);
  const tileSize = size === 'large' ? 92 : size === 'medium' ? 72 : 54;
  return (
    <div style={{
      background: theme.card, padding: size === 'large' ? '22px 18px 16px' : '14px 12px',
      position: 'relative',
      boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.06)',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: list.length <= 4 ? '1fr 1fr' : '1fr 1fr 1fr',
        gap: size === 'large' ? 8 : 6, justifyItems: 'center',
      }}>
        {list.map((it, idx) => {
          const Tag = onItemTap ? 'button' : 'div';
          return (
            <Tag key={it.id} onClick={onItemTap ? () => onItemTap(it) : undefined} style={{
              border: 'none', background: 'transparent', padding: 0,
              cursor: onItemTap ? 'pointer' : 'default',
              transform: idx % 2 === 0 ? 'rotate(-1.2deg)' : 'rotate(0.8deg)',
            }}>
              <ItemTile item={it} size={tileSize} paper={theme.bg} accent={theme.accent} />
            </Tag>
          );
        })}
      </div>
    </div>
  );
}

// ─── Bottom navigation ─────────────────────────────────────────────────────
function BottomNav({ current, onNav, theme }) {
  const items = [
    { id: 'today',  label: 'Today',  icon: '◐' },
    { id: 'closet', label: 'Closet', icon: '▦' },
    { id: 'dare',   label: 'Dare',   icon: '✦', center: true },
    { id: 'looks',  label: 'Looks',  icon: '◇' },
    { id: 'plan',   label: 'Plan',   icon: '☷' },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 40,
      background: theme.bg,
      borderTop: `0.5px solid ${theme.rule}`,
      paddingTop: 8, paddingBottom: 32, paddingLeft: 6, paddingRight: 6,
      display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end',
    }}>
      {items.map(it => {
        const active = current === it.id;
        const tint = active ? theme.accent : theme.muted;
        if (it.center) {
          return (
            <button key={it.id} onClick={() => onNav(it.id)} style={{
              border: 'none', cursor: 'pointer',
              background: theme.ink, color: theme.bg,
              width: 52, height: 52, borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: 'translateY(-14px)',
              boxShadow: '0 6px 18px rgba(0,0,0,0.18)',
              fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontStyle: 'italic',
            }}>{it.icon}</button>
          );
        }
        return (
          <button key={it.id} onClick={() => onNav(it.id)} style={{
            border: 'none', background: 'transparent', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            color: tint, width: 56, padding: '4px 0',
          }}>
            <span style={{ fontSize: 16, lineHeight: 1, fontFamily: 'serif' }}>{it.icon}</span>
            <span style={{
              fontFamily: 'JetBrains Mono, ui-monospace, monospace',
              fontSize: 8, letterSpacing: '0.14em', textTransform: 'uppercase',
            }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── Today screen — Today's Dare ───────────────────────────────────────────
function TodayScreen({ theme, voice, onNav, outfit, nextDare, subscriber }) {
  const [showVariations, setShowVariations] = useState(false);
  const variations = VARIATIONS[outfit.id] || [];

  return (
    <PageShell theme={theme}>
      <Masthead theme={theme} badge={subscriber ? `SUBSCRIBER · NO. 47` : `NO. 47 · MAY 20`} />

      {/* Issue caption + difficulty */}
      <div style={{ paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <MonoCap color={theme.accent} size={9}>{voice.intro}</MonoCap>
        <MonoCap color={theme.muted} size={9}>{outfit.weather} · {outfit.difficulty.toUpperCase()}</MonoCap>
      </div>

      {/* THE DARE — the editorial headline */}
      <EditorialHeadline size={40} color={theme.ink} style={{ marginTop: 6, lineHeight: 1.05 }}>
        {outfit.dare}
      </EditorialHeadline>

      {/* Editor's defense — the why */}
      <div style={{
        marginTop: 10, paddingTop: 10, paddingBottom: 4,
        display: 'flex', alignItems: 'baseline', gap: 8,
      }}>
        <MonoCap color={theme.faint} size={8}>EDITOR'S NOTE</MonoCap>
        <span style={{
          fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
          fontSize: 15, color: theme.muted, lineHeight: 1.3, flex: 1,
        }}>{outfit.name}. A way to do it from what you own.</span>
      </div>

      {/* The outfit that meets the dare */}
      <div style={{ marginTop: 12 }}>
        <FlatLay outfit={outfit} theme={theme} size="large"
                 onItemTap={(it) => onNav('item', { itemId: it.id })} />
      </div>

      {/* Defense / notes — marginalia */}
      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 7 }}>
        {outfit.defense.map((n, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span style={{
              fontFamily: 'JetBrains Mono, monospace', fontSize: 9,
              color: theme.faint, letterSpacing: '0.1em',
            }}>0{i + 1}</span>
            <span style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 16, fontStyle: 'italic', color: theme.ink, lineHeight: 1.3,
            }}>{n}</span>
          </div>
        ))}
      </div>

      {/* Status: first pairing? */}
      <div style={{
        marginTop: 20, padding: '12px 0',
        borderTop: `0.5px solid ${theme.rule}`,
        borderBottom: `0.5px solid ${theme.rule}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <MonoCap color={theme.muted} size={9}>{outfit.firstPairing ? 'FIRST PAIRING' : 'WORN BEFORE'}</MonoCap>
          <div style={{
            fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
            fontSize: 15, color: theme.ink, marginTop: 2,
          }}>{outfit.firstPairing ? voice.statusFirst : voice.statusReturn(2)}</div>
        </div>
        <SwatchRow colors={outfit.palette} size={10} />
      </div>

      {/* CTAs */}
      <div style={{ marginTop: 18, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <PillButton theme={theme} primary onClick={() => onNav('plan')} style={{ flex: '1 1 auto' }}>
          {voice.accept}
        </PillButton>
        <PillButton theme={theme} onClick={() => setShowVariations(true)}>
          {voice.variants}
        </PillButton>
      </div>
      <div style={{ marginTop: 8 }}>
        <button onClick={nextDare} style={{
          border: 'none', background: 'transparent', cursor: 'pointer',
          fontFamily: 'JetBrains Mono, monospace', fontSize: 9,
          letterSpacing: '0.16em', color: theme.muted, padding: '8px 0',
          textTransform: 'uppercase', textDecoration: 'underline',
          textUnderlineOffset: 4, textDecorationThickness: 0.5,
        }}>↻ {voice.another}</button>
      </div>

      {/* Footer caption — bravery counter, not money */}
      <div style={{ marginTop: 28 }}>
        <MonoCap color={theme.faint} size={8}>{STATS.firstPairings} OF {STATS.firstPairingsGoal} FIRST PAIRINGS · {STATS.braveStreak}-DAY STREAK</MonoCap>
      </div>

      {/* Variations sheet */}
      {showVariations && (
        <VariationsSheet
          outfit={outfit} variations={variations} theme={theme} voice={voice}
          onClose={() => setShowVariations(false)}
          onPick={() => { setShowVariations(false); onNav('plan'); }}
        />
      )}
    </PageShell>
  );
}

// ─── Variations sheet — 3 ways to meet the dare ────────────────────────────
function VariationsSheet({ outfit, variations, theme, voice, onClose, onPick }) {
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 30,
      background: 'rgba(0,0,0,0.35)',
      display: 'flex', alignItems: 'flex-end',
      animation: 'fadeIn 250ms ease',
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: theme.bg, width: '100%',
        borderTopLeftRadius: 24, borderTopRightRadius: 24,
        padding: '14px 22px 100px',
        animation: 'slideUp 320ms cubic-bezier(.2,.7,.3,1)',
        maxHeight: '88%', overflowY: 'auto',
      }}>
        {/* Handle */}
        <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 8 }}>
          <div style={{ width: 42, height: 4, borderRadius: 2, background: theme.rule }} />
        </div>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
          paddingBottom: 10, borderBottom: `0.5px solid ${theme.rule}`,
        }}>
          <MonoCap color={theme.muted} size={9}>SAME DARE · THREE WAYS</MonoCap>
          <button onClick={onClose} style={{
            border: 'none', background: 'transparent', cursor: 'pointer',
            fontFamily: 'JetBrains Mono, monospace', fontSize: 9,
            letterSpacing: '0.14em', color: theme.muted,
          }}>CLOSE</button>
        </div>
        <EditorialHeadline size={26} color={theme.ink} style={{ marginTop: 10 }}>
          {outfit.dare}
        </EditorialHeadline>
        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {variations.map((v, i) => (
            <button key={i} onClick={onPick} style={{
              border: 'none', background: theme.card, padding: '14px 14px',
              cursor: 'pointer', textAlign: 'left',
              display: 'flex', gap: 12, alignItems: 'center', width: '100%',
            }}>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
                fontSize: 26, color: theme.accent, lineHeight: 1, width: 22,
              }}>{String.fromCharCode(65 + i)}</div>
              <div style={{ display: 'flex', gap: 4 }}>
                {v.items.slice(0, 4).map(id => (
                  <ItemTile key={id} item={itemById(id)} size={42} paper={theme.bg} />
                ))}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
                  fontSize: 15, color: theme.ink, lineHeight: 1.1,
                }}>{v.name}</div>
                <div style={{ marginTop: 3 }}>
                  <MonoCap color={theme.muted} size={8}>{v.note.toUpperCase()}</MonoCap>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: none; } }
      `}</style>
    </div>
  );
}

Object.assign(window, {
  THEMES, PageShell, Wordmark, Masthead, PillButton, FlatLay, BottomNav,
  TodayScreen, VariationsSheet,
});
