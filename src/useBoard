import { useState, useEffect, useCallback } from "react";
import { supabase, X_STATUS_RE } from "./lib";

// Tablica na stronie głównej: wpisy graczy i komentarze (także pod ogłoszeniami automatycznymi).
// Kto co może, pilnuje baza (tablica.sql): wpis i komentarz dodaje się tylko pod swoim nickiem,
// usuwa autor albo admin, przypina tylko admin. Treść wpisów z X zapisuje funkcja x-post.
const POST_LIMIT = 100;
const PAGE = 1000;

async function fetchAll(query) {
  let all = [], from = 0;
  while (true) {
    const { data, error } = await query().range(from, from + PAGE - 1);
    if (error) return { data: all, error };
    all = all.concat(data || []);
    if (!data || data.length < PAGE) return { data: all, error: null };
    from += PAGE;
  }
}

// Brak tabel = skrypt tablica.sql jeszcze nie uruchomiony
const tableMissing = e => !!e && (e.code === "42P01" || e.code === "PGRST205" || /does not exist|Could not find the table/i.test(e.message || ""));

// Komunikat bazy → zrozumiały tekst
function errorText(e, what = "wpisu") {
  const m = `${e?.message || ""} ${e?.details || ""}`;
  if (/posts_not_empty/.test(m)) return "Wpis jest pusty";
  if (/posts_body_check/.test(m)) return "Wpis jest za długi (maks. 1000 znaków)";
  if (/posts_link_check/.test(m)) return "Link musi zaczynać się od https://";
  if (/post_comments_body_check/.test(m)) return "Komentarz jest pusty albo za długi (maks. 500 znaków)";
  if (/row-level security/i.test(m)) return "Brak uprawnień";
  return `Nie udało się zapisać ${what}`;
}

export function useBoard(user, notify = () => {}) {
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [ready, setReady] = useState(false);
  const [missing, setMissing] = useState(false);

  const load = useCallback(async () => {
    const [p, c] = await Promise.all([
      supabase.from("posts").select("*").order("created_at", { ascending: false }).limit(POST_LIMIT),
      fetchAll(() => supabase.from("post_comments").select("*").order("created_at").order("id")),
    ]);
    if (tableMissing(p.error) || tableMissing(c.error)) { setMissing(true); setReady(true); return; }
    if (!p.error) setPosts(p.data || []);
    if (!c.error) setComments(c.data || []);
    setMissing(false);
    setReady(true);
  }, []);

  useEffect(() => { load(); }, [load]);

  // Nowe wpisy i komentarze innych graczy na żywo (po każdej zmianie pobieramy tablicę od nowa — jest mała)
  useEffect(() => {
    let t;
    const kick = () => { clearTimeout(t); t = setTimeout(load, 400); };
    const ch = supabase.channel("board-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "posts" }, kick)
      .on("postgres_changes", { event: "*", schema: "public", table: "post_comments" }, kick)
      .subscribe();
    return () => { clearTimeout(t); supabase.removeChannel(ch); };
  }, [load]);

  // Treść wpisu z X: podgląd w formularzu (nic nie zapisuje)
  const previewX = useCallback(async url => {
    const { data, error } = await supabase.functions.invoke("x-post", { body: { url } });
    if (error || !data) return { ok: false, message: "Nie udało się pobrać treści — wpis pokaże się jako link" };
    return data;
  }, []);

  const addPost = async ({ body, link, pinned }) => {
    const row = { user_id: user.id, body: (body || "").trim(), link: (link || "").trim() || null, ...(pinned ? { pinned: true } : {}) };
    const { data, error } = await supabase.from("posts").insert(row).select().single();
    if (error) { notify(`⚠️ ${errorText(error)}`); return null; }
    setPosts(prev => [data, ...prev.filter(p => p.id !== data.id)]);
    notify("Wpis dodany");
    // Wpis z X: serwer pobiera i zapisuje jego treść (gdy się nie uda, zostaje karta z linkiem)
    if (data.link && X_STATUS_RE.test(data.link)) {
      const { data: res } = await supabase.functions.invoke("x-post", { body: { post_id: data.id } });
      if (res?.ok && res.embed) setPosts(prev => prev.map(p => (p.id === data.id ? { ...p, embed: res.embed } : p)));
    }
    return data;
  };

  const deletePost = async id => {
    const { data, error } = await supabase.from("posts").delete().eq("id", id).select();
    if (error || !data?.length) { notify("⚠️ Nie możesz usunąć tego wpisu"); return false; }
    setPosts(prev => prev.filter(p => p.id !== id));
    setComments(prev => prev.filter(c => c.post_id !== id));
    notify("Wpis usunięty");
    return true;
  };

  const togglePin = async post => {
    const { data, error } = await supabase.from("posts").update({ pinned: !post.pinned }).eq("id", post.id).select().single();
    if (error || !data) { notify("⚠️ Przypinać może tylko admin"); return false; }
    setPosts(prev => prev.map(p => (p.id === post.id ? data : p)));
    notify(data.pinned ? "📌 Wpis przypięty" : "Wpis odpięty");
    return true;
  };

  // target = { post_id } albo { topic: "dziad:2026-11" | "round:<id>" | "poll:<id>" }
  const addComment = async (target, body) => {
    const row = { user_id: user.id, body: (body || "").trim(), ...target };
    const { data, error } = await supabase.from("post_comments").insert(row).select().single();
    if (error) { notify(`⚠️ ${errorText(error, "komentarza")}`); return false; }
    setComments(prev => (prev.some(c => c.id === data.id) ? prev : [...prev, data]));
    return true;
  };

  const deleteComment = async id => {
    const { data, error } = await supabase.from("post_comments").delete().eq("id", id).select();
    if (error || !data?.length) { notify("⚠️ Nie możesz usunąć tego komentarza"); return false; }
    setComments(prev => prev.filter(c => c.id !== id));
    return true;
  };

  return { posts, comments, ready, missing, previewX, addPost, deletePost, togglePin, addComment, deleteComment };
}
