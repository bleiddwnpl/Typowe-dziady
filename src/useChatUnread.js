import { useState, useEffect, useRef, useCallback } from "react";
import { supabase } from "./lib";

const POLL_MS = 30000;   // zapasowe przeliczenie, gdy połączenie na żywo zawiedzie

// Licznik nieprzeczytanych wiadomości na czacie (cudzych, nowszych niż ostatnia wizyta na czacie).
// Czas ostatniej wizyty pamiętamy w tej przeglądarce.
export function useChatUnread(userId, chatOpen) {
  const key = `chat-read-${userId}`;
  const [unread, setUnread] = useState(0);
  const openRef = useRef(chatOpen);
  openRef.current = chatOpen;

  const markRead = useCallback(() => {
    try { localStorage.setItem(key, new Date().toISOString()); } catch { /* brak dostępu do pamięci przeglądarki */ }
    setUnread(0);
  }, [key]);

  const recount = useCallback(async () => {
    if (openRef.current) return;
    let since = null;
    try { since = localStorage.getItem(key); } catch { /* brak dostępu do pamięci przeglądarki */ }
    if (!since) { markRead(); return; }   // pierwsza wizyta na tym urządzeniu: nie liczymy starych wiadomości
    const { count, error } = await supabase.from("messages").select("id", { count: "exact", head: true })
      .gt("created_at", since).neq("user_id", userId);
    if (!error && !openRef.current) setUnread(count || 0);
  }, [key, userId, markRead]);

  // Wejście na czat i wyjście z niego = wszystko przeczytane
  const wasOpen = useRef(false);
  useEffect(() => {
    if (chatOpen || wasOpen.current) markRead();
    wasOpen.current = chatOpen;
  }, [chatOpen, markRead]);

  useEffect(() => {
    recount();
    const ch = supabase.channel(`chat-unread-${userId}-${Date.now()}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" }, ({ new: m }) => {
        if (!m || m.user_id === userId) return;
        if (openRef.current) markRead(); else setUnread(u => u + 1);
      })
      .subscribe();
    const iv = setInterval(recount, POLL_MS);
    const onShow = () => { if (document.visibilityState !== "hidden") recount(); };
    window.addEventListener("focus", onShow);
    document.addEventListener("visibilitychange", onShow);
    return () => {
      supabase.removeChannel(ch);
      clearInterval(iv);
      window.removeEventListener("focus", onShow);
      document.removeEventListener("visibilitychange", onShow);
    };
  }, [userId, recount, markRead]);

  return unread;
}
