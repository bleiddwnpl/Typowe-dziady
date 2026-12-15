import { Component, useState, useEffect } from "react";
import { TEAM_LOGOS, LEAGUE_LOGOS, FEATURED_TEAMS, PICK_LABELS, plural } from "./lib";
import { JokerCard, ClubAvatar } from "./components";

// ── DZIADY WRAPPED ────────────────────────────────────────────────────────────
// Podsumowanie roku jako seria pełnoekranowych kart (jak relacje): dotknięcie z prawej = dalej, z lewej = wstecz.
// Dane liczy buildWrapped z lib.js.

const reducedMotion = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Liczba rosnąca od zera przy wejściu na kartę
function useCount(to, dec = 0, ms = 1000) {
  const [v, setV] = useState(() => (reducedMotion() ? to : 0));
  useEffect(() => {
    if (reducedMotion()) { setV(to); return undefined; }
    let raf, t0;
    const step = t => {
      if (!t0) t0 = t;
      const k = Math.min(1, (t - t0) / ms);
      setV(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, ms]);
  return v.toFixed(dec);
}

const pctText = x => (x < 10 ? x.toFixed(1).replace(".", ",") : String(Math.round(x)));
const signed = x => `${x < 0 ? "−" : "+"}${Math.abs(x).toFixed(2)}`;

const HEART = "M50 86C20 64 4 48 4 28 4 14 15 4 28 4c9 0 17 5 22 12C55 9 63 4 72 4c13 0 24 10 24 24 0 20-16 36-46 58z";
function Heart({ pct }) {
  return (
    <svg viewBox="0 0 100 90" className="wr-heart" aria-hidden="true">
      <defs><clipPath id="wr-hc"><path d={HEART} /></clipPath></defs>
      <path d={HEART} fill="rgba(255,255,255,0.14)" />
      <g clipPath="url(#wr-hc)"><rect x="0" y={90 - (90 * pct) / 100} width="100" height="90" fill="#ff3b5c" className="wr-fill" /></g>
    </svg>
  );
}

function Ring({ pct }) {
  const r = 52, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" className="wr-ring" aria-hidden="true">
      <circle cx="60" cy="60" r={r} stroke="rgba(255,255,255,0.16)" strokeWidth="12" fill="none" />
      <circle cx="60" cy="60" r={r} stroke="#c4f35a" strokeWidth="12" fill="none" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} transform="rotate(-90 60 60)" className="wr-arc" />
    </svg>
  );
}

const Crest = ({ team }) => (
  <div className="wr-crest">
    {TEAM_LOGOS[team] ? <img src={TEAM_LOGOS[team]} alt="" onError={e => { e.target.style.display = "none"; }} /> : <span>⚽</span>}
  </div>
);

// ── KARTY ─────────────────────────────────────────────────────────────────────
function Intro({ w }) {
  return (
    <div className="wr-card wr-intro">
      <div className="wr-kick">Typowe Dziady</div>
      <div className="wr-huge">{w.year}</div>
      <div className="wr-big">Wrapped</div>
      <p className="wr-p">Hej {w.name}! {w.player.placed} {plural(w.player.placed, "typ", "typy", "typów")}, {w.summary.hits} {plural(w.summary.hits, "trafienie", "trafienia", "trafień")} i masa emocji. Zobacz, co mówią o Tobie liczby.</p>
      <div className="wr-hint">Dotknij, żeby przejść dalej →</div>
    </div>
  );
}

function Club({ w }) {
  const c = w.club, away = c.tipped === 0;
  const n = useCount(c.pct);
  const rgb = FEATURED_TEAMS[c.team]?.colorRgb || "190,24,93";
  return (
    <div className="wr-card wr-club" style={{ "--club": rgb }}>
      <div className="wr-kick">Ty i Twój klub</div>
      <Crest team={c.team} />
      <div className="wr-team">{c.team}</div>
      {away ? (
        <div className="wr-tier big">{c.tier.icon}<br />{c.tier.name}</div>
      ) : (
        <>
          <div className="wr-heart-row"><Heart pct={c.pct} /><div className="wr-num">{n}<small>%</small></div></div>
          <div className="wr-tier">{c.tier.icon} {c.tier.name}</div>
        </>
      )}
      <p className="wr-p">{c.tier.text}</p>
      {!away && (
        <>
          <div className="wr-stats">
            <span><b>{c.forClub}</b>za nimi</span><span><b>{c.draw}</b>na remis</span><span><b>{c.against}</b>przeciw</span>
          </div>
          <div className="wr-foot">
            {c.tipped} {plural(c.tipped, "wytypowany mecz", "wytypowane mecze", "wytypowanych meczów")} Twojego klubu
            {c.forClub > 0 && <> · trafione z sercem: {c.hits}</>}
          </div>
        </>
      )}
    </div>
  );
}

function PlayerType({ w }) {
  const p = w.player, n = useCount(p.pct);
  const tot = p.split.home + p.split.draw + p.split.away || 1;
  return (
    <div className="wr-card wr-type">
      <div className="wr-kick">Jakim jesteś graczem</div>
      <div className="wr-emoji">{p.type.icon}</div>
      <div className="wr-big">{p.type.name}</div>
      <p className="wr-p">{p.type.text} Średni kurs Twoich typów: <b>{p.avgOdds.toFixed(2)}</b>.</p>
      <div className="wr-ring-row">
        <Ring pct={p.pct} />
        <div><div className="wr-num sm">{n}<small>%</small></div><div className="wr-lbl">{p.activity}</div></div>
      </div>
      <p className="wr-p sm">Oddałeś <b>{p.placed}</b> z <b>{p.possible}</b> możliwych typów.</p>
      <div className="wr-split" aria-label="Twoje typy: 1, X, 2">
        {["home", "draw", "away"].map(k => (
          <i key={k} style={{ flexGrow: p.split[k] }}>{PICK_LABELS[k]} · {Math.round((100 * p.split[k]) / tot)}%</i>
        ))}
      </div>
    </div>
  );
}

function BestShot({ w }) {
  const b = w.best, n = useCount(b.odds, 2);
  const on = Math.max(1, Math.round(b.chance));
  return (
    <div className="wr-card wr-odds">
      <div className="wr-kick">Twój strzał roku</div>
      <div className="wr-huge">{n}</div>
      <div className="wr-match">
        {b.match.home} – {b.match.away}{b.score && <b> {b.score}</b>}
        <span>typ {PICK_LABELS[b.pick]} · {b.league} · {b.date}</span>
      </div>
      <div className="wr-dots" aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => <i key={i} className={i < on ? "on" : ""} style={i < on ? { animationDelay: `${300 + i * 25}ms` } : undefined} />)}
      </div>
      <p className="wr-p">Bukmacherzy dawali na to ok. <b>{pctText(b.chance)}%</b>. To mniej więcej tak, jak</p>
      <div className="wr-like"><span>{b.like.icon}</span>{b.like.text}.</div>
      <div className="wr-foot">
        {b.others === 0 ? "🎯 Jako jedyny w ekipie!" : `Trafiło to jeszcze ${b.others} ${plural(b.others, "osoba", "osoby", "osób")} z ekipy.`}
      </div>
    </div>
  );
}

function Joker({ w }) {
  const j = w.joker, n = useCount(Math.abs(j.net), 2);
  if (j.played === 0) return (
    <div className="wr-card wr-joker">
      <div className="wr-kick">Joker</div>
      <div className="wr-jk off"><JokerCard size="lg" dim /></div>
      <div className="wr-big">Leżał w szufladzie</div>
      <p className="wr-p">Ani razu nie zagrałeś jokera. Trafienie z jokerem to kurs × 3, więc w nowym roku warto spróbować!</p>
    </div>
  );
  return (
    <div className="wr-card wr-joker">
      <div className="wr-kick">Joker</div>
      <div className="wr-jk"><JokerCard size="lg" /></div>
      <div className="wr-stats">
        <span><b>{j.played}</b>{plural(j.played, "zagrany", "zagrane", "zagranych")}</span>
        <span><b>{j.hit}</b>{plural(j.hit, "trafiony", "trafione", "trafionych")}</span>
        <span><b>{j.burned}</b>{plural(j.burned, "spalony", "spalone", "spalonych")}</span>
      </div>
      <div className={`wr-num ${j.net < 0 ? "neg" : ""}`}>{j.net < 0 ? "−" : "+"}{n}<small> pkt</small></div>
      <p className="wr-p">{j.net >= 0 ? "Joker wyszedł Ci na plus. Masz nosa do weekendowych pewniaków." : "Joker kosztował Cię punkty. W nowym roku trochę więcej ostrożności!"}</p>
      {j.best && <div className="wr-foot">Najlepszy joker: {j.best.match.home} – {j.best.match.away}, {signed(j.best.pts)} pkt</div>}
    </div>
  );
}

function Twin({ w }) {
  const t = w.twin, o = w.opposite;
  return (
    <div className="wr-card wr-twin">
      <div className="wr-kick">Bratnia dusza</div>
      <div className="wr-pair">
        <ClubAvatar favoriteTeam={w.team} name={w.name} size={84} />
        <ClubAvatar favoriteTeam={t.profile.favorite_team} name={t.profile.name} size={84} />
      </div>
      <div className={`wr-big ${t.profile.name.length > 11 ? "long" : ""}`}>{t.profile.name}</div>
      <p className="wr-p">typuje jak Ty: <b>{t.pct}%</b> takich samych typów w {t.common} wspólnych meczach. Na pewno nie ściągacie od siebie?</p>
      {o && (
        <>
          <div className="wr-sep" />
          <div className="wr-opp">
            <ClubAvatar favoriteTeam={o.profile.favorite_team} name={o.profile.name} size={44} />
            <div>Twoje przeciwieństwo: <b>{o.profile.name}</b><span>tylko {o.pct}% wspólnych typów</span></div>
          </div>
        </>
      )}
    </div>
  );
}

function BestRound({ w }) {
  const r = w.round, n = useCount(r.pts, 2);
  return (
    <div className="wr-card wr-round">
      <div className="wr-kick">Twoja kolejka roku</div>
      <div className="wr-lg">{LEAGUE_LOGOS[r.league] && <img src={LEAGUE_LOGOS[r.league]} alt="" />}{r.league}</div>
      <div className="wr-big">{r.round}</div>
      <div className="wr-foot top">{r.dates}</div>
      <div className="wr-huge sm">{n}</div>
      <p className="wr-p">punktów w jedną kolejkę: <b>{r.hits} z {r.tipped}</b> {plural(r.tipped, "typu", "typów", "typów")} trafionych.</p>
      {r.won && <div className="wr-like"><span>⭐</span>Najlepszy wynik w całej ekipie w tej kolejce.</div>}
    </div>
  );
}

function Summary({ w }) {
  const s = w.summary, n = useCount(s.points, 2, 1300);
  return (
    <div className="wr-card wr-sum">
      <div className="wr-kick">Twój {w.year} w liczbach</div>
      <div className="wr-poster">
        <div className="wr-me">
          <ClubAvatar favoriteTeam={w.team} name={w.name} size={56} />
          <div className="min0"><b className={w.name.length > 12 ? "long" : ""}>{w.name}</b><span>{w.player.type.icon} {w.player.type.name}{w.club && <> · {w.club.tier.icon} {w.club.tier.name}</>}</span></div>
        </div>
        <div className="wr-grid">
          <div><span>Punkty</span><b>{n}</b></div>
          <div><span>Miejsce</span><b>#{s.pos}<small> z {s.players}</small></b></div>
          <div><span>Trafione</span><b>{s.hits}</b></div>
          <div><span>Strzał roku</span><b>{w.best ? w.best.odds.toFixed(2) : "–"}</b></div>
          <div><span>Oddane typy</span><b>{w.player.pct}%</b></div>
          <div><span>Bratnia dusza</span><b className="t">{w.twin ? w.twin.profile.name : "–"}</b></div>
        </div>
      </div>
      <p className="wr-p sm">Zrób zrzut ekranu i pochwal się na czacie 📸</p>
    </div>
  );
}

// ── OKNO ZAPROSZENIA ──────────────────────────────────────────────────────────
export function WrappedInvite({ year, name, onOpen, onLater }) {
  useEffect(() => {
    const k = e => { if (e.key === "Escape") onLater(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onLater]);
  return (
    <div className="wr-inv-bg" role="dialog" aria-modal="true" aria-labelledby="wr-inv-t">
      <div className="wr-inv">
        <div className="wr-gift" aria-hidden="true">🎁</div>
        <div className="t" id="wr-inv-t">Twój {year} w Typowych Dziadach</div>
        <div className="s">{name}, przygotowaliśmy Twoje osobiste podsumowanie roku.</div>
        <button className="go" onClick={onOpen} autoFocus>Zobacz</button>
        <button className="later" onClick={onLater}>Później</button>
      </div>
    </div>
  );
}

// ── RELACJE ───────────────────────────────────────────────────────────────────
function Stories({ data: w, onClose }) {
  const cards = [
    ["intro", Intro], w.club && ["club", Club], ["type", PlayerType], w.best && ["best", BestShot], ["joker", Joker],
    w.twin && ["twin", Twin], w.round && ["round", BestRound], ["sum", Summary],
  ].filter(Boolean);
  const [i, setI] = useState(0);
  const last = cards.length - 1;
  const go = dir => setI(x => Math.max(0, Math.min(last, x + dir)));

  // Strona pod spodem się nie przewija
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);
  useEffect(() => {
    const k = e => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose, last]); // eslint-disable-line react-hooks/exhaustive-deps

  const [key, Card] = cards[i];
  return (
    <div className="wr" role="dialog" aria-modal="true" aria-label={`Twój rok ${w.year}`}>
      <div className="wr-frame">
        <div className="wr-stage" key={key}><Card w={w} /></div>
        <div className="wr-bars" aria-hidden="true">{cards.map(([k], j) => <i key={k} className={j < i ? "done" : j === i ? "now" : ""} />)}</div>
        <button className="wr-tap l" aria-label="Poprzednia karta" onClick={() => go(-1)} />
        {i < last && <button className="wr-tap r" aria-label="Następna karta" onClick={() => go(1)} />}
        {i === last && (
          <div className="wr-end">
            <button className="wr-again" onClick={() => setI(0)}>↺ Od początku</button>
            <button className="wr-done" onClick={onClose}>Zamknij</button>
          </div>
        )}
        <button className="wr-x" onClick={onClose} aria-label="Zamknij podsumowanie">✕</button>
      </div>
    </div>
  );
}

// Błąd w podsumowaniu zamyka je po cichu: reszta aplikacji działa dalej
class Safe extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { console.error("Błąd podsumowania roku:", error); this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Wrapped({ data, onClose }) {
  return <Safe onError={onClose}><Stories data={data} onClose={onClose} /></Safe>;
}
