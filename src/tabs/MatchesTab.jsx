import { useState, useMemo, useEffect } from "react";
import { PICK_LABELS, buildRoundSummary, plural, dayLabel, dateRangeLabel, buildMonthDziad, previousMonthKey, warsawNowKey, DZIAD_DAYS,
  JOKER_MULT, jokerFor, jokerWeekend, jokerWin, jokerLoss, currentCouponWeekend, isMatchLocked, groupFinishedRounds, hasPred, predLabel } from "../lib";
import { TeamLogo, ClubAvatar, PollCard, MatchCard, PickReveal, SpecialMatchCard, JokerCard } from "../components";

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

// Pasek jokera. Zagrywanie i przenoszenie: „Wybierz mecz” / „Przenieś” włącza tryb wyboru,
// w którym mecze z Twoim typem podświetlają się na złoto i wystarczy dotknąć jednego.
function JokerBar({ tip, match, canPick, onPick }) {
  const [open, setOpen] = useState(false);
  // Joker jeszcze w ręce: pełny pasek z dużą kartą
  if (!tip) return (
    <div className="jk-bar">
      <JokerCard size="lg" />
      <div><div className="t">Joker na ten weekend</div>
        <div className="s">{canPick ? <>Trafisz: <b>×{JOKER_MULT}</b> punkty. Pudło: minus kurs.</> : <>Obstaw mecz, a potem wybierz go dla jokera.</>}</div>
        {canPick && <button className="jk-cta" onClick={onPick}>Wybierz mecz ›</button>}</div>
      <span className="tag">1 do zagrania</span>
    </div>
  );
  // Joker zagrany: jedna linia
  const label = `${match.home} – ${match.away}`;
  const win = jokerWin(match, tip.pick).toFixed(2), loss = jokerLoss(match, tip.pick).toFixed(2);
  const finished = match.status === "finished";
  const hit = finished && tip.pick === match.result;
  const locked = !finished && isMatchLocked(match);
  const movable = !finished && !locked && canPick;
  const title = finished ? (hit ? "Joker trafiony" : "Joker spalony") : locked ? "Joker w grze" : "Joker";
  const value = finished
    ? (hit ? <b className="w">+{win}</b> : <b className="l">−{loss}</b>)
    : <><b className="w">+{win}</b><span>/</span><b className="l">−{loss}</b></>;
  const detail = finished
    ? (hit ? <>Typ {PICK_LABELS[tip.pick]} wszedł: <b>+{win} pkt</b>.</> : <>Typ {PICK_LABELS[tip.pick]} nie wszedł: <b className="l">−{loss} pkt</b>.</>)
    : locked
      ? <>Typ {PICK_LABELS[tip.pick]}. Trafisz: <b>+{win}</b>, pudło: <b className="l">−{loss} pkt</b>.</>
      : <>Typ {PICK_LABELS[tip.pick]}: <b>+{win}</b> albo <b className="l">−{loss} pkt</b>. Możesz go przenieść do {kickoffShort(match)}.</>;
  return (
    <button className={`jk-mini ${finished && !hit ? "burn" : ""} ${open ? "open" : ""}`}
      onClick={() => (movable ? onPick() : setOpen(o => !o))} aria-expanded={movable ? undefined : open}>
      <span className="row">
        <JokerCard size="sm" dim={finished && !hit} />
        <span className="t"><span className="k">{title}:</span> <span className="p" title="Twój typ">{PICK_LABELS[tip.pick]}</span> {label}</span>
        <span className="v">{value}</span>
        {movable ? <span className="chg">Przenieś ›</span> : <span className="ch" aria-hidden="true">{open ? "▴" : "▾"}</span>}
      </span>
      {open && !movable && <span className="s">{detail}</span>}
    </button>
  );
}

// ── OGŁOSZENIA (Dziad miesiąca, podsumowanie kolejki, ankiety) ────────────────
// Schowane ogłoszenia pamiętamy w przeglądarce
const isDismissed = key => { try { return localStorage.getItem(key) === "1"; } catch { return false; } };
const dismiss = key => { try { localStorage.setItem(key, "1"); } catch { /* brak dostępu do pamięci przeglądarki */ } };

// Jeden cienki pasek nad meczami; po dotknięciu rozwija pełne karty
function Announcements({ items }) {
  const [open, setOpen] = useState(false);
  if (items.length === 0) return null;
  const cta = items.some(i => i.cta);
  return (
    <div className={`ann ${open ? "open" : ""}`}>
      <button className="ann-bar" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="ann-ic" aria-hidden="true">{items.slice(0, 3).map(i => <i key={i.key}>{i.icon}</i>)}</span>
        <span className="ann-txt">{open ? (items.length === 1 ? "Ogłoszenie" : `Ogłoszenia (${items.length})`) : items[0].short}</span>
        {!open && items.length > 1 && <span className="ann-more">+{items.length - 1}</span>}
        {!open && cta && <span className="ann-dot" aria-label="Czeka na Twój głos" />}
        <span className="ann-chev">{open ? "Zwiń ▴" : "▾"}</span>
      </button>
      {open && <div className="ann-body">{items.map(i => <div key={i.key}>{i.node}</div>)}</div>}
    </div>
  );
}

// „Dziad miesiąca” — od grudnia 2026 najniższa średnia punktów na typ, wcześniej najmniej punktów
function MonthDziad({ dziad, userId, onHide }) {
  const many = dziad.dziady.length > 1;
  const main = dziad.dziady[0];
  const val = r => (dziad.byAvg ? `${r.avg.toFixed(2)}` : r.pts.toFixed(2));
  return (
    <div className="dz-card">
      <div className="rs-top">
        <div>
          <div className="rs-title">{many ? "Dziadowie" : "Dziad"} {dziad.month}</div>
          <div className="rs-sub">{dziad.playerCount} {plural(dziad.playerCount, "gracz", "graczy", "graczy")} · {dziad.matchCount} {plural(dziad.matchCount, "mecz", "mecze", "meczów")} ze wszystkich lig</div>
        </div>
        <button className="rs-x" onClick={onHide} aria-label="Schowaj ogłoszenie">✕</button>
      </div>
      <div className="dz-win">
        <div className="dz-big" aria-hidden="true">👴</div>
        <div className="min0">
          <div className="dz-name">
            {dziad.dziady.map(r => r.profile.name).join(", ")}
            {dziad.dziady.some(r => r.profile.id === userId) && <span className="lbme" style={{ marginLeft: 8 }}>TY</span>}
          </div>
          <div className="dz-det">
            {dziad.byAvg ? <>{main.avg.toFixed(2)} pkt na typ {dziad.inMonth}</> : <>{main.pts.toFixed(2)} pkt {dziad.inMonth}</>}
            {!many && <> · {main.correct} z {main.tips} {plural(main.tips, "typu", "typów", "typów")} trafionych</>}
          </div>
        </div>
      </div>
      {dziad.above.length > 0 && <>
        <div className="rs-sec">Tuż nad kreską{dziad.byAvg && " · pkt na typ"}</div>
        {dziad.above.map(r => (
          <div key={r.profile.id} className="rs-row">
            <ClubAvatar favoriteTeam={r.profile.favorite_team} name={r.profile.name} size={28} />
            <div className="grow">
              <div className="rs-name">{r.profile.name}{r.profile.id === userId && <span className="lbme ml6">TY</span>}</div>
              <div className="rs-det">{r.correct} z {r.tips} trafionych</div>
            </div>
            <div className="rs-val c-ink">{val(r)}</div>
          </div>
        ))}
      </>}
      <div className="dz-foot">
        {dziad.byAvg
          ? <>Liczy się średnia punktów na typ, więc Dziadem zostaje ten, kto najsłabiej typował, a nie ten, kto typował najmniej. Biorą udział gracze z co najmniej {dziad.minTips} typami {dziad.inMonth}.</>
          : <>Liczą się tylko gracze, którzy {dziad.inMonth} oddali choć jeden typ.</>}
        {" "}{dziad.nextMonth.charAt(0).toUpperCase() + dziad.nextMonth.slice(1)} startuje od zera.
      </div>
    </div>
  );
}

// ── PODSUMOWANIE KOLEJKI ──────────────────────────────────────────────────────
function RoundSummary({ summary, userId, onHide }) {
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
        <button className="rs-x" onClick={onHide} aria-label="Schowaj podsumowanie">✕</button>
      </div>

      <div className="rs-sec">Walka o gwiazdkę</div>
      {summary.top.map(x => (
        <div key={x.profile.id} className="rs-row">
          <div className="rs-pos">{x.pos === 1 ? "⭐" : x.pos}</div>
          <ClubAvatar favoriteTeam={x.profile.favorite_team} name={x.profile.name} size={30} />
          <div className="grow">
            <div className="rs-name">{x.profile.name}{x.profile.id === userId && <span className="lbme ml6">TY</span>}</div>
            <div className="rs-det">{x.correct} z {matchCount} trafionych</div>
          </div>
          <div className="rs-val" style={{ color: x.pos === 1 ? "var(--gold)" : "var(--ink)" }}>{x.pts.toFixed(2)}</div>
        </div>
      ))}

      {summary.best && (
        <div className="rs-hl">
          <div className="rs-ic win">🎯</div>
          <div className="grow">
            <div className="rs-det rs-cap">Najwyższy trafiony kurs</div>
            <div className="rs-name">{summary.best.names.join(", ")}</div>
            <div className="rs-det">{summary.best.detail}</div>
          </div>
          <div className="rs-val c-win">{summary.best.odds.toFixed(2)}</div>
        </div>
      )}

      {summary.flop && (
        <div className="rs-hl">
          <div className="rs-ic loss">🙈</div>
          <div className="grow">
            <div className="rs-det rs-cap">Wpadka kolejki</div>
            <div className="rs-name">{summary.flop.profile.name}</div>
            <div className="rs-det">{summary.flop.correct} z {matchCount} trafionych</div>
          </div>
          <div className="rs-val c-loss">{summary.flop.pts.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
}

// ── ZAKŁADKA MECZE ────────────────────────────────────────────────────────────
export default function MatchesTab({ activeLg, leaguePolls = [], pollOptions = [], pollVotes = [], userId, onVote, upcoming, finished, tips, tipStats, profiles, myTip, onTip, onJoker, onLocked, missingCount, allMatches = [] }) {
  const [, refresh] = useState(0);   // po schowaniu ogłoszenia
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
  // Tryb wyboru: mecze tej ligi z moim typem, jeszcze otwarte, z tego samego weekendu
  const [picking, setPicking] = useState(false);
  const pickable = useMemo(() => new Set(upcoming
    .filter(m => myTip(m.id) && !isMatchLocked(m) && jokerWeekend(m) === jokerWk)
    .map(m => m.id)), [upcoming, myTips, jokerWk]); // eslint-disable-line
  useEffect(() => {
    if (!picking) return;
    const esc = e => { if (e.key === "Escape") setPicking(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [picking]);
  const pick = (id, on) => { setPicking(false); onJoker(id, on); };
  const jokerBar = showJokerBar
    ? <JokerBar tip={jokerTip} match={jokerMatch} canPick={pickable.size > 0} onPick={() => setPicking(true)} />
    : null;
  const pickBanner = picking && (
    <div className="jk-mode" role="status">
      <JokerCard size="xs" />{jokerTip ? "Gdzie przenieść jokera?" : "Wybierz mecz dla jokera"}
      <button onClick={() => setPicking(false)}>Anuluj</button>
    </div>
  );
  // Karta meczu; w trybie wyboru podświetlona (można wybrać) albo przygaszona
  const card = match => {
    const mc = (
      <MatchCard key={match.id} match={match} tip={myTip(match.id)} stats={tipStats[match.id]} tips={tips}
        profiles={profiles} userId={userId} onTip={onTip} onLocked={onLocked} joker={jokerFor(match, myTips, byId)} />
    );
    if (!picking) return mc;
    const ok = pickable.has(match.id);
    const here = jokerTip?.match_id === match.id;
    const t = myTip(match.id);
    return (
      <div key={match.id} className={`jk-pick ${ok ? "ok" : "no"}`}>
        {mc}
        {ok && <span className={`jk-pill ${here ? "here" : ""}`}>{here ? "Tu jest joker · zdejmij" : `Połóż tutaj · +${jokerWin(match, t.pick).toFixed(2)}`}</span>}
        {ok && <button className="jk-hit" onClick={() => pick(match.id, !here)}
          aria-label={here ? "Zdejmij jokera z tego meczu" : `Połóż jokera na ${match.home} – ${match.away}`} />}
      </div>
    );
  };

  // Dziad poprzedniego miesiąca — przez pierwsze dni nowego miesiąca, we wszystkich ligach
  const today = warsawNowKey().slice(0, 10);
  const dziad = useMemo(
    () => (Number(today.slice(8, 10)) <= DZIAD_DAYS ? buildMonthDziad(profiles, tips, allMatches, previousMonthKey(today)) : null),
    [profiles, tips, allMatches, today]
  );

  // Ogłoszenia w jednym pasku nad meczami
  const hide = key => { dismiss(key); refresh(x => x + 1); };
  const announcements = [];
  const dziadKey = dziad && `dziad-hidden-${dziad.monthKey}`;
  if (dziad && !isDismissed(dziadKey)) announcements.push({
    key: "dziad", icon: "👴",
    short: `${dziad.dziady.length > 1 ? "Dziadowie" : "Dziad"} ${dziad.month}: ${dziad.dziady.map(r => r.profile.name).join(", ")}`,
    node: <MonthDziad dziad={dziad} userId={userId} onHide={() => hide(dziadKey)} />,
  });
  const rsKey = summary && activeLg && `rs-hidden-${activeLg.id}-${summary.round}`;
  if (rsKey && !isDismissed(rsKey)) {
    const stars = summary.top.filter(x => x.pos === 1).map(x => x.profile.name);
    announcements.push({
      key: "rs", icon: "⭐",
      short: stars.length ? `${summary.round}: gwiazdka dla ${stars.join(", ")}` : `${summary.round} zakończona`,
      node: <RoundSummary summary={summary} userId={userId} onHide={() => hide(rsKey)} />,
    });
  }
  leaguePolls.forEach(poll => {
    const voted = pollVotes.some(v => v.poll_id === poll.id && v.user_id === userId);
    const open = poll.status !== "closed";
    announcements.push({
      key: `poll-${poll.id}`, icon: "📊", cta: open && !voted,
      short: `Ankieta: ${poll.question}${open && !voted ? " · zagłosuj" : ""}`,
      node: <PollCard poll={poll} options={pollOptions} votes={pollVotes} userId={userId} onVote={onVote} />,
    });
  });

  return (
    <>
      <Announcements items={announcements} />

      {upcoming.length === 0 && finished.length === 0 && leaguePolls.length === 0 && (
        <div className="empty">
          <div className="ei">📅</div>
          <div className="et">Brak meczów</div>
          <div className="es">{activeLg ? `Admin doda mecze ${activeLg.name}` : "Wybierz ligę"}</div>
        </div>
      )}

      {upcoming.length > 0 && <>
        {/* Joker nad numerem kolejki, pod nim nagłówek kolejki i mecze pogrupowane po dniach (godzina jest na karcie) */}
        {/* W trybie wyboru pasek jokera zastępuje złoty pasek z „Anuluj” */}
        {picking ? pickBanner : jokerBar}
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
            {ms.map(card)}
          </div>
        ))}
      </>}

      {upcoming.length === 0 && jokerBar}
      {finished.length > 0 && <FinishedMatches matches={finished} myTip={myTip} tips={tips} profiles={profiles} userId={userId} />}
    </>
  );
}
