import { useState, useEffect, useRef, useCallback } from "react";
import { supabase, PICK_LABELS, TEAM_LOGOS, isMatchLocked, scorePick, SPECIAL_EXACT_MULT, hasPred, jokerWeekend, jokerWin, jokerLoss } from "./lib";

// Supabase zwraca maks. 1000 wierszy naraz — rosnące tabele pobieramy stronami.
// `query` musi mieć stałą kolejność (order), inaczej strony mogłyby się na siebie nakładać.
const PAGE = 1000;
async function fetchAll(query) {
  let all = [], from = 0;
  while (true) {
    const { data, error } = await query().range(from, from + PAGE - 1);
    if (error || !data) break;
    all = all.concat(data);
    if (data.length < PAGE) break;
    from += PAGE;
  }
  return all;
}

// Cały stan danych aplikacji: ładowanie, zapisy do bazy i aktualizacje na żywo.
// Zakładki tylko wyświetlają dane i wołają akcje stąd.
export function useAppData(user, profile) {
  const [leagues, setLeagues] = useState([]);
  const [matches, setMatches] = useState([]);
  const [tips, setTips] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [polls, setPolls] = useState([]);
  const [pollOptions, setPollOptions] = useState([]);
  const [pollVotes, setPollVotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [tipStats, setTipStats] = useState({}); // { match_id: { home, draw, away, tipped: [user_id] } }
  const [couponPicks, setCouponPicks] = useState([]);              // typy kuponowe widoczne dla mnie
  const [couponParticipants, setCouponParticipants] = useState([]); // [{ weekend, user_id, picks }] przed terminem
  const [couponOdds, setCouponOdds] = useState({});                  // kursy kuponu zamrożone w piątek o 12:00

  // Aktualne mecze dla subskrypcji realtime (bez ponownego łączenia przy każdej zmianie)
  const matchesRef = useRef([]);
  matchesRef.current = matches;

  const toastTimer = useRef(null);
  const showToast = useCallback(msg => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2500);
  }, []);

  // ── ŁADOWANIE ───────────────────────────────────────────────────────────────
  // Rozkład typów przed meczem: tylko liczby i kto typował — bez zdradzania wyborów
  const loadStats = useCallback(async () => {
    const { data, error } = await supabase.rpc("match_tip_stats");
    if (error || !data) return;
    const map = {};
    data.forEach(r => { map[r.match_id] = { home: r.home_count, draw: r.draw_count, away: r.away_count, tipped: r.tipped_user_ids || [] }; });
    setTipStats(map);
  }, []);

  // Po rozpoczęciu meczu baza odsłania typy — dociągamy je dla tego meczu
  const refreshMatchTips = useCallback(async matchId => {
    const { data } = await supabase.from("tips").select("*").eq("match_id", matchId);
    if (!data) return;
    setTips(prev => [...prev.filter(t => t.match_id !== matchId), ...data]);
  }, []);

  // Strefa kuponów: własne typy zawsze, cudze dopiero po piątku 12:00 (pilnuje baza).
  // Przed terminem widać tylko, kto już dorzucił typy i ile.
  const loadCoupon = useCallback(async () => {
    const [cp, { data: part }, co] = await Promise.all([
      fetchAll(() => supabase.from("coupon_picks").select("*").order("id")),
      supabase.rpc("coupon_participants"),
      fetchAll(() => supabase.from("coupon_odds").select("*").order("match_id")),
    ]);
    setCouponPicks(cp || []);
    setCouponParticipants(part || []);
    setCouponOdds(Object.fromEntries((co || []).map(o => [o.match_id, o])));
  }, []);

  const load = useCallback(async () => {
    // Mecze i typy przekroczą w sezonie 1000 wierszy — pobieramy je stronami
    const [{ data: lg }, m, { data: p }, { data: pl }, { data: po }, { data: pv }, allTips] = await Promise.all([
      supabase.from("leagues").select("*").order("name"),
      fetchAll(() => supabase.from("matches").select("*").order("match_date").order("match_time").order("id")),
      supabase.from("profiles").select("*"),
      supabase.from("polls").select("*").order("created_at", { ascending: false }),
      supabase.from("poll_options").select("*"),
      supabase.from("poll_votes").select("*"),
      fetchAll(() => supabase.from("tips").select("*").order("id")),
    ]);
    setLeagues(lg || []);
    setMatches(m);
    setTips(allTips);
    setProfiles(p || []);
    setPolls(pl || []);
    setPollOptions(po || []);
    setPollVotes(pv || []);
    await Promise.all([loadStats(), loadCoupon()]);
    setLoading(false);
  }, [loadStats, loadCoupon]);

  useEffect(() => { load(); }, [load]);

  // Rozkład typów na żywo: po każdym typie gracz wysyła wszystkim sygnał „zmiana” (bez treści typu),
  // a każdy telefon pobiera wtedy świeże liczby z bazy
  const statsChannelRef = useRef(null);
  useEffect(() => {
    const ch = supabase.channel("tip-stats")
      .on("broadcast", { event: "changed" }, () => { loadStats(); })
      .on("broadcast", { event: "coupon" }, () => { loadCoupon(); })
      .subscribe();
    statsChannelRef.current = ch;
    const i = setInterval(loadStats, 60000); // zapas, gdyby jakiś sygnał nie dotarł
    return () => { clearInterval(i); supabase.removeChannel(ch); statsChannelRef.current = null; };
  }, [loadStats, loadCoupon]);

  // ── REALTIME: typy innych graczy ────────────────────────────────────────────
  useEffect(() => {
    const ch = supabase.channel("tips-realtime")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "tips" }, ({ new: t }) => {
        setTips(prev => prev.some(x => x.id === t.id) ? prev : [...prev, t]);
      })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "tips" }, ({ new: t }) => {
        // Po wpisaniu wyniku przychodzą też typy innych graczy, których jeszcze nie mamy
        setTips(prev => prev.some(x => x.id === t.id) ? prev.map(x => x.id === t.id ? t : x) : [...prev, t]);
      })
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "tips" }, ({ old }) => {
        // Cofnięty typ (np. na drugim telefonie tego samego gracza)
        if (old?.id) setTips(prev => prev.filter(x => x.id !== old.id));
      })
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, []);

  // ── REALTIME: wyniki meczów ─────────────────────────────────────────────────
  useEffect(() => {
    const ch = supabase.channel("matches-realtime")
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "matches" }, ({ new: m }) => {
        const before = matchesRef.current.find(x => x.id === m.id);
        setMatches(prev => prev.map(x => x.id === m.id ? m : x));
        if (m.status === "finished" && before?.status !== "finished") {
          showToast(m.score_home != null
            ? `⚽ Wynik: ${m.home} ${m.score_home}:${m.score_away} ${m.away}`
            : `⚽ Wynik: ${m.home} ${PICK_LABELS[m.result]} ${m.away}`);
        }
      })
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [showToast]);

  // ── REALTIME: kto jest online ───────────────────────────────────────────────
  // Online = aplikacja otwarta na ekranie. Schowana w tle (inna karta, inna aplikacja, zgaszony ekran)
  // przestaje się liczyć od razu, a nie dopiero po zerwaniu połączenia.
  useEffect(() => {
    const ch = supabase.channel("presence-online", { config: { presence: { key: user.id } } });
    const me = { user_id: user.id, name: profile?.name || "Gracz" };
    let joined = false, shown = null;
    const update = () => {
      if (!joined) return;
      const visible = document.visibilityState === "visible";
      if (visible === shown) return;
      shown = visible;
      (visible ? ch.track({ ...me, online_at: new Date().toISOString() }) : ch.untrack()).catch(() => { shown = null; });
    };
    const leave = () => { if (joined) { shown = false; ch.untrack().catch(() => {}); } };
    ch.on("presence", { event: "sync" }, () => {
      const seen = new Set();
      setOnlineUsers(Object.values(ch.presenceState()).map(arr => arr[0])
        .filter(u => u?.user_id && !seen.has(u.user_id) && seen.add(u.user_id)));
    });
    ch.subscribe(status => {
      if (status === "SUBSCRIBED") { joined = true; shown = null; update(); }   // także po ponownym połączeniu
      else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") joined = false;
    });
    document.addEventListener("visibilitychange", update);
    window.addEventListener("pagehide", leave);
    window.addEventListener("pageshow", update);
    return () => {
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pagehide", leave);
      window.removeEventListener("pageshow", update);
      supabase.removeChannel(ch);
    };
  }, [user.id, profile?.name]);

  // ── AKCJE GRACZA ────────────────────────────────────────────────────────────
  const saveFavoriteTeam = async team => {
    const { error } = await supabase.from("profiles").update({ favorite_team: team }).eq("id", user.id);
    if (error) { showToast("⚠️ Błąd zapisu klubu"); return false; }
    showToast(`Kibicujesz: ${team}!`);
    await load();
    return true;
  };

  // Ponowne dotknięcie wybranego kursu cofa typ (tylko przed meczem; bazę pilnuje polityka tips_delete_own_before_kickoff)
  const removeTip = async matchId => {
    const { data, error } = await supabase.from("tips").delete()
      .eq("user_id", user.id).eq("match_id", matchId).select();
    if (error || !data?.length) { showToast("⚠️ Nie udało się cofnąć typu"); return false; }
    setTips(prev => prev.filter(t => !(t.user_id === user.id && t.match_id === matchId)));
    showToast(data[0]?.joker ? "Typ cofnięty · joker wrócił do ręki" : "Typ cofnięty");
    loadStats();
    statsChannelRef.current?.send({ type: "broadcast", event: "changed", payload: {} });
    return true;
  };

  // pred = { home, away } — dokładny wynik w meczu specjalnym (1/X/2 wynika z niego). quiet = bez dymka (strzał pokazuje wynik na boisku)
  const placeTip = async (matchId, pick, pred = null, quiet = false) => {
    const match = matches.find(m => m.id === matchId);
    if (!match || isMatchLocked(match)) { showToast("⛔ Typowanie zamknięte"); return false; }
    const mine = tips.find(t => t.user_id === user.id && t.match_id === matchId);
    if (!pred && mine && mine.pick === pick && !hasPred(mine)) return removeTip(matchId);
    if (pred) pick = scorePick(pred.home, pred.away);
    const row = { user_id: user.id, match_id: matchId, pick, points: 0, ...(pred ? { pred_home: pred.home, pred_away: pred.away } : {}) };
    const { data, error } = await supabase.from("tips")
      .upsert(row, { onConflict: "user_id,match_id" })
      .select().single();
    if (error) { showToast(error.message?.includes("zamknięte") ? "⛔ Typowanie zamknięte" : "⚠️ Błąd zapisu typu"); return false; }
    setTips(prev => {
      const idx = prev.findIndex(t => t.user_id === user.id && t.match_id === matchId);
      if (idx >= 0) { const u = [...prev]; u[idx] = data; return u; }
      return [...prev, data];
    });
    const odds = parseFloat(match[`odds_${pick}`]);
    if (!quiet) showToast(pred
      ? `Typ: ${pred.home}:${pred.away} · dokładny wynik +${(odds * SPECIAL_EXACT_MULT).toFixed(2)} pkt`
      : data.joker
        ? `Typ: ${PICK_LABELS[pick]} z jokerem · +${jokerWin(match, pick).toFixed(2)} albo −${jokerLoss(match, pick).toFixed(2)} pkt`
        : `Typ: ${PICK_LABELS[pick]} · +${odds.toFixed(2)} pkt`);
    loadStats();
    statsChannelRef.current?.send({ type: "broadcast", event: "changed", payload: {} });
    return true;
  };

  // Joker: zagranie (on = true; przenosi go z innego meczu tego weekendu) albo zdjęcie (on = false).
  // Zasady sprawdza baza (funkcja set_joker) — komunikat błędu pochodzi stamtąd.
  const setJoker = async (matchId, on) => {
    const match = matches.find(m => m.id === matchId);
    if (!match || isMatchLocked(match)) { showToast("⛔ Mecz już się zaczął"); return false; }
    const { error } = await supabase.rpc("set_joker", { p_match_id: matchId, p_on: on });
    if (error) { showToast(`⚠️ ${error.message || "Nie udało się zagrać jokera"}`); return false; }
    const wk = jokerWeekend(match);
    setTips(prev => prev.map(t => {
      if (t.user_id !== user.id) return t;
      if (t.match_id === matchId) return { ...t, joker: on };
      if (on && t.joker && jokerWeekend(matches.find(m => m.id === t.match_id)) === wk) return { ...t, joker: false };
      return t;
    }));
    const mine = tips.find(t => t.user_id === user.id && t.match_id === matchId);
    showToast(on && mine
      ? `🃏 Joker zagrany · +${jokerWin(match, mine.pick).toFixed(2)} albo −${jokerLoss(match, mine.pick).toFixed(2)} pkt`
      : "Joker zdjęty");
    return true;
  };

  const castVote = async (pollId, optionId) => {
    const { data, error } = await supabase.from("poll_votes")
      .insert({ poll_id: pollId, option_id: optionId, user_id: user.id })
      .select().single();
    if (error) { showToast("⚠️ Błąd zapisu głosu"); return; }
    setPollVotes(prev => [...prev, data]);
    showToast("🗳️ Głos oddany!");
  };

  // Dodanie, zmiana albo usunięcie typu kuponowego (ten sam kurs drugi raz = usuń).
  // Limit, termin i dozwolone mecze sprawdza też baza — komunikat błędu pochodzi stamtąd.
  const toggleCouponPick = async (match, pick, weekend, maxPicks) => {
    const mine = couponPicks.find(p => p.user_id === user.id && p.match_id === match.id);
    let error;
    if (mine && mine.pick === pick) {
      ({ error } = await supabase.from("coupon_picks").delete().eq("id", mine.id));
      if (!error) setCouponPicks(prev => prev.filter(p => p.id !== mine.id));
    } else if (mine) {
      let data;
      ({ data, error } = await supabase.from("coupon_picks").update({ pick }).eq("id", mine.id).select().single());
      if (!error) setCouponPicks(prev => prev.map(p => (p.id === mine.id ? data : p)));
    } else {
      const count = couponPicks.filter(p => p.user_id === user.id && p.weekend === weekend).length;
      if (count >= maxPicks) { showToast(`Masz już ${maxPicks} typów — usuń któryś, żeby dodać nowy`); return; }
      let data;
      ({ data, error } = await supabase.from("coupon_picks").insert({ user_id: user.id, match_id: match.id, pick }).select().single());
      if (!error) setCouponPicks(prev => [...prev, data]);
    }
    if (error) { showToast(`⚠️ ${error.message}`); return; }
    const { data: part } = await supabase.rpc("coupon_participants");
    setCouponParticipants(part || []);
    statsChannelRef.current?.send({ type: "broadcast", event: "coupon", payload: {} });
  };

  // Zmiana nicku — limit 7 dni, długość i unikalność sprawdza też baza
  const changeNick = async name => {
    const { data, error } = await supabase.from("profiles").update({ name }).eq("id", user.id).select().single();
    if (error) { showToast(`⚠️ ${error.message}`); return null; }
    showToast(`Nick zmieniony na „${data.name}”`);
    await load();
    return data;
  };

  // Aktualizacja kursów na żądanie (funkcja sync-odds w Supabase)
  const syncOdds = async ({ importMatches = false, mode = "odds" } = {}) => {
    const { data, error } = await supabase.functions.invoke("sync-odds", { body: { import: importMatches, mode } });
    if (error) {
      // Pokazujemy prawdziwą przyczynę zamiast ogólnego komunikatu
      const status = error.context?.status;
      let reason = "";
      try { reason = (await error.context.json())?.message || ""; } catch { /* odpowiedź bez treści JSON */ }
      const msg = status === 404 ? "funkcja sync-odds nie jest wdrożona w Supabase (sprawdź nazwę)"
        : status === 401 && !reason ? "brak uprawnień — zaloguj się ponownie"
        : reason ? reason
        : status ? `błąd serwera ${status}`
        : "funkcja nie odpowiada — nie jest wdrożona pod nazwą sync-odds albo nie uruchomiła się";
      console.error("sync-odds:", status, reason || error.message);
      showToast(`⚠️ Kursy: ${msg}`);
      return null;
    }
    if (!data?.ok) { showToast(`⏳ ${data?.message || "Aktualizacja niedostępna"}`); return data; }
    showToast(data.mode === "results"
      ? (data.saved ? `Wpisano ${data.saved} ${data.saved === 1 ? "wynik" : "wyników"} i rozliczono typy` : "Brak nowych wyników do wpisania")
      : data.imported
        ? `Dodano ${data.added} ${data.added === 1 ? "mecz" : "meczów"} weekendu · kursy: ${data.updated} zmian`
        : `Kursy: zaktualizowano ${data.updated} z ${data.matched} dopasowanych meczów`);
    await load();
    return data;
  };

  // ── AKCJE ADMINA ────────────────────────────────────────────────────────────
  const matchPayload = d => ({
    league_id: d.league_id, home: d.home, away: d.away,
    home_logo: TEAM_LOGOS[d.home] || null, away_logo: TEAM_LOGOS[d.away] || null,
    match_date: d.match_date, match_time: d.match_time, round: d.round,
    odds_home: parseFloat(d.odds_home), odds_draw: parseFloat(d.odds_draw), odds_away: parseFloat(d.odds_away),
    ...(d.odds_manual !== undefined ? { odds_manual: d.odds_manual } : {}),
    ...(d.special !== undefined ? {
      special: !!d.special,
      special_title: d.special ? d.special_title?.trim() || null : null,
      special_image: d.special ? d.special_image?.trim() || null : null,
    } : {}),
  });

  const addMatch = async d => {
    if (!d.league_id || !d.home || !d.away || !d.match_date || !d.odds_home) { showToast("Wypełnij wszystkie pola"); return false; }
    const { error } = await supabase.from("matches").insert({ ...matchPayload(d), status: "upcoming", result: null });
    if (error) { showToast("⚠️ Błąd dodawania meczu"); return false; }
    await load(); showToast("Mecz dodany!");
    return true;
  };

  const updateMatch = async (id, d) => {
    if (!d.home || !d.away || !d.match_date) { showToast("Wypełnij wszystkie pola"); return false; }
    const { error } = await supabase.from("matches").update(matchPayload(d)).eq("id", id);
    if (error) { showToast("⚠️ Błąd zapisu meczu"); return false; }
    await load(); showToast("Zaktualizowano!");
    return true;
  };

  // Wynik + punkty wszystkich graczy zapisywane w bazie naraz (funkcja save_match_result)
  // score = { home, away } — wynik bramkowy (mecz specjalny); 1/X/2 wynika wtedy z bramek
  const saveResult = async (matchId, result, score = null) => {
    const params = score
      ? { p_match_id: matchId, p_result: scorePick(score.home, score.away), p_score_home: score.home, p_score_away: score.away }
      : { p_match_id: matchId, p_result: result };
    const { error } = await supabase.rpc("save_match_result", params);
    if (error) { showToast(`⚠️ ${error.message}`); return false; }
    await load(); showToast("Wynik zapisany!");
    return true;
  };

  const addPoll = async (leagueId, question, options) => {
    if (!question.trim()) { showToast("Wpisz pytanie"); return false; }
    const valid = options.filter(o => o.trim());
    if (valid.length < 2) { showToast("Dodaj co najmniej 2 odpowiedzi"); return false; }
    const { data: poll, error } = await supabase.from("polls")
      .insert({ league_id: leagueId, question: question.trim(), status: "active", closes_at: null })
      .select().single();
    if (error) { showToast("⚠️ Błąd tworzenia ankiety"); return false; }
    for (const label of valid) {
      await supabase.from("poll_options").insert({ poll_id: poll.id, label: label.trim() });
    }
    await load(); showToast("✓ Ankieta dodana!");
    return true;
  };

  const closePoll = async pollId => {
    await supabase.from("polls").update({ status: "closed" }).eq("id", pollId);
    await load(); showToast("Ankieta zamknięta");
  };

  const deletePoll = async pollId => {
    await supabase.from("poll_votes").delete().eq("poll_id", pollId);
    await supabase.from("poll_options").delete().eq("poll_id", pollId);
    await supabase.from("polls").delete().eq("id", pollId);
    await load(); showToast("Ankieta usunięta");
  };

  return {
    leagues, matches, tips, tipStats, profiles, polls, pollOptions, pollVotes, loading, toast, onlineUsers,
    couponPicks, couponParticipants, couponOdds,
    actions: { notify: showToast, saveFavoriteTeam, placeTip, setJoker, castVote, refreshMatchTips, addMatch, updateMatch, saveResult, addPoll, closePoll, deletePoll,
      toggleCouponPick, reloadCoupon: loadCoupon, changeNick, syncOdds },
  };
}
