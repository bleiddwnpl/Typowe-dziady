import { useState, useEffect, useMemo } from "react";
import { supabase, LEAGUE_LOGOS, buildLeaderboard, buildRoundStars, buildRankChanges, buildRankChangesSince, buildAllRoundStars, isMatchLocked, AUTH_LINK, recoveryFlag, isHiddenAccount,
  buildWrapped, wrappedYear, wrappedPopupOn, warsawNowKey } from "./lib";
import { css } from "./styles";
import { ClubAvatar, TeamPicker, NavIcon, PitchMark, NickEditor, PasswordEditor } from "./components";
import { useAppData } from "./useAppData";
import { useChatUnread } from "./useChatUnread";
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
  const [tab, setTab] = useState("home");   // "home" = Start; "matches" = typowanie wybranej ligi (wejście z ikony ligi)
  const [activeLeague, setActiveLeague] = useState(null);
  const [showTeamPicker, setShowTeamPicker] = useState(false);
  const [moreView, setMoreView] = useState(null); // null | "stats" | "nick" | "password" | "rules" | "admin"
  const [lbScope, setLbScope] = useState("all");   // Tabela: "all" = wszystkie ligi, "league" = wybrana liga
  const [wrapInvite, setWrapInvite] = useState(false);
  const [wrapOpen, setWrapOpen] = useState(false);

  const data = useAppData(user, profile);
  const { leagues, matches, tips, tipStats, profiles, polls, pollOptions, pollVotes, loading, toast, onlineUsers, couponPicks, couponParticipants, couponOdds, actions } = data;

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
    const t = setTimeout(() => setWrapInvite(true), 1200);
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

  // Kafelki w nagłówku pokazują to samo, co tabela pod nimi (ogólna albo ligi)
  const statLb = overall || tab === "home" ? lbAll : lb;
  const me = statLb.find(u => u.id === user.id);
  const myRank = statLb.findIndex(u => u.id === user.id) + 1;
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
    { key: "coupons", label: "Kupony" },
    { key: "chat", label: "Czat" },
    { key: "more", label: "Więcej" },
  ];

  const openTab = key => { setTab(key); if (key !== "more") setMoreView(null); };
  // Ikona ligi albo kafelek na Starcie → typowanie tej ligi
  const openLeague = id => { setActiveLeague(id); setTab("matches"); setMoreView(null); };

  // Każda zakładka i każdy ekran z „Więcej” zaczyna się od góry
  useEffect(() => { window.scrollTo(0, 0); }, [tab, moreView]);

  // Pasek lig: Start (wejście do typowania), mecze ligi, Tabela i Panel admina
  const showLeagues = tab === "home" || tab === "matches" || tab === "leaderboard" || (tab === "more" && moreView === "admin");
  // Punkty, pozycja i trafienia: na Starcie ze wszystkich lig, przy meczach i w Tabeli jak w wybranej tabeli
  const showStats = tab === "home" || tab === "matches" || tab === "leaderboard";

  if (loading) return <Splash label="ŁADOWANIE" />;

  return (
    <>
      <style>{css}</style>
      <div className={`app ${showLeagues ? "" : "no-leagues"} ${showStats ? "" : "no-stats"} ${tab === "chat" ? "chat-mode" : ""}`}>
        {showTeamPicker && <TeamPicker onSave={saveTeam} onSkip={() => setShowTeamPicker(false)} />}
        {wrapInvite && !showTeamPicker && wrapped && <WrappedInvite year={wrapped.year} name={wrapped.name} onOpen={openWrapped} onLater={laterWrapped} />}
        {wrapOpen && wrapped && <Wrapped data={wrapped} onClose={() => setWrapOpen(false)} />}

        {/* NAGŁÓWEK */}
        <div className="hdr">
          <div className="hdr-photo" /><div className="hdr-ov" />
          <div className="hdr-ct">
            <div className="hdr-top">
              <div className="brand">
                <PitchMark />
                <div className="logo">TYPOWE <span>DZIADY</span></div>
              </div>
              <button className="mepill" onClick={() => setShowTeamPicker(true)} title={onlineUsers.map(u => u.name).join(", ")}>
                <ClubAvatar favoriteTeam={profile?.favorite_team} name={profile?.name || ""} size={28} />
                <span className="n">{profile?.name || "Ty"}</span>
                {onlineUsers.length > 0 && <span className="o"><i />{onlineUsers.length}<span className="w">&nbsp;online</span></span>}
              </button>
            </div>

            {showLeagues && (
              <div className="league-tabs">
                {leagues.map(l => (
                  <button key={l.id} className={`league-tab ${activeLeague === l.id && !overall && tab !== "home" ? "active" : ""}`}
                    onClick={() => { if (tab === "home") return openLeague(l.id); setActiveLeague(l.id); if (tab === "leaderboard") setLbScope("league"); }} title={l.name}>
                    <img src={LEAGUE_LOGOS[l.name]} alt={l.name} onError={e => { e.target.style.opacity = "0.2"; }} />
                    {missingByLeague[l.id] > 0 && <div className="lbadge">{missingByLeague[l.id]}</div>}
                    <div className="ldot" />
                  </button>
                ))}
              </div>
            )}

            {showStats && (
              <div className="stats">
                {[
                  { label: "Punkty", value: (me?.points || 0).toFixed(2), b: true },
                  { label: "Pozycja", value: myRank > 0 ? `#${myRank}` : "–" },
                  { label: "Trafione", value: me?.correct || 0 },
                ].map(s => (
                  <div key={s.label} className="sbox">
                    <div className="slbl">{s.label}</div>
                    <div className={`sval ${s.b ? "b" : ""}`}>{s.value}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ZAKŁADKI — błąd w jednej zakładce nie wyłącza reszty aplikacji */}
        <div className="ct">
          <ErrorBoundary inline key={`${tab}-${moreView}-${activeLeague}`}>
          {tab === "home" && (
            <HomeTab user={user} profile={profile} profiles={profiles} notify={actions.notify} />
          )}
          {tab === "matches" && (
            <div className="lg-back">
              <button className="hm-back" onClick={() => openTab("home")}>‹ Start</button>
              <span>{activeLg?.name}</span>
            </div>
          )}
          {tab === "matches" && (
            <MatchesTab activeLg={activeLg} leaguePolls={leaguePolls} pollOptions={pollOptions} pollVotes={pollVotes}
              userId={user.id} onVote={actions.castVote} upcoming={upcoming} finished={finished}
              tips={tips} tipStats={tipStats} profiles={players} myTip={myTip} onTip={actions.placeTip} onJoker={actions.setJoker}
              onLocked={actions.refreshMatchTips} missingCount={missingByLeague[activeLeague] || 0} allMatches={matches} />
          )}
          {tab === "leaderboard" && (
            <LeaderboardTab scope={lbScope} onScope={setLbScope} activeLg={activeLg} userId={user.id} tips={tips}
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
              <div className="sh">Więcej</div>
              <div className="more-menu">
                {wrapped && <button className="wr-menu" onClick={openWrapped}>🎁 Twój rok {wrapped.year} <span>Wrapped ›</span></button>}
                <button onClick={() => setMoreView("stats")}>Statystyki <span>›</span></button>
                <button onClick={() => setMoreView("rules")}>Regulamin i nagrody <span>›</span></button>
                {isAdmin && <button onClick={() => setMoreView("admin")}>Panel admina <span>{activeLg?.name} ›</span></button>}
                <button onClick={() => setShowTeamPicker(true)}>Ulubiony klub <span>{profile?.favorite_team || "wybierz"} ›</span></button>
                <button onClick={() => setMoreView("nick")}>Twój nick <span>{profile?.name} ›</span></button>
                <button onClick={() => setMoreView("password")}>Zmiana hasła <span>›</span></button>
                <button className="danger" onClick={onLogout}>Wyloguj</button>
              </div>
            </>
          )}
          {tab === "more" && moreView && <button className="more-back" onClick={() => setMoreView(null)}>‹ Więcej</button>}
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
        <nav className="fnav">
          {tabs.map(t => (
            <button key={t.key} className={`fni ${tab === t.key || (t.key === "home" && tab === "matches") ? "on" : ""}`} onClick={() => openTab(t.key)} aria-label={t.label}>
              <NavIcon name={t.key} />
              <span className="l">{t.label}</span>
              {t.key === "chat" && unread > 0 && <span className="nav-badge" aria-label={`${unread} nieprzeczytanych`}>{unread > 9 ? "9+" : unread}</span>}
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
