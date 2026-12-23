// Barwy klubów: [główna, druga]. Kolorują trybuny, bramkę i karty meczów.
const KITS = {
  // Ekstraklasa
  "Bruk-Bet Termalica Nieciecza": ["#F07A13", "#1F4FA3"], "Cracovia": ["#D8202E", "#F2F2F2"], "GKS Katowice": ["#F2C300", "#1E7A3C"], "Górnik Zabrze": ["#1F55B5", "#D8202E"],
  "Jagiellonia Białystok": ["#F6C500", "#D3202B"], "Korona Kielce": ["#F0B400", "#C8202F"], "Lech Poznań": ["#1D63C8", "#F2F2F2"], "Lechia Gdańsk": ["#17934B", "#F2F2F2"],
  "Legia Warszawa": ["#0E8A4C", "#F2F2F2"], "Motor Lublin": ["#F5CF00", "#1C57B0"], "Piast Gliwice": ["#1D57B0", "#D8202E"], "Pogoń Szczecin": ["#8E1B3C", "#1B3E86"],
  "Radomiak Radom": ["#1B9A52", "#F2F2F2"], "Raków Częstochowa": ["#D21F2F", "#2347A5"], "Stal Mielec": ["#2C7BD0", "#F2F2F2"], "Widzew Łódź": ["#E0242F", "#F2F2F2"],
  "Wieczysta Kraków": ["#F2C200", "#111111"], "Wisła Kraków": ["#D8202E", "#2A55B0"], "Wisła Płock": ["#1F5FC0", "#F2F2F2"], "Zagłębie Lubin": ["#F07F1E", "#13834A"],
  "Śląsk Wrocław": ["#12894A", "#D8202E"], "ŁKS Łódź": ["#ECECEC", "#D8202E"],
  // Premier League
  "AFC Bournemouth": ["#D71A28", "#222222"], "Arsenal": ["#E3192B", "#F2F2F2"], "Aston Villa": ["#7C1D45", "#8FC3EC"], "Brentford": ["#E0202B", "#F2F2F2"], "Brighton & Hove Albion": ["#1565C8", "#F2F2F2"],
  "Chelsea": ["#1747B5", "#F2F2F2"], "Coventry City": ["#62B5EA", "#F2F2F2"], "Crystal Palace": ["#1D55B0", "#C8202F"], "Everton": ["#1647A8", "#F2F2F2"], "Fulham": ["#ECECEC", "#C8202F"],
  "Hull City": ["#F39A1B", "#222222"], "Ipswich Town": ["#2059C0", "#F2F2F2"], "Leeds United": ["#ECECEC", "#F2C200"], "Liverpool": ["#C8102E", "#F6EB61"], "Manchester City": ["#6CB6E6", "#F2F2F2"],
  "Manchester United": ["#DA1F2B", "#F5D000"], "Newcastle United": ["#D9DCDD", "#222222"], "Nottingham Forest": ["#DD1F2A", "#F2F2F2"], "Sunderland": ["#E3202B", "#F2F2F2"], "Tottenham Hotspur": ["#E8EBF2", "#1C2A56"],
  // La Liga
  "Atlético Madrid": ["#CF2A33", "#29478F"], "Athletic Bilbao": ["#E3222B", "#F2F2F2"], "Barcelona": ["#A8184A", "#1F55B0"], "Celta Vigo": ["#7FB9E6", "#F2F2F2"], "Deportivo Alavés": ["#1B5DB8", "#F2F2F2"],
  "Deportivo La Coruña": ["#1F62C4", "#F2F2F2"], "Elche": ["#12874A", "#F2F2F2"], "Espanyol": ["#1C7CCB", "#F2F2F2"], "Getafe": ["#1D55B8", "#F2F2F2"], "Girona": ["#D8202E", "#F2F2F2"],
  "Levante": ["#1F4F9E", "#B01E45"], "Málaga": ["#2C93D8", "#F2F2F2"], "Mallorca": ["#D21F2F", "#222222"], "Osasuna": ["#C4182F", "#1E2F66"], "Racing Santander": ["#139650", "#F2F2F2"],
  "Rayo Vallecano": ["#ECECEC", "#E02A2F"], "Real Betis": ["#12964F", "#F2F2F2"], "Real Madrid": ["#ECECEC", "#C9A23A"], "Real Sociedad": ["#1867BC", "#F2F2F2"], "Sevilla": ["#DB1F2A", "#F2F2F2"],
  "Valencia": ["#EE7D23", "#F2F2F2"], "Villarreal": ["#F7DC1C", "#1C4FA0"], "Valladolid": ["#6B2C8E", "#F2F2F2"],
  // Serie A
  "AC Milan": ["#D3202D", "#222222"], "Atalanta": ["#1C5FB8", "#222222"], "Bologna": ["#B21F33", "#1E2F66"], "Cagliari": ["#B01E33", "#1E3A78"], "Como": ["#2463C2", "#F2F2F2"], "Empoli": ["#1C6CC4", "#F2F2F2"],
  "Fiorentina": ["#6A2F9C", "#F2F2F2"], "Frosinone": ["#F5CE00", "#1C57B0"], "Genoa": ["#B31F2E", "#1E2F66"], "Inter Milan": ["#1950B8", "#222222"], "Juventus": ["#ECECEC", "#222222"], "Lazio": ["#86C1EA", "#F2F2F2"],
  "Lecce": ["#F3C800", "#D21F2F"], "Monza": ["#DA1F2D", "#F2F2F2"], "Napoli": ["#1C96DB", "#F2F2F2"], "Parma": ["#F3CE16", "#1C4C9C"], "AS Roma": ["#9C1C33", "#F0A81C"], "Sassuolo": ["#17A05A", "#222222"],
  "Torino": ["#8C2433", "#F2F2F2"], "Udinese": ["#D9DCDD", "#222222"], "Venezia": ["#F0852A", "#16713F"],
  // Inne kluby
  "Bayern Monachium": ["#DC1732", "#1C66B2"], "Borussia Dortmund": ["#FBE000", "#222222"], "Paris Saint-Germain": ["#1D3E8C", "#DA1F3A"],
};

export const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const lumOf = h => { const [r, g, b] = hexRgb(h); return (0.3 * r + 0.59 * g + 0.11 * b) / 255; };
const dist = (a, b) => { const x = hexRgb(a), y = hexRgb(b); return Math.hypot((x[0] - y[0]) * 0.8, x[1] - y[1], (x[2] - y[2]) * 0.7); };

// Klub spoza listy (np. dopisany do Ligi Mistrzów) dostaje stały kolor wyliczony z nazwy
const SPARE = ["#C8202F", "#1D63C8", "#0E8A76", "#7A35B0", "#E07A1A", "#1C8FB8"];
const kitOf = name => KITS[name] || [SPARE[[...name].reduce((s, c) => s + c.charCodeAt(0), 0) % SPARE.length], "#F2F2F2"];

// Barwy pary: gdy główne są podobne (np. dwa czerwone kluby), goście grają w drugiej barwie, a jak i ona się zlewa, zmieniają gospodarze
export function matchColors(home, away) {
  const [h1, h2] = kitOf(home), [a1, a2] = kitOf(away);
  if (dist(h1, a1) > 95) return [h1, a1];
  const dark = c => lumOf(c) < 0.16;
  if (!dark(a2) && dist(h1, a2) > 95) return [h1, a2];
  if (!dark(h2) && dist(h2, a1) > 95) return [h2, a1];
  return [h1, lumOf(h1) > 0.6 ? "#1D63C8" : "#ECECEC"];
}
// Czytelny tekst na danym tle
export const inkOn = c => (lumOf(c) > 0.56 ? "#0C1B13" : "#fff");
