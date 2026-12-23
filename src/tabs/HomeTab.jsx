import { useState, useMemo, useEffect, useRef } from "react";
import { plural, POST_MAX, COMMENT_MAX, linkKind, X_STATUS_RE, safeMedia, postTimeLabel, splitLinks, firstLink, normalizeLink } from "../lib";
import { ClubAvatar, Linkify } from "../components";
import { useBoard } from "../useBoard";

const FEED_PAGE = 15;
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
      <div className="min0"><div className="tt">{x ? `@${m?.[1] || "X"}` : k?.host || url}</div><div className="dd">{x ? "Wpis na X · otwórz" : "Strona · otwórz"}</div></div>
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
  const [failed, setFailed] = useState(false);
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
        <div className="min0">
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
          {play && mp4 && !failed
            ? <video className="xvid" src={mp4} poster={poster || undefined} controls autoPlay playsInline onError={() => { setFailed(true); setPlay(false); }} />
            : (
              // Gdy X nie poda pliku filmu albo nie pozwoli go odtworzyć tutaj — film otwiera się na X
              <button className="xv" style={poster ? { backgroundImage: `url("${poster}")` } : undefined}
                onClick={() => (mp4 && !failed ? setPlay(true) : window.open(href, "_blank", "noopener"))}
                aria-label={mp4 && !failed ? "Odtwórz film" : "Otwórz film na X"}>
                <span className="play" />{dur && <span className="dur">{dur}</span>}
                {failed && <span className="err">Film otworzy się na X</span>}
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

// Link wpisu: z pola „Link” albo — gdy go nie ma — pierwszy adres z tekstu
const postLink = post => post.link || firstLink(post.body);
// Tekst wpisu bez adresu, który i tak pokazuje się niżej jako karta —
// tylko gdy adres stoi na początku albo na końcu tekstu (w środku zdania zostaje jako link)
function bodyText(post) {
  const body = post.body || "", link = postLink(post);
  if (!link) return body.trim();
  const norm = u => u.replace(/\/+$/, "").toLowerCase();
  const parts = splitLinks(body);
  const i = parts.findIndex(x => typeof x === "object" && norm(x.href) === norm(link));
  const blank = xs => xs.every(x => typeof x === "string" && !x.trim());
  if (i < 0 || !(blank(parts.slice(i + 1)) || blank(parts.slice(0, i)))) return body.trim();
  return parts.map((x, j) => (j === i ? "" : typeof x === "string" ? x : x.url)).join("").trim();
}

function Attachment({ post }) {
  const link = postLink(post);
  if (!link) return null;
  const k = linkKind(link);
  if (k?.kind === "youtube") return <YouTubeCard id={k.id} />;
  if (k?.kind === "x") return post.embed ? <XCard e={post.embed} url={link} /> : <LinkCard url={link} x />;
  if (k?.kind === "web") return <LinkCard url={link} />;
  return null;
}

// ── KOMENTARZE ────────────────────────────────────────────────────────────────
// Komentarze: osobny, ciemniejszy panel na dole karty wpisu, z polem do pisania zawsze pod ręką
function Comments({ list, byId, userId, isAdmin, onAdd, onRemove }) {
  const [open, setOpen] = useState(false);
  const [txt, setTxt] = useState("");
  const [ask, setAsk] = useState(null);
  const [busy, setBusy] = useState(false);
  const [write, setWrite] = useState(false);
  const shown = open ? list : list.slice(-2);
  const me = byId.get(userId);
  const send = async () => {
    if (!txt.trim() || busy) return;
    setBusy(true);
    if (await onAdd(txt)) setTxt("");
    setBusy(false);
  };
  const n = list.length;
  if (n === 0 && !write) return <div className="hm-cpanel bare"><button className="hm-cbtn" onClick={() => setWrite(true)}>Skomentuj</button></div>;
  return (
    <div className="hm-cpanel">
      {n > 0 && (
        <div className="hm-chead">
          <span className="cap">{n} {plural(n, "komentarz", "komentarze", "komentarzy")}</span>
          {n > 2 && <button className="hm-allc" onClick={() => setOpen(o => !o)} aria-expanded={open}>{open ? "Zwiń" : `Pokaż wszystkie (${n})`}</button>}
        </div>
      )}
      {n > 0 && (
        <div className="hm-cms">
          {shown.map(c => {
            const p = byId.get(c.user_id);
            const canDel = c.user_id === userId || isAdmin;
            return (
              <div key={c.id} className="hm-cm">
                <ClubAvatar favoriteTeam={p?.favorite_team} name={p?.name || "Gracz"} size={28} />
                <div className="grow">
                  <div className="bb"><div className="nm">{p?.name || "Gracz"}<span>{postTimeLabel(c.created_at)}</span></div><div className="tx"><Linkify text={c.body} /></div></div>
                  {canDel && (ask === c.id
                    ? <span className="rmq">Usunąć komentarz? <button onClick={() => { onRemove(c.id); setAsk(null); }}>Tak</button><button className="n" onClick={() => setAsk(null)}>Nie</button></span>
                    : <button className="rm" onClick={() => setAsk(c.id)}>Usuń</button>)}
                </div>
              </div>
            );
          })}
        </div>
      )}
      <div className="hm-cform">
        <ClubAvatar favoriteTeam={me?.favorite_team} name={me?.name || ""} size={28} />
        <input className="cin" value={txt} autoFocus={write} maxLength={COMMENT_MAX} onChange={e => setTxt(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") send(); }} placeholder={n ? "Odpisz…" : "Skomentuj jako pierwszy…"} aria-label="Komentarz" />
        {txt.trim() && <button className="csend" disabled={busy} onClick={send} aria-label="Wyślij komentarz">➤</button>}
      </div>
    </div>
  );
}

// ── KARTA NA TABLICY (wpis gracza albo ogłoszenie automatyczne) ───────────────
function FeedCard({ head, pinned, share, menu, children, comments }) {
  return (
    <div className={`hm-post ${pinned ? "pin" : ""} ${share ? "share" : ""}`}>
      <div className="hm-ph">{head}{pinned && <span className="pin">Przypięte</span>}{menu}</div>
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
function Composer({ profile, isAdmin, board }) {
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [showLink, setShowLink] = useState(false);
  const [pin, setPin] = useState(false);
  const [busy, setBusy] = useState(false);
  const [active, setActive] = useState(false);
  const [xPrev, setXPrev] = useState(null); // null | "loading" | { ok, embed, message }
  const wrap = useRef(null);
  const area = useRef(null);
  // Link: z pola „Link” (także bez https://), a gdy puste — pierwszy adres wklejony w tekst
  const fromText = !url.trim() ? firstLink(text) : null;
  const link = url.trim() ? normalizeLink(url) : fromText || "";
  const k = linkKind(link);
  const isX = k?.kind === "x";

  // Pole rośnie razem z tekstem (bez osobnego panelu)
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 220)}px`;
  }, [text, active]);

  // Podgląd wpisu z X: pobieramy chwilę po wklejeniu linku
  useEffect(() => {
    if (!isX) { setXPrev(null); return; }
    let live = true;
    setXPrev("loading");
    const t = setTimeout(async () => { const r = await board.previewX(link); if (live) setXPrev(r); }, 600);
    return () => { live = false; clearTimeout(t); };
  }, [link, isX]); // eslint-disable-line

  const reset = () => { setText(""); setUrl(""); setShowLink(false); setPin(false); setActive(false); area.current?.blur(); };
  // Pusty formularz zwija się, gdy wyjdziesz z pola
  const onBlur = () => setTimeout(() => {
    if (wrap.current && !wrap.current.contains(document.activeElement) && !area.current?.value && !url) { setShowLink(false); setActive(false); }
  }, 150);

  const hint = !k ? null
    : k.kind === "bad" ? <span className="bad">To nie wygląda na adres strony</span>
    : k.kind === "youtube" ? `▶ film z YouTube${fromText ? " (z tekstu)" : ""} — pokaże się z miniaturą`
    : k.kind === "x" ? null
    : `🔗 ${k.host}${fromText ? " (z tekstu)" : ""} — pokaże się jako karta`;
  const canSend = !busy && k?.kind !== "bad" && (text.trim() || k);
  const publish = async () => {
    if (!canSend) return;
    setBusy(true);
    // Sam adres w tekście → zostaje tylko karta (bez powtórzonego adresu)
    const onlyLink = fromText && splitLinks(text.trim()).length === 1;
    const ok = await board.addPost({ body: onlyLink ? "" : text, link, pinned: isAdmin && pin });
    setBusy(false);
    if (ok) reset();
  };
  const xe = xPrev && xPrev !== "loading" && xPrev.ok ? xPrev.embed : null;
  return (
    <div className={`hm-new ${active ? "on" : ""}`} ref={wrap} onBlur={onBlur}>
      <div className="hm-new-line">
        <ClubAvatar favoriteTeam={profile?.favorite_team} name={profile?.name || ""} size={30} />
        <textarea ref={area} rows={1} value={text} maxLength={POST_MAX} onChange={e => setText(e.target.value)} onFocus={() => setActive(true)}
          placeholder="Napisz coś do ekipy…" aria-label="Treść wpisu" />
      </div>
      {active && showLink && (
        <input type="url" inputMode="url" value={url} onChange={e => setUrl(e.target.value)} autoFocus
          placeholder="Wklej link: YouTube, X albo strona" aria-label="Link" />
      )}
      {active && hint && <div className="det">{hint}</div>}
      {active && isX && xPrev === "loading" && <div className="hm-fetched wait">⏳ Pobieram wpis z X…</div>}
      {active && isX && xe && (
        <div className="hm-fetched"><span>✓</span><div><b>Pobrano wpis:</b> {xe.name} — „{(xe.text || "").slice(0, 70)}{(xe.text || "").length > 70 ? "…" : ""}”
          {xe.photos?.length ? ` · ${xe.photos.length} ${plural(xe.photos.length, "zdjęcie", "zdjęcia", "zdjęć")}` : ""}{xe.video ? " · film" : ""}</div></div>
      )}
      {active && isX && xPrev && xPrev !== "loading" && !xPrev.ok && <div className="hm-fetched no">{xPrev.message || "Nie udało się pobrać wpisu"} — pokaże się jako link.</div>}
      {active && (
        <div className="row">
          <span className="as">jako <b>{profile?.name}</b></span>
          {!showLink && <button className="lnk" onClick={() => setShowLink(true)}>🔗 Link</button>}
          {isAdmin && <label title="Przypnij na górze"><input type="checkbox" checked={pin} onChange={e => setPin(e.target.checked)} /> 📌</label>}
          <span className="sp" />
          {text.length > POST_MAX - 100 && <span className="cnt">{POST_MAX - text.length}</span>}
          <button className="cancel" onClick={reset} disabled={busy}>Anuluj</button>
          <button className="pub" onClick={publish} disabled={!canSend}>{busy ? "…" : "Opublikuj"}</button>
        </div>
      )}
    </div>
  );
}

// ── TABLICA ───────────────────────────────────────────────────────────────────
function Board({ user, profile, profiles, notify }) {
  const board = useBoard(user, notify);
  const [limit, setLimit] = useState(FEED_PAGE);
  const isAdmin = !!profile?.is_admin;
  const byId = useMemo(() => new Map(profiles.map(p => [p.id, p])), [profiles]);

  // Komentarze pogrupowane po wpisach
  const threads = useMemo(() => {
    const map = new Map();
    board.comments.forEach(c => {
      if (c.post_id == null) return;
      if (!map.has(c.post_id)) map.set(c.post_id, []);
      map.get(c.post_id).push(c);
    });
    return map;
  }, [board.comments]);

  // Przypięte na górze, reszta od najnowszych
  const posts = useMemo(() => [...board.posts].sort((a, b) =>
    (b.pinned - a.pinned) || b.created_at.localeCompare(a.created_at)), [board.posts]);

  const render = p => {
    const a = byId.get(p.user_id);
    const canMenu = p.user_id === user.id || isAdmin;
    const name = a?.name || "Gracz";
    const text = bodyText(p);
    // Wpis z X: autorem treści jest konto z X, a gracz tylko udostępnia — mała linijka zamiast dużego nagłówka
    const share = linkKind(postLink(p))?.kind === "x";
    return (
      <FeedCard key={p.id} pinned={p.pinned} share={share}
        head={share ? <>
          <ClubAvatar favoriteTeam={a?.favorite_team} name={name} size={24} />
          <div className="hm-share"><b>{name}</b>{a?.is_admin && <span className="badge">Admin</span>} udostępnia · {postTimeLabel(p.created_at)}</div>
        </> : <>
          <ClubAvatar favoriteTeam={a?.favorite_team} name={name} size={40} />
          <div className="min0">
            <div className="who">{name}{a?.is_admin && <span className="badge">Admin</span>}</div>
            <div className="when">{a?.favorite_team && <>{a.favorite_team} · </>}{postTimeLabel(p.created_at)}</div>
          </div>
        </>}
        menu={canMenu && <PostMenu post={p} isAdmin={isAdmin} onPin={() => board.togglePin(p)} onDelete={() => board.deletePost(p.id)} />}
        comments={<Comments list={threads.get(p.id) || []} byId={byId} userId={user.id} isAdmin={isAdmin}
          onAdd={body => board.addComment({ post_id: p.id }, body)} onRemove={board.deleteComment} />}>
        {text && (share
          ? <div className="hm-say"><Linkify text={text} /></div>
          : <div className="hm-txt"><Linkify text={text} /></div>)}
        <Attachment post={p} />
      </FeedCard>
    );
  };

  return (
    <>
      {board.missing ? (
        <div className="hm-empty">{isAdmin ? "Tablica czeka na uruchomienie skryptu tablica.sql w Supabase." : "Tablica wkrótce ruszy."}</div>
      ) : (
        <Composer profile={profile} isAdmin={isAdmin} board={board} />
      )}
      {board.ready && posts.length === 0 && !board.missing && <div className="hm-empty">Tablica jest pusta. Napisz pierwszy wpis!</div>}
      {posts.slice(0, limit).map(render)}
      {posts.length > limit && <button className="hm-more" onClick={() => setLimit(l => l + FEED_PAGE)}>Starsze wpisy ({posts.length - limit})</button>}
    </>
  );
}

// ── ZAKŁADKA START: tylko wpisy graczy ───────────────────────────────────────
// Ankiety, Dziad miesiąca i podsumowanie kolejki są nad meczami ligi (MatchesTab).
export default function HomeTab({ user, profile, profiles, notify }) {
  return <Board user={user} profile={profile} profiles={profiles} notify={notify} />;
}
