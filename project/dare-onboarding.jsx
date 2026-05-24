// dare-onboarding.jsx — Onboarding flow with three modes:
//   • checklist    → tap pre-named items, pick a swatch
//   • photo        → snap each piece (the existing camera flow per category)
//   • mixed (rec.) → checklist for clothing, photos for shoes/bags/accessories
//
// Each step renders the appropriate UI for its current per-category mode,
// and the user can flip a step's mode independently with a toggle at top.
// At the end, a summary screen shows what was captured and confirms.
//
// Exports OnboardingWelcome, MixedOnboarding, ChecklistOnboarding (kept as
// alias for backward compat), and DareApp (the main shell).

const { useState: useStateO } = React;

// ─── Welcome screen — pick a mode ──────────────────────────────────────────
function OnboardingWelcome({ theme, onPick, onSkipForDemo }) {
  return (
    <PageShell theme={theme} pad="0 22px">
      <div style={{ paddingTop: 56, paddingBottom: 8 }}>
        <Wordmark theme={theme} size={20} />
      </div>

      <div style={{ marginTop: 18 }}>
        <MonoCap color={theme.accent} size={9}>FIRST · TELL US WHAT YOU OWN</MonoCap>
        <EditorialHeadline size={34} color={theme.ink} style={{ marginTop: 6, lineHeight: 1.05 }}>
          Start your closet, however you like.
        </EditorialHeadline>
        <div style={{
          marginTop: 8, fontFamily: 'Cormorant Garamond, serif',
          fontStyle: 'italic', fontSize: 15, color: theme.muted, lineHeight: 1.4,
        }}>You can mix paths and change your mind. We just need enough to start daring you.</div>
      </div>

      <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {ONBOARDING_MODES.map(m => (
          <button key={m.id} onClick={() => onPick(m.id)} style={{
            border: 'none', cursor: 'pointer', textAlign: 'left',
            background: theme.card, padding: '16px 16px', position: 'relative',
            boxShadow: m.recommended
              ? `inset 0 0 0 1.5px ${theme.accent}`
              : `inset 0 0 0 0.5px ${theme.rule}`,
          }}>
            {m.recommended && (
              <div style={{
                position: 'absolute', top: -7, left: 14,
                background: theme.accent, color: theme.bg,
                fontFamily: 'JetBrains Mono, monospace', fontSize: 7.5,
                letterSpacing: '0.16em', textTransform: 'uppercase',
                padding: '3px 6px',
              }}>RECOMMENDED</div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div style={{
                fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
                fontWeight: 500, fontSize: 22, color: theme.ink, lineHeight: 1,
              }}>{m.label}.</div>
              <MonoCap color={theme.muted} size={8}>{m.time}</MonoCap>
            </div>
            <div style={{
              marginTop: 6, fontFamily: 'DM Sans, sans-serif',
              fontSize: 12.5, color: theme.muted, lineHeight: 1.4,
            }}>{m.subtitle}</div>
            <div style={{
              marginTop: 6, fontFamily: 'DM Sans, sans-serif',
              fontSize: 11, color: theme.faint, lineHeight: 1.4,
            }}>{m.detail}</div>
          </button>
        ))}
      </div>

      {onSkipForDemo && (
        <div style={{ marginTop: 18, paddingTop: 14, borderTop: `0.5px solid ${theme.rule}` }}>
          <button onClick={onSkipForDemo} style={{
            border: 'none', background: 'transparent', cursor: 'pointer',
            fontFamily: 'JetBrains Mono, monospace', fontSize: 9,
            letterSpacing: '0.14em', color: theme.muted, padding: 0,
            textDecoration: 'underline', textUnderlineOffset: 3,
          }}>SKIP — I JUST WANT TO LOOK AROUND →</button>
        </div>
      )}
    </PageShell>
  );
}

// ─── Sub-section: checklist of common items ────────────────────────────────
function ChecklistSection({ theme, cat, picked, setPicked, activeItem, setActiveItem }) {
  function togglePick(name) {
    setPicked(p => {
      const next = { ...p, [cat.id]: { ...(p[cat.id] || {}) } };
      if (next[cat.id][name]) { delete next[cat.id][name]; return next; }
      next[cat.id][name] = '#EBE3D2';
      setActiveItem({ cat: cat.id, name });
      return next;
    });
  }
  function pickColor(hex) {
    if (!activeItem) return;
    setPicked(p => ({
      ...p,
      [activeItem.cat]: { ...(p[activeItem.cat] || {}), [activeItem.name]: hex },
    }));
  }

  return (
    <div>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        paddingBottom: 8,
      }}>
        <MonoCap color={theme.muted} size={9}>PICK FROM THE LIST</MonoCap>
        <MonoCap color={theme.faint} size={8}>{Object.keys(picked[cat.id] || {}).length} TICKED</MonoCap>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
        {cat.options.map(opt => {
          const isPicked = picked[cat.id]?.[opt];
          return (
            <button key={opt} onClick={() => togglePick(opt)} style={{
              border: 'none', cursor: 'pointer',
              background: isPicked ? theme.ink : theme.card,
              color: isPicked ? theme.bg : theme.ink,
              padding: '10px 12px', textAlign: 'left',
              fontFamily: 'DM Sans, sans-serif', fontSize: 12,
              display: 'flex', alignItems: 'center', gap: 8,
              boxShadow: isPicked ? 'none' : `inset 0 0 0 0.5px ${theme.rule}`,
              minHeight: 40,
            }}>
              {isPicked && (
                <div style={{
                  width: 12, height: 12, borderRadius: '50%',
                  background: picked[cat.id]?.[opt],
                  boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.2)',
                  flexShrink: 0,
                }} />
              )}
              <span style={{ flex: 1, lineHeight: 1.2 }}>{opt}</span>
            </button>
          );
        })}
      </div>

      {activeItem && picked[activeItem.cat]?.[activeItem.name] && activeItem.cat === cat.id && (
        <div style={{
          marginTop: 12, padding: '12px 14px', background: theme.card,
          boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.06)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <MonoCap color={theme.muted} size={8}>WHAT COLOR IS YOUR</MonoCap>
            <button onClick={() => setActiveItem(null)} style={{
              border: 'none', background: 'transparent', cursor: 'pointer',
              fontFamily: 'JetBrains Mono, monospace', fontSize: 8,
              letterSpacing: '0.14em', color: theme.muted,
            }}>DONE</button>
          </div>
          <div style={{
            marginTop: 2, fontFamily: 'Cormorant Garamond, serif',
            fontStyle: 'italic', fontSize: 15, color: theme.ink,
          }}>{activeItem.name.toLowerCase()}?</div>
          <div style={{
            marginTop: 10, display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)', gap: 6,
          }}>
            {COLOR_SWATCHES.map(sw => {
              const selected = picked[activeItem.cat]?.[activeItem.name] === sw.hex;
              return (
                <button key={sw.hex} onClick={() => pickColor(sw.hex)} style={{
                  border: 'none', background: 'transparent', padding: 0, cursor: 'pointer',
                }}>
                  <div style={{
                    width: '100%', aspectRatio: '1', background: sw.hex,
                    borderRadius: 2,
                    boxShadow: selected
                      ? `0 0 0 2px ${theme.bg}, 0 0 0 3.5px ${theme.ink}`
                      : 'inset 0 0 0 0.5px rgba(0,0,0,0.1)',
                  }} />
                  <div style={{
                    marginTop: 3, fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 6.5, letterSpacing: '0.06em', color: theme.muted,
                    textTransform: 'uppercase', textAlign: 'center',
                  }}>{sw.name}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Sub-section: snap specific pieces with the camera ─────────────────────
function PhotoSection({ theme, cat, snapped, setSnapped, defaultExpanded = false }) {
  const [expanded, setExpanded] = useStateO(defaultExpanded);
  const snapList = snapped[cat.id] || [];

  function snap() {
    const remaining = cat.options.filter(o => !snapList.some(s => s.name === o));
    if (!remaining.length) return;
    const name = remaining[0];
    const swatch = COLOR_SWATCHES[Math.floor(Math.random() * 6) + 2].hex;
    setSnapped(s => ({ ...s, [cat.id]: [...(s[cat.id] || []), { name, swatch, ts: Date.now() }] }));
  }
  function remove(idx) {
    setSnapped(s => ({
      ...s, [cat.id]: (s[cat.id] || []).filter((_, i) => i !== idx),
    }));
  }

  return (
    <div>
      <button onClick={() => setExpanded(!expanded)} style={{
        border: 'none', cursor: 'pointer', width: '100%',
        background: 'transparent', padding: '4px 0',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <MonoCap color={theme.muted} size={9}>
          + PHOTOGRAPH SPECIFIC {cat.label.toUpperCase()}
        </MonoCap>
        <MonoCap color={theme.faint} size={8}>
          {snapList.length > 0 ? `${snapList.length} CAPTURED` : (expanded ? '▴' : '▾')}
        </MonoCap>
      </button>
      <div style={{
        marginTop: 4,
        fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
        fontSize: 12, color: theme.faint, lineHeight: 1.3,
      }}>for the pieces with character — {cat.rationale}.</div>

      {/* Thumbnails (always visible if any) */}
      {snapList.length > 0 && (
        <div style={{
          marginTop: 10, display: 'flex', gap: 6, overflowX: 'auto',
          scrollbarWidth: 'none',
        }}>
          {snapList.map((s, i) => (
            <button key={i} onClick={() => remove(i)} style={{
              border: 'none', background: 'transparent', padding: 0, cursor: 'pointer',
              flexShrink: 0, textAlign: 'left',
            }}>
              <div style={{
                width: 60, height: 60, background: s.swatch,
                boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.1)', position: 'relative',
              }}>
                <div style={{
                  position: 'absolute', top: 4, right: 4,
                  width: 14, height: 14, borderRadius: '50%',
                  background: theme.bg, color: theme.ink,
                  fontSize: 9, lineHeight: '14px', textAlign: 'center',
                }}>×</div>
              </div>
              <div style={{
                marginTop: 3, width: 60,
                fontFamily: 'JetBrains Mono, monospace', fontSize: 7,
                letterSpacing: '0.06em', color: theme.muted,
                textTransform: 'uppercase', lineHeight: 1.2,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>{s.name}</div>
            </button>
          ))}
        </div>
      )}

      {/* Viewfinder (when expanded) */}
      {expanded && (
        <div style={{
          marginTop: 10, aspectRatio: '4/3', background: theme.ink,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', inset: 16, border: `1px dashed ${theme.bg}`, opacity: 0.4 }} />
          <div style={{
            position: 'absolute', top: 12, left: 14,
            fontFamily: 'JetBrains Mono, monospace', fontSize: 8,
            letterSpacing: '0.14em', color: theme.bg, opacity: 0.6,
            textTransform: 'uppercase',
          }}>FRAME · {cat.label.toUpperCase()}</div>
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexDirection: 'column', gap: 4,
          }}>
            <div style={{
              fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
              fontSize: 20, color: theme.bg, opacity: 0.85,
            }}>against a blank wall</div>
            <MonoCap color={theme.bg} size={8} style={{ opacity: 0.5 }}>AI WILL TAG IT</MonoCap>
          </div>
          <div style={{
            position: 'absolute', bottom: 14, left: 0, right: 0,
            display: 'flex', justifyContent: 'center',
          }}>
            <button onClick={snap} style={{
              border: 'none', cursor: 'pointer', padding: 0,
              width: 52, height: 52, borderRadius: '50%',
              background: theme.bg,
              boxShadow: `0 0 0 3px ${theme.ink}, 0 0 0 5px ${theme.bg}`,
            }} aria-label="snap" />
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Mixed onboarding flow ─────────────────────────────────────────────────
// Each category step shows BOTH the checklist and the photo section.
// `mode` (from welcome) controls which one is the primary/expanded:
//   • checklist → checklist on top, photo section collapsed
//   • photo     → photo expanded, checklist collapsed
//   • mixed     → both visible; for clothing categories checklist is primary,
//                 for shoes/bags/accessories the photo section is primary.
function MixedOnboarding({ theme, onFinish, defaultMode = 'mixed' }) {
  const [step, setStep] = useStateO(-1); // -1 = welcome
  const [mode, setMode] = useStateO(defaultMode);
  const [picked, setPicked] = useStateO({});
  const [snapped, setSnapped] = useStateO({});
  const [activeItem, setActiveItem] = useStateO(null);

  function pickMode(m) {
    setMode(m);
    setStep(0);
  }

  if (step === -1) {
    return <OnboardingWelcome theme={theme} onPick={pickMode} onSkipForDemo={onFinish} />;
  }

  const cat = CHECKLIST_CATEGORIES[step];
  const total = CHECKLIST_CATEGORIES.length;
  const isLast = step === total - 1;

  const totalCaptured =
    Object.values(picked).reduce((n, m) => n + Object.keys(m).length, 0) +
    Object.values(snapped).reduce((n, l) => n + l.length, 0);

  // Decide which section leads
  const photoLeads = mode === 'photo' || (mode === 'mixed' && cat.defaultMode === 'photo');
  const showChecklist = mode !== 'photo';   // photo-only mode hides checklist
  const showPhoto     = mode !== 'checklist'; // checklist-only mode hides photo

  const checklistEl = showChecklist && (
    <ChecklistSection
      theme={theme} cat={cat}
      picked={picked} setPicked={setPicked}
      activeItem={activeItem} setActiveItem={setActiveItem}
    />
  );
  const photoEl = showPhoto && (
    <PhotoSection
      theme={theme} cat={cat}
      snapped={snapped} setSnapped={setSnapped}
      defaultExpanded={photoLeads}
    />
  );

  return (
    <PageShell theme={theme} pad="0 22px">
      <div style={{
        paddingTop: 48, paddingBottom: 8,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <Wordmark theme={theme} size={18} />
        <MonoCap color={theme.muted} size={9}>{step + 1} / {total} · {totalCaptured} PIECES</MonoCap>
      </div>

      <div style={{ display: 'flex', gap: 3, marginTop: 8 }}>
        {CHECKLIST_CATEGORIES.map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 2,
            background: i <= step ? theme.accent : theme.rule,
          }} />
        ))}
      </div>

      <div style={{ marginTop: 18 }}>
        <MonoCap color={theme.accent} size={9}>{cat.label.toUpperCase()}</MonoCap>
        <EditorialHeadline size={32} color={theme.ink} style={{ marginTop: 6, lineHeight: 1.05 }}>
          Any {cat.label.toLowerCase()}?
        </EditorialHeadline>
        <div style={{
          marginTop: 6, fontFamily: 'Cormorant Garamond, serif',
          fontStyle: 'italic', fontSize: 14, color: theme.muted, lineHeight: 1.4,
        }}>Tick what you own from the list. Photograph anything that wants its own picture.</div>
      </div>

      {/* Both sections, ordered by emphasis */}
      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {photoLeads ? <>{photoEl}{checklistEl && <div style={{ paddingTop: 18, borderTop: `0.5px solid ${theme.rule}` }}>{checklistEl}</div>}</>
                    : <>{checklistEl}{photoEl && <div style={{ paddingTop: 18, borderTop: `0.5px solid ${theme.rule}` }}>{photoEl}</div>}</>}
      </div>

      <div style={{ marginTop: 22, display: 'flex', gap: 8 }}>
        <PillButton theme={theme} onClick={() => step > 0 ? setStep(step - 1) : setStep(-1)}>
          ← BACK
        </PillButton>
        <div style={{ flex: 1 }}></div>
        {!isLast ? (
          <PillButton theme={theme} primary onClick={() => { setActiveItem(null); setStep(step + 1); }}>
            NEXT — {CHECKLIST_CATEGORIES[step + 1].label.toUpperCase()} →
          </PillButton>
        ) : (
          <PillButton theme={theme} primary onClick={onFinish}>FINISH · DARE ME</PillButton>
        )}
      </div>
    </PageShell>
  );
}

// Backward-compat alias
const ChecklistOnboarding = MixedOnboarding;

// ─── App shell — DareApp ───────────────────────────────────────────────────
function DareApp({ theme, voice, startOnboarded = true, subscriber = false }) {
  const [screen, setScreen] = useStateO(startOnboarded ? 'today' : 'onboarding');
  const [stack, setStack] = useStateO([]);
  const [itemId, setItemId] = useStateO(null);
  const [outfit, setOutfit] = useStateO(OUTFITS[0]);

  React.useEffect(() => {
    setScreen(startOnboarded ? 'today' : 'onboarding');
    setStack([]);
  }, [startOnboarded]);

  function nav(to, opts = {}) {
    if (to === 'back') {
      const prev = stack[stack.length - 1] || 'today';
      setStack(s => s.slice(0, -1));
      setScreen(prev);
      return;
    }
    if (to === 'dare') {
      nextDare();
      setStack(s => [...s, screen]);
      setScreen('today');
      return;
    }
    if (opts.itemId) setItemId(opts.itemId);
    if (opts.outfitOverride) setOutfit(outfitById(opts.outfitOverride));
    setStack(s => [...s, screen]);
    setScreen(to);
  }

  function nextDare() {
    const i = OUTFITS.indexOf(outfit);
    setOutfit(OUTFITS[(i + 1) % OUTFITS.length]);
  }

  let body = null;
  if (screen === 'onboarding') body = <MixedOnboarding theme={theme}
    onFinish={() => setScreen('today')} />;
  else if (screen === 'today')   body = <TodayScreen   theme={theme} voice={voice} outfit={outfit} nextDare={nextDare} onNav={nav} subscriber={subscriber} />;
  else if (screen === 'closet')  body = <ClosetScreen  theme={theme} onNav={nav} />;
  else if (screen === 'item')    body = <ItemScreen    theme={theme} itemId={itemId} onNav={nav} />;
  else if (screen === 'looks')   body = <LooksScreen   theme={theme} onNav={nav} subscriber={subscriber} onSubscribe={() => {}} />;
  else if (screen === 'plan')    body = <PlanScreen    theme={theme} onNav={nav} />;
  else if (screen === 'add')     body = <AddScreen     theme={theme} onNav={nav} />;

  const showNav = screen !== 'onboarding';

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }} data-screen-label={`dare-${screen}`}>
      {body}
      {showNav && <BottomNav current={screen} onNav={nav} theme={theme} />}
    </div>
  );
}

Object.assign(window, {
  OnboardingWelcome, MixedOnboarding, ChecklistOnboarding,
  ChecklistSection, PhotoSection, DareApp,
});
