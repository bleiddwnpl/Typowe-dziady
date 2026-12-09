import { useMemo, useState } from "react";
import { buildLeaderboard, couponMatchesById, buildCouponLedger, money, zl, COUPON_STAKE, firstRealCouponWeekend, weekendLabel,
  COUPON_MAX_PICKS, COUPON_SIZE, COUPON_MIN_VOTES, STAKE_TAX, WIN_TAX, WIN_TAX_THRESHOLD, couponPayout, SPECIAL_EXACT_MULT, JOKER_MULT, DZIAD_MIN_TIPS } from "../lib";
import { ClubAvatar, JokerCard } from "../components";

const ODDS_API = <a href="https://the-odds-api.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-light)", fontWeight: 700 }}>The Odds API</a>;

// Najważniejsze zasady w kilku linijkach
const CHEAT = [
  ["⏱️", <>Typujesz <b>1, X lub 2</b> do startu meczu</>],
  ["🎯", <>Trafiony typ = <b>punkty jak kurs</b>, pudło = 0</>],
  ["⭐", <>Najlepszy w kolejce dostaje <b>gwiazdkę</b></>],
  ["🏆", <>Wygrywa <b>suma punktów</b> ze wszystkich lig</>],
  [<JokerCard size="xs" />, <>Joker raz na weekend: trafienie <b>kurs × {JOKER_MULT}</b>, pudło <b>minus kurs</b></>],
  ["🔥", <>Mecz specjalny: dokładny wynik = <b>kurs × {SPECIAL_EXACT_MULT}</b></>],
  ["🧾", <>Kupon weekendu: typy <b>do piątku 12:00</b></>],
];

// Szczegóły jako pytania — rozwijają się po dotknięciu
const QA = [
  ["Ile punktów dostanę za trafiony typ?",
    <>Tyle, ile wynosił kurs na Twój typ — np. trafione „1” po kursie 2.10 to <b>2.10 pkt</b>. Pudło to 0 pkt (z jokerem: minus kurs). Liczymy ostatni kurs przed rozpoczęciem meczu, ten sam dla wszystkich, bez względu na to, kiedy typowałeś.</>],
  ["Do kiedy mogę zmienić typ?",
    <>Do godziny rozpoczęcia meczu. Potem typowanie jest zablokowane, a typy wszystkich graczy się odsłaniają.</>],
  ["Jak działają gwiazdki?",
    <>Gracz z najwyższą sumą punktów w kolejce dostaje gwiazdkę ⭐. Przy remisie gwiazdkę dostają wszyscy z najlepszym wynikiem. Licznik gwiazdek widać w tabeli.</>],
  ["Kto zostaje Dziadem miesiąca?",
    <>Na początku każdego miesiąca ogłaszamy Dziada poprzedniego miesiąca (wszystkie ligi razem). Od grudnia liczy się <b>średnia punktów na typ</b>, a nie suma — Dziadem zostaje ten, kto najsłabiej typował, a nie ten, kto typował najmniej. Biorą udział gracze z co najmniej {DZIAD_MIN_TIPS} typami w miesiącu. To tylko wyróżnienie, nie wpływa na punkty.</>],
  ["Kto wygrywa sezon?",
    <>Gracz z największą sumą punktów <b>ze wszystkich lig razem</b> — to tabela „Wszystkie ligi” w zakładce Tabela. Ekstraklasa ma dodatkowo osobny ranking z własną nagrodą.</>],
  ["Jak działa joker?",
    <>Co weekend (mecze od piątku do poniedziałku, wszystkie ligi razem) masz <b>jednego jokera</b>. Kładziesz go na swój typ przyciskiem z kartą przy meczu. Trafiony typ z jokerem to <b>kurs × {JOKER_MULT}</b> — np. 2.10 daje 6.30 pkt. Pudło z jokerem zabiera <b>tyle punktów, ile wynosił kurs</b> — np. −2.10 pkt. Jokera możesz przenosić i zdejmować do rozpoczęcia meczu, na którym leży; potem zostaje. Niezagrany przepada. Nie działa na mecz specjalny. Po rozpoczęciu meczu wszyscy widzą, kto zagrał na nim jokera.</>],
  ["Jak działa mecz specjalny?",
    <>Przy wybranych hitach (np. El Clásico) zamiast 1, X lub 2 wpisujesz <b>dokładny wynik</b>. Trafiony dokładny wynik = kurs × {SPECIAL_EXACT_MULT}, trafiony tylko zwycięzca albo remis = zwykły kurs, pudło = 0 pkt. Wynik zmienisz do rozpoczęcia meczu.</>],
  ["Jak działa Strefa kuponów?",
    <>Do <b>piątku 12:00</b> każdy może dodać do {COUPON_MAX_PICKS} typów na weekendowe mecze ligowe (bez Ligi Mistrzów). Na kupon trafia {COUPON_SIZE} typów z największą liczbą głosów (każdy musi mieć min. {COUPON_MIN_VOTES} głosy). Kursy na kuponie to kursy z piątku z 8:00 — późniejsze zmiany już go nie ruszają. Kupon nie wpływa na punkty w tabeli.</>],
  ["Za ile gramy kupon i jakie są podatki?",
    <>Gramy za <b>{COUPON_STAKE} zł</b>. Bukmacher pobiera {Math.round(STAKE_TAX * 100)}% podatku od stawki, więc w grze jest {zl(couponPayout(1).inPlay)}. Od wygranej powyżej {WIN_TAX_THRESHOLD} zł potrąca dodatkowo {Math.round(WIN_TAX * 100)}% podatku.</>],
  ["Jak działa pula z kuponów?",
    <>Admin stawia {COUPON_STAKE} zł na każdy kupon. Gdy kupon wejdzie, wygrana po podatkach minus stawka <b>trafia do puli</b> — ale dopóki bilans wszystkich kuponów jest na minusie, wygrane najpierw zwracają adminowi postawione stawki. Bilans liczymy przez cały sezon, więc przegrany kupon zmniejsza pulę o {COUPON_STAKE} zł. Na koniec sezonu pula dzieli się: 1. miejsce 35%, 2. miejsce 20%, 3. miejsce 10%, zwycięzca Ekstraklasy 35% — na dokładkę do nagród gwarantowanych. Liczą się kupony od weekendu {weekendLabel(firstRealCouponWeekend())}.</>],
  ["Kto może pisać na tablicy?",
    <>Każdy. Na stronie głównej dodajesz wpis: tekst, film z YouTube, wpis z X albo link. Pod każdym wpisem, ankietą, podsumowaniem kolejki i Dziadem miesiąca można komentować. Swój wpis i komentarz możesz usunąć. Admin usuwa treści nieodpowiednie i przypina ważne ogłoszenia na górze.</>],
  ["Kiedy dodają się mecze?",
    <>Mecze najbliższego weekendu (od piątku do poniedziałku) z Ekstraklasy, Premier League, La Liga i Serie A dodają się same <b>we wtorek o 8:00</b>. Mecze Ligi Mistrzów dodaje admin.</>],
  ["Skąd są kursy i kiedy się zmieniają?",
    <>Kursy odświeżają się <b>codziennie o 8:00</b>. To mediana kursów bukmacherów europejskich z serwisu {ODDS_API}, więc mogą różnić się o kilka setnych od polskich bukmacherów. Strzałka ▲ lub ▼ przy kursie pokazuje, że od dodania meczu kurs wzrósł lub spadł.</>],
  ["Kiedy pojawiają się wyniki?",
    <>Codziennie <b>o 18:30 i 23:15</b> wyniki zakończonych meczów wpisują się same, a razem z nimi rozliczają się typy, tabela, gwiazdki i podsumowanie kolejki.</>],
  ["Co, gdy mecz zostanie przełożony albo czegoś brakuje?",
    <>Jeśli wyniku nie ma jeszcze w serwisie (np. mecz się przedłużył albo został przełożony), pojawi się przy kolejnej aktualizacji albo wpisze go admin. Admin może w każdej chwili poprawić mecz, kurs lub wynik ręcznie. Wszystkie godziny są w czasie polskim.</>],
];

// ── ZAKŁADKA REGULAMIN ────────────────────────────────────────────────────────
export default function RulesTab({ profiles, tips, matches, leagues, userId, couponPicks = [], couponOdds = {} }) {
  const { globalLb, ekstraLb } = useMemo(() => {
    const ekstraId = leagues.find(l => l.name === "Ekstraklasa")?.id;
    return {
      globalLb: buildLeaderboard(profiles, tips, matches, matches.map(m => m.id)),
      ekstraLb: buildLeaderboard(profiles, tips, matches, matches.filter(m => m.league_id === ekstraId).map(m => m.id)),
    };
  }, [profiles, tips, matches, leagues]);
  const ledger = useMemo(() => buildCouponLedger(couponPicks, couponMatchesById(matches, couponOdds)), [couponPicks, matches, couponOdds]);
  const [openQ, setOpenQ] = useState(null);

  // Nagroda = kwota gwarantowana + udział w puli z kuponów
  const look = {
    p1: { name: "1. miejsce (wszystkie ligi)", color: "#ffd700", bg: "rgba(255,215,0,0.08)", leader: globalLb[0] },
    p2: { name: "2. miejsce (wszystkie ligi)", color: "#c0c0c0", bg: "rgba(192,192,192,0.08)", leader: globalLb[1] },
    p3: { name: "3. miejsce (wszystkie ligi)", color: "#cd7f32", bg: "rgba(205,127,50,0.08)", leader: globalLb[2] },
    ekstra: { name: "Klasyfikacja Ekstraklasy — 1. miejsce", color: "#f97316", bg: "rgba(249,115,22,0.08)", leader: ekstraLb[0] },
  };
  const prizes = ledger.prizes.map(p => ({ ...p, ...look[p.key] }));

  return (
    <>
      <div className="sh">Nagrody</div>
      <div className="rc" style={{ marginBottom: 10 }}>
        <div className="rp-pool">
          <span>💰 Pula z kuponów</span>
          <b>{zl(ledger.pool)}</b>
        </div>
        {prizes.map((r, i, arr) => (
          <div key={r.name} className="prow" style={{ borderBottom: i < arr.length - 1 ? "1px solid rgba(var(--ink-rgb),0.05)" : "none", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", width: "100%", gap: 12 }}>
              <div className="pic2" style={{ background: r.bg }}>{r.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="pnm">{r.name}</div>
                <div className="psub">
                  <span>{r.guaranteed} zł gwarancji</span> + <span><b>{zl(r.bonus)}</b> z puli ({Math.round(r.share * 100)}%)</span>
                </div>
              </div>
              <div className="pamt" style={{ color: r.color }}>{r.bonus > 0 ? money(r.total) : r.guaranteed}<span className="cur">zł</span></div>
            </div>
            {r.leader && r.leader.points > 0 ? (
              <div style={{ display: "flex", alignItems: "center", gap: 8, paddingLeft: 60, width: "100%" }}>
                <ClubAvatar favoriteTeam={r.leader.favorite_team} name={r.leader.name} size={22} />
                <span style={{ fontSize: 13, fontWeight: 700, color: "rgba(var(--ink-rgb),0.7)" }}>{r.leader.name}</span>
                {r.leader.id === userId && <span className="lbme">TY</span>}
                <span style={{ marginLeft: "auto", fontSize: 12, fontWeight: 700, color: "rgba(var(--ink-rgb),0.4)" }}>{r.leader.points.toFixed(2)} pkt</span>
              </div>
            ) : (
              <div style={{ paddingLeft: 60, fontSize: 12, color: "rgba(var(--ink-rgb),0.2)" }}>Brak danych</div>
            )}
          </div>
        ))}
      </div>

      <div className="sh" style={{ marginTop: 16 }}>Zasady w skrócie</div>
      <div className="cheat">
        {CHEAT.map(([ic, txt], i) => <div key={i}><i aria-hidden="true">{ic}</i><span>{txt}</span></div>)}
      </div>

      <div className="sh" style={{ marginTop: 16 }}>Pytania</div>
      <div className="qa">
        {QA.map(([q, a], i) => {
          const open = openQ === i;
          return (
            <div key={q} className={open ? "open" : ""}>
              <button className="qa-q" aria-expanded={open} onClick={() => setOpenQ(open ? null : i)}>
                <span>{q}</span><span className="qa-ch" aria-hidden="true">›</span>
              </button>
              {open && <div className="qa-a">{a}</div>}
            </div>
          );
        })}
      </div>
    </>
  );
}
