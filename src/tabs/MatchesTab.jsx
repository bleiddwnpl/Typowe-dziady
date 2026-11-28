import { useState, useMemo } from "react";
import { PICK_LABELS, buildRoundSummary, plural, dayLabel, dateRangeLabel, buildMonthDziad, previousMonthKey, warsawNowKey, DZIAD_DAYS } from "../lib";
import { TeamLogo, ClubAvatar, PollCard, MatchCard, PickReveal, SpecialMatchCard } from "../components";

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
            return (
              <div key={match.id} className="mc" style={{ opacity: 0.85 }}>
                <div className="mt2">
                  <span style={{ fontSize: 11, color: "rgba(var(--ink-rgb),0.4)", fontWeight: 600 }}>{match.round}</span>
                  <span className={isCor && tip ? "res-w" : tip ? "res-l" : "res-n"}>
                    {tip ? (isCor ? `+${parseFloat(match[`odds_${tip.pick}`]).toFixed(2)} pkt ✓` : "0 pkt ✗") : "Brak typu"}
                  </span>
                </div>
                <div className="mb2">
                  <div className="tms">
                    <div className="tm"><TeamLogo name={match.home} size={28} /><span className="tn">{match.home}</span></div>
                    <div className="vs-sep">
                      <div style={{ fontSize: 10, color: "rgba(var(--ink-rgb),0.4)", textTransform: "uppercase", letterSpacing: 1, textAlign: "center" }}>Wynik</div>
                      <div className="vs-result">{match.score_home != null ? `${match.score_home}:${match.score_away}` : PICK_LABELS[match.result]}</div>
                    </div>
                    <div className="tm r"><TeamLogo name={match.away} size={28} /><span className="tn">{match.away}</span></div>
                  </div>
                  <div className="odds">
                    {["home","draw","away"].map(pick => (
                      <button key={pick} className={`odd ${pick === match.result ? "ok" : tip?.pick === pick ? "no" : ""}`} disabled>
                        <div className="ol">{PICK_LABELS[pick]}</div>
                        <div className="ov" style={{ color: pick === match.result ? "var(--win)" : "rgba(var(--ink-rgb),0.3)" }}>{parseFloat(match[`odds_${pick}`]).toFixed(2)}</div>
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
export default function MatchesTab({ activeLg, leaguePolls, pollOptions, pollVotes, userId, onVote, upcoming, finished, tips, tipStats, profiles, myTip, onTip, onLocked, missingCount, allMatches = [] }) {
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
        {days.map(([day, ms]) => (
          <div key={day}>
            <div className="up-day">{dayLabel(day)}</div>
            {ms.map(match => (
              <MatchCard key={match.id} match={match} tip={myTip(match.id)} stats={tipStats[match.id]} tips={tips}
                profiles={profiles} userId={userId} onTip={onTip} onLocked={onLocked} />
            ))}
          </div>
        ))}
      </>}

      {finished.length > 0 && <FinishedMatches matches={finished} myTip={myTip} tips={tips} profiles={profiles} userId={userId} />}
    </>
  );
}
