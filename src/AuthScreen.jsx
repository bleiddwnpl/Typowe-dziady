import { useState } from "react";
import { supabase } from "./lib";
import { css } from "./styles";
import { PitchMark } from "./components";

// Adres do kontaktu przy problemach z logowaniem — ustawiany w Vercel jako zmienna środowiskowa VITE_HELP_EMAIL
const HELP_EMAIL = import.meta.env.VITE_HELP_EMAIL || "";
// Tapeta w tle ekranu logowania
const LOGIN_BG = "https://lutrkrahqwumjlsatzzd.supabase.co/storage/v1/object/public/Legia/Sn.jpeg";

// ── LOGOWANIE / REJESTRACJA / NOWE HASŁO ──────────────────────────────────────
export default function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("login"); // "login" | "register" | "reset"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resetSent, setResetSent] = useState(false);

  const go = m => { setMode(m); setError(""); setResetSent(false); };

  const submit = async e => {
    e.preventDefault();
    setError("");
    if (mode === "reset") {
      if (!email.trim()) { setError("Wpisz swój adres e-mail"); return; }
      setLoading(true);
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: window.location.origin });
      setLoading(false);
      if (error) { setError("Nie znaleziono konta z tym adresem"); return; }
      setResetSent(true);
      return;
    }
    setLoading(true);
    if (mode === "login") {
      const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) { setError("Nieprawidłowy e-mail lub hasło"); setLoading(false); return; }
      onAuth(data.user);
    } else {
      if (!name.trim()) { setError("Wpisz swoje imię lub pseudonim"); setLoading(false); return; }
      const { data, error } = await supabase.auth.signUp({ email: email.trim(), password, options: { data: { name: name.trim() } } });
      if (error) { setError(error.message); setLoading(false); return; }
      if (data.user) {
        await supabase.from("profiles").upsert({ id: data.user.id, name: name.trim(), is_admin: false });
        onAuth(data.user);
      }
    }
    setLoading(false);
  };

  const title = { login: "Zaloguj się", register: "Załóż konto", reset: "Nowe hasło" }[mode];
  const cta = { login: "Zaloguj się", register: "Załóż konto", reset: "Wyślij link" }[mode];

  return (
    <>
      <style>{css}</style>
      <div className="lg-screen">
        <div className="lg-bg" aria-hidden="true" style={{ backgroundImage: `url('${LOGIN_BG}')` }} />
        <main className="lg-main">
          <div className="lg-brand"><PitchMark />TYPOWE <span>DZIADY</span></div>
          <div className="lg-space" />

          <h1 className="lg-h1">Typuj mecze<br />z ekipą.</h1>
          <p className="lg-lead">
            Strzelasz, kto wygra, zbierasz punkty i docinasz kumplom na czacie.
            Najlepszy zgarnia chwałę i nagrody, najsłabszy zostaje Dziadem miesiąca.
          </p>

          <form className="lg-card" onSubmit={submit} noValidate>
            <h2 className="lg-title">{title}</h2>

            {mode === "reset" && (
              <p className="lg-note">{resetSent ? "Link wysłany — sprawdź skrzynkę, także folder spam." : "Podaj e-mail konta, wyślemy link do ustawienia nowego hasła."}</p>
            )}

            {mode === "register" && (
              <label className="lg-field">
                <span>Imię lub pseudonim</span>
                <input value={name} onChange={e => setName(e.target.value)} autoComplete="nickname" maxLength={30} />
              </label>
            )}

            {!(mode === "reset" && resetSent) && (
              <label className="lg-field">
                <span>E-mail</span>
                <input type="email" inputMode="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" autoCapitalize="none" spellCheck="false" />
              </label>
            )}

            {mode !== "reset" && (
              <label className="lg-field">
                <span className="lg-label-row">
                  Hasło
                  {mode === "login" && <button type="button" className="lg-link" onClick={() => go("reset")}>Nie pamiętam hasła</button>}
                </span>
                <span className="lg-pw">
                  <input type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
                    autoComplete={mode === "login" ? "current-password" : "new-password"} />
                  <button type="button" className="lg-eye" onClick={() => setShowPw(v => !v)} aria-label={showPw ? "Ukryj hasło" : "Pokaż hasło"}>
                    {showPw ? "Ukryj" : "Pokaż"}
                  </button>
                </span>
              </label>
            )}

            {error && <div className="lg-err" role="alert">{error}</div>}

            {!(mode === "reset" && resetSent) && (
              <button type="submit" className="lg-cta" disabled={loading}>
                {loading ? <span className="lg-spin" aria-label="Chwileczkę" /> : cta}
              </button>
            )}

            <div className="lg-switch">
              {mode === "login" && <>Nie masz konta? <button type="button" className="lg-link strong" onClick={() => go("register")}>Załóż je</button></>}
              {mode === "register" && <>Masz już konto? <button type="button" className="lg-link strong" onClick={() => go("login")}>Zaloguj się</button></>}
              {mode === "reset" && <button type="button" className="lg-link strong" onClick={() => go("login")}>Wróć do logowania</button>}
            </div>
          </form>

          <p className="lg-help">
            {HELP_EMAIL
              ? <>Problem z logowaniem? Napisz na<br /><a href={`mailto:${HELP_EMAIL}?subject=${encodeURIComponent("Typowe Dziady – problem z logowaniem")}`}>{HELP_EMAIL}</a></>
              : <>Problem z logowaniem? Napisz do admina.</>}
          </p>
        </main>
      </div>
    </>
  );
}
