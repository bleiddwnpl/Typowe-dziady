import { useState, useMemo } from "react";
import { PICK_LABELS, dayLabel, dateRangeLabel, JOKER_MULT, jokerFor, jokerWeekend, jokerWin, jokerLoss, currentCouponWeekend,
  isMatchLocked, groupFinishedRounds, hasPred, predLabel } from "../lib";
import { TeamLogo, MatchCard, PickReveal, SpecialMatchCard, JokerCard } from "../components";

// Punkty w krótkim zapisie: +2.10, −2.10, 0
const fmtPts = v => (v > 0 ? `+${v.toFixed(2)}` : v < 0 ? `−${Math.abs(v).toFixed(2)}` : "0");

// ── ZAKOŃCZONE MECZE: kolejki od najnowszej, krótki wiersz na mecz ────────────
function FinishedDetail({ match, tip, tips, profiles, userId }) {
  const jk = !!tip?.joker;
  const isCor = tip?.pick === match.result;
  return (
    <>
      <div className="odds">
        {["home", "draw", "away"].map(pick => (
          <button key={pick} className={`odd ${pick === match.result ? "ok" : tip?.pick === pick ? "no" : ""}`} disabled>
            <div className="ol">{PICK_LABELS[pick]}</div>
            <div className="ov" style={{ color: pick === match.result ? "var(--win)" : "rgba(var(--ink-rgb),0.3)" }}>{parseFloat(match[`odds_${pick}`]).toFixed(2)}</div>
            {jk && tip.pick === pick && <span className="jk-x" style={isCor ? undefined : { filter: "grayscale(1)", opacity: 0.6 }}>×{JOKER_MULT}</span>}
          </button>
        ))}
      </div>
      {jk && (
        <div className={`res-jk ${isCor ? "" : "burn"}`} style={{ marginTop: 10 }}>
          <JokerCard size="xs" dim={!isCor} />
          {isCor ? `Joker trafiony: ${parseFloat(match[`odds_${tip.pick}`]).toFixed(2)} × ${JOKER_MULT}` : "Joker spalony: minus kurs"}
        </div>
      )}
      <PickReveal match={match} tips={tips} profiles={profiles} userId={userId} />
    </>
  );
}

function FinishedRow({ match, tip, tips, profiles, userId }) {
  const [open, setOpen] = useState(false);
  const pts = parseFloat(tip?.points) || 0;
  const hit = tip && tip.pick === match.result;
  const score = match.score_home != null && match.score_away != null;
  const myPick = !tip ? null : match.special && hasPred(tip) ? predLabel(tip) : PICK_LABELS[tip.pick];
  return (
    <div className={`fr ${open ? "open" : ""} ${tip?.joker ? (hit ? "jk" : "jk-burn") : ""}`}>
      <button className="fr-row" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="fr-teams">
          <span className={`fr-t ${match.result === "home" ? "win" : ""}`}>
            <TeamLogo name={match.home} size={18} /><span className="fr-n">{match.home}</span><b>{score ? match.score_home : ""}</b>
          </span>
          <span className={`fr-t ${match.result === "away" ? "win" : ""}`}>
            <TeamLogo name={match.away} size={18} /><span className="fr-n">{match.away}</span><b>{score ? match.score_away : ""}</b>
          </span>
        </span>
        <span className="fr-me">
          {tip ? (
            <>
              <span className={`fr-pick ${hit ? "w" : "l"}`}>{tip.joker && <JokerCard size="xs" dim={!hit} />}{myPick}</span>
              <span className={`fr-pts ${pts > 0 ? "w" : pts < 0 ? "l" : ""}`}>{fmtPts(pts)}</span>
            </>
          ) : <span className="fr-none">brak typu</span>}
        </span>
        <span className="fr-chev" aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      {open && (
        <div className="fr-det">
          {!score && <div className="fr-res">Wynik: {PICK_LABELS[match.result]}</div>}
          {match.special
            ? <SpecialMatchCard match={match} tip={tip} tips={tips} profiles={profiles} userId={userId} lck />
            : <FinishedDetail match={match} tip={tip} tips={tips} profiles={profiles} userId={userId} />}
        </div>
      )}
    </div>
  );
}

function FinishedRound({ group, startOpen, myTip, tips, profiles, userId }) {
  const [open, setOpen] = useState(startOpen);
  const mine = group.matches.map(m => myTip(m.id)).filter(Boolean);
  const pts = mine.reduce((s, t) => s + (parseFloat(t.points) || 0), 0);
  const hits = mine.filter(t => t.points > 0).length;
  return (
    <div className="fr-round">
      <button className="fr-head" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="fr-r">{group.round}<small>{dateRangeLabel(group.from, group.to)}</small></span>
        <span className="fr-sum">
          {mine.length
            ? <>{hits}/{group.matches.length} · <b className={pts > 0 ? "w" : pts < 0 ? "l" : ""}>{fmtPts(pts)} pkt</b></>
            : "bez Twoich typów"}
        </span>
        <span className="fr-chev" aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      {open && group.matches.map(m => (
        <FinishedRow key={m.id} match={m} tip={myTip(m.id)} tips={tips} profiles={profiles} userId={userId} />
      ))}
    </div>
  );
}

function FinishedMatches({ matches, myTip, tips, profiles, userId }) {
  const [open, setOpen] = useState(false);
  const groups = useMemo(() => groupFinishedRounds(matches), [matches]);
  return (
    <div className="fin">
      <button className="fin-toggle" onClick={() => setOpen(p => !p)} aria-expanded={open}>
        <span>📁 Zakończone mecze ({matches.length})</span>
        <span className="fin-hint">{open ? "▲ Ukryj" : "▼ Pokaż"}</span>
      </button>
      {open && groups.map((g, i) => (
        <FinishedRound key={g.round} group={g} startOpen={i === 0} myTip={myTip} tips={tips} profiles={profiles} userId={userId} />
      ))}
    </div>
  );
}

// ── PASEK JOKERA (nad meczami) ────────────────────────────────────────────────
const WD_SHORT = ["nd.", "pon.", "wt.", "śr.", "czw.", "pt.", "sob."];
const kickoffShort = m => `${WD_SHORT[new Date(`${m.match_date}T12:00:00Z`).getUTCDay()]} ${m.match_time?.slice(0, 5)}`;

function JokerBar({ tip, match }) {
  if (!tip) return (
    <div className="jk-bar">
      <JokerCard size="lg" />
      <div><div className="t">Joker na ten weekend</div>
        <div className="s">Dotknij <b>×{JOKER_MULT}</b> przy swoim typie. Trafisz: potrójne punkty. Pudło: minus kurs.</div></div>
      <span className="tag">1 do zagrania</span>
    </div>
  );
  const label = `${match.home} – ${match.away}`;
  const win = jokerWin(match, tip.pick).toFixed(2), loss = jokerLoss(match, tip.pick).toFixed(2);
  if (match.status === "finished") {
    const hit = tip.pick === match.result;
    return (
      <div className={`jk-bar ${hit ? "" : "used"}`}>
        <JokerCard size="lg" dim={!hit} />
        <div><div className="t">{hit ? "Joker trafiony" : "Joker spalony"}: {label}</div>
          <div className="s">{hit ? <>Typ {PICK_LABELS[tip.pick]} wszedł: <b>+{win} pkt</b>.</> : <>Typ {PICK_LABELS[tip.pick]} nie wszedł: <b style={{ color: "var(--loss)" }}>−{loss} pkt</b>.</>}</div></div>
      </div>
    );
  }
  if (isMatchLocked(match)) return (
    <div className="jk-bar used">
      <JokerCard size="lg" />
      <div><div className="t">Joker w grze: {label}</div>
        <div className="s">Typ {PICK_LABELS[tip.pick]}. Trafisz: <b>+{win}</b>, pudło: <b style={{ color: "var(--loss)" }}>−{loss} pkt</b>.</div></div>
    </div>
  );
  return (
    <div className="jk-bar">
      <JokerCard size="lg" />
      <div><div className="t">Joker: {label}</div>
        <div className="s">Typ {PICK_LABELS[tip.pick]}: <b>+{win}</b> albo <b style={{ color: "var(--loss)" }}>−{loss} pkt</b>. Możesz go przenieść do {kickoffShort(match)}.</div></div>
    </div>
  );
}

// ── ZAKŁADKA MECZE ────────────────────────────────────────────────────────────
// Ogłoszenia (Dziad miesiąca, podsumowanie kolejki) i ankiety są na stronie głównej (HomeTab).
export default function MatchesTab({ activeLg, userId, upcoming, finished, tips, tipStats, profiles, myTip, onTip, onJoker, onLocked, missingCount, allMatches = [] }) {
  const sorted = useMemo(() => [...upcoming].sort((a, b) =>
    `${a.match_date} ${a.match_time}`.localeCompare(`${b.match_date} ${b.match_time}`)), [upcoming]);
  const rounds = useMemo(() => [...new Set(sorted.map(m => m.round).filter(Boolean))], [sorted]);
  const days = useMemo(() => {
    const map = new Map();
    sorted.forEach(m => { if (!map.has(m.match_date)) map.set(m.match_date, []); map.get(m.match_date).push(m); });
    return [...map.entries()];
  }, [sorted]);

  // Joker: moje typy i mecze po id (joker obejmuje wszystkie ligi weekendu)
  const myTips = useMemo(() => tips.filter(t => t.user_id === userId), [tips, userId]);
  const byId = useMemo(() => new Map(allMatches.map(m => [m.id, m])), [allMatches]);
  const jokerWk = currentCouponWeekend();
  const jokerTip = myTips.find(t => t.joker && jokerWeekend(byId.get(t.match_id)) === jokerWk);
  const jokerMatch = jokerTip ? byId.get(jokerTip.match_id) : null;
  // Pasek pokazujemy w lidze, która gra w ten weekend (albo w której leży joker)
  const showJokerBar = jokerMatch
    ? jokerMatch.league_id === activeLg?.id || upcoming.some(m => jokerWeekend(m) === jokerWk)
    : upcoming.some(m => jokerWeekend(m) === jokerWk && !isMatchLocked(m));
  const jokerBar = showJokerBar ? <JokerBar tip={jokerTip} match={jokerMatch} /> : null;

  return (
    <>
      {upcoming.length === 0 && finished.length === 0 && (
        <div className="empty">
          <div className="ei">📅</div>
          <div className="et">Brak meczów</div>
          <div className="es">{activeLg ? `Admin doda mecze ${activeLg.name}` : "Wybierz ligę"}</div>
        </div>
      )}

      {upcoming.length > 0 && <>
        {/* Joker nad numerem kolejki, pod nim nagłówek kolejki i mecze pogrupowane po dniach (godzina jest na karcie) */}
        {jokerBar}
        <div className="up-head">
          <b>{rounds.length <= 2 ? rounds.join(" i ") : "Nadchodzące"}</b>
          <span>
            {dateRangeLabel(sorted[0].match_date, sorted[sorted.length - 1].match_date)}
            {missingCount > 0 && <> · <i>{missingCount} bez typu</i></>}
          </span>
        </div>
        {days.map(([day, ms]) => (
          <div key={day}>
            <div className="up-day">{dayLabel(day)}</div>
            {ms.map(match => (
              <MatchCard key={match.id} match={match} tip={myTip(match.id)} stats={tipStats[match.id]} tips={tips}
                profiles={profiles} userId={userId} onTip={onTip} onLocked={onLocked}
                joker={jokerFor(match, myTips, byId)} onJoker={onJoker} />
            ))}
          </div>
        ))}
      </>}

      {upcoming.length === 0 && jokerBar}
      {finished.length > 0 && <FinishedMatches matches={finished} myTip={myTip} tips={tips} profiles={profiles} userId={userId} />}
    </>
  );
}
