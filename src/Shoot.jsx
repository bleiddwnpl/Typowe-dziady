import { useState, useEffect, useMemo, useRef, useLayoutEffect } from "react";
import { createStage, shotBox } from "./stage";
import { matchColors } from "./kits";
import { TeamLogo, ClubAvatar } from "./components";
import { PICK_LABELS, isMatchLocked, plural, shortTeam, tipShares, dayLabel } from "./lib";

const reducedMotion = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const kickoff = m => `${m.match_date}T${m.match_time}`;
const seen = { get: () => { try { return localStorage.getItem("td-shot") === "1"; } catch { return false; } }, set: () => { try { localStorage.setItem("td-shot", "1"); } catch { /* podpowiedź pokaże się jeszcze raz */ } } };

// Wejście na stadion pokazujemy raz na otwarcie aplikacji
export const introPending = () => { try { return !reducedMotion() && sessionStorage.getItem("td-intro") !== "1"; } catch { return !reducedMotion(); } };
const introDone = () => { try { sessionStorage.setItem("td-intro", "1"); } catch { /* bez pamięci sesji pokaże się znowu */ } };

function Confetti({ colors }) {
  const bits = useMemo(() => Array.from({ length: 34 }, (_, i) => ({ x: (i * 37) % 100, d: (i % 9) * 0.07, r: (i * 53) % 360, s: 0.8 + ((i * 17) % 10) / 12, c: colors[i % colors.length], w: 6 + (i % 4) * 2 })), []); // eslint-disable-line
  return <div className="sg-conf" aria-hidden="true">{bits.map((b, i) => <i key={i} style={{ left: `${b.x}%`, width: b.w, background: b.c, animationDelay: `${b.d}s`, animationDuration: `${1.7 * b.s}s`, "--r": `${b.r}deg` }} />)}</div>;
}

// ── STRZAŁ: mecz jako rzut karny. Lewe pole bramki = gospodarze, środek = remis, prawe = goście ──
// Dotykasz pola albo machasz piłką w jego stronę. Po strzale wchodzi następny mecz bez typu.
// home = scena na Starcie (z miejscem i punktami na murawie), inaczej cały ekran z meczami jednej ligi.
export default function Shoot({ matches, tips, tipStats, leagues, userId, onTip, home, rank, points, count, onSpecial, onClose, intro }) {
  const box = useRef(null), canvas = useRef(null), stage = useRef(null), timer = useRef(0), busy = useRef(false);
  const [size, setSize] = useState([360, home ? 490 : 650]);
  const [cur, setCur] = useState(null);         // id meczu na boisku
  const [aim, setAim] = useState(null);         // pole, w które celuje palec
  const [shot, setShot] = useState(null);       // pole trafione przed chwilą
  const [party, setParty] = useState(false);    // komplet typów
  const [hint, setHint] = useState(() => !seen.get());
  const horizon = home ? 162 / 490 : 0.345;

  const mine = useMemo(() => new Map(tips.filter(t => t.user_id === userId).map(t => [t.match_id, t])), [tips, userId]);
  const open = useMemo(() => matches.filter(m => m.status === "upcoming" && !isMatchLocked(m)).sort((a, b) => kickoff(a).localeCompare(kickoff(b))), [matches, tipStats]); // eslint-disable-line
  const queue = useMemo(() => open.filter(m => !m.special), [open]);
  const special = open.find(m => m.special && !mine.has(m.id));
  const left = queue.filter(m => !mine.has(m.id)).length;
  const match = queue.find(m => m.id === cur) || queue.find(m => !mine.has(m.id)) || queue[0] || null;
  const at = queue.indexOf(match);
  const tip = match && mine.get(match.id);
  const [ch, ca] = match ? matchColors(match.home, match.away) : ["#1E9457", "#ECECEC"];
  const live = useRef({}); live.current = { match, tip, queue, mine };

  useLayoutEffect(() => {
    const el = box.current; if (!el) return undefined;
    const fit = () => setSize([el.clientWidth, el.clientHeight]); fit();
    const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect();
  }, []);
  useEffect(() => {
    let s = null;
    try { s = createStage(canvas.current, { reduced: reducedMotion(), intro: !!intro, horizon }); } catch (e) { console.warn("Scena 3D niedostępna", e); }
    stage.current = s; s?.colors(ch, ca, true); s?.zone(tip?.pick || null);
    if (intro) introDone();
    return () => { clearTimeout(timer.current); s?.destroy(); stage.current = null; };
  }, []); // eslint-disable-line
  useEffect(() => { stage.current?.colors(ch, ca); }, [ch, ca]);
  useEffect(() => { if (!busy.current) stage.current?.zone(aim || tip?.pick || null, aim ? 0.55 : 1); }, [aim, tip?.pick, match?.id]);
  // Zachęta: dopóki nie ma typu, piłka co jakiś czas podskakuje
  useEffect(() => { if (tip) return undefined; const t = setInterval(() => { if (!busy.current) stage.current?.hop(); }, 5200); return () => clearInterval(t); }, [tip, match?.id]);
  useEffect(() => {
    if (home) return undefined;
    document.body.style.overflow = "hidden"; const esc = e => e.key === "Escape" && onClose?.(); addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", esc); };
  }, [home]); // eslint-disable-line

  const go = id => { clearTimeout(timer.current); busy.current = false; setShot(null); setAim(null); setParty(false); setCur(id); stage.current?.zone(live.current.mine.get(id)?.pick || null); stage.current?.drop(); };
  const move = d => { if (queue.length > 1) go(queue[(at + d + queue.length) % queue.length].id); };

  const shoot = pick => {
    const { match: m, tip: old } = live.current;
    if (!m || busy.current) return;
    if (old?.pick === pick) { onTip(m.id, pick); return; }      // drugie dotknięcie cofa typ
    busy.current = true; setCur(m.id); setAim(pick); if (hint) { setHint(false); seen.set(); }
    const s = stage.current; s?.zone(pick);
    const landed = async () => {
      try { navigator.vibrate?.(18); } catch { /* brak wibracji */ }
      setShot(pick);
      const ok = await onTip(m.id, pick, null, true);
      setAim(null);
      if (!ok) { busy.current = false; setShot(null); s?.zone(old?.pick || null); s?.drop(); return; }
      const { queue: q, mine: now } = live.current;
      const i = q.findIndex(x => x.id === m.id), next = [...q.slice(i + 1), ...q.slice(0, i)].find(x => !now.has(x.id) && x.id !== m.id);
      if (!old && next) timer.current = setTimeout(() => go(next.id), 1350);
      else {
        if (!old && !next) { setParty(true); s?.zone("all", 0.8); timer.current = setTimeout(() => { busy.current = false; s?.drop(); s?.zone(pick); }, 2600); }
        else timer.current = setTimeout(() => { busy.current = false; setShot(null); s?.drop(); }, 1100);
      }
    };
    if (s) s.kick(pick, landed); else landed();
  };

  // Machnięcie piłką: kierunek palca wybiera pole
  const drag = useRef(null);
  const zoneOf = (dx, dy) => { const a = Math.atan2(dx, Math.max(8, -dy)); return Math.abs(a) < 0.26 ? "draw" : a < 0 ? "home" : "away"; };
  const down = e => { if (busy.current || !match) return; drag.current = [e.clientX, e.clientY]; e.currentTarget.setPointerCapture?.(e.pointerId); };
  const moveB = e => {
    if (!drag.current) return; const dx = e.clientX - drag.current[0], dy = e.clientY - drag.current[1];
    stage.current?.lean(dx / 260, -dy / 380); setAim(Math.hypot(dx, dy) > 16 && dy < 6 ? zoneOf(dx, dy) : null);
  };
  const up = e => {
    if (!drag.current) return; const dx = e.clientX - drag.current[0], dy = e.clientY - drag.current[1]; drag.current = null;
    if (e.type === "pointerup" && Math.hypot(dx, dy) > 26 && dy < 4) { shoot(zoneOf(dx, dy)); return; }
    stage.current?.lean(0, 0); setAim(null); if (e.type === "pointerup" && Math.hypot(dx, dy) < 10) stage.current?.hop();
  };

  const [w, h] = size, g = shotBox(w, h, horizon);
  const lg = match && leagues.find(l => l.id === match.league_id);
  const shares = tip ? tipShares(tipStats[match.id]) : null;
  const sel = shot || tip?.pick;
  const name = p => (p === "draw" ? "Remis" : shortTeam(match[p]));
  const same = shares && sel ? tipStats[match.id]?.[sel] || 0 : 0;

  return (
    <section ref={box} className={`stg night ${home ? "home" : "full"} ${intro ? "enter" : ""}`} aria-label="Typowanie strzałem" style={{ "--h": ch, "--a": ca }}>
      <canvas ref={canvas} aria-hidden="true" />
      {!home && <button className="stg-x" onClick={onClose} aria-label="Zamknij">✕</button>}

      {match ? (
        <>
          <div className="stg-info" style={{ top: g.top - 62 }} key={`${match.id}-${shot ? "s" : "i"}`} aria-live="polite">
            {party ? <><b>Komplet!</b><span>Wszystkie typy oddane</span></>
              : shot ? <><b>{name(shot)}</b><span>Trafisz: +{parseFloat(match[`odds_${shot}`]).toFixed(2)} pkt</span></>
              : <><b>{dayLabel(match.match_date).split(",")[0].split(" ·")[0].replace(/ \d.*$/, "")} {match.match_time?.slice(0, 5)}</b><span>{lg?.name}</span></>}
          </div>
          <div className="stg-goal" style={{ left: g.left, top: g.top, width: g.width, height: g.height }} key={match.id}>
            {["home", "draw", "away"].map(p => (
              <button key={p} className={`${p} ${sel === p ? "on" : ""} ${aim === p ? "aim" : ""} ${sel && sel !== p ? "dim" : ""} ${shot === p ? "hit" : ""}`} onClick={() => shoot(p)} aria-pressed={sel === p}
                aria-label={`${p === "draw" ? "Remis" : `Wygra ${match[p]}`}, kurs ${parseFloat(match[`odds_${p}`]).toFixed(2)}`}>
                {p === "draw" ? <span className="x">X</span> : <span className="cr"><TeamLogo name={match[p]} size={46} /></span>}
                <span className="n">{p === "draw" ? "remis" : shortTeam(match[p])}</span>
                <span className="o">{parseFloat(match[`odds_${p}`]).toFixed(2)}</span>
              </button>
            ))}
          </div>
          <div className="stg-ball" style={{ left: g.bx - g.br * 1.45, top: g.by - g.br * 1.45, width: g.br * 2.9, height: g.br * 2.9 }} onPointerDown={down} onPointerMove={moveB} onPointerUp={up} onPointerCancel={up} aria-hidden="true" />
          {home && rank > 0 && (
            <div className="stg-paint" style={{ top: g.by - g.br * 1.75, height: g.br * 2.6 }} aria-label={`${rank}. miejsce z ${count}, ${points.toFixed(2)} punktów`}>
              <div><b>{rank}.</b><span>miejsce</span></div><div><b>{Math.round(points)}</b><span>punktów</span></div>
            </div>
          )}
          {!home && <div className="stg-msg">{shares && same > 1 ? `${same} ${plural(same, "osoba stawia", "osoby stawiają", "osób stawia")} tak samo` : hint ? "Machnij piłką w stronę tego, kto wygra" : tip ? `Twój typ: ${PICK_LABELS[tip.pick]}` : "Kto wygra?"}</div>}
          <div className="stg-bar">
            <button onClick={() => move(-1)} aria-label="Poprzedni mecz" disabled={queue.length < 2}><svg width="9" height="16" viewBox="0 0 9 16" fill="none"><path d="M7.500 1.500 1.500 8l6 6.500" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
            <div className="mid">
              {home && hint ? <span>Kopnij w tego, kto wygra</span>
                : queue.length <= 16
                  ? <div className="segs">{queue.map((m, i) => { const t = mine.get(m.id), [x, y] = matchColors(m.home, m.away); return <i key={m.id} className={i === at ? "now" : ""} style={t ? { background: t.pick === "home" ? x : t.pick === "away" ? y : "#fff" } : undefined} />; })}</div>
                  : null}
              {!(home && hint) && <small>{left ? `${left} ${plural(left, "mecz", "mecze", "meczów")} bez typu` : special ? <button onClick={onSpecial}>Został mecz specjalny ›</button> : "Wszystko wytypowane"}</small>}
            </div>
            <button onClick={() => move(1)} aria-label="Następny mecz" disabled={queue.length < 2}><svg width="9" height="16" viewBox="0 0 9 16" fill="none"><path d="M1.500 1.500l6 6.500-6 6.500" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          </div>
          {party && <Confetti colors={[ch, ca, "#F6C445", "#fff"]} />}
        </>
      ) : (
        <div className="stg-info" style={{ top: g.top - 62 }}><b>Brak meczów</b><span>Nowe pojawią się wkrótce</span></div>
      )}
      {intro && <div className="stg-title" aria-hidden="true">Typowe<br />Dziady</div>}
    </section>
  );
}

// Tło logowania: ten sam stadion z góry, zapalające się jupitery i zjazd kamery
export function StadiumBackdrop() {
  const canvas = useRef(null);
  useEffect(() => {
    let s = null;
    try { s = createStage(canvas.current, { reduced: reducedMotion(), intro: true, horizon: -0.09, view: "high" }); s?.colors("#1E9457", "#ECECEC", true); } catch (e) { console.warn("Scena 3D niedostępna", e); }
    return () => s?.destroy();
  }, []);
  return <canvas ref={canvas} />;
}

// ── JEDENASTKA: tabela na boisku. Lider z przodu, ostatni stoi na bramce ─────
const ROWS_Y = [0.984, 0.855, 0.662, 0.52];
export function Eleven({ lb, userId, onPick }) {
  const canvas = useRef(null);
  useEffect(() => {
    let s = null;
    try { s = createStage(canvas.current, { reduced: reducedMotion(), intro: false, horizon: -13 / 435, view: "high" }); s?.colors("#1E9457", "#F6C445", true); } catch (e) { console.warn("Scena 3D niedostępna", e); }
    return () => s?.destroy();
  }, []);
  // Ustawienie 1–2–3–4 i bramkarz; przy mniejszej ekipie tylne rzędy są krótsze
  const field = lb.slice(0, 10), keeper = lb.length > 1 ? lb[lb.length - 1] : null;
  const list = keeper ? field.filter(u => u.id !== keeper.id) : field;
  const spots = []; let k = 0;
  for (let r = 0; r < 4 && k < list.length; r++) { const n = Math.min(r + 1, list.length - k); for (let i = 0; i < n; i++) spots.push({ u: list[k++], r, x: 0.5 + (i - (n - 1) / 2) * [0, 0.5, 0.32, 0.245][r], y: ROWS_Y[r] }); }
  if (keeper) spots.push({ u: keeper, r: 4, x: 0.5, y: 0.382, last: true });
  return (
    <div className="xi night">
      <canvas ref={canvas} aria-hidden="true" />
      {spots.map(({ u, r, x, y, last }) => {
        const p = lb.indexOf(u) + 1;
        return (
          <button key={u.id} className={`r${r} ${u.id === userId ? "me" : ""}`} style={{ left: `${x * 100}%`, top: `${y * 100}%`, animationDelay: `${(4 - r) * 0.09}s` }} onClick={() => onPick(u)} aria-label={`${p}. ${u.name}, ${u.points.toFixed(2)} pkt${last ? ", stoi na bramce" : ""}`}>
            <span className="av"><ClubAvatar favoriteTeam={u.favorite_team} name={u.name} size={[62, 48, 42, 37, 30][r]} /><i>{p}</i></span>
            <span className={`nm ${u.name.length > 14 ? "long" : ""}`}>{u.name}</span>
            {r < 2 && <span className="pt">{u.points.toFixed(2)}</span>}
          </button>
        );
      })}
    </div>
  );
}
