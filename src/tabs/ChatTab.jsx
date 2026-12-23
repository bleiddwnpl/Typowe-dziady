import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { supabase, plural, isHiddenAccount } from "../lib";
import { ClubAvatar, Linkify } from "../components";

const PAGE = 100;       // ile wiadomości wczytywać naraz
const POLL_MS = 10000; // zapasowe sprawdzanie nowych wiadomości, gdy połączenie na żywo zawiedzie
const GROUP_GAP_MS = 10 * 60 * 1000; // przerwa, po której wiadomości tej samej osoby to nowa grupa (z własną godziną)

// ── CZAT ──────────────────────────────────────────────────────────────────────
export default function ChatTab({ user, profile, profiles, onlineUsers = [] }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const bottomRef = useRef(null);
  const listRef = useRef(null);
  const keepScroll = useRef(null); // odległość od dołu do przywrócenia po doładowaniu starszych
  const latestRef = useRef(null);  // czas najnowszej wiadomości na ekranie
  const msgsRef = useRef([]);       // wiadomości na ekranie (dla dociągania i licznika nowych)
  const [unseen, setUnseen] = useState(0); // nowe wiadomości, gdy ktoś czyta starsze
  const [slot, setSlot] = useState(null);   // miejsce w górnej belce na „kto jest online”
  useEffect(() => setSlot(document.getElementById("top-slot")), []);
  const [showOnline, setShowOnline] = useState(false); // karta z listą: kto jest online, a kto nie

  // Przewijamy tylko listę wiadomości — strona z belką zostaje na miejscu
  const scrollToBottom = delay => setTimeout(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    setUnseen(0);
  }, delay);
  const nearBottom = () => {
    const el = listRef.current;
    return !el || el.scrollHeight - el.scrollTop - el.clientHeight < 150;
  };

  // Dokłada nowe wiadomości bez duplikatów. Przewija na dół, gdy czytasz najnowsze albo to Twoja wiadomość;
  // gdy czytasz starsze — zamiast skakać pokazuje przycisk „Nowe wiadomości”.
  const addNew = rows => {
    const known = new Set(msgsRef.current.map(m => m.id));
    const fresh = rows.filter(r => !known.has(r.id));
    if (!fresh.length) return;
    const follow = nearBottom() || fresh.some(r => r.user_id === user.id);
    setMessages(prev => {
      const ids = new Set(prev.map(m => m.id));
      const add = rows.filter(r => !ids.has(r.id));
      return add.length ? [...prev, ...add].sort((a, b) => (a.created_at < b.created_at ? -1 : 1)) : prev;
    });
    if (follow) scrollToBottom(50);
    else setUnseen(n => n + fresh.length);
  };

  // Dociąga to, co przyszło od ostatniej wiadomości na ekranie (po uśpieniu telefonu, zerwaniu połączenia itp.)
  const fetchNewer = async () => {
    const since = latestRef.current;
    if (!since) return;
    const { data } = await supabase.from("messages").select("*")
      .gt("created_at", since).order("created_at", { ascending: true }).limit(PAGE);
    if (data?.length) addNew(data);
  };

  useEffect(() => {
    msgsRef.current = messages;
    latestRef.current = messages.length ? messages[messages.length - 1].created_at : null;
  }, [messages]);

  // Najnowsze wiadomości + nowe na żywo + zapasowe dociąganie
  useEffect(() => {
    supabase.from("messages").select("*").order("created_at", { ascending: false }).limit(PAGE)
      .then(({ data }) => {
        const rows = data || [];
        setMessages([...rows].reverse());
        setHasMore(rows.length === PAGE);
        scrollToBottom(100);
      });
    const ch = supabase.channel(`chat-${Date.now()}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" }, p => addNew([p.new]))
      .subscribe(status => { if (status === "SUBSCRIBED") fetchNewer(); }); // po (ponownym) połączeniu nadrób zaległości
    const wake = () => { if (document.visibilityState === "visible") fetchNewer(); };
    const poll = setInterval(wake, POLL_MS);
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("focus", wake);
    window.addEventListener("online", wake);
    return () => {
      supabase.removeChannel(ch);
      clearInterval(poll);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("focus", wake);
      window.removeEventListener("online", wake);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Po doładowaniu starszych: zostań w tym samym miejscu zamiast skakać na górę
  useLayoutEffect(() => {
    const el = listRef.current;
    if (keepScroll.current == null || !el) return;
    el.scrollTop = el.scrollHeight - keepScroll.current;
    keepScroll.current = null;
  }, [messages]);

  const loadOlder = async () => {
    if (loadingOlder || messages.length === 0) return;
    setLoadingOlder(true);
    const { data } = await supabase.from("messages").select("*")
      .lt("created_at", messages[0].created_at)
      .order("created_at", { ascending: false }).limit(PAGE);
    const rows = data || [];
    const el = listRef.current;
    if (el) keepScroll.current = el.scrollHeight - el.scrollTop;
    setMessages(prev => [...[...rows].reverse(), ...prev]);
    setHasMore(rows.length === PAGE);
    setLoadingOlder(false);
  };

  const send = async () => {
    const c = input.trim(); if (!c || sending) return;
    setSending(true); setInput("");
    const { data, error } = await supabase.from("messages")
      .insert({ user_id: user.id, user_name: profile?.name || "Gracz", content: c }).select().single();
    if (error) setInput(c); // nie zgub tekstu, gdy wysyłka się nie uda
    else if (data) addNew([data]); // własna wiadomość od razu, bez czekania na połączenie na żywo
    setSending(false);
  };

  const fmt = ts => new Date(ts).toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Warsaw" });
  const fmtD = ts => new Date(ts).toLocaleDateString("pl-PL", { day: "numeric", month: "long", timeZone: "Europe/Warsaw" });
  const grouped = messages.reduce((acc, m) => { const d = fmtD(m.created_at); if (!acc[d]) acc[d] = []; acc[d].push(m); return acc; }, {});
  const getSP = uid => profiles.find(p => p.id === uid);

  // Kto jest teraz w aplikacji (bez Ciebie), alfabetycznie
  const onlineIds = new Set(onlineUsers.map(u => u.user_id));
  const byName = (a, b) => a.name.localeCompare(b.name, "pl");
  const others = onlineUsers.filter(u => u.user_id !== user.id)
    .map(u => { const p = getSP(u.user_id); return { id: u.user_id, name: p?.name || u.name || "Gracz", team: p?.favorite_team }; })
    .sort(byName);
  const offline = profiles.filter(p => p.id !== user.id && !onlineIds.has(p.id) && !isHiddenAccount(p))
    .map(p => ({ id: p.id, name: p.name || "Gracz", team: p.favorite_team })).sort(byName);
  const who = others.map(o => o.name);
  const onlineLine = who.length === 0 ? "Tylko Ty online"
    : who.length === 1 ? `${who[0]} online`
    : who.length === 2 ? `${who[0]} i ${who[1]} online`
    : `${who[0]}, ${who[1]} i ${who.length - 2} online`;

  useEffect(() => {
    if (!showOnline) return undefined;
    const k = e => { if (e.key === "Escape") setShowOnline(false); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [showOnline]);
  const person = (o, on, me) => (
    <div className="ol-row" key={o.id}>
      <span className="con-av"><ClubAvatar favoriteTeam={o.team} name={o.name} size={38} />{on && <i />}</span>
      <div className="ol-tx"><b>{o.name}{me && <span className="ol-me">Ty</span>}</b><span>{o.team || "Bez klubu"}</span></div>
      {on && <span className="ol-on">online</span>}
    </div>
  );

  return (
    <div className="chat-wrap">
      {slot && createPortal(<button className={`chat-head ${others.length ? "" : "quiet"}`} onClick={() => setShowOnline(true)} aria-label={`Kto jest online: ${onlineLine}`}>
        {others.length > 0 && (
          <span className="ch-stack">
            {others.slice(0, 3).map(o => <span className="ch-av" key={o.id}><ClubAvatar favoriteTeam={o.team} name={o.name} size={24} /></span>)}
            {others.length > 3 && <span className="ch-more">+{others.length - 3}</span>}
          </span>
        )}
        <span className="ch-sub"><i />{onlineLine}</span>
        <svg className="ch-chev" width="7" height="12" viewBox="0 0 8 14" aria-hidden="true"><path d="m1.5 1.5 5 5.5-5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>, slot)}
      {showOnline && (
        <div className="ol-bg" onClick={() => setShowOnline(false)}>
          <div className="ol-sheet" role="dialog" aria-modal="true" aria-label="Kto jest online" onClick={e => e.stopPropagation()}>
            <div className="ol-grab" />
            <div className="ol-top">
              <div><b>Dziady</b><span>{1 + others.length + offline.length} {plural(1 + others.length + offline.length, "osoba", "osoby", "osób")}</span></div>
              <button className="ol-x" onClick={() => setShowOnline(false)} aria-label="Zamknij">
                <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true"><path d="m2 2 10 10M12 2 2 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
              </button>
            </div>
            <div className="ol-h">Teraz online</div>
            <div className="ol-grp">
              {person({ id: user.id, name: profile?.name || "Ty", team: profile?.favorite_team }, true, true)}
              {others.map(o => person(o, true))}
            </div>
            {offline.length > 0 && <>
              <div className="ol-h">Pozostali</div>
              <div className="ol-grp off">{offline.map(o => person(o, false))}</div>
            </>}
          </div>
        </div>
      )}
      <div className="chat-msgs" ref={listRef} onScroll={() => { if (unseen && nearBottom()) setUnseen(0); }}>
        {hasMore && (
          <div style={{ textAlign: "center", margin: "6px 0 4px" }}>
            <button onClick={loadOlder} disabled={loadingOlder}
              style={{ padding: "7px 14px", background: "rgba(var(--ink-rgb),0.05)", border: "1px solid rgba(var(--ink-rgb),0.1)", borderRadius: "var(--r-lg)", color: "rgba(var(--ink-rgb),0.55)", fontFamily: "inherit", fontSize: "var(--fs-sm)", fontWeight: 600, cursor: loadingOlder ? "default" : "pointer" }}>
              {loadingOlder ? "Wczytywanie..." : "Pokaż starsze wiadomości"}
            </button>
          </div>
        )}
        {messages.length === 0 && <div className="empty"><div className="ei">💬</div><div className="et">Brak wiadomości</div><div className="es">Zacznij rozmowę</div></div>}
        {Object.entries(grouped).map(([date, msgs]) => (
          <div key={date}>
            <div className="cdt"><span>{date}</span></div>
            {msgs.map((msg, i) => {
              const isMe = msg.user_id === user.id;
              const sp = getSP(msg.user_id);
              // Początek grupy: poprzednia wiadomość jest od kogoś innego albo przyszła ponad 10 minut wcześniej.
              // Nick i godzina stoją NAD pierwszą wiadomością grupy, avatar obok niej.
              const prev = msgs[i - 1];
              const first = !prev || prev.user_id !== msg.user_id || new Date(msg.created_at) - new Date(prev.created_at) > GROUP_GAP_MS;
              return (
                <div key={msg.id} className={`cbw ${first ? "first" : ""}`} style={{ alignItems: isMe ? "flex-end" : "flex-start" }}>
                  {first && !isMe && <div className="csnd">{sp?.name || msg.user_name}<span> · {fmt(msg.created_at)}</span></div>}
                  {first && isMe && <div className="ctm">{fmt(msg.created_at)}</div>}
                  <div className={`crow ${isMe ? "me" : ""}`}>
                    {!isMe && first && (
                      <span className="con-av sm" title={onlineIds.has(msg.user_id) ? "Teraz online" : undefined}>
                        <ClubAvatar favoriteTeam={sp?.favorite_team} name={sp?.name || msg.user_name} size={28} />
                        {onlineIds.has(msg.user_id) && <i />}
                      </span>
                    )}
                    {!isMe && !first && <div style={{ width: 28, flexShrink: 0 }} />}
                    <div className={`cb ${isMe ? "mine" : "theirs"} ${first ? "head" : ""}`}><Linkify text={msg.content} /></div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      {unseen > 0 && (
        <button className="chat-new" onClick={() => scrollToBottom(0)}>
          ↓ {unseen === 1 ? "Nowa wiadomość" : `Nowe wiadomości (${unseen})`}
        </button>
      )}
      <div className="chat-bar">
        <input className="cin" placeholder="Wiadomość..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} maxLength={500} />
        <button className="csend" onClick={send} disabled={!input.trim() || sending}>↑</button>
      </div>
    </div>
  );
}
