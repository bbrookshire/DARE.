// dare-screens.jsx — Secondary screens for DARE.
// Closet, Item Detail, Lookbook (with Special Issues), Plan, Stats, Add,
// Checklist Onboarding, and the main DareApp shell.
//
// Uses tokens + components from dare.jsx and shared.jsx.

const { useState: useStateS } = React;

// ─── Closet screen ─────────────────────────────────────────────────────────
function ClosetScreen({ theme, onNav }) {
  const [filter, setFilter] = useStateS('All');
  const types = ['All', 'Top', 'Bottom', 'Dress', 'Outerwear', 'Shoes', 'Bag', 'Accessory'];
  const items = filter === 'All' ? CLOSET_ITEMS : CLOSET_ITEMS.filter(i => i.type === filter);

  return (
    <PageShell theme={theme}>
      <div style={{ paddingTop: 52, paddingBottom: 6 }}>
        <MonoCap color={theme.muted} size={9}>YOUR CLOSET · {CLOSET_ITEMS.length} PIECES</MonoCap>
        <EditorialHeadline size={36} color={theme.ink} style={{ marginTop: 6 }}>
          Everything you own.
        </EditorialHeadline>
      </div>

      <div style={{
        display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 12, marginTop: 10,
        marginLeft: -22, paddingLeft: 22, paddingRight: 22, scrollbarWidth: 'none',
      }}>
        {types.map(t => {
          const active = filter === t;
          return (
            <button key={t} onClick={() => setFilter(t)} style={{
              border: 'none', cursor: 'pointer',
              background: active ? theme.ink : 'transparent',
              color: active ? theme.bg : theme.ink,
              boxShadow: active ? 'none' : `inset 0 0 0 0.5px ${theme.rule}`,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase',
              padding: '7px 12px', borderRadius: 999, whiteSpace: 'nowrap',
            }}>{t}</button>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 4 }}>
        {items.map(it => (
          <button key={it.id} onClick={() => onNav('item', { itemId: it.id })}
            style={{ border: 'none', background: 'transparent', padding: 0, cursor: 'pointer', textAlign: 'left' }}>
            <ItemTile item={it} size={108} paper={theme.card} accent={theme.accent} />
            <div style={{
              marginTop: 5, fontFamily: 'Cormorant Garamond, serif',
              fontStyle: 'italic', fontSize: 13, color: theme.ink, lineHeight: 1.15,
            }}>{it.name}</div>
            <div style={{ marginTop: 1 }}>
              <MonoCap color={theme.faint} size={8}>{it.wears}× WORN</MonoCap>
            </div>
          </button>
        ))}
        <button onClick={() => onNav('add')} style={{
          border: `0.75px dashed ${theme.rule}`, background: 'transparent',
          height: 108, cursor: 'pointer',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          gap: 6, padding: 0,
        }}>
          <span style={{
            fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
            fontSize: 26, color: theme.muted, lineHeight: 1,
          }}>+</span>
          <MonoCap color={theme.muted} size={8}>ADD</MonoCap>
        </button>
      </div>
    </PageShell>
  );
}

// ─── Item detail ───────────────────────────────────────────────────────────
function ItemScreen({ theme, itemId, onNav }) {
  const item = itemById(itemId);
  if (!item) return null;
  const appearsIn = OUTFITS.filter(o => o.items.includes(itemId));

  return (
    <PageShell theme={theme}>
      <div style={{
        paddingTop: 52, paddingBottom: 10,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <button onClick={() => onNav('back')} style={{
          border: 'none', background: 'transparent', cursor: 'pointer',
          fontFamily: 'JetBrains Mono, monospace', fontSize: 9,
          letterSpacing: '0.14em', color: theme.muted, padding: 0,
        }}>← BACK</button>
        <MonoCap color={theme.muted} size={9}>{item.type.toUpperCase()} · {item.id.toUpperCase()}</MonoCap>
      </div>

      <div style={{ marginTop: 8, background: theme.card, padding: '28px 0', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <ItemTile item={item} size={200} paper={theme.card} accent={theme.accent} />
        </div>
        <div style={{ position: 'absolute', top: 12, left: 14 }}>
          <MonoCap color={theme.faint} size={8}>FIG. {item.id.slice(1)}</MonoCap>
        </div>
        <div style={{ position: 'absolute', top: 12, right: 14 }}>
          <SwatchRow colors={[item.swatch]} size={10} />
        </div>
      </div>

      <EditorialHeadline size={30} color={theme.ink} style={{ marginTop: 18 }}>
        {item.name}.
      </EditorialHeadline>

      {/* Stats — kept soft. Wear count is celebratory, not optimization. */}
      <div style={{
        marginTop: 16, paddingTop: 14,
        borderTop: `0.5px solid ${theme.rule}`,
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14,
      }}>
        {[
          { label: 'WORN', value: item.wears, suffix: '×' },
          { label: 'IN', value: appearsIn.length, suffix: ' looks' },
          { label: 'LAST', value: item.lastWorn, suffix: '' },
        ].map(s => (
          <div key={s.label}>
            <MonoCap color={theme.muted} size={8}>{s.label}</MonoCap>
            <div style={{
              marginTop: 4, fontFamily: 'Cormorant Garamond, serif',
              fontStyle: 'italic', fontSize: 22, color: theme.ink, lineHeight: 1,
            }}>{s.value}<span style={{ color: theme.faint, fontSize: 14 }}>{s.suffix}</span></div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 22 }}>
        <MonoCap color={theme.muted} size={9}>DARES THIS PIECE CAN MEET</MonoCap>
        <div style={{
          display: 'flex', gap: 8, overflowX: 'auto', marginTop: 10,
          marginLeft: -22, paddingLeft: 22, paddingRight: 22, paddingBottom: 6,
          scrollbarWidth: 'none',
        }}>
          {appearsIn.map(o => (
            <button key={o.id} onClick={() => onNav('today', { outfitOverride: o.id })}
              style={{ border: 'none', background: 'transparent', padding: 0, cursor: 'pointer', flexShrink: 0, textAlign: 'left' }}>
              <div style={{ width: 150 }}>
                <FlatLay outfit={o} theme={theme} size="small" />
                <div style={{
                  marginTop: 6, fontFamily: 'Cormorant Garamond, serif',
                  fontStyle: 'italic', fontSize: 13, color: theme.ink, lineHeight: 1.15,
                  display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}>"{o.dare}"</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <PillButton theme={theme} primary onClick={() => onNav('dare')}>DARE ME WITH THIS PIECE</PillButton>
      </div>
    </PageShell>
  );
}

// ─── Lookbook + Special Issues newsstand ───────────────────────────────────
function LooksScreen({ theme, onNav, subscriber, onSubscribe }) {
  const [tab, setTab] = useStateS('worn');
  const tabs = [
    { id: 'worn',   label: 'Worn'    },
    { id: 'firsts', label: 'Firsts'  },
    { id: 'issues', label: 'Issues'  },
  ];
  const entries = tab === 'worn' ? LOOKBOOK
                : tab === 'firsts' ? LOOKBOOK.filter(e => outfitById(e.outfitId)?.firstPairing)
                : [];

  return (
    <PageShell theme={theme}>
      <div style={{ paddingTop: 52, paddingBottom: 6 }}>
        <MonoCap color={theme.muted} size={9}>LOOKBOOK · MAY 2026</MonoCap>
        <EditorialHeadline size={36} color={theme.ink} style={{ marginTop: 6 }}>
          {tab === 'issues' ? 'On the newsstand.' : 'Brave moments.'}
        </EditorialHeadline>
      </div>

      <div style={{ display: 'flex', gap: 12, borderBottom: `0.5px solid ${theme.rule}`, marginTop: 12 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            border: 'none', background: 'transparent', cursor: 'pointer',
            padding: '8px 0', marginRight: 4,
            borderBottom: tab === t.id ? `1.5px solid ${theme.ink}` : '1.5px solid transparent',
            fontFamily: 'JetBrains Mono, monospace', fontSize: 9,
            letterSpacing: '0.14em', textTransform: 'uppercase',
            color: tab === t.id ? theme.ink : theme.muted,
          }}>{t.label}</button>
        ))}
      </div>

      {tab !== 'issues' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 18 }}>
          {entries.map((e, i) => {
            const o = outfitById(e.outfitId);
            return (
              <button key={i} onClick={() => onNav('today', { outfitOverride: o.id })}
                style={{
                  border: 'none', background: theme.card, padding: '10px 10px 14px',
                  cursor: 'pointer', textAlign: 'left',
                  transform: i % 2 === 0 ? 'rotate(-0.6deg)' : 'rotate(0.5deg)',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
                }}>
                <FlatLay outfit={o} theme={theme} size="small" />
                <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div style={{
                    fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
                    fontSize: 12, color: theme.ink, lineHeight: 1.1, flex: 1, paddingRight: 6,
                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}>"{o.dare}"</div>
                  <MonoCap color={theme.faint} size={7}>{e.date.toUpperCase()}</MonoCap>
                </div>
                <div style={{
                  marginTop: 4, fontFamily: 'DM Sans, sans-serif',
                  fontSize: 10, color: theme.muted, lineHeight: 1.3,
                }}>{e.note}</div>
              </button>
            );
          })}
        </div>
      ) : (
        <IssuesNewsstand theme={theme} subscriber={subscriber} onSubscribe={onSubscribe} />
      )}
    </PageShell>
  );
}

// ─── Special Issues newsstand ──────────────────────────────────────────────
function IssuesNewsstand({ theme, subscriber, onSubscribe }) {
  return (
    <div style={{ marginTop: 14 }}>
      {!subscriber && (
        <div style={{
          padding: '14px 14px 14px', marginBottom: 16,
          background: theme.card,
          borderLeft: `2px solid ${theme.accent}`,
        }}>
          <MonoCap color={theme.accent} size={9}>SUBSCRIBER EDITION</MonoCap>
          <div style={{
            marginTop: 4, fontFamily: 'Cormorant Garamond, serif',
            fontStyle: 'italic', fontSize: 20, color: theme.ink, lineHeight: 1.15,
          }}>$4/mo or $40/yr — all special issues included.</div>
          <div style={{ marginTop: 10 }}>
            <PillButton theme={theme} primary small onClick={onSubscribe}>BECOME A SUBSCRIBER</PillButton>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {SPECIAL_ISSUES.map(issue => (
          <IssueCover key={issue.id} issue={issue} theme={theme} subscriber={subscriber} />
        ))}
      </div>
    </div>
  );
}

function IssueCover({ issue, theme, subscriber }) {
  const c = issue.cover;
  return (
    <div style={{
      background: c.tone, color: c.accent,
      padding: '14px 12px', position: 'relative',
      aspectRatio: '3/4',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <div>
        <div style={{
          fontFamily: 'JetBrains Mono, monospace', fontSize: 7,
          letterSpacing: '0.16em', opacity: 0.7,
        }}>DARE · ISSUE NO. {issue.no}</div>
        <div style={{
          marginTop: 4, fontFamily: 'JetBrains Mono, monospace', fontSize: 7,
          letterSpacing: '0.12em', opacity: 0.55,
        }}>{c.mono}</div>
      </div>
      <div>
        <div style={{
          fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
          fontWeight: 500, fontSize: 22, lineHeight: 1.05,
        }}>{issue.title}</div>
        <div style={{
          marginTop: 6, fontFamily: 'DM Sans, sans-serif',
          fontSize: 10, lineHeight: 1.3, opacity: 0.75,
        }}>{issue.subtitle}</div>
        <div style={{
          marginTop: 10, paddingTop: 8,
          borderTop: `0.5px solid ${c.accent}`,
          opacity: 0.5,
          display: 'flex', justifyContent: 'space-between',
          fontFamily: 'JetBrains Mono, monospace', fontSize: 8,
          letterSpacing: '0.14em', textTransform: 'uppercase',
        }}>
          <span>{issue.dares} DARES</span>
          <span>{subscriber || issue.paid ? 'OWNED' : issue.price}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Plan screen (week + challenge) ────────────────────────────────────────
function PlanScreen({ theme, onNav }) {
  return (
    <PageShell theme={theme}>
      <div style={{ paddingTop: 52, paddingBottom: 6 }}>
        <MonoCap color={theme.muted} size={9}>WEEK 21 · MAY 20 — 26</MonoCap>
        <EditorialHeadline size={36} color={theme.ink} style={{ marginTop: 6 }}>
          What you'll dare to wear.
        </EditorialHeadline>
      </div>

      {/* Challenge tracker */}
      <div style={{
        marginTop: 14, padding: '14px 14px', background: theme.card,
        borderLeft: `2px solid ${theme.accent}`,
      }}>
        <MonoCap color={theme.accent} size={9}>THIS YEAR'S CHALLENGE</MonoCap>
        <div style={{
          marginTop: 4, fontFamily: 'Cormorant Garamond, serif',
          fontStyle: 'italic', fontSize: 20, color: theme.ink, lineHeight: 1.1,
        }}>100 first pairings. Nothing new bought.</div>
        <div style={{ marginTop: 10, height: 4, background: theme.rule, position: 'relative' }}>
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            width: `${(STATS.firstPairings / STATS.firstPairingsGoal) * 100}%`,
            background: theme.accent,
          }} />
        </div>
        <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between' }}>
          <MonoCap color={theme.muted} size={8}>{STATS.firstPairings} OF {STATS.firstPairingsGoal} FIRSTS</MonoCap>
          <MonoCap color={theme.muted} size={8}>{STATS.braveStreak}-DAY STREAK</MonoCap>
        </div>
      </div>

      {/* Days */}
      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {WEEK.map(d => {
          const o = d.outfitId ? outfitById(d.outfitId) : null;
          return (
            <div key={d.day} onClick={() => o && onNav('today', { outfitOverride: o.id })} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 0', borderBottom: `0.5px solid ${theme.rule}`,
              cursor: o ? 'pointer' : 'default',
            }}>
              <div style={{ width: 36, textAlign: 'center' }}>
                <div style={{
                  fontFamily: 'JetBrains Mono, monospace', fontSize: 9,
                  letterSpacing: '0.14em', color: theme.muted, textTransform: 'uppercase',
                }}>{d.day}</div>
                <div style={{
                  fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
                  fontSize: 28, color: theme.ink, lineHeight: 1,
                }}>{d.date}</div>
              </div>
              {o ? (
                <>
                  <div style={{ display: 'flex', gap: 3 }}>
                    {o.items.slice(0, 4).map(id => (
                      <ItemTile key={id} item={itemById(id)} size={32} paper={theme.card} />
                    ))}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
                      fontSize: 14, color: theme.ink, lineHeight: 1.15,
                      display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}>"{o.dare}"</div>
                    <div style={{ marginTop: 2 }}>
                      <MonoCap color={theme.faint} size={8}>{d.label.toUpperCase()}</MonoCap>
                    </div>
                  </div>
                </>
              ) : (
                <div style={{
                  flex: 1, padding: '12px 14px',
                  border: `0.75px dashed ${theme.rule}`,
                  fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
                  fontSize: 14, color: theme.muted,
                }}>open — dare yourself</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Stats slice */}
      <div style={{ marginTop: 22 }}>
        <MonoCap color={theme.muted} size={9}>BRAVE THIS YEAR</MonoCap>
        <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          {[
            { label: 'FIRST PAIRINGS', value: STATS.firstPairings, ital: '/ 100' },
            { label: 'LONGEST STREAK', value: STATS.longestStreak, ital: 'days' },
            { label: 'STILL UNTRIED',  value: STATS.combosUntried, ital: 'combinations' },
            { label: 'NOT SPENT',      value: `$${STATS.unspentYTD}`, ital: 'on new clothes' },
          ].map(s => (
            <div key={s.label} style={{ borderTop: `0.5px solid ${theme.rule}`, paddingTop: 8 }}>
              <MonoCap color={theme.muted} size={8}>{s.label}</MonoCap>
              <div style={{
                marginTop: 2, fontFamily: 'Cormorant Garamond, serif',
                fontStyle: 'italic', fontSize: 30, color: theme.ink, lineHeight: 1,
              }}>{s.value}</div>
              <div style={{
                marginTop: 2, fontFamily: 'Cormorant Garamond, serif',
                fontStyle: 'italic', fontSize: 13, color: theme.muted,
              }}>{s.ital}</div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

// ─── Add (camera + AI auto-fill) ───────────────────────────────────────────
function AddScreen({ theme, onNav }) {
  return (
    <PageShell theme={theme}>
      <div style={{
        paddingTop: 52, paddingBottom: 6,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <button onClick={() => onNav('closet')} style={{
          border: 'none', background: 'transparent', cursor: 'pointer',
          fontFamily: 'JetBrains Mono, monospace', fontSize: 9,
          letterSpacing: '0.14em', color: theme.muted, padding: 0,
        }}>← CANCEL</button>
        <MonoCap color={theme.muted} size={9}>ADDING · PIECE NO. 19</MonoCap>
      </div>

      <EditorialHeadline size={28} color={theme.ink} style={{ marginTop: 10 }}>
        A new piece for the closet.
      </EditorialHeadline>

      <div style={{
        marginTop: 16, aspectRatio: '3/4', background: theme.ink,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 24, border: `1px dashed ${theme.bg}`, opacity: 0.4 }} />
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column', gap: 8,
        }}>
          <div style={{
            fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
            fontSize: 28, color: theme.bg, opacity: 0.85,
          }}>frame the piece</div>
          <MonoCap color={theme.bg} size={8} style={{ opacity: 0.55 }}>OR UPLOAD FROM CAMERA ROLL</MonoCap>
        </div>
        <div style={{
          position: 'absolute', bottom: 18, left: 0, right: 0,
          display: 'flex', justifyContent: 'center',
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: theme.bg,
            boxShadow: `0 0 0 3px ${theme.ink}, 0 0 0 5px ${theme.bg}`,
          }} />
        </div>
      </div>

      <button onClick={() => onNav('onboarding')} style={{
        marginTop: 10, width: '100%', border: `0.75px dashed ${theme.rule}`,
        background: 'transparent', cursor: 'pointer', padding: '12px 14px',
        fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: theme.muted,
        textAlign: 'left',
      }}>
        Don't want to photograph everything? <span style={{ color: theme.ink, textDecoration: 'underline', textUnderlineOffset: 3 }}>Skip and use the checklist →</span>
      </button>

      <div style={{ marginTop: 16, padding: '12px 0', borderTop: `0.5px solid ${theme.rule}` }}>
        <MonoCap color={theme.accent} size={9}>WE'LL DETECT</MonoCap>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 8 }}>
          {[
            { l: 'TYPE',     v: 'Top — Knit'   },
            { l: 'COLOR',    v: 'Cream'        },
            { l: 'FORMALITY',v: 'Smart casual' },
            { l: 'SEASON',   v: 'All-season'   },
          ].map(s => (
            <div key={s.l}>
              <MonoCap color={theme.muted} size={8}>{s.l}</MonoCap>
              <div style={{
                marginTop: 2, fontFamily: 'Cormorant Garamond, serif',
                fontStyle: 'italic', fontSize: 15, color: theme.ink,
              }}>{s.v}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <PillButton theme={theme} primary onClick={() => onNav('closet')}>SAVE TO CLOSET</PillButton>
      </div>
    </PageShell>
  );
}

Object.assign(window, {
  ClosetScreen, ItemScreen, LooksScreen, PlanScreen, AddScreen,
  IssuesNewsstand, IssueCover,
});
