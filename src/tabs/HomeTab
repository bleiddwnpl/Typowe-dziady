import { useState, useMemo, useEffect, useRef } from "react";
import { LEAGUE_LOGOS, plural, isMatchLocked, dateRangeLabel, warsawNowKey, DZIAD_DAYS, buildMonthDziad, previousMonthKey,
  buildRoundSummary, currentCouponWeekend, jokerWeekend, isCouponOpen, isCouponTest, POST_MAX, COMMENT_MAX,
  linkKind, X_STATUS_RE, safeMedia, warsawKeyOf, feedTimeLabel, postTimeLabel } from "../lib";
import { ClubAvatar, PollCard, JokerCard } from "../components";
import { useBoard } from "../useBoard";

const FEED_PAGE = 15;
const WD_SHORT = ["nd.", "pon.", "wt.", "śr.", "czw.", "pt.", "sob."];
const kickoffKey = m => `${m.match_date}T${m.match_time?.slice(0, 5)}`;
function kickoffLabel(m, today) {
  const t = m.match_time?.slice(0, 5).replace(/^0/, "");
  if (m.match_date === today) return `dziś ${t}`;
  return `${WD_SHORT[new Date(`${m.match_date}T12:00:00Z`).getUTCDay()]} ${t}`;
}

// ── KARTA „DO TYPOWANIA” ──────────────────────────────────────────────────────
function WeekCard({ matches, leagues, myTips, missingByLeague, onLeague }) {
  const today = warsawNowKey().slice(0, 10);
  const open = matches.filter(m => m.status === "upcoming" && !isMatchLocked(m)).sort((a, b) => kickoffKey(a).localeCompare(kickoffKey(b)));
  const tipped = new Set(myTips.map(t => t.match_id));
  const missing = Object.values(missingByLeague).reduce((s, n) => s + n, 0);
  if (!open.length) return (
    <div className="hm-week calm">
      <div className="t">Do typowania</div>
      <div className="h">Brak meczów</div>
      <div className="s">Nowe mecze weekendu dodają się we wtorek rano.</div>
    </div>
  );
  const firstMissing = open.find(m => !tipped.has(m.id));
  const wk = currentCouponWeekend();
  const byId = new Map(matches.map(m => [m.id, m]));
  const jokerTip = myTips.find(t => t.joker && jokerWeekend(byId.get(t.match_id)) === wk);
  const jokerMatch = jokerTip && byId.get(jokerTip.match_id);
  const weekendOpen = open.some(m => jokerWeekend(m) === wk);
  const target = leagues.find(l => missingByLeague[l.id] > 0) || leagues.find(l => open.some(m => m.league_id === l.id));
  return (
    <div className="hm-week">
      <div className="t">Do typowania · {dateRangeLabel(open[0].match_date, open[open.length - 1].match_date)}</div>
      <div className="h">{missing > 0 ? <>Masz <b>{missing} {plural(missing, "mecz", "mecze", "meczów")}</b> bez typu</> : <>Wszystko <b>obstawione</b> ✓</>}</div>
      <div className="hm-chips">
        {firstMissing && <span className="hm-chip warn">⏱ najbliższy bez typu: {kickoffLabel(firstMissing, today)}</span>}
        {jokerMatch
          ? <span className="hm-chip gold"><JokerCard size="xs" /> joker: {jokerMatch.home} – {jokerMatch.away}</span>
          : weekendOpen && <span className="hm-chip gold"><JokerCard size="xs" /> joker do zagrania</span>}
        {weekendOpen && isCouponOpen(wk) && !isCouponTest(wk) && <span className="hm-chip">🎟 kupon do pt. 12:00</span>}
      </div>
      {target && <button className="hm-cta" onClick={() => onLeague(target.id)}>{missing > 0 ? `Typuj · ${target.name} →` : "Zobacz mecze →"}</button>}
    </div>
  );
}

// ── KAFELKI LIG ───────────────────────────────────────────────────────────────
function LeagueTiles({ leagues, matches, missingByLeague, onLeague }) {
  const today = warsawNowKey().slice(0, 10);
  return (
    <div className="hm-leagues">
      {leagues.map((l, i) => {
        const up = matches.filter(m => m.league_id === l.id && m.status === "upcoming").sort((a, b) => kickoffKey(a).localeCompare(kickoffKey(b)));
        const next = up.find(m => !isMatchLocked(m));
        const rounds = [...new Set(up.map(m => m.round).filter(Boolean))];
        const miss = missingByLeague[l.id] || 0;
        const wide = leagues.length % 2 === 1 && i === leagues.length - 1;
        return (
          <button key={l.id} className={`hm-lg ${wide ? "wide" : ""}`} onClick={() => onLeague(l.id)}>
            <img src={LEAGUE_LOGOS[l.name]} alt="" onError={e => { e.target.style.opacity = "0.2"; }} />
            <div style={{ minWidth: 0 }}>
              <div className="n">{l.name}</div>
              <div className="i">
                {up.length
                  ? <>{rounds.length === 1 ? `${rounds[0]} · ` : ""}{up.length} {plural(up.length, "mecz", "mecze", "meczów")}{next && <><br />start {kickoffLabel(next, today)}</>}</>
                  : "brak nadchodzących meczów"}
              </div>
            </div>
            {miss > 0 ? <span className="b">{miss} bez typu</span> : next ? <span className="b ok">✓</span> : null}
          </button>
        );
      })}
    </div>
  );
}

// ── TREŚCI WE WPISACH: YouTube, X, zwykły link ───────────────────────────────
function YouTubeCard({ id }) {
  const [play, setPlay] = useState(false);
  if (play) return (
    <div className="hm-yt"><iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title="Film z YouTube"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /></div>
  );
  return (
    <button className="hm-yt" style={{ backgroundImage: `url('https://i.ytimg.com/vi/${id}/hqdefault.jpg')` }} onClick={() => setPlay(true)} aria-label="Odtwórz film">
      <span className="play" /><span className="src">YouTube</span>
    </button>
  );
}

function LinkCard({ url, x }) {
  const k = linkKind(url);
  const m = x && url.match(X_STATUS_RE);
  return (
    <a className="hm-link" href={url} target="_blank" rel="noopener noreferrer">
      <span className={`ic ${x ? "" : "web"}`}>{x ? "𝕏" : "🔗"}</span>
      <div style={{ minWidth: 0 }}><div className="tt">{x ? `@${m?.[1] || "X"}` : k?.host || url}</div><div className="dd">{x ? "Wpis na X · otwórz" : "Strona · otwórz"}</div></div>
      <span className="go">›</span>
    </a>
  );
}

// Tekst wpisu z X z wyróżnionymi #tagami, @kontami i linkami
function XText({ text }) {
  return text.split(/(#[\p{L}\p{N}_]+|@\w{1,15}|https?:\/\/\S+)/u).map((p, i) => {
    if (/^https?:\/\//.test(p)) return <a key={i} className="ent" href={p} target="_blank" rel="noopener noreferrer">{p.replace(/^https?:\/\/(www\.)?/, "").slice(0, 40)}{p.length > 48 ? "…" : ""}</a>;
    if (/^[#@]/.test(p)) return <span key={i} className="ent">{p}</span>;
    return p;
  });
}
const shortCount = n => (n == null ? null : n >= 1e6 ? `${(n / 1e6).toFixed(1).replace(".", ",")} mln` : n >= 1e4 ? `${Math.round(n / 1e3)} tys.` : n >= 1e3 ? `${(n / 1e3).toFixed(1).replace(".", ",")} tys.` : String(n));

function XCard({ e, url }) {
  const [more, setMore] = useState(false);
  const [play, setPlay] = useState(false);
  const photos = (e.photos || []).map(p => ({ ...p, url: safeMedia(p.url) })).filter(p => p.url).slice(0, 4);
  const poster = safeMedia(e.video?.poster), mp4 = safeMedia(e.video?.mp4);
  const avatar = safeMedia(e.avatar);
  const text = e.text || "";
  const long = text.split("\n").length > 8 || text.length > 320;
  const href = /^https:\/\/x\.com\//.test(e.url || "") ? e.url : url;
  const dur = e.video?.duration != null ? `${Math.floor(e.video.duration / 60)}:${String(e.video.duration % 60).padStart(2, "0")}` : null;
  return (
    <div className="hm-xp">
      <div className="xh">
        {avatar ? <img className="xa" src={avatar} alt="" /> : <span className="xa">{(e.name || "X").slice(0, 1)}</span>}
        <div style={{ minWidth: 0 }}>
          <div className="nm">{e.name}{e.verified && <span className="vf" aria-label="Zweryfikowane">✓</span>}</div>
          <div className="hd">@{e.handle}{e.date && <> · {postTimeLabel(e.date)}</>}</div>
        </div>
        <a className="xl" href={href} target="_blank" rel="noopener noreferrer" aria-label="Otwórz na X">𝕏</a>
      </div>
      {text && <div className={`xt ${long && !more ? "clamp" : ""}`}><XText text={text} /></div>}
      {long && !more && <button className="xmore" onClick={() => setMore(true)}>Pokaż więcej</button>}
      {photos.length > 0 && (
        <div className={`xm n${photos.length}`}>{photos.map((p, i) => <img key={i} src={p.url} alt="" loading="lazy" />)}</div>
      )}
      {(poster || mp4) && (
        <div className="xm n1">
          {play && mp4
            ? <video className="xvid" src={mp4} poster={poster || undefined} controls autoPlay playsInline />
            : (
              <button className="xv" style={poster ? { backgroundImage: `url("${poster}")` } : undefined}
                onClick={() => (mp4 ? setPlay(true) : window.open(href, "_blank", "noopener"))} aria-label="Odtwórz film">
                <span className="play" />{dur && <span className="dur">{dur}</span>}
              </button>
            )}
        </div>
      )}
      {e.quote && (
        <div className="xq"><div className="qn">{e.quote.name} <span>@{e.quote.handle}</span></div><div className="qt">{e.quote.text}</div></div>
      )}
      <div className="xf">
        {e.likes != null && <span>♥ {shortCount(e.likes)}</span>}
        {e.replies != null && <span>💬 {shortCount(e.replies)}</span>}
        <a href={href} target="_blank" rel="noopener noreferrer">Otwórz na X ›</a>
      </div>
    </div>
  );
}

function Attachment({ post }) {
  if (!post.link) return null;
  const k = linkKind(post.link);
  if (k?.kind === "youtube") return <YouTubeCard id={k.id} />;
  if (k?.kind === "x") return post.embed ? <XCard e={post.embed} url={post.link} /> : <LinkCard url={post.link} x />;
  if (k?.kind === "web") return <LinkCard url={post.link} />;
  return null;
}

// ── KOMENTARZE ────────────────────────────────────────────────────────────────
function Comments({ list, byId, userId, isAdmin, onAdd, onRemove }) {
  const [open, setOpen] = useState(false);
  const [txt, setTxt] = useState("");
  const [ask, setAsk] = useState(null);
  const [busy, setBusy] = useState(false);
  const shown = open ? list : list.slice(-2);
  const send = async () => {
    if (!txt.trim() || busy) return;
    setBusy(true);
    if (await onAdd(txt)) { setTxt(""); setOpen(true); }
    setBusy(false);
  };
  const n = list.length;
  return (
    <>
      <div className="hm-foot">
        <button className="cbtn" onClick={() => setOpen(o => !o)} aria-expanded={open}>
          💬 {n ? `${n} ${plural(n, "komentarz", "komentarze", "komentarzy")}` : "Skomentuj"}
        </button>
      </div>
      {n > 0 && (
        <div className="hm-cms">
          {!open && n > 2 && <button className="hm-allc" onClick={() => setOpen(true)}>Pokaż wcześniejsze ({n - 2})</button>}
          {shown.map(c => {
            const p = byId.get(c.user_id);
            const canDel = c.user_id === userId || isAdmin;
            return (
              <div key={c.id} className="hm-cm">
                <ClubAvatar favoriteTeam={p?.favorite_team} name={p?.name || "Gracz"} size={26} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="bb"><div className="nm">{p?.name || "Gracz"}<span>{postTimeLabel(c.created_at)}</span></div><div className="tx">{c.body}</div></div>
                  {canDel && (ask === c.id
                    ? <span className="rmq">Usunąć komentarz? <button onClick={() => { onRemove(c.id); setAsk(null); }}>Tak</button><button className="n" onClick={() => setAsk(null)}>Nie</button></span>
                    : <button className="rm" onClick={() => setAsk(c.id)}>Usuń</button>)}
                </div>
              </div>
            );
          })}
        </div>
      )}
      {open && (
        <div className="hm-cform">
          <input className="cin" value={txt} maxLength={COMMENT_MAX} onChange={e => setTxt(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") send(); }} placeholder="Napisz komentarz…" aria-label="Komentarz" />
          <button className="csend" disabled={!txt.trim() || busy} onClick={send} aria-label="Wyślij komentarz">➤</button>
        </div>
      )}
    </>
  );
}

// ── KARTA NA TABLICY (wpis gracza albo ogłoszenie automatyczne) ───────────────
function FeedCard({ head, pinned, menu, children, comments }) {
  return (
    <div className={`hm-post ${pinned ? "pin" : ""}`}>
      <div className="hm-ph">{head}{pinned && <span className="pin">📌 Przypięte</span>}{menu}</div>
      {children}
      {comments}
    </div>
  );
}

function PostMenu({ post, isAdmin, onPin, onDelete }) {
  const [open, setOpen] = useState(false);
  const [ask, setAsk] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  return (
    <>
      <div className="hm-dots-w" ref={ref}>
        <button className="hm-dots" onClick={() => setOpen(o => !o)} aria-label="Opcje wpisu" aria-expanded={open}>···</button>
        {open && (
          <div className="hm-menu">
            {isAdmin && <button onClick={() => { setOpen(false); onPin(); }}>📌 {post.pinned ? "Odepnij" : "Przypnij na górze"}</button>}
            <button className="del" onClick={() => { setOpen(false); setAsk(true); }}>🗑 Usuń wpis</button>
          </div>
        )}
      </div>
      {ask && (
        <div className="hm-confirm">Usunąć wpis razem z komentarzami?
          <button className="y" onClick={() => { setAsk(false); onDelete(); }}>Usuń</button><button className="n" onClick={() => setAsk(false)}>Anuluj</button>
        </div>
      )}
    </>
  );
}

// ── FORMULARZ NOWEGO WPISU ────────────────────────────────────────────────────
function Composer({ profile, isAdmin, board, onClose }) {
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [pin, setPin] = useState(false);
  const [busy, setBusy] = useState(false);
  const [xPrev, setXPrev] = useState(null); // null | "loading" | { ok, embed, message }
  const k = linkKind(url);
  const isX = k?.kind === "x";

  // Podgląd wpisu z X: pobieramy chwilę po wklejeniu linku
  useEffect(() => {
    if (!isX) { setXPrev(null); return; }
    let live = true;
    setXPrev("loading");
    const t = setTimeout(async () => { const r = await board.previewX(url.trim()); if (live) setXPrev(r); }, 600);
    return () => { live = false; clearTimeout(t); };
  }, [url, isX]); // eslint-disable-line

  const hint = !k ? null
    : k.kind === "bad" ? <span className="bad">Link musi zaczynać się od https://</span>
    : k.kind === "youtube" ? "▶ film z YouTube — pokaże się z miniaturą i odtworzy w aplikacji"
    : k.kind === "x" ? "𝕏 wpis z X — treść, zdjęcia i film pokażą się w karcie"
    : `🔗 link do ${k.host} — pokaże się jako karta`;
  const canSend = !busy && k?.kind !== "bad" && (text.trim() || k);
  const publish = async () => {
    if (!canSend) return;
    setBusy(true);
    const ok = await board.addPost({ body: text, link: url, pinned: isAdmin && pin });
    setBusy(false);
    if (ok) onClose();
  };
  const xe = xPrev && xPrev !== "loading" && xPrev.ok ? xPrev.embed : null;
  return (
    <div className="hm-new">
      <div className="hm-new-who"><ClubAvatar favoriteTeam={profile?.favorite_team} name={profile?.name || ""} size={26} /> {profile?.name}</div>
      <textarea value={text} maxLength={POST_MAX} onChange={e => setText(e.target.value)} placeholder="Co słychać? Napisz coś do ekipy…" autoFocus aria-label="Treść wpisu" />
      <input type="url" inputMode="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="Link (YouTube, X, strona) — opcjonalnie" aria-label="Link" />
      {hint && <div className="det">{hint}</div>}
      {isX && xPrev === "loading" && <div className="hm-fetched wait">⏳ Pobieram wpis z X…</div>}
      {isX && xe && (
        <div className="hm-fetched"><span>✓</span><div><b>Pobrano wpis:</b> {xe.name} — „{(xe.text || "").slice(0, 70)}{(xe.text || "").length > 70 ? "…" : ""}”
          {xe.photos?.length ? ` · ${xe.photos.length} ${plural(xe.photos.length, "zdjęcie", "zdjęcia", "zdjęć")}` : ""}{xe.video ? " · film" : ""}</div></div>
      )}
      {isX && xPrev && xPrev !== "loading" && !xPrev.ok && <div className="hm-fetched no">{xPrev.message || "Nie udało się pobrać wpisu"} — pokaże się jako link.</div>}
      <div className="row">
        {isAdmin && <label><input type="checkbox" checked={pin} onChange={e => setPin(e.target.checked)} /> Przypnij</label>}
        <span className="sp" />
        {text.length > POST_MAX - 100 && <span className="cnt">{POST_MAX - text.length}</span>}
        <button className="cancel" onClick={onClose} disabled={busy}>Anuluj</button>
        <button className="pub" onClick={publish} disabled={!canSend}>{busy ? "Publikuję…" : "Opublikuj"}</button>
      </div>
    </div>
  );
}

// ── OGŁOSZENIA AUTOMATYCZNE: Dziad miesiąca i podsumowanie kolejki ────────────
export function MonthDziad({ dziad, userId }) {
  const many = dziad.dziady.length > 1;
  const main = dziad.dziady[0];
  const val = r => (dziad.byAvg ? `${r.avg.toFixed(2)}` : r.pts.toFixed(2));
  return (
    <div className="dz-card">
      <div className="dz-win">
        <div className="dz-big" aria-hidden="true">👴</div>
        <div style={{ minWidth: 0 }}>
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
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="rs-name">{r.profile.name}{r.profile.id === userId && <span className="lbme" style={{ marginLeft: 6 }}>TY</span>}</div>
              <div className="rs-det">{r.correct} z {r.tips} trafionych</div>
            </div>
            <div className="rs-val" style={{ color: "var(--ink)" }}>{val(r)}</div>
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

export function RoundSummary({ summary, userId }) {
  const { matchCount } = summary;
  return (
    <div className="rs">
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
            <div className="rs-det rs-cap">Najwyższy trafiony kurs</div>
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
            <div className="rs-det rs-cap">Wpadka kolejki</div>
            <div className="rs-name">{summary.flop.profile.name}</div>
            <div className="rs-det">{summary.flop.correct} z {matchCount} trafionych</div>
          </div>
          <div className="rs-val" style={{ color: "var(--loss)" }}>{summary.flop.pts.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
}

function Details({ label = "Szczegóły", children }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="hm-det" onClick={() => setOpen(o => !o)} aria-expanded={open}>{open ? "Zwiń ▴" : `${label} ▾`}</button>
      {open && <div className="hm-det-body">{children}</div>}
    </>
  );
}

// ── TABLICA ───────────────────────────────────────────────────────────────────
function Board({ user, profile, profiles, players, leagues, matches, tips, polls, pollOptions, pollVotes, onVote, notify }) {
  const board = useBoard(user, notify);
  const [writing, setWriting] = useState(false);
  const [limit, setLimit] = useState(FEED_PAGE);
  const isAdmin = !!profile?.is_admin;
  const byId = useMemo(() => new Map(profiles.map(p => [p.id, p])), [profiles]);
  const nowKey = warsawNowKey();
  const today = nowKey.slice(0, 10);

  // Ogłoszenia automatyczne
  const dziad = useMemo(
    () => (Number(today.slice(8, 10)) <= DZIAD_DAYS ? buildMonthDziad(players, tips, matches, previousMonthKey(today)) : null),
    [players, tips, matches, today]
  );
  const summaries = useMemo(() => leagues.map(l => {
    const s = buildRoundSummary(matches.filter(m => m.league_id === l.id), tips, players);
    return s ? { lg: l, s } : null;
  }).filter(Boolean), [leagues, matches, tips, players]);

  // Komentarze pogrupowane: po id wpisu i po temacie
  const threads = useMemo(() => {
    const map = new Map();
    board.comments.forEach(c => {
      const k = c.post_id != null ? `post:${c.post_id}` : c.topic;
      if (!map.has(k)) map.set(k, []);
      map.get(k).push(c);
    });
    return map;
  }, [board.comments]);
  const commentsFor = (thread, target) => (
    <Comments list={threads.get(thread) || []} byId={byId} userId={user.id} isAdmin={isAdmin}
      onAdd={body => board.addComment(target, body)} onRemove={board.deleteComment} />
  );

  const items = useMemo(() => {
    const list = [];
    board.posts.forEach(p => list.push({ id: `post-${p.id}`, type: "post", key: warsawKeyOf(p.created_at), pinned: p.pinned, post: p }));
    polls.forEach(pl => list.push({ id: `poll-${pl.id}`, type: "poll", key: warsawKeyOf(pl.created_at), poll: pl }));
    if (dziad) list.push({ id: `dziad-${dziad.monthKey}`, type: "dziad", key: `${today.slice(0, 7)}-01T00:00:00` });
    summaries.forEach(({ lg, s }) => list.push({ id: `round-${s.key}`, type: "round", key: `${s.last}:00`, lg, s }));
    const pinned = list.filter(i => i.pinned).sort((a, b) => b.key.localeCompare(a.key));
    const rest = list.filter(i => !i.pinned).sort((a, b) => b.key.localeCompare(a.key));
    return [...pinned, ...rest];
  }, [board.posts, polls, dziad, summaries, today]);

  const render = it => {
    if (it.type === "post") {
      const p = it.post, a = byId.get(p.user_id);
      const canMenu = p.user_id === user.id || isAdmin;
      return (
        <FeedCard key={it.id} pinned={p.pinned}
          head={<>
            <ClubAvatar favoriteTeam={a?.favorite_team} name={a?.name || "Gracz"} size={32} />
            <div style={{ minWidth: 0 }}>
              <div className="who">{a?.name || "Gracz"}{a?.is_admin && <span className="badge">ADMIN</span>}</div>
              <div className="when">{postTimeLabel(p.created_at)}</div>
            </div>
          </>}
          menu={canMenu && <PostMenu post={p} isAdmin={isAdmin} onPin={() => board.togglePin(p)} onDelete={() => board.deletePost(p.id)} />}
          comments={commentsFor(`post:${p.id}`, { post_id: p.id })}>
          {p.body && <div className="hm-txt">{p.body}</div>}
          <Attachment post={p} />
        </FeedCard>
      );
    }
    if (it.type === "poll") {
      const pl = it.poll, lg = leagues.find(l => l.id === pl.league_id);
      const voted = pollVotes.some(v => v.poll_id === pl.id && v.user_id === user.id);
      return (
        <FeedCard key={it.id}
          head={<><span className="hm-sys">📊</span><div><div className="who">Ankieta{lg ? ` · ${lg.name}` : ""}</div><div className="when">{feedTimeLabel(it.key, nowKey)}{pl.status !== "closed" && !voted && " · czeka na Twój głos"}</div></div></>}
          comments={commentsFor(`poll:${pl.id}`, { topic: `poll:${pl.id}` })}>
          <div className="hm-pollwrap"><PollCard poll={pl} options={pollOptions} votes={pollVotes} userId={user.id} onVote={onVote} /></div>
        </FeedCard>
      );
    }
    if (it.type === "dziad") {
      const names = dziad.dziady.map(r => r.profile.name).join(", "), main = dziad.dziady[0];
      return (
        <FeedCard key={it.id}
          head={<><span className="hm-sys">👴</span><div><div className="who">{dziad.dziady.length > 1 ? "Dziadowie" : "Dziad"} {dziad.month}</div><div className="when">{feedTimeLabel(it.key, nowKey, false)}</div></div></>}
          comments={commentsFor(`dziad:${dziad.monthKey}`, { topic: `dziad:${dziad.monthKey}` })}>
          <div className="hm-sysrow"><b>{names}</b> — {dziad.byAvg ? `${main.avg.toFixed(2)} pkt na typ` : `${main.pts.toFixed(2)} pkt`} {dziad.inMonth}. {dziad.nextMonth.charAt(0).toUpperCase() + dziad.nextMonth.slice(1)} startuje od zera!</div>
          <Details><MonthDziad dziad={dziad} userId={user.id} /></Details>
        </FeedCard>
      );
    }
    const { lg, s } = it;
    const stars = s.top.filter(x => x.pos === 1);
    return (
      <FeedCard key={it.id}
        head={<><span className="hm-sys">⭐</span><div><div className="who">{s.round} zakończona</div><div className="when">{lg.name} · {feedTimeLabel(it.key, nowKey, false)}</div></div></>}
        comments={commentsFor(`round:${s.key}`, { topic: `round:${s.key}` })}>
        <div className="hm-sysrow">
          {stars.length > 0 && <>Gwiazdka dla {stars.map((x, i) => <span key={x.profile.id}>{i > 0 && (i === stars.length - 1 ? " i " : ", ")}<b>{x.profile.name}</b></span>)} ({stars[0].pts.toFixed(2)} pkt, {stars[0].correct} z {s.matchCount}).</>}
          {s.best && <> Najwyższy trafiony kurs: <b>{s.best.names.join(", ")}</b>, {s.best.odds.toFixed(2)}.</>}
        </div>
        <Details><RoundSummary summary={s} userId={user.id} /></Details>
      </FeedCard>
    );
  };

  return (
    <>
      <div className="hm-sec">Tablica</div>
      {board.missing ? (
        <div className="hm-empty">{isAdmin ? "Tablica czeka na uruchomienie skryptu tablica.sql w Supabase." : "Tablica wkrótce ruszy."}</div>
      ) : writing ? (
        <Composer profile={profile} isAdmin={isAdmin} board={board} onClose={() => setWriting(false)} />
      ) : (
        <button className="hm-start" onClick={() => setWriting(true)}>
          <ClubAvatar favoriteTeam={profile?.favorite_team} name={profile?.name || ""} size={30} />
          <span className="ph">Napisz coś do ekipy…</span><span className="ic">▶ 𝕏 🔗</span>
        </button>
      )}
      {board.ready && items.length === 0 && !board.missing && <div className="hm-empty">Tablica jest pusta. Napisz pierwszy wpis!</div>}
      {items.slice(0, limit).map(render)}
      {items.length > limit && <button className="hm-more" onClick={() => setLimit(l => l + FEED_PAGE)}>Starsze wpisy ({items.length - limit})</button>}
    </>
  );
}

// ── ZAKŁADKA START ────────────────────────────────────────────────────────────
export default function HomeTab(props) {
  const { user, leagues, matches, tips, missingByLeague, onLeague } = props;
  const myTips = useMemo(() => tips.filter(t => t.user_id === user.id), [tips, user.id]);
  return (
    <>
      <WeekCard matches={matches} leagues={leagues} myTips={myTips} missingByLeague={missingByLeague} onLeague={onLeague} />
      <div className="hm-sec">Ligi</div>
      <LeagueTiles leagues={leagues} matches={matches} missingByLeague={missingByLeague} onLeague={onLeague} />
      <Board {...props} />
    </>
  );
}
