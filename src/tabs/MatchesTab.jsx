import { useState, useMemo } from "react";
import { PICK_LABELS, buildRoundSummary, plural, dayLabel, dateRangeLabel, buildMonthDziad, previousMonthKey, warsawNowKey, DZIAD_DAYS,
  JOKER_MULT, jokerFor, jokerWeekend, jokerWin, jokerLoss, currentCouponWeekend, isMatchLocked } from "../lib";
import { TeamLogo, ClubAvatar, PollCard, MatchCard, PickReveal, SpecialMatchCard, JokerCard, WithJoker } from "../components";

// ── FINISHED MATCHES ──────────────────────────────────────────────────────────
function FinishedMatches({ matches, myTip, tips, profiles, userId }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ marginTop: 8 }}>
      <button onClick={() => setOpen(p => !p)}
        style={{ width: "100%", padding: "12px 16px", background: "rgba(var(--ink-rgb),0.03)", border: "1px solid rgba(var(--ink-rgb),0.08)", borderRadius: 14, color: "rgba(var(--ink-rgb),0.45)", fontFamily: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", transition: "all 0.2s" }}>
        <span>📁 Zakończone mecze ({matches.length})</span>
        <span style={{ fontSize: 11, opacity: 0.6 }}>{open ? "▲ Ukryj" : "▼ Pokaż"}</span>
      </button>
      {open && (
        <div style={{ marginTop: 8 }}>
          {matches.map(match => {
            const tip = myTip(match.id);
            if (match.special) return <SpecialMatchCard key={match.id} match={match} tip={tip} tips={tips} profiles={profiles} userId={userId} lck />;
            const isCor = tip?.pick === match.result;
            const jk = !!tip?.joker;
            const pts = parseFloat(tip?.points) || 0;
            return (
              <div key={match.id} className={`mc ${jk ? (isCor ? "jk" : "jk-burn") : ""}`} style={{ opacity: jk ? 1 : 0.85 }}>
                <div className="mt2">
                  <span style={{ fontSize: 11, color: "rgba(var(--ink-rgb),0.4)", fontWeight: 600 }}>{match.round}</span>
                  {jk ? (
                    <span className={`res-jk ${isCor ? "" : "burn"}`}>
                      <JokerCard size="xs" dim={!isCor} />
                      {isCor
                        ? `+${pts.toFixed(2)} pkt ✓ (${parseFloat(match[`odds_${tip.pick}`]).toFixed(2)} × ${JOKER_MULT})`
                        : `${pts.toFixed(2).replace("-", "−")} pkt ✗ · joker spalony`}
                    </span>
                  ) : (
                    <span className={isCor && tip ? "res-w" : tip ? "res-l" : "res-n"}>
                      {tip ? (isCor ? `+${parseFloat(match[`odds_${tip.pick}`]).toFixed(2)} pkt ✓` : "0 pkt ✗") : "Brak typu"}
                    </span>
                  )}
                </div>
                <div className="mb2">
                  <div className="tms">
                    <div className="tm"><WithJoker on={jk && tip.pick === "home"} dim={!isCor}><TeamLogo name={match.home} size={28} /></WithJoker><span className="tn">{match.home}</span></div>
                    <div className="vs-sep">
                      <div style={{ fontSize: 10, color: "rgba(var(--ink-rgb),0.4)", textTransform: "uppercase", letterSpacing: 1, textAlign: "center" }}>Wynik</div>
                      <div className="vs-result">{match.score_home != null ? `${match.score_home}:${match.score_away}` : PICK_LABELS[match.result]}</div>
                    </div>
                    <div className="tm r"><WithJoker on={jk && tip.pick === "away"} dim={!isCor}><TeamLogo name={match.away} size={28} /></WithJoker><span className="tn">{match.away}</span></div>
                  </div>
                  <div className="odds">
                    {["home","draw","away"].map(pick => (
                      <button key={pick} className={`odd ${pick === match.result ? "ok" : tip?.pick === pick ? "no" : ""}`} disabled>
                        <div className="ol">{PICK_LABELS[pick]}</div>
                        <div className="ov" style={{ color: pick === match.result ? "var(--win)" : "rgba(var(--ink-rgb),0.3)" }}>{parseFloat(match[`odds_${pick}`]).toFixed(2)}</div>
                        {jk && tip.pick === pick && <span className="jk-x" style={isCor ? undefined : { filter: "grayscale(1)", opacity: 0.6 }}>×{JOKER_MULT}</span>}
                      </button>
                    ))}
                  </div>
                  <PickReveal match={match} tips={tips} profiles={profiles} userId={userId} />
                </div>
              </div>
            );
          })}
        </div>
      )}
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

// ── PODSUMOWANIE KOLEJKI ──────────────────────────────────────────────────────

// Ogłoszenie „Dziad miesiąca” — najmniej punktów w poprzednim miesiącu (wszystkie ligi)
function MonthDziad({ dziad, userId }) {
  const storageKey = `dziad-hidden-${dziad.monthKey}`;
  const [hidden, setHidden] = useState(() => {
    try { return localStorage.getItem(storageKey) === "1"; } catch { return false; }
  });
  if (hidden) return null;
  const hide = () => {
    try { localStorage.setItem(storageKey, "1"); } catch { /* brak dostępu do pamięci przeglądarki */ }
    setHidden(true);
  };
  const many = dziad.dziady.length > 1;
  const main = dziad.dziady[0];

  return (
    <div className="dz-card">
      <div className="rs-top">
        <div>
          <div className="rs-title">{many ? "Dziadowie" : "Dziad"} {dziad.month}</div>
          <div className="rs-sub">{dziad.playerCount} {plural(dziad.playerCount, "gracz", "graczy", "graczy")} · {dziad.matchCount} {plural(dziad.matchCount, "mecz", "mecze", "meczów")} ze wszystkich lig</div>
        </div>
        <button className="rs-x" onClick={hide} aria-label="Schowaj ogłoszenie">✕</button>
      </div>
      <div className="dz-win">
        <div className="dz-big" aria-hidden="true">👴</div>
        <div style={{ minWidth: 0 }}>
          <div className="dz-name">
            {dziad.dziady.map(r => r.profile.name).join(", ")}
            {dziad.dziady.some(r => r.profile.id === userId) && <span className="lbme" style={{ marginLeft: 8 }}>TY</span>}
          </div>
          <div className="dz-det">
            {main.pts.toFixed(2)} pkt {dziad.inMonth}
            {!many && <> · {main.correct} z {main.tips} {plural(main.tips, "typu", "typów", "typów")} trafionych</>}
          </div>
        </div>
      </div>
      {dziad.above.length > 0 && <>
        <div className="rs-sec">Tuż nad kreską</div>
        {dziad.above.map(r => (
          <div key={r.profile.id} className="rs-row">
            <ClubAvatar favoriteTeam={r.profile.favorite_team} name={r.profile.name} size={28} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="rs-name">{r.profile.name}{r.profile.id === userId && <span className="lbme" style={{ marginLeft: 6 }}>TY</span>}</div>
              <div className="rs-det">{r.correct} z {r.tips} trafionych</div>
            </div>
            <div className="rs-val" style={{ color: "var(--ink)" }}>{r.pts.toFixed(2)}</div>
          </div>
        ))}
      </>}
      <div className="dz-foot">Liczą się tylko gracze, którzy {dziad.inMonth} oddali choć jeden typ. {dziad.nextMonth.charAt(0).toUpperCase() + dziad.nextMonth.slice(1)} startuje od zera.</div>
    </div>
  );
}

function RoundSummary({ summary, leagueId, userId }) {
  const storageKey = `rs-hidden-${leagueId}-${summary.round}`;
  const [hidden, setHidden] = useState(() => {
    try { return localStorage.getItem(storageKey) === "1"; } catch { return false; }
  });
  if (hidden) return null;

  const hide = () => {
    try { localStorage.setItem(storageKey, "1"); } catch { /* brak dostępu do pamięci przeglądarki */ }
    setHidden(true);
  };
  const { matchCount, playerCount } = summary;

  return (
    <div className="rs">
      <div className="rs-top">
        <div>
          <div className="rs-title">{summary.round} zakończona</div>
          <div className="rs-sub">
            {matchCount} {plural(matchCount, "mecz", "mecze", "meczów")} · {playerCount} {plural(playerCount, "gracz", "graczy", "graczy")}
          </div>
        </div>
        <button className="rs-x" onClick={hide} aria-label="Schowaj podsumowanie">✕</button>
      </div>

      <div className="rs-sec">Walka o gwiazdkę</div>
      {summary.top.map(x => (
        <div key={x.profile.id} className="rs-row">
          <div className="rs-pos">{x.pos === 1 ? "⭐" : x.pos}</div>
          <ClubAvatar favoriteTeam={x.profile.favorite_team} name={x.profile.name} size={30} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="rs-name">{x.profile.name}{x.profile.id === userId && <span className="lbme" style={{ marginLeft: 6 }}>TY</span>}</div>
            <div className="rs-det">{x.correct} z {matchCount} trafionych</div>
          </div>
          <div className="rs-val" style={{ color: x.pos === 1 ? "var(--gold)" : "var(--ink)" }}>{x.pts.toFixed(2)}</div>
        </div>
      ))}

      {summary.best && (
        <div className="rs-hl">
          <div className="rs-ic" style={{ background: "rgba(var(--win-rgb),0.15)" }}>🎯</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="rs-det" style={{ marginTop: 0, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8, fontSize: 10 }}>Najwyższy trafiony kurs</div>
            <div className="rs-name">{summary.best.names.join(", ")}</div>
            <div className="rs-det">{summary.best.detail}</div>
          </div>
          <div className="rs-val" style={{ color: "var(--win)" }}>{summary.best.odds.toFixed(2)}</div>
        </div>
      )}

      {summary.flop && (
        <div className="rs-hl">
          <div className="rs-ic" style={{ background: "rgba(var(--loss-rgb),0.15)" }}>🙈</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="rs-det" style={{ marginTop: 0, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8, fontSize: 10 }}>Wpadka kolejki</div>
            <div className="rs-name">{summary.flop.profile.name}</div>
            <div className="rs-det">{summary.flop.correct} z {matchCount} trafionych</div>
          </div>
          <div className="rs-val" style={{ color: "var(--loss)" }}>{summary.flop.pts.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
}

// ── ZAKŁADKA MECZE ────────────────────────────────────────────────────────────
export default function MatchesTab({ activeLg, leaguePolls, pollOptions, pollVotes, userId, onVote, upcoming, finished, tips, tipStats, profiles, myTip, onTip, onJoker, onLocked, missingCount, allMatches = [] }) {
  const summary = useMemo(
    () => buildRoundSummary([...upcoming, ...finished], tips, profiles),
    [upcoming, finished, tips, profiles]
  );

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

  // Dziad poprzedniego miesiąca — przez pierwsze dni nowego miesiąca, we wszystkich ligach
  const today = warsawNowKey().slice(0, 10);
  const dziad = useMemo(
    () => (Number(today.slice(8, 10)) <= DZIAD_DAYS ? buildMonthDziad(profiles, tips, allMatches, previousMonthKey(today)) : null),
    [profiles, tips, allMatches, today]
  );

  return (
    <>
      {dziad && <MonthDziad key={dziad.monthKey} dziad={dziad} userId={userId} />}
      {summary && activeLg && (
        <RoundSummary key={`${activeLg.id}-${summary.round}`} summary={summary} leagueId={activeLg.id} userId={userId} />
      )}

      {leaguePolls.length > 0 && <>
        <div className="sh">Ankiety</div>
        {leaguePolls.map(poll => (
          <PollCard key={poll.id} poll={poll} options={pollOptions} votes={pollVotes} userId={userId} onVote={onVote} />
        ))}
      </>}

      {upcoming.length === 0 && finished.length === 0 && leaguePolls.length === 0 && (
        <div className="empty">
          <div className="ei">📅</div>
          <div className="et">Brak meczów</div>
          <div className="es">{activeLg ? `Admin doda mecze ${activeLg.name}` : "Wybierz ligę"}</div>
        </div>
      )}

      {upcoming.length > 0 && <>
        {/* Nagłówek: kolejka i zakres dat, pod nim mecze pogrupowane po dniach (godzina jest na karcie) */}
        <div className="up-head">
          <b>{rounds.length <= 2 ? rounds.join(" i ") : "Nadchodzące"}</b>
          <span>
            {dateRangeLabel(sorted[0].match_date, sorted[sorted.length - 1].match_date)}
            {missingCount > 0 && <> · <i>{missingCount} bez typu</i></>}
          </span>
        </div>
        {jokerBar}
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
