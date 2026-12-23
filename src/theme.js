// Wygląd: „auto” (jak telefon), „light” (dzień) albo „dark” (noc). Wybór pamiętamy na tym urządzeniu.
const KEY = "td-theme";
const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;

export const getTheme = () => { try { return localStorage.getItem(KEY) || "auto"; } catch { return "auto"; } };

export function applyTheme(t = getTheme()) {
  const light = t === "light" || (t === "auto" && !!mq?.matches);
  const root = document.documentElement;
  root.dataset.theme = light ? "light" : "dark";
  root.style.colorScheme = light ? "light" : "dark";
  const bg = light ? "#EDF2EC" : "#0A1410";
  root.style.background = bg;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);   // pasek przeglądarki w telefonie
}

export function setTheme(t) {
  try { localStorage.setItem(KEY, t); } catch { /* tryb prywatny: do zamknięcia karty */ }
  applyTheme(t);
}

applyTheme();   // przed pierwszym rysowaniem, żeby ekran nie mignął
mq?.addEventListener?.("change", () => applyTheme());
