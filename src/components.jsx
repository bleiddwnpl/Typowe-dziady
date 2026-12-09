import { useState, useEffect, useRef } from "react";
import { TEAM_LOGOS, TEAMS_BY_LEAGUE, FEATURED_TEAMS, PICK_LABELS, getAvatar, getTeamsForLeague, getFeaturedTeam, isMatchLocked, plural, formatDate, oddsTrend, normalizeNick, NICK_MIN, NICK_MAX, NICK_DAYS, SPECIAL_EXACT_MULT, SCORE_MAX, scorePick, scoreForPick, hasPred, predLabel, JOKER_MULT, JOKER_IMG, jokerWin, jokerLoss, supabase, MIN_PASSWORD, passwordErrorText } from "./lib";

// Wspólne elementy interfejsu używane przez kilka zakładek

// ── LOGO KLUBU I AVATAR ───────────────────────────────────────────────────────
export function TeamLogo({ name, size = 32 }) {
  const logo = TEAM_LOGOS[name];
  const av = getAvatar(name);
  if (logo) return (
    <img src={logo} alt={name} style={{ width: size, height: size, objectFit: "contain", flexShrink: 0 }} onError={e => { e.target.style.display = "none"; }} />
  );
  return <div style={{ width: size, height: size, borderRadius: "50%", background: av.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.38, fontWeight: 700, color: "var(--ink)", flexShrink: 0 }}>{av.initials}</div>;
}

export function ClubAvatar({ favoriteTeam, name, size = 32 }) {
  const av = getAvatar(name);
  const logo = favoriteTeam ? TEAM_LOGOS[favoriteTeam] : null;
  if (logo) return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: "rgba(0,0,0,0.3)", border: "1.5px solid rgba(var(--accent-rgb),0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden" }}>
      <img src={logo} alt={favoriteTeam} style={{ width: size * 0.72, height: size * 0.72, objectFit: "contain" }} onError={e => { e.target.style.display = "none"; }} />
    </div>
  );
  return <div style={{ width: size, height: size, borderRadius: "50%", background: av.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.38, fontWeight: 700, color: "var(--ink)", flexShrink: 0 }}>{av.initials}</div>;
}

// ── FORMULARZ MECZU ───────────────────────────────────────────────────────────
export function MatchFormFields({ data, onChange, leagues }) {
  const lgName = leagues.find(l => l.id === data.league_id)?.name || "";
  const teams = getTeamsForLeague(lgName);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <select className="msel" value={data.league_id} onChange={e => onChange({ ...data, league_id: e.target.value, home: "", away: "" })}>
        <option value="">Wybierz ligę</option>
        {leagues.map(l => <option key={l.id} value={l.id}>{l.flag} {l.name}</option>)}
      </select>
      <div style={{ display: "flex", gap: 8 }}>
        <select className="msel" style={{ marginBottom: 0 }} value={data.home} onChange={e => onChange({ ...data, home: e.target.value })}>
          <option value="">Gospodarz</option>
          {teams.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select className="msel" style={{ marginBottom: 0 }} value={data.away} onChange={e => onChange({ ...data, away: e.target.value })}>
          <option value="">Gość</option>
          {teams.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <input className="mi" style={{ marginBottom: 0 }} type="date" value={data.match_date} onChange={e => onChange({ ...data, match_date: e.target.value })} />
        <input className="mi" style={{ marginBottom: 0 }} type="time" value={data.match_time} onChange={e => onChange({ ...data, match_time: e.target.value })} />
      </div>
      <input className="mi" style={{ marginBottom: 0 }} placeholder="Kolejka (np. Kolejka 1)" value={data.round} onChange={e => onChange({ ...data, round: e.target.value })} />
      <div style={{ display: "flex", gap: 8 }}>
        <input className="mi" style={{ marginBottom: 0 }} type="number" step="0.01" min="1" placeholder="Kurs 1" value={data.odds_home} onChange={e => onChange({ ...data, odds_home: e.target.value })} />
        <input className="mi" style={{ marginBottom: 0 }} type="number" step="0.01" min="1" placeholder="Kurs X" value={data.odds_draw} onChange={e => onChange({ ...data, odds_draw: e.target.value })} />
        <input className="mi" style={{ marginBottom: 0 }} type="number" step="0.01" min="1" placeholder="Kurs 2" value={data.odds_away} onChange={e => onChange({ ...data, odds_away: e.target.value })} />
      </div>
    </div>
  );
}

// ── ZAMYKANIE OKIEN: przycisk Wstecz w telefonie i klawisz Esc ─────────────────
// Wywołaj w komponencie okna (montowanym tylko, gdy okno jest otwarte).
// Otwarcie dodaje wpis do historii przeglądarki, więc „Wstecz” zamyka okno zamiast wychodzić ze strony.
export function useSheetClose(onClose) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const id = Math.random().toString(36).slice(2);
    window.history.pushState({ ...(window.history.state || {}), tdSheet: id }, "");
    let closedByBack = false;
    const onPop = () => { closedByBack = true; closeRef.current(); };
    const onKey = e => { if (e.key === "Escape") closeRef.current(); };
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
      // Zamknięte przyciskiem w aplikacji → usuń nasz wpis z historii
      if (!closedByBack && window.history.state?.tdSheet === id) window.history.back();
    };
  }, []);
}

// Mała strzałka przy kursie: ▲ kurs wzrósł, ▼ spadł od dodania meczu
export function OddsTrend({ match, pick }) {
  const t = oddsTrend(match, pick);
  if (!t) return null;
  return <span className={`otr ${t.dir}`} title={`Kurs ${t.dir === "up" ? "wzrósł" : "spadł"} z ${t.from.toFixed(2)}`}>{t.dir === "up" ? "▲" : "▼"}</span>;
}

// ── TEAM PICKER ───────────────────────────────────────────────────────────────
export function TeamPicker({ onSave, onSkip }) {
  const [sel, setSel] = useState(null);
  useSheetClose(onSkip);
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center", backdropFilter: "blur(20px)" }}>
      <div style={{ background: "var(--bg-raised)", border: "1px solid rgba(var(--ink-rgb),0.1)", borderRadius: "28px 28px 0 0", padding: "28px 20px 48px", width: "100%", maxWidth: 480, maxHeight: "90vh", display: "flex", flexDirection: "column" }}>
        <div style={{ width: 36, height: 4, background: "rgba(var(--ink-rgb),0.15)", borderRadius: 2, margin: "0 auto 20px" }} />
        <div className="mtt" style={{ textAlign: "center" }}>Twój ulubiony klub</div>
        <div style={{ fontSize: 12, color: "rgba(var(--ink-rgb),0.4)", textAlign: "center", marginBottom: 18 }}>Logo pojawi się przy Twoim nicku w rankingu i czacie</div>
        <div style={{ overflowY: "auto", flex: 1 }}>
          {Object.entries(TEAMS_BY_LEAGUE).map(([lgName, teams]) => (
            <div key={lgName}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(var(--ink-rgb),0.3)", letterSpacing: 2, textTransform: "uppercase", padding: "10px 4px 6px" }}>{lgName}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 8 }}>
                {Object.entries(teams).map(([name, logo]) => (
                  <button type="button" className="picker-tile" key={name} onClick={() => setSel(name)} aria-pressed={sel === name}
                    style={{ background: sel === name ? "rgba(var(--accent-rgb),0.15)" : "rgba(var(--ink-rgb),0.04)", border: `1.5px solid ${sel === name ? "var(--accent)" : "rgba(var(--ink-rgb),0.08)"}`, borderRadius: 12, padding: "10px 6px", textAlign: "center", cursor: "pointer", transition: "all 0.18s" }}>
                    <img src={logo} alt={name} style={{ width: 36, height: 36, objectFit: "contain", display: "block", margin: "0 auto 5px" }} onError={e => { e.target.style.opacity = "0.2"; }} />
                    <div style={{ fontSize: 10, color: sel === name ? "var(--accent-light)" : "rgba(var(--ink-rgb),0.5)", fontWeight: 600, lineHeight: 1.2 }}>{name}</div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => onSave(sel)} disabled={!sel} style={{ width: "100%", padding: 14, background: "linear-gradient(135deg,var(--accent-deep),var(--accent))", border: "none", borderRadius: 14, color: "var(--ink)", fontFamily: "inherit", fontSize: 15, fontWeight: 700, cursor: sel ? "pointer" : "not-allowed", marginTop: 14, opacity: sel ? 1 : 0.35 }}>Zapisz wybór →</button>
        <button onClick={onSkip} style={{ width: "100%", padding: 10, background: "transparent", border: "none", color: "rgba(var(--ink-rgb),0.3)", fontFamily: "inherit", fontSize: 13, cursor: "pointer", marginTop: 6 }}>Pomiń na razie</button>
      </div>
    </div>
  );
}

// ── TIP DISTRIBUTION ─────────────────────────────────────────────────────────
// stats = { home, draw, away } — same liczby z bazy, bez informacji kto co wybrał
// Zanim oddasz typ, widzisz tylko ile osób już typowało — rozkład 1/X/2 dopiero po Twoim typie,
// żeby nikt nie kopiował większości.
export function TipCount({ stats }) {
  const total = stats ? stats.home + stats.draw + stats.away : 0;
  if (total === 0) return null;
  const who = total === 1 ? "osoba już typowała" : plural(total, "osoba już typowała", "osoby już typowały", "osób już typowało");
  return <div className="tip-count">👥 {total} {who} · rozkład zobaczysz po swoim typie</div>;
}

export function TipDistribution({ stats }) {
  const total = stats ? stats.home + stats.draw + stats.away : 0;
  if (total === 0) return null;
  const h = Math.round((stats.home / total) * 100);
  const d = Math.round((stats.draw / total) * 100);
  const a = 100 - h - d;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5, marginTop: 10 }}>
      <div style={{ display: "flex", height: 8, borderRadius: 8, overflow: "hidden", gap: 2 }}>
        <div style={{ width: `${h}%`, background: "var(--win)", borderRadius: "8px 0 0 8px", transition: "width 0.4s" }} />
        <div style={{ width: `${d}%`, background: "rgba(var(--ink-rgb),0.25)", transition: "width 0.4s" }} />
        <div style={{ width: `${a}%`, background: "var(--loss)", borderRadius: "0 8px 8px 0", transition: "width 0.4s" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {[["var(--win)","Gosp.",h],["rgba(var(--ink-rgb),0.5)","Remis",d],["var(--loss)","Gość",a]].map(([color,label,pct]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: color, flexShrink: 0 }} />
            <span style={{ fontSize: 10, color: "rgba(var(--ink-rgb),0.45)", fontWeight: 700 }}>{label}</span>
            <span style={{ fontSize: 11, fontWeight: 800, color }}>&nbsp;{pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── POLL CARD ─────────────────────────────────────────────────────────────────
export function PollCard({ poll, options, votes, userId, onVote }) {
  const myVote = votes.find(v => v.poll_id === poll.id && v.user_id === userId);
  const totalVotes = votes.filter(v => v.poll_id === poll.id).length;
  const closed = poll.status === "closed";
  return (
    <div style={{ background: "rgba(var(--poll-rgb),0.04)", border: "1px solid rgba(var(--poll-rgb),0.15)", borderRadius: 20, marginBottom: 12, overflow: "hidden" }}>
      <div style={{ padding: "10px 14px", background: "rgba(var(--poll-rgb),0.06)", borderBottom: "1px solid rgba(var(--poll-rgb),0.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: "var(--poll)", background: "rgba(var(--poll-rgb),0.1)", border: "1px solid rgba(var(--poll-rgb),0.2)", padding: "3px 10px", borderRadius: 20 }}>🗳️ ANKIETA</span>
        <span style={{ fontSize: 11, color: "rgba(var(--ink-rgb),0.35)", fontWeight: 600 }}>{totalVotes} {plural(totalVotes, "głos", "głosy", "głosów")}{closed ? " · Zamknięta" : ""}</span>
      </div>
      <div style={{ padding: "14px 14px 12px" }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)", marginBottom: 12, lineHeight: 1.4 }}>{poll.question}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {options.filter(o => o.poll_id === poll.id).map(opt => {
            const optVotes = votes.filter(v => v.poll_id === poll.id && v.option_id === opt.id).length;
            const pct = totalVotes > 0 ? Math.round((optVotes / totalVotes) * 100) : 0;
            const isMyVote = myVote?.option_id === opt.id;
            const showBar = !!myVote || closed;
            return (
              <button key={opt.id} onClick={() => !myVote && !closed && onVote(poll.id, opt.id)} disabled={!!myVote || closed}
                style={{ width: "100%", padding: "10px 14px", background: isMyVote ? "rgba(var(--poll-rgb),0.12)" : "rgba(var(--ink-rgb),0.04)", border: `1.5px solid ${isMyVote ? "var(--poll)" : "rgba(var(--ink-rgb),0.1)"}`, borderRadius: 12, cursor: myVote || closed ? "default" : "pointer", position: "relative", overflow: "hidden", textAlign: "left", fontFamily: "inherit", transition: "all 0.2s" }}>
                {showBar && <div style={{ position: "absolute", inset: 0, background: isMyVote ? "rgba(var(--poll-rgb),0.08)" : "rgba(var(--ink-rgb),0.03)", width: `${pct}%`, transition: "width 0.5s ease" }} />}
                <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 14, fontWeight: isMyVote ? 700 : 500, color: isMyVote ? "#c4b5fd" : "var(--ink)" }}>{isMyVote && "✓ "}{opt.label}</span>
                  {showBar && <span style={{ fontSize: 12, fontWeight: 700, color: isMyVote ? "var(--poll)" : "rgba(var(--ink-rgb),0.4)" }}>{pct}%</span>}
                </div>
              </button>
            );
          })}
        </div>
        <div style={{ marginTop: 10, fontSize: 12, color: myVote ? "var(--poll)" : "rgba(var(--ink-rgb),0.3)", fontWeight: myVote ? 600 : 400, textAlign: "center" }}>
          {myVote ? "Twoja opinia została zapisana ✓" : !closed ? "Zagłosuj — wyniki pojawią się po oddaniu głosu" : "Ankieta zamknięta"}
        </div>
      </div>
    </div>
  );
}

// ── JOKER ────────────────────────────────────────────────────────────────────
// Karta jokera z obrazkiem. size: xs (przy nicku) | sm (na karcie meczu) | lg (pasek nad meczami, z plakietką ×3)
// Pod obrazkiem złoty gradient — widać go, gdyby obrazek się nie wczytał.
const JOKER_BG = `url('${JOKER_IMG}') center / cover no-repeat, linear-gradient(150deg,#ffe9a8 0%,#fbbf24 45%,#d48a06 100%)`;
export function JokerCard({ size = "sm", dim = false }) {
  return (
    <span className={`jk-card ${size} ${dim ? "dim" : ""}`} style={{ background: JOKER_BG }} aria-hidden="true">
      {size === "lg" && <i>×{JOKER_MULT}</i>}
    </span>
  );
}

// Karta jokera położona na tym, na co stawiasz: zakrywa herb wybranej drużyny (przy remisie — środek).
// lg = duża karta meczu ze zdjęciem. dim = spalony joker po meczu.
export function WithJoker({ on, lg = false, dim = false, children }) {
  if (!on) return children;
  return <span className={`jk-over ${lg ? "lg" : ""}`}>{children}<JokerCard dim={dim} /></span>;
}

// Wiersz „Twój typ” z przyciskiem jokera (joker = wynik jokerFor z lib)
function TipRow({ match, tip, joker, onJoker, style }) {
  const here = joker?.state === "here";
  const base = parseFloat(match[`odds_${tip.pick}`]);
  const win = jokerWin(match, tip.pick).toFixed(2);
  const canJoker = here || joker?.state === "free" || joker?.state === "elsewhere";
  return (
    <div className={`tipok jk-row ${here ? "on" : ""}`} style={here ? {} : style}>
      <span className="jk-txt">
        {here
          ? <>✓ Typ: {PICK_LABELS[tip.pick]} z jokerem · {base.toFixed(2)} × {JOKER_MULT}
              <small>Trafisz: <b>+{win}</b> · Pudło: <em>−{jokerLoss(match, tip.pick).toFixed(2)}</em> pkt</small></>
          : <>✓ Typ: {PICK_LABELS[tip.pick]} · +{base.toFixed(2)} pkt</>}
      </span>
      {canJoker && (
        <button className={`jk-btn ${here ? "on" : ""} ${joker.state === "elsewhere" ? "away" : ""}`} onClick={() => onJoker?.(match.id, !here)}
          aria-pressed={here} title={here ? "Zdejmij jokera" : joker.state === "elsewhere" ? "Przenieś jokera na ten mecz" : "Zagraj jokera na ten mecz"}>
          <JokerCard dim={joker.state === "elsewhere"} />
          <span>{here ? "Zdejmij" : joker.state === "elsewhere" ? `Przenieś · +${win}` : `+${win} pkt`}</span>
        </button>
      )}
    </div>
  );
}

// ── ODSŁONIĘTE TYPY (po rozpoczęciu meczu) ────────────────────────────────────
export function PickReveal({ match, tips, profiles, userId }) {
  const matchTips = tips.filter(t => t.match_id === match.id);
  const byPick = { home: [], draw: [], away: [] };
  matchTips.forEach(t => {
    const p = profiles.find(pr => pr.id === t.user_id);
    if (p && byPick[t.pick]) byPick[t.pick].push({ ...p, joker: !!t.joker });
  });
  const tipped = new Set(matchTips.map(t => t.user_id));
  const missing = profiles.filter(p => !tipped.has(p.id));
  const finished = match.status === "finished";
  const cols = [["home", "var(--win)"], ["draw", "rgba(var(--ink-rgb),0.6)"], ["away", "var(--loss)"]];

  return (
    <>
      <div className="picks">
        {cols.map(([pick, color]) => {
          const list = byPick[pick];
          const isWin = finished && pick === match.result;
          return (
            <div key={pick} className={`pcol ${finished ? (isWin ? "win" : "lose") : ""}`}>
              <h4 style={{ color }}>{PICK_LABELS[pick]}{isWin ? " ✓" : ""} · {list.length}</h4>
              {list.length === 0 ? <div className="pnone">—</div> : list.map(p => (
                <div key={p.id} className={`pwho ${p.id === userId ? "me" : ""}`}>
                  <ClubAvatar favoriteTeam={p.favorite_team} name={p.name} size={18} />
                  <span>{p.name}</span>
                  {p.joker && <JokerCard size="xs" />}
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {!finished && missing.length > 0 && <div className="pmissing">Bez typu: {missing.map(p => p.name).join(", ")}</div>}
    </>
  );
}

// ── KARTA NADCHODZĄCEGO MECZU ─────────────────────────────────────────────────
// Sama wybiera wygląd: zwykła karta albo duża karta wyróżnionego klubu
export function MatchCard({ match, tip, stats, tips, profiles, userId, onTip, onLocked, joker = { state: "none" }, onJoker }) {
  const lck = isMatchLocked(match);
  const featured = getFeaturedTeam(match, tip?.pick);

  // Po gwizdku dociągamy typy wszystkich graczy tego meczu
  useEffect(() => { if (lck) onLocked?.(match.id); }, [lck, match.id]); // eslint-disable-line

  if (match.special) return <SpecialMatchCard match={match} tip={tip} stats={stats} tips={tips} profiles={profiles} userId={userId} onTip={onTip} lck={lck} />;

  const bottom = (
    <>
      {lck && <div className="lck">⛔ Typowanie zamknięte</div>}
      {tip || lck ? <TipDistribution stats={stats} /> : <TipCount stats={stats} />}
      {lck && <PickReveal match={match} tips={tips} profiles={profiles} userId={userId} />}
    </>
  );

  const jokerHere = joker.state === "here";
  const jokerSide = jokerHere ? tip?.pick : null;   // home | draw | away — tu leży karta
  if (featured) return <FeaturedMatchCard match={match} tip={tip} onTip={onTip} lck={lck} featured={featured} bottom={bottom} joker={joker} onJoker={onJoker} />;

  return (
    <div className={`mc ${jokerHere ? "jk" : ""}`}>
      <div className="mb2">
        <div className="tms">
          <div className="tm"><WithJoker on={jokerSide === "home"}><TeamLogo name={match.home} size={30} /></WithJoker><span className="tn">{match.home}</span></div>
          <div className="vs-sep"><WithJoker on={jokerSide === "draw"}><span className="vs-time">{match.match_time?.slice(0, 5)}</span></WithJoker></div>
          <div className="tm r"><WithJoker on={jokerSide === "away"}><TeamLogo name={match.away} size={30} /></WithJoker><span className="tn">{match.away}</span></div>
        </div>
        <div className="odds">
          {["home", "draw", "away"].map(pick => (
            <button key={pick} className={`odd ${tip?.pick === pick && !lck ? "sel" : ""} ${lck && tip?.pick !== pick ? "no" : ""}`} onClick={() => onTip(match.id, pick)} disabled={lck}
              aria-pressed={tip?.pick === pick} title={tip?.pick === pick && !lck ? "Dotknij ponownie, żeby cofnąć typ" : undefined}>
              <div className="ol">{PICK_LABELS[pick]}</div>
              <div className="ov">{parseFloat(match[`odds_${pick}`]).toFixed(2)}</div>
              <OddsTrend match={match} pick={pick} />
              {jokerHere && tip?.pick === pick && <span className="jk-x">×{JOKER_MULT}</span>}
            </button>
          ))}
        </div>
        {!lck && tip && <TipRow match={match} tip={tip} joker={joker} onJoker={onJoker} />}
        {bottom}
      </div>
    </div>
  );
}

// Jedna strona meczu na dużej karcie. Gospodarz: herb → nazwa. Gość: nazwa → herb.
// highlight = drużyna podświetlona w barwach z ft (przy remisie obie, każda w swoich).
function FeaturedSide({ team, highlight, ft, nameFirst, compact, joker }) {
  const size = highlight ? 44 : 40;
  // Nazwy wielowyrazowe w dwóch liniach: pierwszy wyraz u góry, reszta pod spodem (np. REAL / MADRID)
  const [first, ...rest] = team.toUpperCase().split(" ");
  const lines = rest.length ? [first, rest.join(" ")] : [first];
  const longest = Math.max(...lines.map(s => s.length));
  const fontSize = longest > 10 ? 18 : compact ? 21 : highlight ? 24 : 20;
  const logo = (
    <img src={TEAM_LOGOS[team]} alt={team}
      style={{ width: size, height: size, objectFit: "contain", flexShrink: 0, filter: highlight ? `drop-shadow(0 2px 10px rgba(${ft.colorRgb},0.6))` : "drop-shadow(0 2px 6px rgba(0,0,0,0.5))" }} />
  );
  const name = (
    <span style={{ display: "flex", flexDirection: "column", alignItems: nameFirst ? "flex-end" : "flex-start", minWidth: 0,
      fontFamily: "'Bebas Neue',sans-serif", fontSize, lineHeight: 1, color: highlight ? ft.textColor : "var(--ink)", letterSpacing: 0.5,
      textShadow: highlight ? `0 0 20px rgba(${ft.colorRgb},0.5)` : "none", textAlign: nameFirst ? "right" : "left" }}>
      {lines.map(line => <span key={line} style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" }}>{line}</span>)}
    </span>
  );
  const crest = <WithJoker on={joker} lg>{logo}</WithJoker>;
  return <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>{nameFirst ? <>{name}{crest}</> : <>{crest}{name}</>}</div>;
}

// Remis przy dwóch klubach ze zdjęciem: karta podzielona po skosie.
// Każde zdjęcie ma własną połówkę (58% szerokości, nachodzą na siebie pod skosem) i jest w niej wyśrodkowane.
const DRAW_ACCENT = { color: "#e9eef2", colorRgb: "220,225,230", textColor: "#ffffff", bgDark: "#141413" };
// Przed wytypowaniem karta jest neutralna: zdjęcie w szarości, bez barw klubu. Barwy pojawiają się po wyborze typu.
const NEUTRAL_ACCENT = { color: "rgba(233,239,230,0.14)", colorRgb: "233,239,230", textColor: "var(--ink)", bgDark: "#111b16" };

function SplitPhotos({ homeFt, awayFt }) {
  const layer = { position: "absolute", top: 0, bottom: 0, width: "58%", backgroundSize: "cover", filter: "brightness(0.45) saturate(1.3)" };
  return (
    <>
      <div style={{ ...layer, left: 0, backgroundImage: `url('${homeFt.photo}')`, backgroundPosition: "43% center", clipPath: "polygon(0 0, 100% 0, 72.41% 100%, 0 100%)" }} />
      <div style={{ ...layer, right: 0, backgroundImage: `url('${awayFt.photo}')`, backgroundPosition: "57% center", clipPath: "polygon(27.59% 0, 100% 0, 100% 100%, 0 100%)" }} />
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line x1="58" y1="0" x2="42" y2="100" stroke="rgba(255,255,255,0.7)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}

function FeaturedMatchCard({ match, tip, onTip, lck, featured, bottom, joker, onJoker }) {
  const jokerHere = joker?.state === "here";
  const jokerSide = jokerHere ? tip?.pick : null;
  const homeFt = FEATURED_TEAMS[match.home], awayFt = FEATURED_TEAMS[match.away];
  const split = tip?.pick === "draw" && !!homeFt && !!awayFt;
  const neutral = !tip;
  const photoFt = FEATURED_TEAMS[featured];
  const ft = split ? DRAW_ACCENT : neutral ? NEUTRAL_ACCENT : photoFt;

  // Ramka: przy remisie przejście z barw gospodarza w barwy gości
  const outer = split
    ? { borderRadius: 24, padding: 2, marginBottom: 12, background: `linear-gradient(90deg, ${homeFt.color}, ${awayFt.color})`, boxShadow: "0 12px 40px rgba(0,0,0,0.35)" }
    : neutral
      ? { borderRadius: 24, marginBottom: 12, boxShadow: `0 0 0 1px ${ft.color}, 0 12px 40px rgba(0,0,0,0.3)` }
      : { borderRadius: 24, marginBottom: 12, boxShadow: `0 0 0 2px ${ft.color}, 0 12px 40px rgba(${ft.colorRgb},0.25)` };

  return (
    <div style={outer}>
      <div style={{ borderRadius: split ? 22 : 24, overflow: "hidden", background: ft.bgDark }}>
        <div style={{ position: "relative", height: 160, overflow: "hidden" }}>
          {split ? <SplitPhotos homeFt={homeFt} awayFt={awayFt} /> : (
            <div style={{ position: "absolute", inset: 0, backgroundImage: `url('${photoFt.photo}')`, backgroundSize: "cover", backgroundPosition: "center",
              filter: neutral ? "brightness(0.42) grayscale(1)" : "brightness(0.45) saturate(1.3)", transition: "filter 0.4s" }} />
          )}
          <div style={{ position: "absolute", inset: 0, background: split
            ? `linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(10,10,10,0.55) 60%, ${ft.bgDark} 100%)`
            : `linear-gradient(180deg, rgba(${ft.colorRgb},${neutral ? 0.03 : 0.12}) 0%, rgba(var(--bg-rgb),0.3) 50%, ${ft.bgDark} 100%)` }} />
          <div style={{ position: "absolute", bottom: 12, left: 14, right: 14, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <FeaturedSide team={match.home} highlight={!neutral && (split || match.home === featured)} ft={split ? homeFt : ft} compact={split} joker={jokerSide === "home"} />
            <WithJoker on={jokerSide === "draw"} lg>
            <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, flexShrink: 0 }}>
              <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, letterSpacing: 0.5, color: "rgba(var(--ink-rgb),0.9)", textShadow: "0 1px 8px rgba(0,0,0,0.8)" }}>{match.match_time?.slice(0, 5)}</span>
              {split && <span style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(0,0,0,0.6)", border: "1.5px solid rgba(255,255,255,0.6)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bebas Neue',sans-serif", fontSize: 13, color: "#fff" }}>X</span>}
            </span>
            </WithJoker>
            <FeaturedSide team={match.away} highlight={!neutral && (split || match.away === featured)} ft={split ? awayFt : ft} nameFirst compact={split} joker={jokerSide === "away"} />
          </div>
        </div>
        <div style={{ background: ft.bgDark, padding: 14 }}>
          <div className="odds">
            {["home", "draw", "away"].map(pick => {
              const isSel = tip?.pick === pick && !lck;
              return (
                <button key={pick} className={`odd ${lck && tip?.pick !== pick ? "no" : ""}`} onClick={() => onTip(match.id, pick)} disabled={lck} aria-pressed={tip?.pick === pick}
                  style={isSel ? { background: `rgba(${ft.colorRgb},0.15)`, borderColor: ft.color } : {}}>
                  <div className="ol" style={isSel ? { color: ft.textColor } : {}}>{PICK_LABELS[pick]}</div>
                  <div className="ov" style={isSel ? { color: ft.textColor } : {}}>{parseFloat(match[`odds_${pick}`]).toFixed(2)}</div>
                  <OddsTrend match={match} pick={pick} />
                  {jokerHere && tip?.pick === pick && <span className="jk-x">×{JOKER_MULT}</span>}
                </button>
              );
            })}
          </div>
          {!lck && tip && (
            <TipRow match={match} tip={tip} joker={joker} onJoker={onJoker}
              style={{ background: `rgba(${ft.colorRgb},0.1)`, borderColor: `rgba(${ft.colorRgb},0.3)`, color: ft.textColor }} />
          )}
          {bottom}
        </div>
      </div>
    </div>
  );
}

// ── MECZ SPECJALNY: typowanie dokładnego wyniku ───────────────────────────────
// Przed meczem: tablica z wynikiem na grafice meczu. Po zapisaniu tablica się zwija (dotknięcie = zmiana).
// Po gwizdku: typy wszystkich graczy, a po meczu z punktami (dokładny wynik = kurs × 3).
function ScoreDigit({ value, team, onChange }) {
  return (
    <div className="sp-dig">
      {onChange && <button onClick={() => onChange(Math.min(SCORE_MAX, (value ?? 0) + 1))} disabled={value >= SCORE_MAX} aria-label={`${team}: o jednego gola więcej`}>+</button>}
      <div className="v">{value ?? "–"}</div>
      {onChange && <button onClick={() => onChange(Math.max(0, (value ?? 0) - 1))} disabled={(value ?? 0) <= 0} aria-label={`${team}: o jednego gola mniej`}>−</button>}
    </div>
  );
}

// Aktualne kursy 1/X/2 na karcie meczu specjalnego. Przed meczem dotknięcie kursu ustawia pasujący wynik.
function SpecialOdds({ match, active, onPick, locked, finished }) {
  const cls = p => finished ? (p === match.result ? "ok" : p === active ? "no" : "")
    : locked ? (p === active ? "" : "no")
    : p === active ? "sel" : "";
  return (
    <div className="odds sp-odds">
      {["home", "draw", "away"].map(p => (
        <button key={p} className={`odd ${cls(p)}`} onClick={onPick ? () => onPick(p) : undefined} disabled={!onPick} aria-pressed={!locked && p === active}>
          <div className="ol">{PICK_LABELS[p]}</div>
          <div className="ov">{parseFloat(match[`odds_${p}`]).toFixed(2)}</div>
          <OddsTrend match={match} pick={p} />
        </button>
      ))}
    </div>
  );
}

export function SpecialMatchCard({ match, tip, stats, tips, profiles, userId, onTip, lck }) {
  const mine = hasPred(tip);
  // Start tablicy: zapisany wynik; przy samym typie 1/X/2 — najprostszy wynik zgodny z tym typem; bez typu — pusta tablica
  const initial = () => mine ? { home: tip.pred_home, away: tip.pred_away }
    : tip ? { home: tip.pick === "home" ? 1 : 0, away: tip.pick === "away" ? 1 : 0 } : null;
  const [editing, setEditing] = useState(false);
  const [pred, setPred] = useState(initial);
  const [saving, setSaving] = useState(false);
  useEffect(() => { if (!editing) setPred(initial()); }, [tip?.pred_home, tip?.pred_away, tip?.pick]); // eslint-disable-line

  const homeFt = FEATURED_TEAMS[match.home], awayFt = FEATURED_TEAMS[match.away];
  const finished = match.status === "finished";
  const title = match.special_title || "Mecz specjalny";
  const time = match.match_time?.slice(0, 5);
  const neutral = !tip && !lck;   // przed typem neutralna ramka, po typie barwy klubów
  const NEUTRAL = "rgba(233,239,230,0.16)";
  const frame = { "--sp-a": neutral ? NEUTRAL : homeFt?.color || "var(--accent)", "--sp-b": neutral ? NEUTRAL : awayFt?.color || "var(--gold)" };
  const art = (
    <>
      {match.special_image
        ? <div className="sp-bg" style={{ backgroundImage: `url('${match.special_image}')` }} />
        : homeFt && awayFt ? <SplitPhotos homeFt={homeFt} awayFt={awayFt} /> : null}
      <div className="sp-ov" />
    </>
  );

  // ── Po gwizdku: typy wszystkich ──
  if (lck) {
    const rows = tips.filter(t => t.match_id === match.id)
      .map(t => ({ t, p: profiles.find(pr => pr.id === t.user_id) })).filter(x => x.p);
    const exact = t => hasPred(t) && t.pick === match.result && t.pred_home === match.score_home && t.pred_away === match.score_away;
    const kind = t => !finished ? "" : exact(t) ? "ex" : t.pick === match.result ? "w" : "x";
    const label = t => ({ ex: "Dokładny wynik", w: match.result === "draw" ? "Trafiony remis" : "Trafiony zwycięzca", x: "Pudło" })[kind(t)];
    const rowsCls = finished ? "sp-row done" : "sp-row";
    rows.sort((a, b) => (finished ? (b.t.points || 0) - (a.t.points || 0) : 0) || a.p.name.localeCompare(b.p.name, "pl"));
    const missingP = profiles.filter(p => !rows.some(r => r.p.id === p.id));
    const final = match.score_home != null ? `${match.score_home}:${match.score_away}` : PICK_LABELS[match.result];
    return (
      <div className="sp" style={frame}>
        <div className="sp-head">
          {art}
          <div className="sp-head-in">
            <div style={{ minWidth: 0 }}>
              <div className="sp-title">{title}</div>
              <div className="sp-when">{finished ? "Koniec meczu · typy graczy" : "Typowanie zamknięte · typy graczy"}</div>
            </div>
            {finished ? <div className="sp-final">{final}</div> : <span className="sp-tag">Twój typ: {predLabel(tip)}</span>}
          </div>
        </div>
        <div className="sp-odds-wrap"><SpecialOdds match={match} active={tip?.pick} locked finished={finished} /></div>
        {rows.length === 0 && <div className="sp-empty">Nikt nie wytypował tego meczu</div>}
        {rows.map(({ t, p }) => (
          <div key={p.id} className={`${rowsCls} ${kind(t)}`}>
            <ClubAvatar favoriteTeam={p.favorite_team} name={p.name} size={24} />
            <span className="n">{p.name}{p.id === userId && <span className="lbme" style={{ marginLeft: 6 }}>TY</span>}</span>
            <span className="p">{predLabel(t)}</span>
            {finished && <span className="k"><b>{(t.points || 0).toFixed(2)} pkt</b><small>{label(t)}</small></span>}
          </div>
        ))}
        {!finished && missingP.length > 0 && <div className="sp-missing">Bez typu: {missingP.map(p => p.name).join(", ")}</div>}
      </div>
    );
  }

  // ── Przed meczem: tablica ──
  const input = !mine || editing;
  const shown = input ? pred : { home: tip.pred_home, away: tip.pred_away };
  const pick = shown ? scorePick(shown.home, shown.away) : null;
  const odds = pick ? parseFloat(match[`odds_${pick}`]) || 0 : 0;
  const ZERO = { home: 0, away: 0 };
  const tipped = stats?.tipped?.length || 0;
  const save = async () => {
    setSaving(true);
    const ok = await onTip(match.id, null, pred);
    setSaving(false);
    if (ok) setEditing(false);
  };
  const set = side => v => setPred(prev => ({ ...(prev || ZERO), [side]: v }));

  return (
    <div className="sp" style={frame}>
      {art}
      <div className="sp-in">
        <div className="sp-top">
          <div style={{ minWidth: 0 }}>
            <div className="sp-title">{title}</div>
            <div className="sp-when">{formatDate(match.match_date)}, {time}{tipped > 0 ? ` · ${tipped} z ${profiles.length} już typuje` : ""}</div>
          </div>
          <span className="sp-tag">{input ? "Dokładny wynik" : "Twój typ"}</span>
        </div>
        <div className={`sp-board ${input ? "" : "static"}`} {...(!input ? { role: "button", tabIndex: 0, "aria-label": "Zmień typ", onClick: () => setEditing(true), onKeyDown: e => (e.key === "Enter" || e.key === " ") && setEditing(true) } : {})}>
          <div className="sp-team"><TeamLogo name={match.home} size={38} /><span>{match.home}</span></div>
          <div className="sp-mid">
            <ScoreDigit value={shown?.home} team={match.home} onChange={input ? set("home") : null} />
            <div className="sp-colon">:</div>
            <ScoreDigit value={shown?.away} team={match.away} onChange={input ? set("away") : null} />
          </div>
          <div className="sp-team"><TeamLogo name={match.away} size={38} /><span>{match.away}</span></div>
        </div>
        <SpecialOdds match={match} active={pick}
          onPick={input
            ? p => setPred(prev => scoreForPick(prev || ZERO, p))
            : p => { setPred(scoreForPick({ home: tip.pred_home, away: tip.pred_away }, p)); setEditing(true); }} />
        {input ? (
          <>
            <div className="sp-pts">
              {pred ? <>Dokładny wynik: <b>{(odds * SPECIAL_EXACT_MULT).toFixed(2)} pkt</b> (×{SPECIAL_EXACT_MULT}) · {pick === "draw" ? "sam remis" : "sam zwycięzca"}: {odds.toFixed(2)} pkt</>
                : <>Wybierz kurs, potem ustaw dokładny wynik</>}
            </div>
            {tip && !mine && <div className="sp-note">Masz typ {PICK_LABELS[tip.pick]} bez wyniku. Wpisz dokładny wynik, żeby grać o kurs × {SPECIAL_EXACT_MULT}.</div>}
            <div className="sp-actions">
              {editing && <button className="sp-cancel" onClick={() => { setEditing(false); setPred(initial()); }}>Anuluj</button>}
              <button className="sp-save" onClick={save} disabled={saving || !pred}>{saving ? "Zapisuję…" : pred ? `Zapisz typ ${pred.home}:${pred.away}` : "Wybierz typ"}</button>
            </div>
          </>
        ) : (
          <div className="sp-pts">Dokładny wynik: <b>{(odds * SPECIAL_EXACT_MULT).toFixed(2)} pkt</b> · {pick === "draw" ? "sam remis" : "sam zwycięzca"}: {odds.toFixed(2)} pkt<br />Zmiana: dotknij wyniku lub kursu · typy innych o {time}</div>
        )}
        {/* Rozkład głosów 1/X/2 — jak na zwykłych kartach (z wpisanego wyniku wynika 1, X albo 2) */}
        <div className="sp-dist">{tip || lck ? <TipDistribution stats={stats} /> : <TipCount stats={stats} />}</div>
      </div>
    </div>
  );
}

// ── IKONY DOLNEGO MENU ────────────────────────────────────────────────────────
const NAV_PATHS = {
  home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" /></>,
  matches: <><circle cx="12" cy="12" r="9.5" /><path d="M12 7.2l3.3 2.4-1.25 3.9h-4.1L8.7 9.6z" /><path d="M12 7.2V2.8M15.3 9.6l4.1-1.4M14.05 13.5l2.6 3.6M9.95 13.5l-2.6 3.6M8.7 9.6L4.6 8.2" /></>,
  leaderboard: <><path d="M18 2H6v7a6 6 0 0 0 12 0V2z" /><path d="M6 4H4.5a2.5 2.5 0 0 0 0 5H6M18 4h1.5a2.5 2.5 0 0 1 0 5H18M12 15v4M8 22h8M10 19h4" /></>,
  stats: <><rect x="4" y="12" width="4" height="8" rx="1" /><rect x="10" y="5" width="4" height="15" rx="1" /><rect x="16" y="9" width="4" height="11" rx="1" /></>,
  chat: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" />,
  // kupon bukmacherski: blankiet z ząbkowanym dołem, typy po lewej, kursy po prawej
  coupons: <><path d="M6 2.5h12a1 1 0 0 1 1 1v17.8l-2.33-1.4-2.34 1.4L12 19.9l-2.33 1.4-2.34-1.4L5 21.3V3.5a1 1 0 0 1 1-1z" /><path d="M8.5 7.5h4.5M8.5 11h4.5M8.5 14.5h4.5" /><path d="M16 7.5h0M16 11h0M16 14.5h0" strokeWidth="2.4" /></>,
  rules: <><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" /><path d="M14 2v5h5M8 13h8M8 17h8M8 9h2" /></>,
  more: <><circle cx="5" cy="12" r="1.2" /><circle cx="12" cy="12" r="1.2" /><circle cx="19" cy="12" r="1.2" /></>,
  admin: <><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></>,
};

export function NavIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {NAV_PATHS[name]}
    </svg>
  );
}

// ── ZNAK APLIKACJI: boisko z lotu ptaka ───────────────────────────────────────
export function PitchMark({ size = 36 }) {
  return (
    <svg className="pitch-mark" width={size} height={size * 0.66} viewBox="0 0 40 26" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <rect x="1" y="1" width="38" height="24" rx="2" />
      <line x1="20" y1="1" x2="20" y2="25" />
      <circle cx="20" cy="13" r="4.5" />
      <circle cx="20" cy="13" r="0.9" fill="currentColor" stroke="none" />
      <rect x="1" y="6.5" width="7" height="13" />
      <rect x="32" y="6.5" width="7" height="13" />
      <rect x="1" y="10" width="2.8" height="6" />
      <rect x="36.2" y="10" width="2.8" height="6" />
    </svg>
  );
}

// ── ZMIANA NICKU ──────────────────────────────────────────────────────────────
export function NickEditor({ profile, profiles, onSave }) {
  const [value, setValue] = useState(profile?.name || "");
  const [saving, setSaving] = useState(false);
  const clean = normalizeNick(value);
  const nextAt = profile?.name_changed_at ? new Date(new Date(profile.name_changed_at).getTime() + NICK_DAYS * 86400000) : null;
  const locked = !profile?.is_admin && nextAt && nextAt > new Date();
  const taken = profiles.some(p => p.id !== profile?.id && (p.name || "").toLowerCase() === clean.toLowerCase());
  const error = clean.length < NICK_MIN || clean.length > NICK_MAX ? `Nick musi mieć od ${NICK_MIN} do ${NICK_MAX} znaków`
    : taken ? "Ten nick jest już zajęty" : null;
  const same = clean === profile?.name;
  const when = d => d.toLocaleString("pl-PL", { timeZone: "Europe/Warsaw", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });

  const save = async () => { setSaving(true); await onSave(clean); setSaving(false); };

  return (
    <>
      <div className="sh">Twój nick</div>
      <div className="nick-card">
        <input className="mi" value={value} maxLength={30} onChange={e => setValue(e.target.value)} disabled={locked}
          aria-label="Nowy nick" onKeyDown={e => { if (e.key === "Enter" && !locked && !same && !error) save(); }} />
        <div className={`nick-hint ${!locked && !same && error ? "err" : ""}`}>
          {locked ? `Kolejna zmiana możliwa od ${when(nextAt)}.`
            : !same && error ? error
            : `Od ${NICK_MIN} do ${NICK_MAX} znaków. Spacje w środku są dozwolone, np. „Stary Wilk”.`}
        </div>
        <button className="mprim" onClick={save} disabled={locked || same || !!error || saving}>
          {saving ? "Zapisywanie..." : "Zapisz nick"}
        </button>
        <div className="nick-note">
          Nick możesz zmienić raz na {NICK_DAYS} dni. Nowy nick od razu pojawi się w tabeli, na czacie, w statystykach i w strefie kuponów.
        </div>
      </div>
    </>
  );
}

// ── ZMIANA HASŁA (Więcej → Zmiana hasła) ─────────────────────────────────────
export function PasswordEditor({ email }) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [show, setShow] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);   // { ok, text }

  const save = async () => {
    setMsg(null);
    if (!current) { setMsg({ text: "Wpisz obecne hasło." }); return; }
    if (next.length < MIN_PASSWORD) { setMsg({ text: `Nowe hasło musi mieć co najmniej ${MIN_PASSWORD} znaków.` }); return; }
    if (next === current) { setMsg({ text: "Nowe hasło musi być inne niż obecne." }); return; }
    setSaving(true);
    // Najpierw sprawdzamy obecne hasło — nikt nie zmieni go na cudzym, odblokowanym telefonie
    const { error: wrong } = await supabase.auth.signInWithPassword({ email, password: current });
    if (wrong) { setSaving(false); setMsg({ text: "Obecne hasło jest nieprawidłowe." }); return; }
    const { error } = await supabase.auth.updateUser({ password: next });
    setSaving(false);
    if (error) { setMsg({ text: passwordErrorText(error).text }); return; }
    setCurrent(""); setNext("");
    setMsg({ ok: true, text: "Hasło zmienione. Następnym razem zaloguj się nowym hasłem." });
  };

  const type = show ? "text" : "password";
  return (
    <>
      <div className="sh">Zmiana hasła</div>
      <form className="nick-card" onSubmit={e => { e.preventDefault(); save(); }} noValidate>
        {/* Podpowiedź dla menedżera haseł, do którego konta zapisać nowe hasło */}
        <input type="email" name="username" autoComplete="username" value={email || ""} readOnly hidden />
        <label className="pw-lbl" htmlFor="pw-cur">Obecne hasło</label>
        <input id="pw-cur" className="mi" type={type} value={current} onChange={e => setCurrent(e.target.value)} autoComplete="current-password" />
        <label className="pw-lbl" htmlFor="pw-new">Nowe hasło</label>
        <input id="pw-new" className="mi" type={type} value={next} onChange={e => setNext(e.target.value)} autoComplete="new-password" />
        <label className="pw-show"><input type="checkbox" checked={show} onChange={e => setShow(e.target.checked)} /> Pokaż hasła</label>
        {msg && <div className={`nick-hint ${msg.ok ? "ok" : "err"}`} role={msg.ok ? "status" : "alert"}>{msg.text}</div>}
        <button className="mprim" type="submit" disabled={saving}>{saving ? "Zapisywanie..." : "Zmień hasło"}</button>
        <div className="nick-note">Nie pamiętasz obecnego hasła? Wyloguj się i na ekranie logowania wybierz „Nie pamiętam hasła”.</div>
      </form>
    </>
  );
}
