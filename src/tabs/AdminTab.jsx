import { useState, useEffect, useCallback } from "react";
import { supabase, PICK_LABELS, plural, formatDate, scorePick } from "../lib";
import { MatchFormFields, useSheetClose } from "../components";

const EMPTY_MATCH = { league_id: "", home: "", away: "", match_date: "", match_time: "18:00", round: "Kolejka 1", odds_home: "", odds_draw: "", odds_away: "" };

const smallBtn = (color, rgb) => ({
  padding: "5px 12px", background: `rgba(${rgb},0.1)`, border: `1px solid rgba(${rgb},0.25)`, color,
  borderRadius: "var(--r-md)", fontSize: "var(--fs-sm)", fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
});

// Wysuwane okno od dołu ekranu
function Sheet({ title, subtitle, onClose, children }) {
  useSheetClose(onClose);
  return (
    <div className="mo" onClick={onClose}>
      <div className="mbox" onClick={e => e.stopPropagation()}>
        <div className="mh" />
        <div className="mtt">{title}</div>
        <div className="mst">{subtitle}</div>
        {children}
      </div>
    </div>
  );
}

// ── AUTOMATYCZNE KURSY: ostatnia aktualizacja i przycisk ──────────────────────
function OddsSyncPanel({ onSync }) {
  const [run, setRun] = useState(null);       // ostatnia aktualizacja kursów
  const [resRun, setResRun] = useState(null); // ostatnie sprawdzenie wyników
  const [busy, setBusy] = useState(false);
  const [showMiss, setShowMiss] = useState(false);
  const [showRes, setShowRes] = useState(false);
  const loadRun = useCallback(async () => {
    const base = () => supabase.from("odds_sync_runs").select("*").order("ran_at", { ascending: false }).limit(1);
    const [{ data: o }, { data: r }] = await Promise.all([
      base().not("trigger", "like", "%-results").maybeSingle(),
      base().like("trigger", "%-results").maybeSingle(),
    ]);
    setRun(o || null); setResRun(r || null);
  }, []);
  useEffect(() => { loadRun(); }, [loadRun]);

  const sync = async (importMatches = false, mode = "odds") => { setBusy(true); await onSync({ importMatches, mode }); await loadRun(); setBusy(false); };
  const [showAdded, setShowAdded] = useState(false);
  const fmt = r => new Date(r.ran_at).toLocaleString("pl-PL", { timeZone: "Europe/Warsaw", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const when = run && fmt(run);
  const linkBtn = { background: "none", border: "none", color: "var(--accent-light)", fontSize: "var(--fs-sm)", fontWeight: 600, cursor: "pointer", padding: 0 };
  const miss = run?.unmatched || [];

  return (
    <div className="sync-card">
      <div className="sync-top">
        <div className="min0">
          <div className="sync-title">⚡ Kursy automatyczne</div>
          <div className="sync-meta">
            {run ? <>Ostatnio: {when} ({run.trigger?.startsWith("admin") ? "ręcznie" : "automatycznie"}) · {run.updated} zmian, {run.matched} dopasowanych
              {run.trigger?.endsWith("+import") && <> · dodano {run.added} meczów</>}
              {run.credits_remaining != null && <> · limit API: {run.credits_remaining}</>}</> : "Jeszcze nie było aktualizacji"}
            {run?.error && <div className="err">⚠️ {run.error}</div>}
          </div>
        </div>
        <button className="sync-btn" onClick={() => sync(false)} disabled={busy}>{busy ? "Pobieranie..." : "Odśwież teraz"}</button>
      </div>
      <button className="sync-import" onClick={() => sync(true)} disabled={busy}>
        ⬇️ Pobierz mecze weekendu <span>Ekstraklasa, Premier League, La Liga, Serie A · automatycznie we wtorek o 8:00</span>
      </button>
      {(run?.added_list?.length > 0 || run?.import_issues?.length > 0) && (
        <div className="sync-miss">
          {run.added_list?.length > 0 && <><b className="c-win">Dodano {run.added_list.length} meczów</b>{" "}</>}
          {run.import_issues?.length > 0 && <><b>{run.import_issues.length} nie dodano</b>{" "}</>}
          <button onClick={() => setShowAdded(v => !v)} style={linkBtn}>{showAdded ? "Ukryj" : "Pokaż"}</button>
          {showAdded && <div className="mt6">
            {run.added_list?.map(m => <div key={m}>✓ {m}</div>)}
            {run.import_issues?.map(m => <div className="c-warn" key={m}>• {m}</div>)}
          </div>}
        </div>
      )}
      {miss.length > 0 && (
        <div className="sync-miss">
          <b>{miss.length} {plural(miss.length, "mecz bez dopasowania", "mecze bez dopasowania", "meczów bez dopasowania")}</b> — mają kursy wpisane ręcznie.{" "}
          <button onClick={() => setShowMiss(v => !v)} style={linkBtn}>{showMiss ? "Ukryj" : "Pokaż"}</button>
          {showMiss && <div className="mt6">{miss.map(m => <div key={m}>• {m}</div>)}</div>}
        </div>
      )}

      {/* WYNIKI */}
      <div className="sync-top sync-sep">
        <div className="min0">
          <div className="sync-title">🏁 Wyniki automatyczne</div>
          <div className="sync-meta">
            {resRun ? <>Ostatnio: {fmt(resRun)} ({resRun.trigger?.startsWith("admin") ? "ręcznie" : "automatycznie"}) · wpisano {resRun.results_saved}
              {resRun.credits_remaining != null && <> · limit API: {resRun.credits_remaining}</>}</> : "Codziennie o 18:30 i 23:15 — tylko gdy jakiś mecz czeka na wynik"}
            {resRun?.error && <div className="err">⚠️ {resRun.error}</div>}
          </div>
        </div>
        <button className="sync-btn" onClick={() => sync(false, "results")} disabled={busy}>{busy ? "Pobieranie..." : "Pobierz wyniki"}</button>
      </div>
      {(resRun?.results_list?.length > 0 || resRun?.results_issues?.length > 0) && (
        <div className="sync-miss">
          {resRun.results_list?.length > 0 && <><b className="c-win">Wpisano {resRun.results_list.length}</b>{" "}</>}
          {resRun.results_issues?.length > 0 && <><b>{resRun.results_issues.length} do wpisania ręcznie</b>{" "}</>}
          <button onClick={() => setShowRes(v => !v)} style={linkBtn}>{showRes ? "Ukryj" : "Pokaż"}</button>
          {showRes && <div className="mt6">
            {resRun.results_list?.map(m => <div key={m}>✓ {m}</div>)}
            {resRun.results_issues?.map(m => <div className="c-warn" key={m}>• {m}</div>)}
          </div>}
        </div>
      )}
    </div>
  );
}

// ── ZAKŁADKA ADMIN ────────────────────────────────────────────────────────────
export default function AdminTab({ activeLeague, activeLg, leagues, upcoming, finished, leaguePolls, pollVotes, profiles, tipStats, actions, canSync = false }) {
  const [resultModal, setResultModal] = useState(null);
  const [addModal, setAddModal] = useState(false);
  const [newMatch, setNewMatch] = useState(EMPTY_MATCH);
  const [editModal, setEditModal] = useState(null);
  const [editData, setEditData] = useState({});
  const [addPollModal, setAddPollModal] = useState(false);
  const [newPollQ, setNewPollQ] = useState("");
  const [newPollOpts, setNewPollOpts] = useState(["", ""]);

  const openEdit = m => {
    setEditData({
      league_id: m.league_id, home: m.home, away: m.away, match_date: m.match_date,
      match_time: m.match_time?.slice(0, 5), round: m.round,
      odds_home: parseFloat(m.odds_home).toFixed(2), odds_draw: parseFloat(m.odds_draw).toFixed(2), odds_away: parseFloat(m.odds_away).toFixed(2),
      odds_manual: !!m.odds_manual,
      special: !!m.special, special_title: m.special_title || "", special_image: m.special_image || "",
    });
    setEditModal(m);
  };

  // Wynik zawsze bramkowy (np. 2:1); 1/X/2 baza wylicza z bramek i od razu rozlicza typy
  const [score, setScore] = useState({ home: "", away: "" });
  const openResult = m => { setScore({ home: m.score_home ?? 0, away: m.score_away ?? 0 }); setResultModal(m); };
  const bump = (side, d) => setScore(sc => ({ ...sc, [side]: Math.min(30, Math.max(0, (Number.isInteger(+sc[side]) ? +sc[side] : 0) + d)) }));
  const scoreOk = [score.home, score.away].every(v => v !== "" && Number.isInteger(+v) && +v >= 0 && +v <= 30);
  const handleSaveScore = async () => {
    if (scoreOk && await actions.saveResult(resultModal.id, null, { home: +score.home, away: +score.away })) setResultModal(null);
  };
  const handleAddMatch = async () => { if (await actions.addMatch(newMatch)) { setAddModal(false); setNewMatch(EMPTY_MATCH); } };
  const handleSaveEdit = async () => { if (await actions.updateMatch(editModal.id, editData)) setEditModal(null); };
  const handleAddPoll = async () => {
    if (await actions.addPoll(activeLeague, newPollQ, newPollOpts)) {
      setNewPollQ(""); setNewPollOpts(["", ""]); setAddPollModal(false);
    }
  };

  return (
    <>
      {canSync && <OddsSyncPanel onSync={actions.syncOdds} />}
      <div className="sh">Panel — {activeLg?.name}</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button className="mprim" style={{ flex: 1 }} onClick={() => setAddModal(true)}>+ Mecz</button>
        <button className="adm-poll-btn" onClick={() => setAddPollModal(true)}
>
          + Ankieta
        </button>
      </div>

      {/* ANKIETY */}
      {leaguePolls.length > 0 && <>
        <div className="sh">Ankiety</div>
        <div className="rc" style={{ marginBottom: 16 }}>
          {leaguePolls.map((poll, i, arr) => (
            <div key={poll.id} style={{ padding: "12px 16px", borderBottom: i < arr.length - 1 ? "1px solid rgba(var(--ink-rgb),0.05)" : "none" }}>
              <div className="adm-poll-q">{poll.question}</div>
              <div className="adm-poll-meta">
                {(n => `${n} ${plural(n, "głos", "głosy", "głosów")}`)(pollVotes.filter(v => v.poll_id === poll.id).length)} ·{" "}
                <span style={{ color: poll.status === "active" ? "var(--win)" : "var(--warn)" }}>{poll.status === "active" ? "Aktywna" : "Zamknięta"}</span>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                {poll.status === "active" && <button onClick={() => actions.closePoll(poll.id)} style={smallBtn("var(--warn)", "var(--warn-rgb)")}>Zamknij</button>}
                <button onClick={() => actions.deletePoll(poll.id)} style={smallBtn("var(--loss)", "var(--loss-rgb)")}>Usuń</button>
              </div>
            </div>
          ))}
        </div>
      </>}

      {/* NADCHODZĄCE + kto nie wytypował */}
      {upcoming.length > 0 && <>
        <div className="sh">Nadchodzące</div>
        <div className="rc mb10">
          {upcoming.map((m, i) => {
            const tipped = new Set(tipStats[m.id]?.tipped || []);
            const notTipped = profiles.filter(p => !tipped.has(p.id));
            return (
              <div key={m.id} style={{ borderBottom: i < upcoming.length - 1 ? "1px solid rgba(var(--ink-rgb),0.05)" : "none" }}>
                <div className="ar bb0">
                  <div className="grow">
                    <div className="an">{m.special && "🔥 "}{m.home} vs {m.away}</div>
                    <div className="at">{formatDate(m.match_date)} · {m.match_time?.slice(0, 5)} · {m.round}{m.special ? " · mecz specjalny" : ""}</div>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                    <button className="aedt" onClick={() => openEdit(m)}>Edytuj</button>
                    <button className="ares-btn" onClick={() => openResult(m)}>Wynik</button>
                  </div>
                </div>
                <div className="adm-pad">
                  {notTipped.length === 0 ? (
                    <div className="adm-ok">✓ Wszyscy wytypowali</div>
                  ) : (
                    <>
                      <div className="cap mb5">
                        Brak typu ({notTipped.length}):
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                        {notTipped.map(p => (
                          <span className="chip-warn" key={p.id}>
                            {p.name}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </>}

      {/* ZAKOŃCZONE */}
      {finished.length > 0 && <>
        <div className="sh">Zakończone</div>
        <div className="rc">
          {finished.map((m, i) => (
            <div key={m.id} className="ar" style={{ borderBottom: i < finished.length - 1 ? "1px solid rgba(var(--ink-rgb),0.05)" : "none" }}>
              <div className="grow">
                <div className="an">{m.special && "🔥 "}{m.home} vs {m.away}</div>
                <div className="at c-accent">Wynik: {m.score_home != null ? `${m.score_home}:${m.score_away} (${PICK_LABELS[m.result]})` : PICK_LABELS[m.result]}</div>
              </div>
              <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                <button className="aedt" onClick={() => openEdit(m)}>Edytuj</button>
                <button className="ares-btn" onClick={() => openResult(m)}>Popraw</button>
              </div>
            </div>
          ))}
        </div>
      </>}

      {/* OKNA */}
      {resultModal && (
        <Sheet title={`${resultModal.home} vs ${resultModal.away}`}
          subtitle={resultModal.special ? "Mecz specjalny — wpisz wynik bramkowy" : "Wpisz wynik meczu — zwycięzcę policzę sam"} onClose={() => setResultModal(null)}>
          <div className="score-in">
            {["home", "away"].map((side, i) => (
              <div key={side} className="score-side">
                {i === 1 && <b className="score-colon">:</b>}
                <label>
                  <span>{resultModal[side]}</span>
                  <span className="score-step">
                    <button type="button" onClick={() => bump(side, -1)} aria-label={`Mniej bramek: ${resultModal[side]}`}>−</button>
                    <input className="mi" type="number" inputMode="numeric" min="0" max="30" value={score[side]}
                      onChange={e => setScore({ ...score, [side]: e.target.value })} onFocus={e => e.target.select()} />
                    <button type="button" onClick={() => bump(side, 1)} aria-label={`Więcej bramek: ${resultModal[side]}`}>+</button>
                  </span>
                </label>
              </div>
            ))}
          </div>
          <button className="mprim" disabled={!scoreOk} onClick={handleSaveScore}>
            {scoreOk ? <>Zapisz {+score.home}:{+score.away} · {(() => { const p = scorePick(+score.home, +score.away); return p === "draw" ? "remis" : `wygrywa ${p === "home" ? resultModal.home : resultModal.away}`; })()}</> : "Wpisz liczbę bramek (0–30)"}
          </button>
          <button className="msec" style={{ marginTop: 12 }} onClick={() => setResultModal(null)}>Anuluj</button>
        </Sheet>
      )}

      {addModal && (
        <Sheet title="Dodaj mecz ⚽" subtitle="Wypełnij dane meczu" onClose={() => setAddModal(false)}>
          <MatchFormFields data={newMatch} onChange={setNewMatch} leagues={leagues} />
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
            <button className="mprim" onClick={handleAddMatch}>Dodaj mecz</button>
            <button className="msec" onClick={() => setAddModal(false)}>Anuluj</button>
          </div>
        </Sheet>
      )}

      {editModal && (
        <Sheet title="Edytuj mecz ✏️" subtitle="Zmień dane meczu" onClose={() => setEditModal(null)}>
          <MatchFormFields data={editData} onChange={setEditData} leagues={leagues} />
          <label className="auto-toggle">
            <input type="checkbox" checked={!editData.odds_manual} onChange={e => setEditData({ ...editData, odds_manual: !e.target.checked })} />
            <span>
              Aktualizuj kursy automatycznie
              <small>{editData.odds_manual
                ? "Kursy są ustawione ręcznie — automat ich nie zmienia."
                : "Jeśli zmienisz kursy ręcznie, automat dla tego meczu się wyłączy."}</small>
            </span>
          </label>
          <label className="auto-toggle">
            <input type="checkbox" checked={!!editData.special} onChange={e => setEditData({ ...editData, special: e.target.checked })} />
            <span>
              Mecz specjalny
              <small>Gracze typują dokładny wynik: trafiony wynik = kurs × 3, sam zwycięzca/remis = kurs.</small>
            </span>
          </label>
          {editData.special && <>
            <input className="mi" placeholder="Nazwa na karcie (np. El Clásico)" value={editData.special_title} onChange={e => setEditData({ ...editData, special_title: e.target.value })} />
            <input className="mi" placeholder="Link do grafiki (np. z Supabase Storage)" value={editData.special_image} onChange={e => setEditData({ ...editData, special_image: e.target.value })} />
          </>}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
            <button className="mprim" onClick={handleSaveEdit}>Zapisz zmiany</button>
            <button className="msec" onClick={() => setEditModal(null)}>Anuluj</button>
          </div>
        </Sheet>
      )}

      {addPollModal && (
        <Sheet title="🗳️ Dodaj ankietę" subtitle="Zbierz opinie od uczestników" onClose={() => setAddPollModal(false)}>
          <input className="mi" placeholder="Pytanie (np. Który trener odejdzie pierwszy?)" value={newPollQ} onChange={e => setNewPollQ(e.target.value)} />
          <div className="cap adm-cap">Odpowiedzi</div>
          {newPollOpts.map((opt, i) => (
            <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
              <input className="mi" style={{ marginBottom: 0, flex: 1 }} placeholder={`Odpowiedź ${i + 1}`} value={opt}
                onChange={e => { const o = [...newPollOpts]; o[i] = e.target.value; setNewPollOpts(o); }} />
              {newPollOpts.length > 2 && (
                <button className="adm-del" onClick={() => setNewPollOpts(prev => prev.filter((_, j) => j !== i))}
>✕</button>
              )}
            </div>
          ))}
          {newPollOpts.length < 6 && (
            <button className="adm-add-opt" onClick={() => setNewPollOpts(prev => [...prev, ""])}
>
              + Dodaj odpowiedź
            </button>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <button className="mprim" onClick={handleAddPoll}>Dodaj ankietę</button>
            <button className="msec" onClick={() => setAddPollModal(false)}>Anuluj</button>
          </div>
        </Sheet>
      )}
    </>
  );
}
