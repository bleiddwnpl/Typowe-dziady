import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { supabase } from "../lib";
import { ClubAvatar, Linkify } from "../components";

const PAGE = 100;       // ile wiadomości wczytywać naraz
const POLL_MS = 10000; // zapasowe sprawdzanie nowych wiadomości, gdy połączenie na żywo zawiedzie
const GROUP_GAP_MS = 10 * 60 * 1000; // przerwa, po której wiadomości tej samej osoby to nowa grupa (z własną godziną)

// ── CZAT ──────────────────────────────────────────────────────────────────────
export default function ChatTab({ user, profile, profiles }) {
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

  return (
    <div className="chat-wrap">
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
                    {!isMe && first && <ClubAvatar favoriteTeam={sp?.favorite_team} name={sp?.name || msg.user_name} size={28} />}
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
