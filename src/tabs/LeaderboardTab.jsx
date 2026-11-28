import { useState, useMemo } from "react";
import { buildPlayerStats, plural } from "../lib";
import { ClubAvatar, useSheetClose } from "../components";

const pctFmt = v => `${v}%`;
const oddsFmt = v => v.toFixed(2);
const ROWS = [
  ["Skuteczność", s => s.pct, pctFmt],
  ["Na faworyta", s => s.favPct, pctFmt],
  ["Na niespodziankę", s => s.upsPct, pctFmt],
  ["Najdłuższa seria", s => s.longestStreak, v => `${v}`],
  ["Najwyższy kurs", s => s.bestOdds?.odds ?? null, oddsFmt],
  ["Średni trafiony kurs", s => s.avgOdds, oddsFmt],
];

// Porównanie: wybrany gracz kontra Ty (albo same Twoje liczby po kliknięciu siebie)
function CompareSheet({ other, me, finished, tips, scopeText, onClose }) {
  useSheetClose(onClose);
  const isSelf = other.id === me?.id;
  const a = useMemo(() => buildPlayerStats(other.id, tips, finished), [other.id, tips, finished]);
  const b = useMemo(() => (me ? buildPlayerStats(me.id, tips, finished) : null), [me, tips, finished]);

  let myWins = 0, compared = 0;
  const rows = ROWS.map(([label, get, fmt]) => {
    const va = get(a), vb = b ? get(b) : null;
    let winA = false, winB = false;
    if (!isSelf && va != null && vb != null && va !== vb) {
      compared++;
      if (va > vb) winA = true; else { winB = true; myWins++; }
    }
    return { label, va: va == null ? "—" : fmt(va), vb: vb == null ? "—" : fmt(vb), winA, winB };
  });

  return (
    <div className="mo" onClick={onClose}>
      <div className="mbox" onClick={e => e.stopPropagation()}>
        <div className="mh" />
        {isSelf ? (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <ClubAvatar favoriteTeam={other.favorite_team} name={other.name} size={38} />
              <div>
                <div className="mtt" style={{ marginBottom: 0 }}>Twoje statystyki</div>
                <div className="mst" style={{ marginBottom: 0 }}>{a.settled} {plural(a.settled, "rozstrzygnięty typ", "rozstrzygnięte typy", "rozstrzygniętych typów")} {scopeText}</div>
              </div>
            </div>
            {rows.map(r => (
              <div key={r.label} className="cmp" style={{ gridTemplateColumns: "1fr 70px" }}>
                <div className="m" style={{ textAlign: "left", fontSize: 13 }}>{r.label}</div>
                <div className="v">{r.va}</div>
              </div>
            ))}
          </>
        ) : (
          <>
            <div className="cmp-head">
              <div className="cmp-p"><ClubAvatar favoriteTeam={other.favorite_team} name={other.name} size={38} /><span>{other.name}</span></div>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "rgba(var(--ink-rgb),0.35)" }}>VS</div>
              <div className="cmp-p"><ClubAvatar favoriteTeam={me?.favorite_team} name={me?.name || ""} size={38} /><span>Ty</span></div>
            </div>
            {rows.map(r => (
              <div key={r.label} className="cmp">
                <div className={`v ${r.winA ? "win" : r.winB ? "lose" : ""}`}>{r.va}</div>
                <div className="m">{r.label}</div>
                <div className={`v ${r.winB ? "win" : r.winA ? "lose" : ""}`}>{r.vb}</div>
              </div>
            ))}
            {compared > 0 && (
              <div style={{ textAlign: "center", fontSize: 13, color: "rgba(var(--ink-rgb),0.65)", marginTop: 12 }}>
                {myWins > compared / 2 ? `Wygrywasz w ${myWins} z ${compared} kategorii 💪`
                  : myWins === compared / 2 ? `Remis: po ${myWins} kategorie dla każdego 🤝`
                  : `${other.name} wygrywa w ${compared - myWins} z ${compared} kategorii`}
              </div>
            )}
          </>
        )}
        <button className="msec" style={{ marginTop: 16 }} onClick={onClose}>Zamknij</button>
      </div>
    </div>
  );
}

// ── ZAKŁADKA TABELA ───────────────────────────────────────────────────────────
// Strzałka zmiany miejsca pod numerem pozycji
function Delta({ d }) {
  if (d > 0) return <small className="tb-up">▲{d}</small>;
  if (d < 0) return <small className="tb-down">▼{-d}</small>;
  return <small className="tb-same">–</small>;
}

// ── ZAKŁADKA TABELA — jak tablica wyników ─────────────────────────────────────
export default function LeaderboardTab({ lb, roundStars, rankChanges, userId, activeLg, finished, tips, scope, onScope }) {
  const [selected, setSelected] = useState(null);
  const me = lb.find(u => u.id === userId);
  const open = u => setSelected(u);
  const all = scope === "all";

  return (
    <>
      {/* Przełącznik: tabela ogólna (główne nagrody) albo wybrana liga */}
      <div className="lb-scope" role="tablist">
        <button role="tab" aria-selected={all} className={all ? "on" : ""} onClick={() => onScope("all")}>Wszystkie ligi</button>
        <button role="tab" aria-selected={!all} className={!all ? "on" : ""} onClick={() => onScope("league")}>{activeLg?.name || "Liga"}</button>
      </div>
      <div className="sh">{all ? "Klasyfikacja ogólna" : `Klasyfikacja — ${activeLg?.name || ""}`}</div>
      {lb.length === 0 && <div className="empty"><div className="ei">🏆</div><div className="et">Brak uczestników</div></div>}
      {lb.length > 0 && (
        <div style={{ fontSize: 11, color: "rgba(var(--ink-rgb),0.5)", margin: "-4px 2px 8px" }}>
          {all ? "Suma punktów ze wszystkich lig — o to gramy o główne nagrody · " : ""}
          {rankChanges ? `Zmiany pozycji ${rankChanges.label} · ` : ""}Dotknij gracza, żeby porównać się z nim
        </div>
      )}

      <div className="tb-list">
        {lb.map((u, i) => (
          <div key={u.id} className={`tb-row ${u.id === userId ? "me" : ""} ${i === 0 ? "lead" : ""}`}
            onClick={() => open(u)} role="button" tabIndex={0}
            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(u); } }}>
            <div className={`tb-pos ${i < 3 ? `g${i + 1}` : ""}`}>
              {i + 1}
              {rankChanges && <Delta d={rankChanges.changes[u.id]} />}
            </div>
            <ClubAvatar favoriteTeam={u.favorite_team} name={u.name} size={32} />
            <div style={{ minWidth: 0 }}>
              <div className="tb-nm">
                {u.name}
                {u.id === userId && <span className="ty">Ty</span>}
                {roundStars[u.id] > 0 && <span className="st">★{roundStars[u.id]}</span>}
              </div>
              <div className="tb-sub">
                {u.correct} {plural(u.correct, "trafiony", "trafione", "trafionych")}, bilans{" "}
                <span className={u.balance >= 0 ? "plus" : "minus"}>{u.balance >= 0 ? "+" : "−"}{Math.abs(u.balance).toFixed(0)} zł</span>
              </div>
            </div>
            <div className="tb-pts">{u.points.toFixed(2)}</div>
          </div>
        ))}
      </div>

      {selected && <CompareSheet other={selected} me={me} finished={finished} tips={tips} scopeText={all ? "we wszystkich ligach" : "w tej lidze"} onClose={() => setSelected(null)} />}
    </>
  );
}
