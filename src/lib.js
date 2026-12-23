import { createClient } from "@supabase/supabase-js";

// ── SUPABASE ──────────────────────────────────────────────────────────────────
const SUPABASE_URL = "https://lutrkrahqwumjlsatzzd.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx1dHJrcmFocXd1bWpsc2F0enpkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ1OTM5NTIsImV4cCI6MjEwMDE2OTk1Mn0.qx7b31OQXzBxiOen1I9y9szePuO8fVonQxtEJPJ51Rg";
// ── LINK Z MAILA „NIE PAMIĘTAM HASŁA” ─────────────────────────────────────────
// Adres strony trzeba odczytać, zanim Supabase go przetworzy i wyczyści.
// Znacznik w sessionStorage sprawia, że ekran nowego hasła wraca także po odświeżeniu strony.
const RECOVERY_KEY = "td-password-recovery";
export const recoveryFlag = {
  get: () => { try { return sessionStorage.getItem(RECOVERY_KEY) === "1"; } catch { return false; } },
  set: () => { try { sessionStorage.setItem(RECOVERY_KEY, "1"); } catch { /* przeglądarka blokuje pamięć */ } },
  clear: () => { try { sessionStorage.removeItem(RECOVERY_KEY); } catch { /* przeglądarka blokuje pamięć */ } },
};

function readAuthLink() {
  if (typeof window === "undefined") return { recovery: false, error: null };
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const query = new URLSearchParams(window.location.search);
  const error = hash.get("error_code") || hash.get("error") || query.get("error_code") || query.get("error");
  if (error) {
    // Wygasły albo już użyty link: czyścimy adres, żeby komunikat nie wracał po odświeżeniu
    try { window.history.replaceState(null, "", window.location.pathname); } catch { /* bez znaczenia */ }
    return { recovery: false, error };
  }
  const recovery = hash.get("type") === "recovery";
  if (recovery) recoveryFlag.set();
  return { recovery, error: null };
}
export const AUTH_LINK = readAuthLink();

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ── ZASOBY ────────────────────────────────────────────────────────────────────
export const STADIUM_URL = "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1200&auto=format&fit=crop";
const CDN = "https://pub-3bd35431294c47068cbf31a95d572166.r2.dev/logos";
const WF  = "https://cdn.prod.website-files.com/68f550992570ca0322737dc2";
const STORAGE = "https://lutrkrahqwumjlsatzzd.supabase.co/storage/v1/object/public/Legia";
const STORAGE_LALIGA = "https://lutrkrahqwumjlsatzzd.supabase.co/storage/v1/object/public/Laliga";

export const PICK_LABELS = { home: "1", draw: "X", away: "2" };
export const PICK_NAMES  = { home: "Gospodarz", draw: "Remis", away: "Gość" };

// ── LOGA LIG ──────────────────────────────────────────────────────────────────
export const LEAGUE_LOGOS = {
  "Ekstraklasa":    `${WF}/6a5df45705e50bc41db6072b_ekstraklasa-poland-logo-footylogos.webp`,
  "Premier League": `https://assets.footylogos.com/logos/premier-league-england-white-logo-footylogos.svg`,
  "La Liga":        `${CDN}/laliga-spain/laliga-spain-logo-footylogos.png`,
  "Serie A":        `${WF}/6a468a21f1682fa05497a4ed_serie-a-italy-logo-footylogos.webp`,
  "Liga Mistrzów":  `https://assets.footylogos.com/logos/uefa-champions-league-symbol-white/uefa-champions-league-symbol-white-logo-footylogos.svg`,
};

// ── LOGA KLUBÓW ───────────────────────────────────────────────────────────────
export const TEAMS_BY_LEAGUE = {
  "Ekstraklasa": {
    "Bruk-Bet Termalica Nieciecza": `${WF}/6a5df3f862117e57608389dd_bruk-bet-termalica-nieciecza-logo-footylogos.webp`,
    "Cracovia":          `${WF}/6a5df535f6d53ebf9e38f7c3_ks-cracovia-logo-footylogos.webp`,
    "GKS Katowice":      `${WF}/6a5df4ca8b206768fa155676_gks-katowice-logo-footylogos.webp`,
    "Górnik Zabrze":     `${WF}/6a5df4da05e50bc41db66cfd_gornik-zabrze-logo-footylogos.webp`,
    "Jagiellonia Białystok": `${WF}/6a5df523c149ca67381ffbe3_jagiellonia-bialystok-logo-footylogos.webp`,
    "Korona Kielce":     `${WF}/6a5df5498ba294066bcca15b_korona-kielce-logo-footylogos.webp`,
    "Lech Poznań":       `${WF}/6a5df557ae7b0d3c31b057d9_lech-poznan-logo-footylogos.webp`,
    "Lechia Gdańsk":     `${WF}/6a5df55819824fd8ee02f046_lechia-gdansk-logo-footylogos.webp`,
    "Legia Warszawa":    `${WF}/6a5df559e2fc5acdc52a9ebb_legia-warszawa-logo-footylogos.webp`,
    "Motor Lublin":      `${WF}/6a5df58a63ed6fd0dfdcd473_motor-lublin-logo-footylogos.webp`,
    "Piast Gliwice":     `${WF}/6a5df5e71dbe3179dcfad266_piast-gliwice-logo-footylogos.webp`,
    "Pogoń Szczecin":    `${WF}/6a5df5e95210fea67e706aa2_pogon-szczecin-logo-footylogos.webp`,
    "Radomiak Radom":    `${WF}/6a5df6044d55dca3a4dba667_radomiak-radom-logo-footylogos.webp`,
    "Raków Częstochowa": `${WF}/6a5df606fc56c8c9302093d7_rakow-czestochowa-logo-footylogos.webp`,
    "Stal Mielec":       `${WF}/6a5df676952b0dd6df753502_stal-mielec-logo-footylogos.webp`,
    "Widzew Łódź":       `${WF}/6a5df6c6c0a6a42dbf5a54d3_widzew-lodz-logo-footylogos.webp`,
    "Wieczysta Kraków":  `https://media.cms.ekstraklasa.org/images/originals/019f0a5d-acca-760e-85ca-6d11d8f504db.png`,
    "Wisła Kraków":      `${WF}/6a3012facb55a01041811557_wisla-krakow-footylogos.webp`,
    "Wisła Płock":       `${WF}/6a5df6c7a5db3796b344a99a_wisla-plock-logo-footylogos.webp`,
    "Zagłębie Lubin":    `${WF}/6a5df6cf891ff56ef567dc76_zaglebie-lubin-logo-footylogos.webp`,
    "Śląsk Wrocław":     `${WF}/6a5df65cf6d53ebf9e39b1c1_slask-wroclaw-logo-footylogos.png`,
    "ŁKS Łódź":         `${WF}/6a5df5501dbe3179dcfa80ed_lks-lodz-logo-footylogos.webp`,
  },
  "Premier League": {
    "AFC Bournemouth":        `${CDN}/afc-bournemouth/afc-bournemouth-logo-footylogos.png`,
    "Arsenal":                `${CDN}/arsenal/arsenal-logo-footylogos.png`,
    "Aston Villa":            `${CDN}/aston-villa/aston-villa-logo-footylogos.png`,
    "Brentford":              `${CDN}/brentford/brentford-logo-footylogos.png`,
    "Brighton & Hove Albion": `${CDN}/brighton-and-hove-albion/brighton-and-hove-albion-logo-footylogos.png`,
    "Chelsea":                `${CDN}/chelsea/chelsea-logo-footylogos.png`,
    "Coventry City":          `${CDN}/coventry-city/coventry-city-logo-footylogos.png`,
    "Crystal Palace":         `${CDN}/crystal-palace/crystal-palace-logo-footylogos.png`,
    "Everton":                `${CDN}/everton/everton-logo-footylogos.png`,
    "Fulham":                 `${CDN}/fulham/fulham-logo-footylogos.png`,
    "Hull City":              `${CDN}/hull-city/hull-city-logo-footylogos.png`,
    "Ipswich Town":           `${CDN}/ipswich-town/ipswich-town-logo-footylogos.png`,
    "Leeds United":           `${CDN}/leeds-united/leeds-united-logo-footylogos.png`,
    "Liverpool":              `${CDN}/liverpool-fc/liverpool-fc-logo-footylogos.png`,
    "Manchester City":        `${CDN}/manchester-city/manchester-city-logo-footylogos.png`,
    "Manchester United":      `${CDN}/manchester-united/manchester-united-logo-footylogos.png`,
    "Newcastle United":       `${CDN}/newcastle-united/newcastle-united-logo-footylogos.png`,
    "Nottingham Forest":      `${CDN}/nottingham-forest/nottingham-forest-logo-footylogos.png`,
    "Sunderland":             `${CDN}/sunderland/sunderland-logo-footylogos.png`,
    "Tottenham Hotspur":      `${CDN}/tottenham-hotspur/tottenham-hotspur-logo-footylogos.png`,
  },
  "La Liga": {
    "Atlético Madrid":   `${CDN}/atletico-madrid/atletico-madrid-logo-footylogos.png`,
    "Athletic Bilbao":   `${CDN}/athletic-club-bilbao/athletic-club-bilbao-logo-footylogos.png`,
    "Barcelona":         `${CDN}/fc-barcelona/fc-barcelona-logo-footylogos.png`,
    "Celta Vigo":        `${CDN}/celta-vigo/celta-vigo-logo-footylogos.png`,
    "Deportivo Alavés":  `${CDN}/deportivo-alaves/deportivo-alaves-logo-footylogos.png`,
    "Deportivo La Coruña": `${CDN}/deportivo-la-coruna/deportivo-la-coruna-logo-footylogos.png`,
    "Elche":             `${CDN}/elche-cf/elche-cf-logo-footylogos.png`,
    "Espanyol":          `${CDN}/rcd-espanyol-barcelona/rcd-espanyol-barcelona-logo-footylogos.png`,
    "Getafe":            `${CDN}/getafe-cf/getafe-cf-logo-footylogos.png`,
    "Girona":            `${CDN}/girona-fc/girona-fc-logo-footylogos.png`,
    "Levante":           `${CDN}/levante-ud/levante-ud-logo-footylogos.png`,
    "Málaga":            `${CDN}/malaga-cf/malaga-cf-logo-footylogos.png`,
    "Mallorca":          `${CDN}/rcd-mallorca/rcd-mallorca-logo-footylogos.png`,
    "Osasuna":           `${CDN}/osasuna/osasuna-logo-footylogos.png`,
    "Racing Santander":  `${WF}/6a5dfeef3bcf8f77ef7a61e7_racing-santander-logo-footylogos.webp`,
    "Rayo Vallecano":    `${CDN}/rayo-vallecano/rayo-vallecano-logo-footylogos.png`,
    "Real Betis":        `${CDN}/real-betis-balompie/real-betis-balompie-logo-footylogos.png`,
    "Real Madrid":       `${CDN}/real-madrid/real-madrid-logo-footylogos.png`,
    "Real Sociedad":     `${CDN}/real-sociedad/real-sociedad-logo-footylogos.png`,
    "Sevilla":           `${CDN}/sevilla-fc/sevilla-fc-logo-footylogos.png`,
    "Valencia":          `${CDN}/valencia-cf/valencia-cf-logo-footylogos.png`,
    "Villarreal":        `${CDN}/villarreal-cf/villarreal-cf-logo-footylogos.png`,
    "Valladolid":        `${CDN}/real-valladolid/real-valladolid-logo-footylogos.png`,
  },
  "Serie A": {
    "AC Milan":    `${WF}/6a2dabc3c4421c75c1c638d4_68f59173c54aab3bb289682d_ac-milan-footballlogos-org.webp`,
    "Atalanta":    `${WF}/6a18dc636c0dc2b32f114cb9_atalanta-footylogos.png`,
    "Bologna":     `${WF}/68f590332f7e2e5f2f5c3c77_bologna-footballlogos-org.webp`,
    "Cagliari":    `${WF}/68f58fb0f8b72e10fcca8279_cagliari-footballlogos-org.webp`,
    "Como":        `${CDN}/como-1907/como-1907-logo-footylogos.png`,
    "Empoli":      `${CDN}/empoli-fc/empoli-fc-logo-footylogos.png`,
    "Fiorentina":  `${WF}/6a2dabf259cd193f6f9a9ee8_68f58f8cf8b72e10fcca7f4e_fiorentina-footballlogos-org.webp`,
    "Frosinone":   `${CDN}/frosinone-calcio/frosinone-calcio-logo-footylogos.png`,
    "Genoa":       `${WF}/68f590871f0d9bd8bb64af24_genoa-footballlogos-org.webp`,
    "Inter Milan": `${WF}/6a2dabf8be544df394f36f0b_68f590dc82d343819638a796_inter-milan-footballlogos-org.webp`,
    "Juventus":    `${WF}/6a2dabfe3f65f5442c3327cf_68f591085f8ea61de0a1cc6a_juventus-footballlogos-org.webp`,
    "Lazio":       `${WF}/68f591295ba37a0850ada7ff_lazio-footballlogos-org.webp`,
    "Lecce":       `${WF}/68f591503b74d5a9a7f6435c_lecce-footballlogos-org.webp`,
    "Monza":       `${CDN}/ac-monza/ac-monza-logo-footylogos.png`,
    "Napoli":      `${WF}/6a2dac0f635d5e15f396735b_69fb26f9f2009903393e5eff_napoli-footylogos.webp`,
    "Parma":       `${WF}/68f591c871c3891858936f5c_parma-footballlogos-org.webp`,
    "AS Roma":     `${WF}/69f685fdf9803881d891451c_roma-footylogos.webp`,
    "Sassuolo":    `${WF}/68f5923bdfbd72754cd17a3c_sassuolo-footballlogos-org.webp`,
    "Torino":      `${WF}/68f5926167bb453c3fe7cec0_torino-footballlogos-org.webp`,
    "Udinese":     `${WF}/68f5928a0decdd9736d3a737_udinese-footballlogos-org.webp`,
    "Venezia":     `${CDN}/venezia-fc/venezia-fc-logo-footylogos.png`,
  },
  // Kluby spoza naszych lig — tylko do Ligi Mistrzów
  "Inne kluby": {
    "Bayern Monachium": `https://assets.footylogos.com/logos/bayern-munich/bayern-munich-logo-footylogos.svg`,
    "Borussia Dortmund": `https://assets.footylogos.com/logos/borussia-dortmund/borussia-dortmund-logo-footylogos.svg`,
    "Paris Saint-Germain": `https://assets.footylogos.com/previews/paris-saint-germain-psg/paris-saint-germain-psg-logo-footylogos-320.webp`,
  },
};

export const TEAM_LOGOS = Object.values(TEAMS_BY_LEAGUE).reduce((acc, t) => ({ ...acc, ...t }), {});

// Liga Mistrzów = drużyny z Premier League, La Liga, Serie A i „Inne kluby”
export const getTeamsForLeague = (lgName) => {
  if (lgName === "Liga Mistrzów") {
    return [
      ...Object.keys(TEAMS_BY_LEAGUE["Premier League"]),
      ...Object.keys(TEAMS_BY_LEAGUE["La Liga"]),
      ...Object.keys(TEAMS_BY_LEAGUE["Serie A"]),
      ...Object.keys(TEAMS_BY_LEAGUE["Inne kluby"]),
    ].sort();
  }
  return TEAMS_BY_LEAGUE[lgName] ? Object.keys(TEAMS_BY_LEAGUE[lgName]).sort() : Object.keys(TEAM_LOGOS).sort();
};

// ── WYRÓŻNIONE KLUBY (duża karta ze zdjęciem) ─────────────────────────────────
// Nowy klub = nowy wpis. Nazwa musi być identyczna jak w TEAMS_BY_LEAGUE.
export const FEATURED_TEAMS = {
  "Legia Warszawa": { photo: `${STORAGE}/L1.jpg`, color: "#00963f", colorRgb: "0,150,63",   textColor: "#4ade80", bgDark: "#0a1a10" },
  "Barcelona":      { photo: `${STORAGE}/B.jpg`,  color: "#a50044", colorRgb: "165,0,68",   textColor: "#fb7185", bgDark: "#1a0a10" },
  "Real Madrid":    { photo: `${STORAGE}/R.jpg`,  color: "#febe10", colorRgb: "254,190,16", textColor: "#fde047", bgDark: "#1a1608" },
  "Atlético Madrid": { photo: `${STORAGE_LALIGA}/Atm.jpeg`,     color: "#cb3524", colorRgb: "203,53,36",  textColor: "#f87171", bgDark: "#1a0c0a" },
  "Real Sociedad":   { photo: `${STORAGE_LALIGA}/Sociedad.jpg`, color: "#0067b1", colorRgb: "0,103,177",  textColor: "#7cc4ff", bgDark: "#08131f" },
  "Real Betis":      { photo: `${STORAGE_LALIGA}/Betis.jpg`,    color: "#00954c", colorRgb: "0,149,76",   textColor: "#5fe39a", bgDark: "#081a10" },
  "Athletic Bilbao": { photo: `${STORAGE_LALIGA}/Bilbao.jpg`,   color: "#ee2523", colorRgb: "238,37,35",  textColor: "#ff7b7b", bgDark: "#1a0b0b" },
  "Málaga":           { photo: `${STORAGE_LALIGA}/Malaga.jpg`,   color: "#0096d6", colorRgb: "0,150,214",  textColor: "#6cc8ff", bgDark: "#07141d" },
  "Valencia":         { photo: `${STORAGE_LALIGA}/Valencia.jpg`, color: "#ee7623", colorRgb: "238,118,35", textColor: "#ffb07a", bgDark: "#1a1008" },
  "Racing Santander": { photo: `${STORAGE_LALIGA}/Santander.jpg`, color: "#008d45", colorRgb: "0,141,69",  textColor: "#59d98e", bgDark: "#07180e" },
  "Elche":            { photo: `${STORAGE_LALIGA}/Elche.jpg`,    color: "#2f9e5b", colorRgb: "47,158,91",  textColor: "#8fe8b2", bgDark: "#0a1810" },
  "Levante":          { photo: `${STORAGE_LALIGA}/Levante.jpg`,  color: "#1d4f91", colorRgb: "29,79,145",  textColor: "#8db8ff", bgDark: "#07101d" },
  "Sevilla":          { photo: `${STORAGE_LALIGA}/Sevilla.jpg`,  color: "#d71920", colorRgb: "215,25,32",  textColor: "#ff8a8a", bgDark: "#1a0a0b" },
  "Espanyol":         { photo: `${STORAGE_LALIGA}/Espanyol.jpg`, color: "#007fc8", colorRgb: "0,127,200",  textColor: "#74c2ff", bgDark: "#06121d" },
  "Osasuna":             { photo: `${STORAGE_LALIGA}/Osasuna.jpg`,   color: "#c4122f", colorRgb: "196,18,47",  textColor: "#ff7a8a", bgDark: "#1a080c" },
  "Rayo Vallecano":      { photo: `${STORAGE_LALIGA}/Vallecano.jpg`, color: "#e53027", colorRgb: "229,48,39",  textColor: "#ff9a8a", bgDark: "#1a0a09" },
  "Villarreal":          { photo: `${STORAGE_LALIGA}/Vilareal.jpg`,  color: "#ffe114", colorRgb: "255,225,20", textColor: "#fff07a", bgDark: "#1a1806" },
  "Deportivo La Coruña": { photo: `${STORAGE_LALIGA}/Deportivo.jpg`, color: "#0055a4", colorRgb: "0,85,164",   textColor: "#7aaeff", bgDark: "#06101c" },
  "Deportivo Alavés":    { photo: `${STORAGE_LALIGA}/Alaves.jpg`,    color: "#1a5bab", colorRgb: "26,91,171",  textColor: "#84b3ff", bgDark: "#07111d" },
  "Celta Vigo":          { photo: `${STORAGE_LALIGA}/Celta.jpg`,     color: "#8ac3ee", colorRgb: "138,195,238", textColor: "#bfe0ff", bgDark: "#0a141c" },
  "Getafe":              { photo: `${STORAGE_LALIGA}/Getafe.jpg`,    color: "#005999", colorRgb: "0,89,153",   textColor: "#74b4ff", bgDark: "#06101b" },
};

// Klub, którego zdjęcie i barwy pokazujemy na karcie meczu.
// Gdy zdjęcie mają oba kluby: przed typowaniem gospodarz, po typie „2” goście (po „1” i „X” gospodarz).
export const getFeaturedTeam = (match, pick = null) => {
  const home = !!FEATURED_TEAMS[match.home], away = !!FEATURED_TEAMS[match.away];
  if (home && away) return pick === "away" ? match.away : match.home;
  return home ? match.home : away ? match.away : null;
};

// ── AVATARY ───────────────────────────────────────────────────────────────────
const AVATAR_COLORS = [
  "linear-gradient(135deg,#c8102e,#8b0000)",
  "linear-gradient(135deg,#ff9500,#ff6b00)",
  "linear-gradient(135deg,#007aff,#0051cc)",
  "linear-gradient(135deg,#af52de,#7a3ec2)",
  "linear-gradient(135deg,#34c759,#1a7a38)",
  "linear-gradient(135deg,#5ac8fa,#007aff)",
  "linear-gradient(135deg,#ffcc00,#ff9500)",
];

export const getAvatar = (name = "") => ({
  initials: name.slice(0, 1).toUpperCase() || "?",
  gradient: AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length],
});

// ── BLOKADA TYPOWANIA (czas Warszawy) ─────────────────────────────────────────
export const isMatchLocked = (m) => {
  const now = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Warsaw",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).format(new Date()).replace(" ", "T");
  return now >= `${m.match_date}T${m.match_time?.slice(0, 5)}`;
};

// ── RANKING ───────────────────────────────────────────────────────────────────
// Punkty, trafienia i bilans (stała stawka 100 zł) dla wskazanych meczów
export function buildLeaderboard(profiles, tips, matches, matchIds) {
  const ids = new Set(matchIds);
  const byId = new Map(matches.map(m => [m.id, m]));
  return profiles.map(p => {
    const userTips = tips.filter(t => t.user_id === p.id && ids.has(t.match_id));
    const points = userTips.reduce((s, t) => s + (t.points || 0), 0);
    const correct = userTips.filter(t => t.points > 0).length;
    const balance = userTips.reduce((s, t) => {
      const m = byId.get(t.match_id);
      if (!m || m.status !== "finished") return s;
      return t.points > 0 ? s + parseFloat(m[`odds_${m.result}`]) * 100 - 100 : s - 100;
    }, 0);
    return { ...p, points, correct, balance };
  }).sort((a, b) => b.points - a.points);
}

// Gwiazdki: najlepszy wynik w każdej zakończonej kolejce (remis = gwiazdka dla wszystkich)
export function buildRoundStars(profiles, tips, finishedMatches) {
  const stars = {};
  const rounds = [...new Set(finishedMatches.map(m => m.round))];
  rounds.forEach(round => {
    const ids = new Set(finishedMatches.filter(m => m.round === round).map(m => m.id));
    const scores = profiles.map(p => ({
      id: p.id,
      pts: tips.filter(t => t.user_id === p.id && ids.has(t.match_id)).reduce((s, t) => s + (t.points || 0), 0),
    })).filter(s => s.pts > 0);
    if (scores.length === 0) return;
    const max = Math.max(...scores.map(s => s.pts));
    scores.filter(s => s.pts === max).forEach(s => { stars[s.id] = (stars[s.id] || 0) + 1; });
  });
  return stars;
}

// ── PODSUMOWANIE KOLEJKI ──────────────────────────────────────────────────────
const kickoffKey = m => `${m.match_date}T${m.match_time?.slice(0, 5)}`;

export const pickLabel = (m, pick) =>
  pick === "draw" ? `Remis ${m.home} – ${m.away}` : `Wygrana ${pick === "home" ? m.home : m.away} (${m.home} – ${m.away})`;

// Ostatnia w pełni rozegrana kolejka ligi. Zwraca null, gdy nie ma czego pokazać
// albo gdy wystartował już pierwszy mecz kolejnej kolejki.
function latestCompletedRound(leagueMatches) {
  const byRound = {};
  leagueMatches.forEach(m => { (byRound[m.round] = byRound[m.round] || []).push(m); });
  const completed = Object.entries(byRound)
    .filter(([, ms]) => ms.every(m => m.status === "finished"))
    .map(([round, ms]) => ({ round, ms, last: ms.map(kickoffKey).sort()[ms.length - 1] }))
    .sort((a, b) => a.last.localeCompare(b.last));
  return completed[completed.length - 1] || null;
}

export function buildRoundSummary(leagueMatches, tips, profiles) {
  const latest = latestCompletedRound(leagueMatches);
  if (!latest) return null;

  const nextStarted = leagueMatches.some(m =>
    m.round !== latest.round && kickoffKey(m) > latest.last && (m.status === "finished" || isMatchLocked(m)));
  if (nextStarted) return null;

  const ids = new Set(latest.ms.map(m => m.id));
  const byId = new Map(latest.ms.map(m => [m.id, m]));
  const roundTips = tips.filter(t => ids.has(t.match_id));

  const players = profiles.map(p => {
    const mine = roundTips.filter(t => t.user_id === p.id);
    return { profile: p, tipped: mine.length, pts: mine.reduce((s, t) => s + (t.points || 0), 0), correct: mine.filter(t => t.points > 0).length };
  }).filter(x => x.tipped > 0).sort((a, b) => b.pts - a.pts || b.correct - a.correct);
  if (players.length === 0) return null;

  // Miejsca z remisami: ten sam wynik = to samo miejsce
  const ranked = players.map(x => ({ ...x, pos: 1 + players.filter(y => y.pts > x.pts).length }));

  const hitOdds = t => (t.points > 0 ? parseFloat(byId.get(t.match_id)?.[`odds_${t.pick}`]) || 0 : 0);
  const maxOdds = Math.max(0, ...roundTips.map(hitOdds));
  const bestTips = maxOdds > 0 ? roundTips.filter(t => hitOdds(t) === maxOdds) : [];
  const bestNames = [...new Set(bestTips.map(t => profiles.find(p => p.id === t.user_id)?.name).filter(Boolean))];
  const best = bestTips.length ? { odds: maxOdds, names: bestNames, detail: pickLabel(byId.get(bestTips[0].match_id), bestTips[0].pick) } : null;

  const worst = players[players.length - 1];
  const flop = players.length > 1 && worst.pts < players[0].pts ? worst : null;

  return {
    round: latest.round,
    key: Math.min(...latest.ms.map(m => Number(m.id))),   // wątek komentarzy na tablicy: round:<id>
    last: latest.last,                                    // ostatni gwizdek kolejki (czas Warszawy)
    matchCount: latest.ms.length,
    playerCount: players.length,
    top: ranked.filter(x => x.pos <= 3).slice(0, 5),
    best,
    flop,
  };
}

// ── STATYSTYKI GRACZA ─────────────────────────────────────────────────────────
// Liczą się tylko zakończone mecze. Faworyt = wynik z najniższym kursem w meczu.
// Seria: kolejne trafienia według godziny meczu; niewytypowany mecz serii nie przerywa.
export function buildPlayerStats(userId, tips, finishedMatches) {
  const byId = new Map(finishedMatches.map(m => [m.id, m]));
  const mine = tips
    .filter(t => t.user_id === userId && byId.has(t.match_id))
    .map(t => ({ t, m: byId.get(t.match_id) }))
    .sort((a, b) => kickoffKey(a.m).localeCompare(kickoffKey(b.m)));

  let correct = 0, favT = 0, favC = 0, upsT = 0, upsC = 0, run = 0, longest = 0, oddsSum = 0, best = null;
  mine.forEach(({ t, m }) => {
    const odds = { home: parseFloat(m.odds_home), draw: parseFloat(m.odds_draw), away: parseFloat(m.odds_away) };
    const isFav = odds[t.pick] === Math.min(odds.home, odds.draw, odds.away);
    const hit = t.pick === m.result;
    if (hit) {
      correct++; run++; longest = Math.max(longest, run); oddsSum += odds[t.pick];
      if (!best || odds[t.pick] > best.odds) best = { odds: odds[t.pick], detail: pickLabel(m, t.pick) };
    } else {
      run = 0;
    }
    if (isFav) { favT++; if (hit) favC++; } else { upsT++; if (hit) upsC++; }
  });

  const pct = (a, b) => (b > 0 ? Math.round((a / b) * 100) : null);
  const settled = mine.length;
  return {
    settled, correct, pct: pct(correct, settled),
    favTotal: favT, favCorrect: favC, favPct: pct(favC, favT),
    upsTotal: upsT, upsCorrect: upsC, upsPct: pct(upsC, upsT),
    longestStreak: settled ? longest : null, currentStreak: settled ? run : null,
    bestOdds: best, avgOdds: correct ? oddsSum / correct : null,
  };
}

// Rekordy grupy. Progi chronią przed „100% z jednego typu”.
export function buildGroupRecords(profiles, statsById) {
  const rows = profiles.map(p => ({ p, s: statsById[p.id] })).filter(x => x.s && x.s.settled > 0);
  const top = (fn, filter = () => true) => {
    const c = rows.filter(filter).map(x => ({ p: x.p, v: fn(x.s) })).filter(x => x.v != null && x.v > 0);
    if (c.length === 0) return null;
    const max = Math.max(...c.map(x => x.v));
    return { value: max, people: c.filter(x => x.v === max).map(x => x.p) };
  };
  const recs = [
    ["Najlepsza skuteczność", top(s => s.pct, x => x.s.settled >= 5), v => `${v}%`, "min. 5 typów"],
    ["Najdłuższa seria", top(s => s.longestStreak), v => `${v}`, v => `${plural(v, "trafienie", "trafienia", "trafień")} z rzędu`],
    ["Król niespodzianek", top(s => s.upsPct, x => x.s.upsTotal >= 3), v => `${v}%`, "min. 3 typy na niespodziankę"],
    ["Najwyższy trafiony kurs", top(s => s.bestOdds?.odds ?? null), v => v.toFixed(2), ""],
  ];
  return recs.filter(([, r]) => r).map(([label, r, fmt, hint]) => ({
    label, value: fmt(r.value), people: r.people, hint: typeof hint === "function" ? hint(r.value) : hint,
  }));
}

// ── ZMIANY POZYCJI W TABELI ───────────────────────────────────────────────────
// Miejsce przed ostatnią w pełni rozegraną kolejką kontra miejsce teraz.
// Ten sam wynik = to samo miejsce. Zwraca null po pierwszej kolejce sezonu.
// Miejsca graczy po meczach o podanych id (remis punktowy = to samo miejsce)
function positionsAfter(profiles, tips, ids) {
  const set = new Set(ids);
  const pts = Object.fromEntries(profiles.map(p => [p.id,
    tips.filter(t => t.user_id === p.id && set.has(t.match_id)).reduce((s, t) => s + (t.points || 0), 0)]));
  const vals = Object.values(pts);
  return Object.fromEntries(profiles.map(p => [p.id, 1 + vals.filter(v => v > pts[p.id]).length]));
}
const changesBetween = (profiles, tips, beforeIds, nowIds) => {
  const before = positionsAfter(profiles, tips, beforeIds), now = positionsAfter(profiles, tips, nowIds);
  return Object.fromEntries(profiles.map(p => [p.id, before[p.id] - now[p.id]]));
};

// Tabela ligi: zmiana miejsc po ostatniej zakończonej kolejce
export function buildRankChanges(profiles, tips, leagueMatches) {
  const latest = latestCompletedRound(leagueMatches);
  if (!latest) return null;
  const finishedIds = leagueMatches.filter(m => m.status === "finished").map(m => m.id);
  const roundIds = new Set(latest.ms.map(m => m.id));
  const beforeIds = finishedIds.filter(id => !roundIds.has(id));
  if (beforeIds.length === 0) return null;
  return { round: latest.round, label: `po: ${latest.round}`, changes: changesBetween(profiles, tips, beforeIds, finishedIds) };
}

// Tabela ogólna (wszystkie ligi mają różne kolejki): zmiana miejsc w ostatnich dniach
export function buildRankChangesSince(profiles, tips, matches, days = 7, todayIso = warsawNowKey().slice(0, 10)) {
  const cutoff = addDays(todayIso, -days);
  const finished = matches.filter(m => m.status === "finished");
  const beforeIds = finished.filter(m => m.match_date < cutoff).map(m => m.id);
  if (beforeIds.length === 0 || beforeIds.length === finished.length) return null;
  return { label: `w ostatnich ${days} dniach`, changes: changesBetween(profiles, tips, beforeIds, finished.map(m => m.id)) };
}

// Gwiazdki we wszystkich ligach razem (kolejki liczone osobno w każdej lidze)
export function buildAllRoundStars(profiles, tips, matches, leagues) {
  const out = {};
  leagues.forEach(l => {
    const stars = buildRoundStars(profiles, tips, matches.filter(m => m.league_id === l.id && m.status === "finished"));
    Object.entries(stars).forEach(([id, n]) => { out[id] = (out[id] || 0) + n; });
  });
  return out;
}

// ── DZIAD MIESIĄCA ────────────────────────────────────────────────────────────
// Gracz z najmniejszą liczbą punktów w miesiącu (wszystkie ligi). Liczą się tylko ci, którzy oddali
// w tym miesiącu choć jeden typ. Przy remisie Dziadów jest kilku. Ogłoszenie wisi przez pierwsze dni kolejnego miesiąca.
export const DZIAD_DAYS = 7;
export const previousMonthKey = todayIso => {
  const [y, m] = todayIso.split("-").map(Number);
  return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, "0")}`;
};
// Od grudnia 2026 Dziad to najniższa ŚREDNIA punktów na typ (wśród graczy z co najmniej DZIAD_MIN_TIPS typami),
// żeby Dziadem zostawał ten, kto źle typuje, a nie ten, kto mało typował. Wcześniejsze miesiące: najmniej punktów.
export const DZIAD_AVG_FROM = "2026-12";
export const DZIAD_MIN_TIPS = 10;
export function buildMonthDziad(profiles, tips, matches, monthKey) {
  const ms = matches.filter(m => m.status === "finished" && m.match_date?.startsWith(monthKey));
  if (ms.length === 0) return null;
  const ids = new Set(ms.map(m => m.id));
  const byAvg = monthKey >= DZIAD_AVG_FROM;
  const all = profiles.map(p => {
    const ts = tips.filter(t => t.user_id === p.id && ids.has(t.match_id));
    const sum = ts.reduce((s, t) => s + (parseFloat(t.points) || 0), 0);
    return {
      profile: p, tips: ts.length, correct: ts.filter(t => t.points > 0).length,
      pts: Math.round(sum * 100) / 100,
      avg: ts.length ? Math.round((sum / ts.length) * 100) / 100 : 0,
    };
  }).filter(r => r.tips > 0);
  const rows = all.filter(r => !byAvg || r.tips >= DZIAD_MIN_TIPS)
    .sort((a, b) => (byAvg ? a.avg - b.avg : a.pts - b.pts) || a.profile.name.localeCompare(b.profile.name, "pl"));
  if (rows.length < 2) return null;
  const val = r => (byAvg ? r.avg : r.pts);
  const dziady = rows.filter(r => val(r) === val(rows[0]));
  return {
    monthKey,
    byAvg,
    minTips: DZIAD_MIN_TIPS,
    skipped: all.length - rows.length,   // gracze z za małą liczbą typów (tylko przy średniej)
    month: MONTHS_GEN[Number(monthKey.slice(5, 7)) - 1],   // „listopada”
    inMonth: MONTHS_LOC[Number(monthKey.slice(5, 7)) - 1], // „w listopadzie”
    nextMonth: MONTHS_NOM[Number(monthKey.slice(5, 7)) % 12],  // „grudzień”
    matchCount: ms.length,
    playerCount: rows.length,
    dziady,
    above: rows.slice(dziady.length, dziady.length + 2),  // „tuż nad kreską”
  };
}

// ── TEKSTY ────────────────────────────────────────────────────────────────────
// Polska odmiana: 1 głos, 2 głosy, 5 głosów (też 12–14 → „głosów”)
export const plural = (n, one, few, many) => {
  if (n === 1) return one;
  const d = n % 10, dd = n % 100;
  return d >= 2 && d <= 4 && (dd < 12 || dd > 14) ? few : many;
};

// Nagłówki listy meczów: „Dziś · sobota 28.11”, „28–30 listopada”
const MONTHS_LOC = ["w styczniu", "w lutym", "w marcu", "w kwietniu", "w maju", "w czerwcu", "w lipcu", "w sierpniu", "we wrześniu", "w październiku", "w listopadzie", "w grudniu"];
const MONTHS_NOM = ["styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec", "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"];
const MONTHS_GEN = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
const WEEKDAYS = ["niedziela", "poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota"];
export const dayLabel = (iso, todayIso = warsawNowKey().slice(0, 10)) => {
  const wd = WEEKDAYS[new Date(`${iso}T12:00:00Z`).getUTCDay()];
  const base = `${wd} ${formatDate(iso)}`;
  if (iso === todayIso) return `Dziś · ${base}`;
  if (iso === addDays(todayIso, 1)) return `Jutro · ${base}`;
  return base.charAt(0).toUpperCase() + base.slice(1);
};
export const dateRangeLabel = (a, b) => {
  const [, ma, da] = a.split("-").map(Number), [, mb, db] = b.split("-").map(Number);
  if (a === b) return `${da} ${MONTHS_GEN[ma - 1]}`;
  if (ma === mb) return `${da}–${db} ${MONTHS_GEN[ma - 1]}`;
  return `${da} ${MONTHS_GEN[ma - 1]} – ${db} ${MONTHS_GEN[mb - 1]}`;
};

// „2026-09-27” → „27.09”
export const formatDate = iso => {
  const [, m, d] = (iso || "").split("-");
  return d && m ? `${d}.${m}` : iso || "";
};

// ── STREFA KUPONÓW ────────────────────────────────────────────────────────────
// Weekend kuponowy = mecze od piątku 12:00 do poniedziałku, bez Ligi Mistrzów.
// Typy można dodawać do piątku 12:00 (czas Warszawy). Klucz weekendu = data piątku.
export const COUPON_MAX_PICKS = 10;   // typów na gracza
export const COUPON_SIZE = 5;         // zdarzeń na kuponie
export const COUPON_MIN_VOTES = 2;    // minimum głosów, żeby typ trafił na kupon
export const COUPON_TEST_UNTIL = "2026-11-01"; // październik = miesiąc testowy
export const COUPON_STAKE = 100;           // stawka kuponu w zł
export const STAKE_TAX = 0.12;             // podatek od stawki (pobiera bukmacher przy zawarciu zakładu)
export const WIN_TAX = 0.10;               // podatek od wygranej...
export const WIN_TAX_THRESHOLD = 2280;     // ...gdy jednorazowa wygrana przekracza 2280 zł (od całej kwoty wygranej)

// Rozliczenie kuponu: 100 zł − 12% = 88 zł w grze; wygrana = 88 × kurs; powyżej 2280 zł bukmacher potrąca 10%
export function couponPayout(totalOdds, stake = COUPON_STAKE) {
  const odds = Math.round(totalOdds * 100) / 100;   // kurs łączny jak u bukmachera: 2 miejsca po przecinku
  const inPlay = Math.round(stake * (1 - STAKE_TAX) * 100) / 100;
  const gross = Math.round(inPlay * odds * 100) / 100;
  const winTax = gross > WIN_TAX_THRESHOLD ? Math.round(gross * WIN_TAX * 100) / 100 : 0;
  return { stake, odds, stakeTax: Math.round((stake - inPlay) * 100) / 100, inPlay, gross, winTax, net: Math.round((gross - winTax) * 100) / 100 };
}

export const money = x => Number(x).toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const zl = x => `${money(x)} zł`;

export const warsawNowKey = () => new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Warsaw", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", second: "2-digit",
}).format(new Date()).replace(" ", "T");

const addDays = (iso, n) => { const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const isoDow = iso => { const d = new Date(`${iso}T12:00:00Z`).getUTCDay(); return d === 0 ? 7 : d; };

// Piątek weekendu, do którego należy data (pt–pn), albo null dla wt–czw
export const weekendOf = iso => {
  const dow = isoDow(iso);
  return [5, 6, 7, 1].includes(dow) ? addDays(iso, -((dow - 5 + 7) % 7)) : null;
};

// Aktualny weekend kuponowy: od wtorku pokazujemy już najbliższy piątek
export const currentCouponWeekend = (nowKey = warsawNowKey()) => {
  const today = nowKey.slice(0, 10);
  return weekendOf(today) || addDays(today, 5 - isoDow(today));
};

export const couponDeadlineKey = wk => `${wk}T12:00`;
export const isCouponOpen = (wk, nowKey = warsawNowKey()) => nowKey < couponDeadlineKey(wk);
export const isCouponTest = wk => wk < COUPON_TEST_UNTIL;
// Pierwszy weekend z realnym kuponem (pierwszy piątek od COUPON_TEST_UNTIL)
export const firstRealCouponWeekend = () => addDays(COUPON_TEST_UNTIL, (5 - isoDow(COUPON_TEST_UNTIL) + 7) % 7);

// „3–6 października” albo „31 października – 3 listopada”
export const weekendLabel = wk => {
  const end = addDays(wk, 3);
  const f = (iso, o) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("pl-PL", { timeZone: "UTC", ...o });
  return wk.slice(5, 7) === end.slice(5, 7)
    ? `${f(wk, { day: "numeric" })}–${f(end, { day: "numeric", month: "long" })}`
    : `${f(wk, { day: "numeric", month: "long" })} – ${f(end, { day: "numeric", month: "long" })}`;
};

// ── HASŁO ─────────────────────────────────────────────────────────────────────
export const MIN_PASSWORD = 6;   // najkrótsze hasło, jakie przyjmuje Supabase (ustawienie domyślne)
// Błąd przy zapisywaniu nowego hasła → zrozumiały komunikat
export function passwordErrorText(error) {
  const code = error?.code || "";
  const msg = error?.message || "";
  if (code === "same_password" || /different from the old/i.test(msg)) return { text: "To jest Twoje obecne hasło. Wpisz inne." };
  if (code === "weak_password" || /weak|at least|characters/i.test(msg)) return { text: "Hasło jest za słabe. Użyj dłuższego, z literami i cyframi." };
  if (code === "session_not_found" || code === "session_expired" || /session/i.test(msg) || error?.status === 401 || error?.status === 403)
    return { text: "Sesja wygasła. Zaloguj się ponownie i spróbuj jeszcze raz.", expired: true };
  return { text: "Nie udało się zapisać hasła. Spróbuj jeszcze raz." };
}

// ── KONTA POZA RYWALIZACJĄ ────────────────────────────────────────────────────
// Konto „Admin” służy do sprawdzania nowych funkcji — nie bierze udziału w grze,
// więc nie pokazujemy go w tabelach, podsumowaniach, statystykach ani przy typach.
const HIDDEN_ACCOUNTS = ["admin"];
export const isHiddenAccount = p => HIDDEN_ACCOUNTS.includes((p?.name || "").trim().toLowerCase());

// ── ZAKOŃCZONE MECZE: kolejki od najnowszej ───────────────────────────────────
export function groupFinishedRounds(matches) {
  const when = m => `${m.match_date} ${m.match_time || ""}`;
  const map = new Map();
  matches.forEach(m => {
    const k = m.round || "Bez kolejki";
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(m);
  });
  return [...map.entries()].map(([round, ms]) => {
    const sorted = [...ms].sort((a, b) => when(b).localeCompare(when(a)) || String(b.id).localeCompare(String(a.id)));
    return { round, matches: sorted, from: sorted[sorted.length - 1].match_date, to: sorted[0].match_date, last: when(sorted[0]) };
  }).sort((a, b) => b.last.localeCompare(a.last));
}

// ── JOKER ─────────────────────────────────────────────────────────────────────
// Jeden joker na weekend (mecze pt–pn, wszystkie ligi razem). Kładzie się go na swój typ.
// Trafienie: kurs × 3. Pudło: minus kurs typu. Można go przenosić do pierwszego gwizdka meczu,
// na którym leży. Nie działa na mecz specjalny. Zasady pilnuje też baza (funkcja set_joker).
export const JOKER_MULT = 3;
export const JOKER_IMG = `${STORAGE}/joker.jpg?v=2`;   // obrazek na karcie jokera (po podmianie pliku zwiększ v, żeby ominąć pamięć podręczną)
export const jokerWeekend = m => (m && !m.special ? weekendOf(m.match_date) : null);
export const jokerWin = (m, pick) => Math.round(parseFloat(m[`odds_${pick}`]) * JOKER_MULT * 100) / 100;
export const jokerLoss = (m, pick) => parseFloat(m[`odds_${pick}`]);

// Mój joker w weekendzie danego meczu.
// state: "none" (mecz bez jokera) | "free" (do zagrania) | "here" (leży na tym meczu)
//        | "elsewhere" (leży na innym, można przenieść) | "locked" (inny mecz już trwa)
export function jokerFor(match, myTips, matchesById) {
  const wk = jokerWeekend(match);
  if (!wk) return { state: "none" };
  const tip = myTips.find(t => t.joker && jokerWeekend(matchesById.get(t.match_id)) === wk);
  if (!tip) return { state: "free" };
  const jm = matchesById.get(tip.match_id);
  if (tip.match_id === match.id) return { state: "here", tip, match: jm };
  return { state: jm.status === "finished" || isMatchLocked(jm) ? "locked" : "elsewhere", tip, match: jm };
}

// Mecze, które można dodać do kuponu danego weekendu
export const couponMatches = (matches, leagues, wk) => {
  const ucl = new Set(leagues.filter(l => l.name === "Liga Mistrzów").map(l => l.id));
  return matches
    .filter(m => !ucl.has(m.league_id) && weekendOf(m.match_date) === wk && kickoffKey(m) >= couponDeadlineKey(wk))
    .sort((a, b) => kickoffKey(a).localeCompare(kickoffKey(b)));
};

// Składanie kuponu z typów wszystkich graczy na jeden weekend:
// 1) na każdy mecz liczy się tylko typ z największą liczbą głosów (remis → niższy kurs),
// 2) typ musi mieć min. COUPON_MIN_VOTES głosów,
// 3) bierzemy COUPON_SIZE najpopularniejszych (remis → niższy kurs).
export function buildCoupon(picks, matchesById) {
  const groups = new Map();
  picks.forEach(p => {
    if (!matchesById.get(p.match_id)) return;
    const k = `${p.match_id}|${p.pick}`;
    if (!groups.has(k)) groups.set(k, { match_id: p.match_id, pick: p.pick, voters: [] });
    groups.get(k).voters.push(p.user_id);
  });
  const oddsOf = g => parseFloat(matchesById.get(g.match_id)[`odds_${g.pick}`]) || 99;
  const better = (a, b) => a.voters.length - b.voters.length || oddsOf(b) - oddsOf(a);
  const perMatch = new Map();
  for (const g of groups.values()) {
    const cur = perMatch.get(g.match_id);
    if (!cur || better(g, cur) > 0) perMatch.set(g.match_id, g);
  }
  const events = [...perMatch.values()]
    .filter(g => g.voters.length >= COUPON_MIN_VOTES)
    .sort((a, b) => better(b, a))
    .slice(0, COUPON_SIZE)
    .map(g => {
      const match = matchesById.get(g.match_id);
      const status = match.status === "finished" ? (match.result === g.pick ? "won" : "lost") : "pending";
      return { ...g, match, odds: oddsOf(g), status };
    })
    .sort((a, b) => kickoffKey(a.match).localeCompare(kickoffKey(b.match)));
  const lost = events.filter(e => e.status === "lost");
  return {
    events,
    totalOdds: events.reduce((s, e) => s * e.odds, 1),
    status: events.length === 0 ? "empty" : lost.length ? "lost" : events.every(e => e.status === "won") ? "won" : "live",
    killer: lost[0] || null,
    picksCount: picks.length,
    participants: new Set(picks.map(p => p.user_id)).size,
  };
}

// Mecze z kursami zamrożonymi w piątek o 12:00 — z nich liczymy kupony po terminie
export const couponMatchesById = (matches, couponOdds = {}) => new Map(matches.map(m => {
  const f = couponOdds[m.id];
  return [m.id, f ? { ...m, odds_home: f.odds_home, odds_draw: f.odds_draw, odds_away: f.odds_away } : m];
}));

// ── PULA NAGRÓD Z KUPONÓW ─────────────────────────────────────────────────────
// Admin stawia 100 zł na każdy realny kupon (testowe się nie liczą). Bilans liczymy narastająco przez sezon:
//   kupon wszedł → + (wypłata po podatkach − 100 zł), kupon padł → − 100 zł.
// Dopóki bilans jest na minusie, wygrane najpierw zwracają adminowi postawione stawki.
// Pula = dodatni bilans; na koniec sezonu dzielona według PRIZE_POOL_SPLIT jako dodatek do nagród gwarantowanych.
export const PRIZES = [
  { key: "p1", guaranteed: 100, share: 0.35, emoji: "🥇", short: "1. miejsce" },
  { key: "p2", guaranteed: 30, share: 0.20, emoji: "🥈", short: "2. miejsce" },
  { key: "p3", guaranteed: 20, share: 0.10, emoji: "🥉", short: "3. miejsce" },
  { key: "ekstra", guaranteed: 100, share: 0.35, emoji: "🏆", short: "Ekstraklasa" },
];
const round2 = x => Math.round(x * 100) / 100;

export function buildCouponLedger(couponPicks, matchesById, nowKey = warsawNowKey()) {
  const weekends = [...new Set(couponPicks.map(p => p.weekend))]
    .filter(w => !isCouponTest(w) && !isCouponOpen(w, nowKey))
    .sort();
  const byWeekend = {};
  let balance = 0, won = 0, lost = 0, staked = 0, paidOut = 0;
  const live = [];
  for (const w of weekends) {
    const c = buildCoupon(couponPicks.filter(p => p.weekend === w), matchesById);
    if (c.status === "empty") continue;                 // kupon nie powstał — admin nic nie stawia
    if (c.status === "live") { live.push(w); byWeekend[w] = { status: "live" }; continue; }
    const net = c.status === "won" ? couponPayout(c.totalOdds).net : 0;
    const delta = round2(net - COUPON_STAKE);
    const poolBefore = Math.max(0, balance);
    balance = round2(balance + delta);
    staked += COUPON_STAKE; paidOut = round2(paidOut + net);
    if (c.status === "won") won++; else lost++;
    byWeekend[w] = { status: c.status, net, delta, balance, poolChange: round2(Math.max(0, balance) - poolBefore) };
  }
  const pool = Math.max(0, balance);
  return {
    byWeekend, live, won, lost, played: won + lost, staked, paidOut, balance, pool,
    adminDebt: Math.max(0, -balance),
    // Grosze zaokrąglamy w dół, żeby suma udziałów nigdy nie przekroczyła puli
    prizes: PRIZES.map(p => {
      const bonus = Math.floor(pool * p.share * 100 + 1e-6) / 100;
      return { ...p, bonus, total: round2(p.guaranteed + bonus) };
    }),
  };
}

// O ile urośnie pula, jeśli rozgrywany teraz kupon wejdzie
export const poolIfWon = (ledger, totalOdds) =>
  round2(Math.max(0, ledger.balance + couponPayout(totalOdds).net - COUPON_STAKE) - ledger.pool);

// ── MECZ SPECJALNY ────────────────────────────────────────────────────────────
// Admin oznacza wybrany mecz (np. El Clásico): gracze typują dokładny wynik.
// Punkty liczy baza (save_match_result): dokładny wynik = kurs × 3, sam zwycięzca/remis = kurs, pudło = 0.
export const SPECIAL_EXACT_MULT = 3;
export const SCORE_MAX = 20;
export const scorePick = (h, a) => (h > a ? "home" : h < a ? "away" : "draw");
export const hasPred = t => !!t && t.pred_home != null && t.pred_away != null;
export const predLabel = t => (hasPred(t) ? `${t.pred_home}:${t.pred_away}` : t ? PICK_LABELS[t.pick] : "–");
// Dotknięcie kursu 1/X/2 na karcie meczu specjalnego: wynik dopasowany do wybranego typu.
// Zgodny wynik zostaje; 3:1 → „2” daje 1:3; 2:1 → „X” daje 1:1; 1:1 → „1” daje 2:1.
export function scoreForPick({ home: h, away: a }, pick) {
  if (scorePick(h, a) === pick) return { home: h, away: a };
  if (pick === "draw") { const n = Math.min(h, a); return { home: n, away: n }; }
  const hi = h === a ? Math.min(h + 1, SCORE_MAX) : Math.max(h, a);
  const lo = h === a ? Math.min(h, hi - 1) : Math.min(h, a);
  return pick === "home" ? { home: hi, away: lo } : { home: lo, away: hi };
}

// ── NICK ──────────────────────────────────────────────────────────────────────
export const NICK_MIN = 2, NICK_MAX = 20, NICK_DAYS = 7;   // te same zasady pilnuje baza
export const normalizeNick = s => (s || "").trim().replace(/\s+/g, " ");

// ── TREND KURSU ───────────────────────────────────────────────────────────────
// Zmiana od kursu otwarcia (pierwsza automatyczna aktualizacja albo ostatnia ręczna poprawka)
export const oddsTrend = (match, pick) => {
  const now = parseFloat(match[`odds_${pick}`]), open = parseFloat(match[`odds_open_${pick}`]);
  if (!(now > 0) || !(open > 0) || Math.abs(now - open) < 0.05) return null;
  return { dir: now > open ? "up" : "down", from: open };
};

// ── TABLICA NA STRONIE GŁÓWNEJ ────────────────────────────────────────────────
export const POST_MAX = 1000;     // znaków we wpisie (to samo pilnuje baza)
export const COMMENT_MAX = 500;   // znaków w komentarzu (to samo pilnuje baza)
// Link do wpisu z X: x.com/<konto>/status/<numer> (także twitter.com i serwisy fx/vx)
export const X_STATUS_RE = /^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter|fxtwitter|vxtwitter|fixupx|fixvx)\.com\/([A-Za-z0-9_]{1,15})\/status(?:es)?\/(\d{1,25})/i;
export const youTubeId = url => {
  const m = String(url || "").trim().match(/^https?:\/\/(?:www\.|m\.|music\.)?(?:youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([\w-]{11})/i);
  return m ? m[1] : null;
};
// Rodzaj linku we wpisie: youtube | x | web | bad
export function linkKind(url) {
  const u = String(url || "").trim();
  if (!u) return null;
  if (!/^https?:\/\/\S+$/i.test(u) || u.length > 500) return { kind: "bad" };
  const yt = youTubeId(u);
  if (yt) return { kind: "youtube", id: yt };
  if (X_STATUS_RE.test(u)) return { kind: "x" };
  try { return { kind: "web", host: new URL(u).hostname.replace(/^www\./, "") }; } catch { return { kind: "bad" }; }
}
// Obrazki i filmy z wpisów X pokazujemy tylko z serwerów X
export const safeMedia = u => (typeof u === "string" && /^https:\/\/(?:pbs|video|abs)\.twimg\.com\//.test(u) ? u : null);

// Dowolna data → „2026-12-09T11:47:00” w czasie Warszawy (do sortowania tablicy)
export const warsawKeyOf = date => new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Warsaw", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", second: "2-digit",
}).format(new Date(date)).replace(" ", "T");

// Czas na tablicy: „dziś, 9:12”, „wczoraj, 21:40”, „pon., 18:05”, „7 grudnia”, „7 grudnia 2025”
const WD_SHORT_PL = ["nd.", "pon.", "wt.", "śr.", "czw.", "pt.", "sob."];
export function feedTimeLabel(key, nowKey = warsawNowKey(), withTime = true) {
  const d = key.slice(0, 10), t = key.slice(11, 16).replace(/^0/, "");
  const today = nowKey.slice(0, 10);
  const at = withTime && t !== "0:00" ? `, ${t}` : "";
  if (d === today) return `dziś${at}`;
  if (d === addDays(today, -1)) return `wczoraj${at}`;
  const ago = Math.round((Date.parse(`${today}T12:00:00Z`) - Date.parse(`${d}T12:00:00Z`)) / 86400000);
  if (withTime && ago > 0 && ago < 6) return `${WD_SHORT_PL[new Date(`${d}T12:00:00Z`).getUTCDay()]}${at}`;
  const [y, m, dd] = d.split("-").map(Number);
  return `${dd} ${MONTHS_GEN[m - 1]}${String(y) !== today.slice(0, 4) ? ` ${y}` : ""}`;
}
export const postTimeLabel = (iso, now = Date.now()) => {
  const mins = (now - Date.parse(iso)) / 60000;
  if (mins < 1) return "przed chwilą";
  if (mins < 60) return `${Math.floor(mins)} min temu`;
  return feedTimeLabel(warsawKeyOf(iso));
};

// Adresy stron w zwykłym tekście (wpisy, komentarze, czat): z https:// albo zaczynające się od www.
const URL_IN_TEXT = /(?:https?:\/\/|www\.)[^\s<>"]+/gi;
const URL_TRAIL = /[.,;:!?)\]}'"”’»]+$/;
export function splitLinks(text) {
  const src = String(text || ""), out = [];
  let last = 0, m;
  URL_IN_TEXT.lastIndex = 0;
  while ((m = URL_IN_TEXT.exec(src))) {
    let url = m[0];
    const tail = (url.match(URL_TRAIL) || [""])[0];
    if (tail) url = url.slice(0, -tail.length);
    if (m.index > last) out.push(src.slice(last, m.index));
    out.push({ url, href: /^www\./i.test(url) ? `https://${url}` : url });
    last = m.index + url.length;
  }
  if (last < src.length) out.push(src.slice(last));
  return out;
}
export const firstLink = text => splitLinks(text).find(p => typeof p === "object")?.href || null;
// Link wpisany bez https:// (www.strona.pl, strona.pl/coś) → z https://
export const normalizeLink = url => {
  const u = String(url || "").trim();
  if (!u || /^https?:\/\//i.test(u)) return u;
  if (/^www\./i.test(u) || /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(u)) return `https://${u}`;
  return u;
};

// ── DZIADY WRAPPED (podsumowanie roku) ────────────────────────────────────────
// Od 15 grudnia każdy gracz dostaje swoje podsumowanie roku: okno pokazuje się raz (do końca stycznia),
// potem podsumowanie zostaje w „Ty”. Liczą się zakończone mecze danego roku; wszystko liczy przeglądarka.
export const WRAPPED_FROM = "12-15";        // od tego dnia (miesiąc-dzień) jest podsumowanie bieżącego roku
export const WRAPPED_POPUP_UNTIL = "01-31"; // do tego dnia w nowym roku wyskakuje okno
export const WRAPPED_MIN_TIPS = 10;         // mniej typów w roku = bez podsumowania
export const wrappedYear = (todayIso = warsawNowKey().slice(0, 10)) => {
  const y = Number(todayIso.slice(0, 4));
  const year = todayIso.slice(5, 10) >= WRAPPED_FROM ? y : y - 1;
  return year >= 2026 ? year : null;
};
export const wrappedPopupOn = (todayIso = warsawNowKey().slice(0, 10)) => {
  const md = todayIso.slice(5, 10);
  return md >= WRAPPED_FROM || md <= WRAPPED_POPUP_UNTIL;
};

// Ile razy gracz typował za swoim klubem (procent z meczów klubu, które typował)
export const LOVE_TIERS = [
  { min: 100, name: "Miłość do grobowej deski", icon: "🖤", text: "Ani jednego skoku w bok. Szalik zakładasz nawet do garnituru." },
  { min: 90, name: "Miłość", icon: "❤️", text: "Prawie zawsze z nimi. Prawie, bo raz czy dwa rozum wygrał z sercem." },
  { min: 75, name: "Wierny kibic", icon: "💚", text: "Serce mówi swoje, ale czasem dajesz dojść do słowa kalkulatorowi." },
  { min: 50, name: "To skomplikowane", icon: "💛", text: "Związek z przerwami. Raz razem, raz osobno, zawsze z emocjami." },
  { min: 25, name: "Związek z rozsądku", icon: "🧊", text: "Stawiasz na nich tylko wtedy, gdy kurs się opłaca." },
  { min: 1, name: "Zdrada", icon: "💔", text: "Za nimi tylko od święta. Klub o tym wie i jest mu przykro." },
  { min: 0, name: "Kibic przeciwnika", icon: "🐍", text: "Ani razu za swoim klubem. Na pewno go lubisz?" },
];
export const LOVE_AWAY = { name: "Miłość na odległość", icon: "💌", text: "Twój klub nie grał w tym roku w naszych ligach, więc nie było okazji do zdrady." };
export const loveTier = pct => LOVE_TIERS.find(t => pct >= t.min);

// Typ gracza: średni kurs typów na tle reszty ekipy (najniższe 25% → Faworyciarz … najwyższe 15% → Kamikadze)
export const PLAYER_TYPES = {
  draw: { name: "Remisiarz", icon: "🤝", text: "X to Twoja ulubiona litera alfabetu. Co najmniej co czwarty Twój typ to remis." },
  safe: { name: "Faworyciarz", icon: "🛡️", text: "Grasz pewniakami. Faworyt to Twój najlepszy kumpel." },
  mid: { name: "Taktyk", icon: "🧠", text: "Złoty środek: trochę serca, trochę kalkulatora." },
  risk: { name: "Ryzykant", icon: "🎲", text: "Lubisz kursy, przy których bukmacher się uśmiecha." },
  kami: { name: "Kamikadze", icon: "💥", text: "Albo wielka wygrana, albo nic. Najwyższe kursy w całej ekipie." },
};
export const WRAPPED_DRAW_SHARE = 0.25;
export const playerTypeOf = (rank, count, drawShare) => {
  if (drawShare >= WRAPPED_DRAW_SHARE) return PLAYER_TYPES.draw;
  const p = count > 1 ? rank / (count - 1) : 0.5;   // 0 = najniższy średni kurs w ekipie, 1 = najwyższy
  return p < 0.25 ? PLAYER_TYPES.safe : p < 0.6 ? PLAYER_TYPES.mid : p < 0.85 ? PLAYER_TYPES.risk : PLAYER_TYPES.kami;
};
export const ACTIVITY_TIERS = [[95, "Niezawodny"], [80, "Sumienny"], [60, "Bywalec"], [40, "Weekendowiec"], [0, "Turysta"]];
export const activityOf = pct => ACTIVITY_TIERS.find(([min]) => pct >= min)[1];

// Szansa trafienia (100 / kurs) → coś równie (mało) prawdopodobnego; wybór najbliższy w skali logarytmicznej
export const LIKELIHOOD = [
  { p: 66.7, icon: "🎲", text: "wyrzucić kostką więcej niż dwójkę" },
  { p: 50, icon: "🪙", text: "wyrzucić orła monetą" },
  { p: 33.3, icon: "🥤", text: "zgadnąć, pod którym z trzech kubków jest kulka" },
  { p: 25, icon: "🪙", text: "wyrzucić dwa orły z rzędu" },
  { p: 16.7, icon: "🎲", text: "wyrzucić szóstkę kostką za pierwszym razem" },
  { p: 12.5, icon: "🪙", text: "wyrzucić trzy orły z rzędu" },
  { p: 10, icon: "📱", text: "zgadnąć ostatnią cyfrę czyjegoś numeru telefonu" },
  { p: 8.3, icon: "📅", text: "zgadnąć, w którym miesiącu kolega ma urodziny" },
  { p: 6.25, icon: "🪙", text: "wyrzucić cztery orły z rzędu" },
  { p: 3.2, icon: "🎂", text: "zgadnąć, którego dnia miesiąca kolega ma urodziny" },
  { p: 2.8, icon: "🎲", text: "wyrzucić dwie szóstki naraz" },
  { p: 1.9, icon: "🃏", text: "wyciągnąć z talii jedną konkretną kartę" },
  { p: 0.46, icon: "🎲", text: "wyrzucić trzy szóstki naraz" },
];
export const likelihoodFor = pct => LIKELIHOOD.reduce((best, x) =>
  (Math.abs(Math.log(x.p / pct)) < Math.abs(Math.log(best.p / pct)) ? x : best));

const WRAPPED_TWIN_MIN = 10;   // tyle wspólnych meczów, żeby porównywać typy dwóch graczy

// players = gracze w rywalizacji (bez konta „Admin”). Zwraca null, gdy gracz ma w roku mniej niż WRAPPED_MIN_TIPS typów.
export function buildWrapped({ userId, players, tips, matches, leagues, year }) {
  const me = players.find(p => p.id === userId);
  if (!me || !year) return null;
  const inYear = matches.filter(m => m.status === "finished" && m.match_date?.startsWith(String(year)));
  const byId = new Map(inYear.map(m => [m.id, m]));
  const playerIds = new Set(players.map(p => p.id));
  const yt = tips.filter(t => byId.has(t.match_id) && playerIds.has(t.user_id));
  const mine = yt.filter(t => t.user_id === userId);
  if (mine.length < WRAPPED_MIN_TIPS) return null;

  const pts = t => parseFloat(t.points) || 0;
  const isHit = t => pts(t) > 0;
  const oddsOf = t => parseFloat(byId.get(t.match_id)?.[`odds_${t.pick}`]) || 0;
  const round2 = x => Math.round(x * 100) / 100;
  const pctOf = (a, b) => (b > 0 ? (a === b ? 100 : a === 0 ? 0 : Math.min(99, Math.max(1, Math.round((100 * a) / b)))) : 0);
  const leagueName = id => leagues.find(l => l.id === id)?.name || "";

  // 1. Klub
  const team = me.favorite_team || null;
  let club = null;
  if (team) {
    const clubTips = mine.map(t => ({ t, m: byId.get(t.match_id) })).filter(({ m }) => m.home === team || m.away === team);
    const sideOf = m => (m.home === team ? "home" : "away");
    const forClub = clubTips.filter(({ t, m }) => t.pick === sideOf(m));
    const draw = clubTips.filter(({ t }) => t.pick === "draw").length;
    const pct = pctOf(forClub.length, clubTips.length);
    club = {
      team, tipped: clubTips.length, forClub: forClub.length, draw, against: clubTips.length - forClub.length - draw,
      hits: forClub.filter(({ t }) => isHit(t)).length,
      pct, tier: clubTips.length ? loveTier(pct) : LOVE_AWAY,
    };
  }

  // Typy każdego gracza w roku (jedno przejście zamiast filtrowania w pętlach)
  const byUser = new Map(players.map(p => [p.id, []]));
  yt.forEach(t => byUser.get(t.user_id).push(t));

  // 2. Typ gracza i udział typów
  const field = players.map(p => {
    const ts = byUser.get(p.id);
    return { uid: p.id, n: ts.length, avg: ts.reduce((s, t) => s + oddsOf(t), 0) / (ts.length || 1) };
  }).filter(x => x.n >= WRAPPED_MIN_TIPS);
  const myAvg = field.find(x => x.uid === userId).avg;
  const rank = field.filter(x => x.avg < myAvg).length;
  const split = { home: 0, draw: 0, away: 0 };
  mine.forEach(t => { if (split[t.pick] != null) split[t.pick]++; });
  const drawShare = split.draw / mine.length;
  // Możliwe typy liczymy od dnia pierwszego typu gracza (kto dołączył później, nie traci procentów)
  const firstAt = Math.min(...tips.filter(t => t.user_id === userId && t.created_at).map(t => Date.parse(t.created_at)).filter(x => !isNaN(x)));
  const firstTip = isFinite(firstAt) ? warsawKeyOf(firstAt).slice(0, 10) : mine.map(t => byId.get(t.match_id).match_date).sort()[0];
  const possible = Math.max(mine.length, inYear.filter(m => m.match_date >= firstTip).length);
  const tipsPct = pctOf(mine.length, possible);
  const player = {
    avgOdds: round2(myAvg), type: playerTypeOf(rank, field.length, drawShare), placed: mine.length, possible,
    pct: tipsPct, activity: activityOf(tipsPct), split, drawShare,
  };

  // 3. Strzał roku: najwyższy trafiony kurs (przy równym kursie — późniejszy mecz)
  const hits = mine.filter(isHit);
  const later = (t, b) => byId.get(t.match_id).match_date > byId.get(b.match_id).match_date;
  const bestTip = hits.reduce((b, t) => (!b || oddsOf(t) > oddsOf(b) || (oddsOf(t) === oddsOf(b) && later(t, b)) ? t : b), null);
  let best = null;
  if (bestTip) {
    const m = byId.get(bestTip.match_id), odds = oddsOf(bestTip), chance = 100 / odds;
    best = {
      odds, chance, like: likelihoodFor(chance), match: m, pick: bestTip.pick,
      league: leagueName(m.league_id), date: dateRangeLabel(m.match_date, m.match_date),
      score: m.score_home != null && m.score_away != null ? `${m.score_home}:${m.score_away}` : null,
      others: yt.filter(t => t.match_id === m.id && t.user_id !== userId && t.pick === bestTip.pick).length,
    };
  }

  // 4. Joker: bilans = suma punktów z meczów z jokerem (trafienie kurs × 3, pudło minus kurs)
  const jk = mine.filter(t => t.joker);
  const jkHits = jk.filter(isHit);
  const jkBest = jkHits.reduce((b, t) => (!b || pts(t) > pts(b) ? t : b), null);
  const joker = {
    played: jk.length, hit: jkHits.length, burned: jk.length - jkHits.length,
    net: round2(jk.reduce((s, t) => s + pts(t), 0)),
    best: jkBest ? { match: byId.get(jkBest.match_id), pick: jkBest.pick, pts: round2(pts(jkBest)) } : null,
  };

  // 5. Bratnia dusza i przeciwieństwo: odsetek takich samych typów na wspólnych meczach
  const myPick = new Map(mine.map(t => [t.match_id, t.pick]));
  const pairs = players.filter(p => p.id !== userId).map(p => {
    const common = byUser.get(p.id).filter(t => myPick.has(t.match_id));
    const same = common.filter(t => t.pick === myPick.get(t.match_id)).length;
    return { profile: p, common: common.length, same, pct: common.length ? Math.round((100 * same) / common.length) : 0 };
  }).filter(x => x.common >= WRAPPED_TWIN_MIN)
    .sort((a, b) => b.pct - a.pct || b.common - a.common || a.profile.name.localeCompare(b.profile.name, "pl"));
  const twin = pairs[0] || null;
  const opposite = pairs.length > 1 ? pairs[pairs.length - 1] : null;

  // 6. Kolejka roku: najwięcej punktów w jednej kolejce jednej ligi
  const roundKey = m => `${m.league_id}|${m.round}`;
  const rounds = new Map();
  inYear.forEach(m => {
    const k = roundKey(m);
    if (!rounds.has(k)) rounds.set(k, { league_id: m.league_id, round: m.round, matches: 0, dates: [], pts: new Map(), hits: 0, tipped: 0 });
    const r = rounds.get(k); r.matches++; r.dates.push(m.match_date);
  });
  yt.forEach(t => {
    const r = rounds.get(roundKey(byId.get(t.match_id)));
    r.pts.set(t.user_id, (r.pts.get(t.user_id) || 0) + pts(t));
    if (t.user_id === userId) { r.tipped++; if (isHit(t)) r.hits++; }
  });
  let round = null;
  rounds.forEach(r => {
    const sum = round2(r.pts.get(userId) || 0);
    if (!r.tipped || sum <= 0 || (round && sum <= round.pts)) return;
    const dates = r.dates.sort();
    round = {
      league: leagueName(r.league_id), round: r.round, pts: sum, hits: r.hits, tipped: r.tipped, matches: r.matches,
      won: sum >= round2(Math.max(...r.pts.values())), dates: dateRangeLabel(dates[0], dates[dates.length - 1]),
    };
  });

  // 7. Podsumowanie: punkty i miejsce w roku (ten sam wynik = to samo miejsce)
  const total = ts => round2(ts.reduce((s, t) => s + pts(t), 0));
  const myPts = total(mine);
  const others = players.map(p => byUser.get(p.id)).filter(ts => ts.length);
  const summary = { points: myPts, hits: hits.length, pos: 1 + others.filter(ts => total(ts) > myPts).length, players: others.length };

  return { year, name: me.name, team, club, player, best, joker, twin, opposite, round, summary };
}

// ── KRÓTKIE NAZWY KLUBÓW (karty meczów na telefonie) ──────────────────────────
// Tylko tam, gdzie krótsza nazwa jest jednoznaczna. Reszta zostaje w pełnej wersji.
const SHORT_TEAMS = {
  "Raków Częstochowa": "Raków", "Pogoń Szczecin": "Pogoń", "Legia Warszawa": "Legia", "Lech Poznań": "Lech", "Jagiellonia Białystok": "Jagiellonia",
  "Górnik Zabrze": "Górnik", "Widzew Łódź": "Widzew", "Korona Kielce": "Korona", "Motor Lublin": "Motor", "Piast Gliwice": "Piast", "Zagłębie Lubin": "Zagłębie",
  "Radomiak Radom": "Radomiak", "Lechia Gdańsk": "Lechia", "Śląsk Wrocław": "Śląsk", "Stal Mielec": "Stal", "Bruk-Bet Termalica Nieciecza": "Termalica",
  "Wieczysta Kraków": "Wieczysta", "Arka Gdynia": "Arka",
  "AFC Bournemouth": "Bournemouth", "Brighton & Hove Albion": "Brighton", "Manchester City": "Man City", "Manchester United": "Man United", "Newcastle United": "Newcastle",
  "Tottenham Hotspur": "Tottenham", "Nottingham Forest": "Nottingham", "Leeds United": "Leeds", "Coventry City": "Coventry", "Hull City": "Hull", "Ipswich Town": "Ipswich",
  "Wolverhampton Wanderers": "Wolves", "West Ham United": "West Ham", "Leicester City": "Leicester",
  "Atlético Madrid": "Atlético", "Athletic Bilbao": "Athletic", "Celta Vigo": "Celta", "Deportivo Alavés": "Alavés", "Deportivo La Coruña": "Deportivo", "Racing Santander": "Racing",
  "Rayo Vallecano": "Rayo", "Real Betis": "Betis",
  "AC Milan": "Milan", "Inter Milan": "Inter", "AS Roma": "Roma",
  "Bayern Monachium": "Bayern", "Borussia Dortmund": "Dortmund", "Paris Saint-Germain": "PSG",
};
export const shortTeam = name => SHORT_TEAMS[name] || name;

// Rozkład typów w pełnych procentach, który zawsze daje w sumie 100 (reszta trafia tam, gdzie ułamek był największy)
export function tipShares(stats) {
  const keys = ["home", "draw", "away"];
  const total = stats ? keys.reduce((s, k) => s + (stats[k] || 0), 0) : 0;
  if (!total) return null;
  const raw = keys.map(k => (100 * (stats[k] || 0)) / total);
  const out = raw.map(Math.floor);
  const order = [0, 1, 2].sort((a, b) => (raw[b] - out[b]) - (raw[a] - out[a]));
  for (let left = 100 - out.reduce((a, b) => a + b, 0), i = 0; left > 0; left--, i++) out[order[i % 3]]++;
  return { total, home: out[0], draw: out[1], away: out[2] };
}
