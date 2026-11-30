import { useState } from "react";
import { supabase } from "./lib";
import { css } from "./styles";
import { PitchMark } from "./components";
 
// Adres do kontaktu przy problemach z logowaniem — ustawiany w Vercel jako zmienna środowiskowa VITE_HELP_EMAIL
const HELP_EMAIL = import.meta.env.VITE_HELP_EMAIL || "";
// Tapeta w tle ekranu logowania
const LOGIN_BG = "https://lutrkrahqwumjlsatzzd.supabase.co/storage/v1/object/public/Legia/Sn.jpg";
// Najkrótsze hasło, jakie przyjmuje Supabase (ustawienie domyślne)
const MIN_PASSWORD = 6;
 
const ASK_ADMIN = HELP_EMAIL ? "Napisz do admina — adres jest na dole strony." : "Napisz do admina.";
 
// Błąd przy wysyłaniu linku do zmiany hasła → zrozumiały komunikat
function resetError(error) {
  const code = error?.code || "";
  if (code === "over_email_send_rate_limit" || error?.status === 429) return "Za dużo prób. Odczekaj minutę i spróbuj jeszcze raz.";
  if (code === "email_address_invalid" || code === "validation_failed") return "Sprawdź, czy adres e-mail jest poprawny.";
  return `Nie udało się wysłać maila. ${ASK_ADMIN}`;
}
 
// Błąd przy zapisywaniu nowego hasła → zrozumiały komunikat
function passwordError(error) {
  const code = error?.code || "";
  const msg = error?.message || "";
  if (code === "same_password" || /different from the old/i.test(msg)) return { text: "To jest Twoje obecne hasło. Wpisz inne albo kliknij „Pomiń”." };
  if (code === "weak_password" || /weak|at least|characters/i.test(msg)) return { text: "Hasło jest za słabe. Użyj dłuższego, z literami i cyframi." };
  if (code === "session_not_found" || code === "session_expired" || /session/i.test(msg) || error?.status === 401 || error?.status === 403)
    return { text: "Link wygasł. Wróć do logowania i wyślij nowy.", expired: true };
  return { text: "Nie udało się zapisać hasła. Spróbuj jeszcze raz." };
}
 
// Wspólne tło i układ ekranów logowania
function AuthLayout({ intro, children }) {
  return (
    <>
      <style>{css}</style>
      <div className="lg-screen">
        <div className="lg-bg" aria-hidden="true" style={{ backgroundImage: `url('${LOGIN_BG}')` }} />
        <main className="lg-main">
          <div className="lg-brand"><PitchMark />TYPOWE <span>DZIADY</span></div>
          <div className="lg-space" />
 
          {intro && (
            <>
              <h1 className="lg-h1">Typuj mecze<br />z ekipą.</h1>
              <p className="lg-lead">
                Strzelasz, kto wygra, zbierasz punkty i docinasz kumplom na czacie.
                Najlepszy zgarnia chwałę i nagrody, najsłabszy zostaje Dziadem miesiąca.
              </p>
            </>
          )}
 
          {children}
 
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
 
function PasswordInput({ value, onChange, autoComplete, autoFocus }) {
  const [show, setShow] = useState(false);
  return (
    <span className="lg-pw">
      <input type={show ? "text" : "password"} value={value} onChange={e => onChange(e.target.value)}
        autoComplete={autoComplete} autoFocus={autoFocus} />
      <button type="button" className="lg-eye" onClick={() => setShow(v => !v)} aria-label={show ? "Ukryj hasło" : "Pokaż hasło"}>
        {show ? "Ukryj" : "Pokaż"}
      </button>
    </span>
  );
}
 
const Spinner = () => <span className="lg-spin" aria-label="Chwileczkę" />;
 
// ── LOGOWANIE / REJESTRACJA / LINK DO ZMIANY HASŁA ────────────────────────────
export default function AuthScreen({ onAuth, linkError = null }) {
  // Wejście z wygasłego albo już użytego linku → od razu formularz wysłania nowego
  const [mode, setMode] = useState(linkError ? "reset" : "login"); // "login" | "register" | "reset"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(linkError ? "Ten link już nie działa — wygasł albo był użyty. Wyślij nowy." : "");
  const [resetSent, setResetSent] = useState(false);
 
  const go = m => { setMode(m); setError(""); setResetSent(false); };
 
  const submit = async e => {
    e.preventDefault();
    setError("");
    if (mode === "reset") {
      const addr = email.trim();
      if (!addr) { setError("Wpisz swój adres e-mail"); return; }
      if (!/^\S+@\S+\.\S+$/.test(addr)) { setError("Sprawdź, czy adres e-mail jest poprawny."); return; }
      setLoading(true);
      const { error } = await supabase.auth.resetPasswordForEmail(addr, { redirectTo: window.location.origin });
      setLoading(false);
      if (error) { setError(resetError(error)); return; }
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
 
  const title = { login: "Zaloguj się", register: "Załóż konto", reset: "Nie pamiętasz hasła?" }[mode];
  const cta = { login: "Zaloguj się", register: "Załóż konto", reset: "Wyślij link" }[mode];
 
  return (
    <AuthLayout intro>
      <form className="lg-card" onSubmit={submit} noValidate>
        <h2 className="lg-title">{title}</h2>
 
        {mode === "reset" && !resetSent && (
          <p className="lg-note">Podaj e-mail konta. Wyślemy link, po którym ustawisz nowe hasło.</p>
        )}
        {mode === "reset" && resetSent && (
          <div className="lg-ok" role="status">
            Jeśli to adres Twojego konta, za chwilę przyjdzie mail z linkiem. Sprawdź też folder spam.
          </div>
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
            <PasswordInput value={password} onChange={setPassword} autoComplete={mode === "login" ? "current-password" : "new-password"} />
          </label>
        )}
 
        {error && <div className="lg-err" role="alert">{error}</div>}
 
        {!(mode === "reset" && resetSent) && (
          <button type="submit" className="lg-cta" disabled={loading}>{loading ? <Spinner /> : cta}</button>
        )}
 
        <div className="lg-switch">
          {mode === "login" && <>Nie masz konta? <button type="button" className="lg-link strong" onClick={() => go("register")}>Załóż je</button></>}
          {mode === "register" && <>Masz już konto? <button type="button" className="lg-link strong" onClick={() => go("login")}>Zaloguj się</button></>}
          {mode === "reset" && resetSent && <div className="lg-resend">Nie doszedł? <button type="button" className="lg-link strong" onClick={() => setResetSent(false)}>Wyślij ponownie</button></div>}
          {mode === "reset" && <button type="button" className="lg-link strong" onClick={() => go("login")}>Wróć do logowania</button>}
        </div>
      </form>
    </AuthLayout>
  );
}
 
// ── NOWE HASŁO (po kliknięciu linku z maila) ──────────────────────────────────
export function NewPasswordScreen({ email, onDone }) {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); // { text, expired }
  const [done, setDone] = useState(false);
 
  const submit = async e => {
    e.preventDefault();
    setError(null);
    if (password.length < MIN_PASSWORD) { setError({ text: `Hasło musi mieć co najmniej ${MIN_PASSWORD} znaków.` }); return; }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) { setError(passwordError(error)); return; }
    setDone(true);
  };
 
  return (
    <AuthLayout>
      <form className="lg-card" onSubmit={submit} noValidate>
        <h2 className="lg-title">{done ? "Hasło zmienione" : "Ustaw nowe hasło"}</h2>
 
        {done ? (
          <>
            <div className="lg-ok" role="status">Gotowe. Od teraz logujesz się nowym hasłem.</div>
            <button type="button" className="lg-cta" onClick={onDone}>Przejdź do typowania</button>
          </>
        ) : (
          <>
            {email && <p className="lg-note">Konto: {email}</p>}
            {/* Podpowiedź dla menedżera haseł, do którego konta zapisać nowe hasło */}
            <input type="email" name="username" autoComplete="username" value={email || ""} readOnly hidden />
            <label className="lg-field">
              <span>Nowe hasło</span>
              <PasswordInput value={password} onChange={setPassword} autoComplete="new-password" autoFocus />
            </label>
 
            {error && <div className="lg-err" role="alert">{error.text}</div>}
 
            <button type="submit" className="lg-cta" disabled={loading}>{loading ? <Spinner /> : "Zapisz hasło"}</button>
 
            <div className="lg-switch">
              {error?.expired
                ? <button type="button" className="lg-link strong" onClick={() => supabase.auth.signOut()}>Wróć do logowania</button>
                : <button type="button" className="lg-link" onClick={onDone}>Pomiń</button>}
            </div>
          </>
        )}
      </form>
    </AuthLayout>
  );
}
 
