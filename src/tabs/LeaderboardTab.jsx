import { useState, useMemo } from "react";
import { buildPlayerStats, plural } from "../lib";
import { ClubAvatar, useSheetClose } from "../components";
import { Eleven } from "../Shoot";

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
                <div className="mtt mb0">Twoje statystyki</div>
                <div className="mst mb0">{a.settled} {plural(a.settled, "rozstrzygnięty typ", "rozstrzygnięte typy", "rozstrzygniętych typów")} {scopeText}</div>
              </div>
            </div>
            {rows.map(r => (
              <div key={r.label} className="cmp" style={{ gridTemplateColumns: "1fr 70px" }}>
                <div className="m cmp-lbl">{r.label}</div>
                <div className="v">{r.va}</div>
              </div>
            ))}
          </>
        ) : (
          <>
            <div className="cmp-head">
              <div className="cmp-p"><ClubAvatar favoriteTeam={other.favorite_team} name={other.name} size={38} /><span>{other.name}</span></div>
              <div className="cmp-vs">VS</div>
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
              <div className="cmp-verdict">
                {myWins > compared / 2 ? `Wygrywasz w ${myWins} z ${compared} kategorii 💪`
                  : myWins === compared / 2 ? `Remis: po ${myWins} kategorie dla każdego 🤝`
                  : `${other.name} wygrywa w ${compared - myWins} z ${compared} kategorii`}
              </div>
            )}
          </>
        )}
        <button className="msec mt16" onClick={onClose}>Zamknij</button>
      </div>
    </div>
  );
}

// ── ZAKŁADKA TABELA ───────────────────────────────────────────────────────────
// Strzałka zmiany miejsca pod numerem pozycji
function Delta({ d }) {
  if (d > 0) return <small className="up">▲{d}</small>;
  if (d < 0) return <small className="dn">▼{-d}</small>;
  return null;
}
const gap = (a, b) => (a.points - b.points).toFixed(2);

export default function LeaderboardTab({ lb, roundStars, rankChanges, userId, finished, tips, scope }) {
  const [selected, setSelected] = useState(null);
  const pos = lb.findIndex(u => u.id === userId);
  const me = lb[pos];
  const all = scope === "all";
  const above = pos > 0 ? lb[pos - 1] : null;

  return (
    <>
      {lb.length === 0 && <div className="empty"><div className="et">Brak uczestników</div></div>}
      {lb.length > 1 && <Eleven lb={lb} userId={userId} onPick={setSelected} />}
      {me && lb.length > 1 && (
        <p className="xi-note"><b>{above ? `${above.name} ma o ${gap(above, me)} pkt więcej od Ciebie.` : "Prowadzisz."}</b> Ostatni stoi na bramce.</p>
      )}

      <div className="tb">
        {lb.map((u, i) => (
          <button key={u.id} className={`tbr ${u.id === userId ? "me" : ""}`} onClick={() => setSelected(u)}>
            <span className={`p ${i < 3 ? `g${i + 1}` : ""}`}>{i + 1}{rankChanges && <Delta d={rankChanges.changes[u.id]} />}</span>
            <ClubAvatar favoriteTeam={u.favorite_team} name={u.name} size={38} />
            <span className="min0">
              <span className="n"><span className={u.name.length > 14 ? "long" : ""}>{u.name}</span>{u.id === userId && <span className="ty">Ty</span>}</span>
              <div className="d">{u.correct} {plural(u.correct, "trafiony", "trafione", "trafionych")}{roundStars[u.id] > 0 && <> · <em>★ {roundStars[u.id]}</em></>}</div>
            </span>
            <span className="v">{u.points.toFixed(2)}<small>{u.balance >= 0 ? "+" : "−"}{Math.abs(u.balance).toFixed(0)} zł</small></span>
          </button>
        ))}
      </div>
      {lb.length > 0 && (
        <div className="tb-foot">
          Dotknij gracza, żeby porównać się z nim.{all ? " Suma ze wszystkich lig decyduje o głównych nagrodach." : ""}
          {" "}Pod punktami bilans, gdyby na każdy typ stawiać tyle samo.{rankChanges ? ` Strzałki: zmiana pozycji ${rankChanges.label}.` : ""}
        </div>
      )}

      {selected && <CompareSheet other={selected} me={me} finished={finished} tips={tips} scopeText={all ? "we wszystkich ligach" : "w tej lidze"} onClose={() => setSelected(null)} />}
    </>
  );
}
