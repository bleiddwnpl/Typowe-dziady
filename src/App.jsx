import { useState, useEffect, useMemo } from "react";
import { supabase, LEAGUE_LOGOS, buildLeaderboard, buildRoundStars, buildRankChanges, buildRankChangesSince, buildAllRoundStars, isMatchLocked, AUTH_LINK, recoveryFlag, isHiddenAccount,
  buildWrapped, wrappedYear, wrappedPopupOn, warsawNowKey } from "./lib";
import { css } from "./styles";
import { getTheme, setTheme } from "./theme";
import { ClubAvatar, TeamPicker, NavIcon, NickEditor, PasswordEditor } from "./components";
import { useAppData } from "./useAppData";
import { useChatUnread } from "./useChatUnread";
import Shoot, { introPending } from "./Shoot";
import AuthScreen, { NewPasswordScreen } from "./AuthScreen";
import ErrorBoundary from "./ErrorBoundary";
import Wrapped, { WrappedInvite } from "./Wrapped";
import HomeTab from "./tabs/HomeTab";
import MatchesTab from "./tabs/MatchesTab";
import LeaderboardTab from "./tabs/LeaderboardTab";
import ChatTab from "./tabs/ChatTab";
import RulesTab from "./tabs/RulesTab";
import StatsTab from "./tabs/StatsTab";
import CouponTab from "./tabs/CouponTab";
import AdminTab from "./tabs/AdminTab";

// Podsumowanie roku: okno pokazuje się raz (na tym urządzeniu); „Później” = jutro znowu
const wrappedStore = {
  key: (year, uid) => `td-wrapped-${year}-${uid}`,
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* tryb prywatny: okno pokaże się ponownie */ } },
};

// ── WYBÓR LIGI: herby w jednym rzędzie, wybrana liga z nazwą ──────────────────
// all = pierwsza pozycja „Wszystkie” (Tabela). missing = ile meczów bez Twojego typu.
function LeagueChips({ leagues, value, onPick, missing, all }) {
  return (
    <div className="lgc" role="tablist" aria-label="Liga">
      {all && <button role="tab" aria-selected={value === "all"} className={value === "all" ? "on" : ""} onClick={() => onPick("all")}><span className="tx">Wszystkie</span></button>}
      {leagues.map(l => {
        const on = value === l.id, n = missing?.[l.id] || 0;
        return (
          <button key={l.id} role="tab" aria-selected={on} aria-label={n ? `${l.name}, ${n} bez typu` : l.name} className={on ? "on" : ""}
            onClick={e => { onPick(l.id); e.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); }}>
            <span className="ic"><img src={LEAGUE_LOGOS[l.name]} alt="" onError={e => { e.target.style.opacity = "0.2"; }} /></span>
            {on && <span className="t">{l.name}</span>}
            {n > 0 && <span className="n">{n}</span>}
          </button>
        );
      })}
    </div>
  );
}

function ThemeRow() {
  const [t, setT] = useState(getTheme);
  const pick = v => { setTheme(v); setT(v); };
  return (
    <div className="look-row">Wygląd
      <div className="sg" role="group" aria-label="Wygląd">
        {[["auto", "Auto"], ["light", "Jasny"], ["dark", "Ciemny"]].map(([v, l]) => <button key={v} className={t === v ? "on" : ""} aria-pressed={t === v} onClick={() => pick(v)}>{l}</button>)}
      </div>
    </div>
  );
}

const TITLES = { matches: "Mecze", leaderboard: "Tabela", coupons: "Kupony", chat: "Czat", more: "Ty" };
const VIEW_TITLES = { stats: "Statystyki", rules: "Regulamin", nick: "Twój nick", password: "Zmiana hasła", admin: "Panel admina" };

function Splash({ label }) {
  return (
    <>
      <style>{css}</style>
      <div className="boot">
        <div className="boot-logo">⚽</div>
        {label && <div className="boot-label">{label}</div>}
      </div>
    </>
  );
}

// ── GŁÓWNA APLIKACJA ──────────────────────────────────────────────────────────
function MainApp({ user, profile: initialProfile, onLogout }) {
  const [profile, setProfile] = useState(initialProfile);
  const [tab, setTab] = useState("home");   // home | matches | leaderboard | coupons | chat | more (= „Ty”, wejście z awatara)
  const [activeLeague, setActiveLeague] = useState(null);
  const [showTeamPicker, setShowTeamPicker] = useState(false);
  const [moreView, setMoreView] = useState(null); // null | "stats" | "nick" | "password" | "rules" | "admin"
  const [lbScope, setLbScope] = useState("all");   // Tabela: "all" = wszystkie ligi, "league" = wybrana liga
  const [wrapInvite, setWrapInvite] = useState(false);
  const [wrapOpen, setWrapOpen] = useState(false);
  const [shootLeague, setShootLeague] = useState(null);   // seria strzałów na cały ekran (mecze jednej ligi)
  const [intro, setIntro] = useState(introPending);       // wejście na stadion, raz na otwarcie aplikacji

  const data = useAppData(user, profile);
  const { leagues, matches, tips, tipStats, profiles, polls, pollOptions, pollVotes, loading, toast, onlineUsers, couponPicks, couponParticipants, couponOdds, actions } = data;

  useEffect(() => { if (!intro || loading) return undefined; const t = setTimeout(() => setIntro(false), 3600); return () => clearTimeout(t); }, [intro, loading]); // eslint-disable-line

  // Domyślnie pierwsza liga
  useEffect(() => {
    if (!activeLeague && leagues.length > 0) setActiveLeague(leagues[0].id);
  }, [leagues, activeLeague]);

  // Nowy gracz bez klubu → wybór klubu
  useEffect(() => {
    if (initialProfile?.favorite_team) return;
    const t = setTimeout(() => setShowTeamPicker(true), 800);
    return () => clearTimeout(t);
  }, []);

  const { upcoming, finished, leagueMatchIds } = useMemo(() => {
    const lm = matches.filter(m => m.league_id === activeLeague);
    return {
      upcoming: lm.filter(m => m.status === "upcoming"),
      finished: lm.filter(m => m.status === "finished"),
      leagueMatchIds: lm.map(m => m.id),
    };
  }, [matches, activeLeague]);

  const leaguePolls = useMemo(() => polls.filter(p => p.league_id === activeLeague), [polls, activeLeague]);
  // Gracze w rywalizacji — bez konta testowego „Admin” (zostaje na czacie, w kuponach i w panelu admina)
  const players = useMemo(() => profiles.filter(p => !isHiddenAccount(p)), [profiles]);
  const lb = useMemo(() => buildLeaderboard(players, tips, matches, leagueMatchIds), [players, tips, matches, leagueMatchIds]);
  const roundStars = useMemo(() => buildRoundStars(players, tips, finished), [players, tips, finished]);
  const rankChanges = useMemo(() => buildRankChanges(players, tips, [...upcoming, ...finished]), [players, tips, upcoming, finished]);
  // Tabela ogólna — wszystkie ligi razem (o to gra się o główne nagrody)
  const lbAll = useMemo(() => buildLeaderboard(players, tips, matches, matches.map(m => m.id)), [players, tips, matches]);
  const starsAll = useMemo(() => buildAllRoundStars(players, tips, matches, leagues), [players, tips, matches, leagues]);
  const changesAll = useMemo(() => buildRankChangesSince(players, tips, matches), [players, tips, matches]);
  // Nieprzeczytane wiadomości na czacie (plakietka na ikonie)
  const unread = useChatUnread(user.id, tab === "chat");
  const finishedAll = useMemo(() => matches.filter(m => m.status === "finished"), [matches]);

  // Dziady Wrapped: podsumowanie roku (od 15 grudnia); null, gdy gracz ma za mało typów
  const today = warsawNowKey().slice(0, 10);
  const wrapYear = wrappedYear(today);
  const wrapped = useMemo(
    () => (wrapYear ? buildWrapped({ userId: user.id, players, tips, matches, leagues, year: wrapYear }) : null),
    [wrapYear, user.id, players, tips, matches, leagues]);
  const hasWrapped = !!wrapped;
  useEffect(() => {
    if (loading || !hasWrapped || !wrappedPopupOn(today)) return undefined;
    const v = wrappedStore.get(wrappedStore.key(wrapYear, user.id));
    if (v === "seen" || v === `later:${today}`) return undefined;
    const t = setTimeout(() => setWrapInvite(true), 4200);
    return () => clearTimeout(t);
  }, [loading, hasWrapped, wrapYear, user.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const openWrapped = () => { wrappedStore.set(wrappedStore.key(wrapYear, user.id), "seen"); setWrapInvite(false); setWrapOpen(true); };
  const laterWrapped = () => { wrappedStore.set(wrappedStore.key(wrapYear, user.id), `later:${today}`); setWrapInvite(false); };
  const overall = tab === "leaderboard" && lbScope === "all";

  // Ile nadchodzących meczów bez mojego typu w każdej lidze (odświeża się co minutę razem z rozkładem typów)
  const missingByLeague = useMemo(() => {
    const mine = new Set(tips.filter(t => t.user_id === user.id).map(t => t.match_id));
    const out = {};
    matches.forEach(m => {
      if (m.status === "upcoming" && !isMatchLocked(m) && !mine.has(m.id)) out[m.league_id] = (out[m.league_id] || 0) + 1;
    });
    return out;
  }, [matches, tips, tipStats, user.id]); // eslint-disable-line

  // Najbliższy mecz bez mojego typu (prowadzi prosto do jego ligi)
  const missingTotal = Object.values(missingByLeague).reduce((a, b) => a + b, 0);
  const nextMatch = useMemo(() => {
    const mine = new Set(tips.filter(t => t.user_id === user.id).map(t => t.match_id));
    return matches.filter(m => m.status === "upcoming" && !isMatchLocked(m) && !mine.has(m.id))
      .sort((a, b) => `${a.match_date}T${a.match_time}`.localeCompare(`${b.match_date}T${b.match_time}`))[0] || null;
  }, [matches, tips, tipStats, user.id]); // eslint-disable-line

  // Moje miejsce i punkty ze wszystkich lig (namalowane na murawie na Starcie)
  const myRank = lbAll.findIndex(u => u.id === user.id) + 1;
  const me = lbAll[myRank - 1];
  const activeLg = leagues.find(l => l.id === activeLeague);
  const myTip = id => tips.find(t => t.user_id === user.id && t.match_id === id);

  const isAdmin = profile?.is_admin || (profile?.admin_leagues && activeLeague && profile.admin_leagues.includes(activeLeague));

  const saveTeam = async team => {
    if (!team) return;
    if (await actions.saveFavoriteTeam(team)) {
      setProfile(prev => ({ ...prev, favorite_team: team }));
      setShowTeamPicker(false);
    }
  };

  const tabs = [
    { key: "home", label: "Start" },
    { key: "leaderboard", label: "Tabela" },
    { key: "matches", label: "Mecze", badge: missingTotal, badgeLabel: `${missingTotal} bez typu`, ball: true },
    { key: "coupons", label: "Kupony" },
    { key: "chat", label: "Czat", badge: unread, badgeLabel: `${unread} nieprzeczytanych` },
  ];

  const openTab = key => { setTab(key); if (key !== "more") setMoreView(null); };
  // Liga, w której czeka najbliższy mecz bez typu
  const openTipping = () => { if (nextMatch) setActiveLeague(nextMatch.league_id); openTab("matches"); };

  // Każda zakładka i każdy ekran z „Ty” zaczyna się od góry
  useEffect(() => { window.scrollTo(0, 0); }, [tab, moreView]);

  const title = tab === "more" && moreView ? VIEW_TITLES[moreView] : TITLES[tab];

  if (loading) return <Splash label="Ładowanie…" />;

  return (
    <>
      <style>{css}</style>
      <div className={`app ${tab === "chat" ? "chat-mode" : ""} ${intro && tab === "home" ? "enter" : ""}`}>
        {showTeamPicker && <TeamPicker onSave={saveTeam} onSkip={() => setShowTeamPicker(false)} />}
        {wrapInvite && !showTeamPicker && wrapped && <WrappedInvite year={wrapped.year} name={wrapped.name} onOpen={openWrapped} onLater={laterWrapped} />}
        {wrapOpen && wrapped && <Wrapped data={wrapped} onClose={() => setWrapOpen(false)} />}

        {/* BELKA: tytuł ekranu, kto jest online i wejście do „Ty” (statystyki, regulamin, ustawienia) */}
        <header className={`top ${tab === "home" ? "over night" : ""}`}>
          {tab === "home"
            ? <div className="brand"><h1>Typowe Dziady</h1></div>
            : <>
                {tab === "more" && moreView && (
                  <button className="bk" onClick={() => setMoreView(null)} aria-label="Wstecz">
                    <svg width="11" height="19" viewBox="0 0 11 19" fill="none" aria-hidden="true"><path d="M9 2 2 9.5 9 17" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                )}
                <h1>{title}</h1>
              </>}
          <div className="slot" id="top-slot">
            {tab !== "chat" && onlineUsers.length > 0 && <span className="on" title={onlineUsers.map(u => u.name).join(", ")}><i />{onlineUsers.length} online</span>}
          </div>
          <button className={`me ${tab === "more" ? "on2" : ""}`} onClick={() => { setMoreView(null); setTab("more"); }} aria-label="Ty: statystyki, regulamin i ustawienia">
            <ClubAvatar favoriteTeam={profile?.favorite_team} name={profile?.name || ""} size={36} />
          </button>
        </header>

        {tab === "home" && (
          <ErrorBoundary inline>
            <Shoot home intro={intro} matches={matches} tips={tips} tipStats={tipStats} leagues={leagues} userId={user.id} onTip={actions.placeTip}
              rank={myRank} points={me?.points || 0} count={lbAll.length} onSpecial={openTipping} />
          </ErrorBoundary>
        )}
        {shootLeague && tab === "matches" && (
          <Shoot matches={matches.filter(m => m.league_id === shootLeague)} tips={tips} tipStats={tipStats} leagues={leagues} userId={user.id} onTip={actions.placeTip}
            onSpecial={() => setShootLeague(null)} onClose={() => setShootLeague(null)} />
        )}

        {/* ZAKŁADKI — błąd w jednej zakładce nie wyłącza reszty aplikacji */}
        <div className={`ct ${tab === "home" ? "sheet-up" : ""}`}>
          <ErrorBoundary inline key={`${tab}-${moreView}-${activeLeague}`}>
          {tab === "home" && (
            <>
              <HomeTab user={user} profile={profile} profiles={profiles} notify={actions.notify} />
            </>
          )}
          {(tab === "matches" || (tab === "more" && moreView === "admin")) && (
            <LeagueChips leagues={leagues} value={activeLeague} onPick={setActiveLeague} missing={tab === "matches" ? missingByLeague : null} />
          )}
          {tab === "leaderboard" && (
            <LeagueChips leagues={leagues} all value={overall ? "all" : activeLeague}
              onPick={v => { if (v === "all") setLbScope("all"); else { setActiveLeague(v); setLbScope("league"); } }} />
          )}
          {tab === "matches" && (
            <MatchesTab activeLg={activeLg} leaguePolls={leaguePolls} pollOptions={pollOptions} pollVotes={pollVotes}
              userId={user.id} onVote={actions.castVote} upcoming={upcoming} finished={finished}
              tips={tips} tipStats={tipStats} profiles={players} myTip={myTip} onTip={actions.placeTip} onShoot={() => setShootLeague(activeLeague)} onJoker={actions.setJoker}
              onLocked={actions.refreshMatchTips} missingCount={missingByLeague[activeLeague] || 0} allMatches={matches} />
          )}
          {tab === "leaderboard" && (
            <LeaderboardTab scope={lbScope} activeLg={activeLg} userId={user.id} tips={tips}
              {...(overall
                ? { lb: lbAll, roundStars: starsAll, rankChanges: changesAll, finished: finishedAll }
                : { lb, roundStars, rankChanges, finished })} />
          )}
          {tab === "coupons" && (
            <CouponTab matches={matches} leagues={leagues} profiles={profiles} couponPicks={couponPicks}
              couponParticipants={couponParticipants} couponOdds={couponOdds} userId={user.id} onToggle={actions.toggleCouponPick} onReload={actions.reloadCoupon} />
          )}
          {tab === "chat" && <ChatTab user={user} profile={profile} profiles={profiles} onlineUsers={onlineUsers} />}
          {tab === "more" && !moreView && (
            <>
              <div className="pf">
                <ClubAvatar favoriteTeam={profile?.favorite_team} name={profile?.name || ""} size={56} />
                <div><b>{profile?.name}</b><span>{profile?.favorite_team || "Bez klubu"}</span></div>
              </div>
              <div className="more-menu">
                {wrapped && <button className="wr-menu" onClick={openWrapped}>Twój rok {wrapped.year} <span>Wrapped ›</span></button>}
                <button onClick={() => setMoreView("stats")}>Statystyki <span>›</span></button>
                <button onClick={() => setMoreView("rules")}>Regulamin i nagrody <span>›</span></button>
                {isAdmin && <button onClick={() => setMoreView("admin")}>Panel admina <span>{activeLg?.name} ›</span></button>}
              </div>
              <div className="more-menu">
                <button onClick={() => setShowTeamPicker(true)}>Ulubiony klub <span>{profile?.favorite_team || "wybierz"} ›</span></button>
                <button onClick={() => setMoreView("nick")}>Twój nick <span>{profile?.name} ›</span></button>
                <button onClick={() => setMoreView("password")}>Zmiana hasła <span>›</span></button>
                <ThemeRow />
              </div>
              <div className="more-menu"><button className="danger" onClick={onLogout}>Wyloguj</button></div>
            </>
          )}
          {tab === "more" && moreView === "stats" && <StatsTab profiles={players} tips={tips} matches={matches} leagues={leagues} userId={user.id} />}
          {tab === "more" && moreView === "nick" && (
            <NickEditor profile={profile} profiles={profiles} onSave={async name => {
              const saved = await actions.changeNick(name);
              if (saved) { setProfile(prev => ({ ...prev, name: saved.name, name_changed_at: saved.name_changed_at })); setMoreView(null); }
            }} />
          )}
          {tab === "more" && moreView === "password" && <PasswordEditor email={user.email} />}
          {tab === "more" && moreView === "rules" && <RulesTab profiles={players} tips={tips} matches={matches} leagues={leagues} userId={user.id} couponPicks={couponPicks} couponOdds={couponOdds} />}
          {tab === "more" && moreView === "admin" && isAdmin && (
            <AdminTab activeLeague={activeLeague} activeLg={activeLg} leagues={leagues} upcoming={upcoming} finished={finished}
              leaguePolls={leaguePolls} pollVotes={pollVotes} profiles={profiles} tipStats={tipStats} actions={actions} canSync={!!profile?.is_admin} />
          )}
          </ErrorBoundary>
        </div>

        {/* NAWIGACJA */}
        <nav className="nav">
          {tabs.map(t => (
            <button key={t.key} className={`${tab === t.key ? "on" : ""} ${t.ball ? "ball" : ""}`} aria-current={tab === t.key ? "page" : undefined} onClick={() => openTab(t.key)}>
              <span className="ic">{t.ball ? null : <NavIcon name={t.key} />}</span>{t.label}
              {t.badge > 0 && <span className="nb" aria-label={t.badgeLabel}>{t.badge > 9 ? "9+" : t.badge}</span>}
            </button>
          ))}
        </nav>

        {toast && <div className="toast">{toast}</div>}
      </div>
    </>
  );
}

// ── LOGOWANIE / SESJA ─────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [checking, setChecking] = useState(true);
  // Wejście z linku „Nie pamiętam hasła”: najpierw ekran nowego hasła, potem aplikacja
  const [recovery, setRecovery] = useState(() => AUTH_LINK.recovery || recoveryFlag.get());

  const loadProfile = async u => {
    const { data } = await supabase.from("profiles").select("*").eq("id", u.id).single();
    setProfile(data); setUser(u); setChecking(false);
  };

  const endRecovery = () => { recoveryFlag.clear(); setRecovery(false); };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) loadProfile(session.user);
      else { endRecovery(); setChecking(false); }
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") { recoveryFlag.set(); setRecovery(true); if (session?.user) loadProfile(session.user); }
      if (event === "SIGNED_IN" && session?.user) loadProfile(session.user);
      if (event === "SIGNED_OUT") { endRecovery(); setUser(null); setProfile(null); setChecking(false); }
    });
    return () => subscription.unsubscribe();
  }, []);

  if (checking) return <Splash />;

  return (
    <ErrorBoundary>
      {user && recovery
        ? <NewPasswordScreen email={user.email} onDone={endRecovery} />
        : user
          ? <MainApp user={user} profile={profile} onLogout={() => supabase.auth.signOut()} />
          : <AuthScreen onAuth={u => { endRecovery(); loadProfile(u); }} linkError={AUTH_LINK.error} />}
    </ErrorBoundary>
  );
}
