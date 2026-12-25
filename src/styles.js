import { STADIUM_URL } from "./lib";

// Globalne style aplikacji
export const css = `
:root {
  /* ── TOKENY: zmiana wyglądu całej aplikacji odbywa się tutaj ── */
  --bg:#0E1A14;            --bg-rgb:14,26,20;       /* murawa nocą */
  --bg-raised:#122019;      --surface-rgb:21,36,28;  /* okna, menu, dymki */
  --ink:#fff;              --ink-rgb:255,255,255;     /* tekst i jasne linie */
  --accent:#007aff;        --accent-rgb:0,122,255;    /* akcent: zaznaczenia, przyciski */
  --accent-light:#60a5fa;  --accent-light-rgb:96,165,250;
  --accent-deep:#0051cc;
  --win:#34c759;           --win-rgb:52,199,89;       /* trafienie, online */
  --win-light:#4ade80;
  --loss:#ff3b30;          --loss-rgb:255,59,48;      /* pudło, brak typu */
  --warn:#ff9500;          --warn-rgb:255,149,0;
  --gold:#fbbf24;          --gold-rgb:251,191,36;     /* gwiazdki */
  --poll:#a78bfa;          --poll-rgb:167,139,250;    /* ankiety */
  --medal-1:#E8C35A; --medal-2:#C9D1D3; --medal-3:#D08B5B;  /* miejsca 1–3 w tabeli */
  --r-sm:8px; --r-md:12px; --r-lg:20px; --r-pill:999px;
  --gutter:8px;   /* odstęp kafelków od krawędzi ekranu */
  --inset:6px;    /* dodatkowe wcięcie nagłówków i podpisów nad kafelkami */
  /* Skala tekstu: 7 rozmiarów + 2 na wielkie liczby + 16 px w polach wpisywania (iPhone nie powiększa strony) */
  --fs-xs:11px;  --fs-sm:12px;  --fs-md:13px;  --fs-base:15px;  --fs-lg:17px;  --fs-xl:22px;  --fs-2xl:28px;
  --fs-d1:44px;  --fs-d2:60px;  --fs-input:16px;
  /* Kolory pomocnicze (zamiast wpisywanych na sztywno) */
  --loss-light:#fca5a5;  --gold-light:#fde68a;  --on-gold:#2a1a00;  --poll-light:#c4b5fd;
  --medal-1-rgb:232,195,90;  --medal-2-rgb:201,209,211;  --medal-3-rgb:208,139,91;
  --black:#000;  --sp-bg:#0c1220;  --dziad:#f5d0a9;  --ink-soft:#E9EFE6;   /* tło aktywnej zakładki w belce */
  --x-blue:#1d9bf0;  --yt-red:#ff0033;      /* kolory marek X i YouTube */
}

* { box-sizing:border-box; margin:0; padding:0; -webkit-font-smoothing:antialiased; }
body { background:var(--bg); font-family:'Inter',sans-serif; }
::-webkit-scrollbar { width:0; }
.lg-screen { min-height:100vh; min-height:100dvh; position:relative; overflow:hidden; background:var(--bg); color:var(--ink); font-family:'Inter',sans-serif; }
.lg-bg { position:fixed; inset:0; background-size:cover; background-position:center; background-color:var(--bg); }
.lg-bg::after { content:""; position:absolute; inset:0; background:linear-gradient(180deg, rgba(var(--bg-rgb),0.35) 0%, rgba(var(--bg-rgb),0.45) 40%, rgba(var(--bg-rgb),0.88) 72%, rgba(var(--bg-rgb),0.96) 100%); }
.lg-main { position:relative; max-width:440px; min-height:100vh; min-height:100dvh; margin:0 auto; padding:28px 20px 28px; display:flex; flex-direction:column; }
.lg-space { flex:1; min-height:40px; }
.lg-brand { display:flex; align-items:center; gap:9px; font-family:'Bebas Neue',sans-serif; font-size:var(--fs-xl); letter-spacing:1.5px; color:var(--ink); text-shadow:0 2px 12px rgba(0,0,0,0.6); }
.lg-brand span { color:var(--accent-light); }
.lg-h1 { text-shadow:0 2px 24px rgba(0,0,0,0.5); font-size:var(--fs-d1); line-height:1.02; font-weight:800; letter-spacing:-1.6px; color:var(--ink); }
.lg-lead { margin-top:12px; font-size:var(--fs-base); line-height:1.55; color:rgba(var(--ink-rgb),0.82); text-shadow:0 1px 12px rgba(0,0,0,0.6); max-width:34ch; }
.lg-card { margin-top:20px; padding:22px 18px 18px; border-radius:var(--r-lg); background:rgba(18,32,25,0.82); backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px); border:1px solid rgba(var(--ink-rgb),0.08); box-shadow:0 20px 50px rgba(0,0,0,0.35); }
.lg-title { font-size:var(--fs-xl); font-weight:700; letter-spacing:-0.3px; color:var(--ink); margin-bottom:16px; }
.lg-note { font-size:var(--fs-base); line-height:1.5; color:rgba(var(--ink-rgb),0.7); margin:-6px 0 14px; }
.lg-field { display:block; margin-bottom:14px; }
.lg-field > span:first-child { display:flex; font-size:var(--fs-md); font-weight:600; color:rgba(var(--ink-rgb),0.7); margin-bottom:7px; }
.lg-label-row { justify-content:space-between; align-items:center; }
.lg-field input { width:100%; height:50px; padding:0 14px; border-radius:var(--r-md); border:1px solid rgba(var(--ink-rgb),0.12); background:rgba(var(--ink-rgb),0.04); color:var(--ink); font-family:inherit; font-size:var(--fs-input); outline:none; transition:border-color 0.15s, background 0.15s; }
.lg-field input:focus { border-color:rgba(var(--ink-rgb),0.55); background:rgba(var(--ink-rgb),0.07); }
.lg-pw { position:relative; display:block; }
.lg-pw input { padding-right:76px; }
.lg-eye { position:absolute; right:6px; top:50%; transform:translateY(-50%); height:38px; padding:0 12px; border:none; border-radius:var(--r-md); background:transparent; color:rgba(var(--ink-rgb),0.6); font-family:inherit; font-size:var(--fs-md); font-weight:600; cursor:pointer; }
.lg-eye:hover { background:rgba(var(--ink-rgb),0.06); }
.lg-err { margin:-2px 0 12px; padding:10px 12px; border-radius:var(--r-md); background:rgba(var(--loss-rgb),0.12); color:var(--loss-light); font-size:var(--fs-md); font-weight:500; }
.lg-ok { margin:-2px 0 14px; padding:10px 12px; border-radius:var(--r-md); background:rgba(var(--win-rgb),0.14); color:var(--win-light); font-size:var(--fs-base); font-weight:500; line-height:1.45; }
.lg-cta { width:100%; height:52px; border:none; border-radius:var(--r-md); background:var(--ink); color:var(--bg); font-family:inherit; font-size:var(--fs-lg); font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:transform 0.1s, opacity 0.15s; }
.lg-cta:active { transform:scale(0.98); }
.lg-cta:disabled { opacity:0.6; cursor:default; }
.lg-spin { width:20px; height:20px; border-radius:50%; border:2.5px solid rgba(var(--bg-rgb),0.25); border-top-color:var(--bg); animation:lgspin 0.8s linear infinite; }
@keyframes lgspin { to { transform:rotate(360deg); } }
.lg-switch { margin-top:14px; text-align:center; font-size:var(--fs-base); color:rgba(var(--ink-rgb),0.6); }
.lg-resend { margin-bottom:10px; }
.lg-link { border:none; background:none; padding:0; font-family:inherit; font-size:var(--fs-md); font-weight:600; color:rgba(var(--ink-rgb),0.7); cursor:pointer; text-decoration:underline; text-underline-offset:3px; text-decoration-color:rgba(var(--ink-rgb),0.3); }
.lg-link.strong { font-size:var(--fs-base); color:var(--ink); }
.lg-help { margin-top:20px; text-align:center; font-size:var(--fs-md); line-height:1.6; color:rgba(var(--ink-rgb),0.55); }
.lg-help a { color:var(--ink); font-weight:600; text-decoration:underline; text-underline-offset:3px; text-decoration-color:rgba(var(--ink-rgb),0.3); white-space:nowrap; }
.lg-main > * { animation:lgin 0.5s ease both; }
.lg-main > :nth-child(2) { animation-delay:0.05s; } .lg-main > :nth-child(3) { animation-delay:0.1s; } .lg-main > :nth-child(4) { animation-delay:0.15s; } .lg-main > :nth-child(5) { animation-delay:0.2s; }
@keyframes lgin { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
@media (prefers-reduced-motion: reduce) { .lg-main > *, .lg-spin { animation:none; } }
.app { min-height:100vh; background:var(--bg); max-width:480px; margin:0 auto; padding-bottom:100px; font-family:'Inter',sans-serif; }
.hdr { position:relative; overflow:hidden; padding:0 0 20px; min-height:200px; }
.hdr-photo { position:absolute; inset:0; background-image:url('${STADIUM_URL}'); background-size:cover; background-position:center 35%; filter:brightness(0.22) saturate(0.7); }
.hdr-ov { position:absolute; inset:0; background:linear-gradient(180deg,rgba(var(--bg-rgb),0.15) 0%,rgba(var(--bg-rgb),0.45) 55%,var(--bg) 100%); }
.hdr-ct { position:relative; z-index:2; padding:20px var(--gutter) 0; }
.hdr-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; gap:8px; padding:0 var(--inset); }
.logo { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-2xl); color:var(--ink); letter-spacing:2px; flex-shrink:0; }
.logo span { color:var(--accent-light); }
.league-tabs { display:flex; gap:10px; margin:-8px calc(-1 * var(--gutter)) 8px; padding:8px var(--gutter); overflow-x:auto; scrollbar-width:none; }
.league-tabs::-webkit-scrollbar { display:none; }
.league-tab { width:60px; height:60px; border-radius:var(--r-lg); border:2px solid rgba(var(--ink-rgb),0.1); background:rgba(0,0,0,0.4); display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all 0.2s; flex-shrink:0; position:relative; backdrop-filter:blur(8px); }
.league-tab:hover { border-color:rgba(var(--accent-rgb),0.35); }
.league-tab.active { border-color:var(--accent); background:rgba(var(--accent-rgb),0.15); box-shadow:0 0 0 3px rgba(var(--accent-rgb),0.12); }
.league-tab img { width:40px; height:40px; object-fit:contain; }
.league-tab .ldot { position:absolute; bottom:-8px; left:50%; transform:translateX(-50%); width:4px; height:4px; background:var(--accent); border-radius:50%; opacity:0; }
.league-tab.active .ldot { opacity:1; }
.stats { display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px; }
.sbox { background:rgba(0,0,0,0.5); border:1px solid rgba(var(--ink-rgb),0.1); border-radius:var(--r-md); padding:10px 12px; backdrop-filter:blur(10px); }
.slbl { font-size:var(--fs-xs); font-weight:700; color:rgba(var(--ink-rgb),0.45); text-transform:uppercase; letter-spacing:0.8px; margin-bottom:3px; }
.sval { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-2xl); color:var(--ink); letter-spacing:1px; line-height:1; }
.sval.b { color:var(--accent-light); filter:drop-shadow(0 0 8px rgba(var(--accent-light-rgb),0.4)); }
.ct { padding:14px var(--gutter); }
.sh { font-size:var(--fs-sm); font-weight:700; color:rgba(var(--ink-rgb),0.5); letter-spacing:1.5px; text-transform:uppercase; margin-bottom:10px; padding:0 var(--inset); }
.mc { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); margin-bottom:10px; overflow:hidden; transition:border-color 0.2s,transform 0.15s; }
.mc:hover { border-color:rgba(var(--accent-rgb),0.25); transform:translateY(-1px); }
.mt2 { padding:9px 14px; background:rgba(var(--ink-rgb),0.02); border-bottom:1px solid rgba(var(--ink-rgb),0.06); display:flex; justify-content:space-between; align-items:center; }
.mb2 { padding:14px; }
.tms { display:flex; align-items:center; justify-content:space-between; margin-bottom:14px; gap:6px; }
.tm { display:flex; align-items:center; gap:7px; flex:1; min-width:0; }
.tm.r { flex-direction:row-reverse; }
.tn { font-size:var(--fs-md); font-weight:700; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.tm.r .tn { text-align:right; }
.vs-sep { flex-shrink:0; text-align:center; }
.vs-time { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-lg); color:rgba(var(--ink-rgb),0.8); letter-spacing:0.5px; }
/* Dziad miesiąca — ogłoszenie na początku miesiąca */
.dz-card { border-radius:var(--r-lg); overflow:hidden; border:1px solid rgba(245,208,169,0.35); background:linear-gradient(160deg, rgba(245,208,169,0.13), rgba(var(--ink-rgb),0.02) 55%); margin-bottom:14px; }
.dz-win { display:flex; align-items:center; gap:14px; padding:14px 16px; }
.dz-big { font-size:var(--fs-d1); line-height:1; flex-shrink:0; }
.dz-name { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-2xl); letter-spacing:1px; color:var(--dziad); line-height:1.05; text-transform:uppercase; }
.dz-name .lbme { font-family:'Inter',sans-serif; text-transform:none; vertical-align:middle; }
.dz-det { font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.65); margin-top:4px; }
.dz-foot { padding:10px 16px 14px; font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.6); border-top:1px solid rgba(var(--ink-rgb),0.06); line-height:1.5; }
/* Regulamin: ściąga + pytania */
.cheat { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); padding:6px 0; margin-bottom:10px; }
.cheat > div { display:flex; gap:12px; align-items:center; padding:9px 16px; font-size:var(--fs-base); color:rgba(var(--ink-rgb),0.85); line-height:1.4; }
.cheat i { font-style:normal; width:22px; text-align:center; font-size:var(--fs-lg); flex-shrink:0; }
.cheat b, .qa-a b { color:var(--ink); }
.qa { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); overflow:hidden; margin-bottom:10px; }
.qa > div + div { border-top:1px solid rgba(var(--ink-rgb),0.07); }
.qa-q { width:100%; display:flex; align-items:center; gap:12px; padding:14px 16px; background:none; border:none; color:var(--ink); font-family:inherit; font-size:var(--fs-base); font-weight:600; text-align:left; cursor:pointer; }
.qa-q span:first-child { flex:1; }
.qa-ch { color:rgba(var(--ink-rgb),0.45); font-size:var(--fs-lg); transition:transform 0.2s; }
.qa .open .qa-ch { transform:rotate(90deg); }
.qa-a { padding:0 16px 14px; font-size:var(--fs-md); line-height:1.55; color:rgba(var(--ink-rgb),0.8); }
/* Tabela: przełącznik ogólna / liga */
.lb-scope { display:flex; gap:4px; padding:4px; margin:0 0 4px; border-radius:var(--r-pill); background:rgba(var(--ink-rgb),0.05); border:1px solid rgba(var(--ink-rgb),0.08); }
.lb-scope button { flex:1; padding:9px 10px; border:none; border-radius:var(--r-pill); background:none; color:rgba(var(--ink-rgb),0.65); font-family:inherit; font-size:var(--fs-md); font-weight:700; cursor:pointer; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.lb-scope button.on { background:var(--ink); color:var(--bg); }
/* Lista nadchodzących: kolejka + zakres dat, mecze pogrupowane po dniach */
.up-head { display:flex; justify-content:space-between; align-items:baseline; gap:10px; margin:18px var(--inset) 2px; }
.up-head b { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-xl); letter-spacing:0.8px; color:var(--ink); font-weight:400; white-space:nowrap; }
.up-head span { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.6); font-weight:600; text-align:right; }
.up-head i { font-style:normal; color:var(--loss); font-weight:700; }
.up-day { font-size:var(--fs-sm); font-weight:700; color:rgba(var(--ink-rgb),0.6); margin:12px var(--inset) 8px; }
.vs-result { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-xl); color:var(--accent-light); letter-spacing:1px; }
.odds { display:flex; gap:8px; }
.odd { flex:1; border-radius:var(--r-md); padding:10px 6px; text-align:center; background:rgba(var(--ink-rgb),0.04); border:1.5px solid rgba(var(--ink-rgb),0.08); cursor:pointer; transition:all 0.18s; }
.odd:hover:not(:disabled) { background:rgba(var(--accent-rgb),0.1); border-color:rgba(var(--accent-rgb),0.4); }
.odd.sel { background:rgba(var(--accent-rgb),0.15); border-color:var(--accent); }
.odd.ok { background:rgba(var(--win-rgb),0.1); border-color:var(--win); }
.odd.no { opacity:0.3; }
.odd:disabled { cursor:default; }
.ol { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.5); font-weight:600; }
.odd.sel .ol { color:rgba(var(--accent-light-rgb),0.8); }
.odd.ok .ol { color:var(--win); }
.ov { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-xl); color:var(--ink); letter-spacing:0.5px; margin-top:2px; }
.odd.sel .ov { color:var(--accent-light); }
.odd.ok .ov { color:var(--win); }
.tipok { margin-top:10px; background:rgba(var(--accent-rgb),0.08); border:1px solid rgba(var(--accent-rgb),0.2); border-radius:var(--r-md); padding:8px 12px; font-size:var(--fs-md); color:var(--accent-light); font-weight:600; }
.lck { margin-top:10px; font-size:var(--fs-md); color:var(--loss); text-align:center; font-weight:600; }
.res-w { background:rgba(var(--win-rgb),0.15); color:var(--win); font-size:var(--fs-xs); font-weight:700; padding:3px 10px; border-radius:var(--r-lg); }
.res-l { background:rgba(var(--loss-rgb),0.12); color:var(--loss); font-size:var(--fs-xs); font-weight:700; padding:3px 10px; border-radius:var(--r-lg); }
.res-n { background:rgba(var(--ink-rgb),0.07); color:rgba(var(--ink-rgb),0.4); font-size:var(--fs-xs); font-weight:700; padding:3px 10px; border-radius:var(--r-lg); }
.lbc { background:rgba(var(--ink-rgb),0.02); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); overflow:hidden; }
.lbr { display:flex; align-items:center; gap:10px; padding:13px 16px; border-bottom:1px solid rgba(var(--ink-rgb),0.05); }
.lbr:last-child { border-bottom:none; }
.lbr.me { background:rgba(var(--accent-rgb),0.05); border-left:2px solid var(--accent); }
.lbrank { font-size:var(--fs-xl); width:28px; text-align:center; flex-shrink:0; }
.lbrn { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-lg); color:rgba(var(--ink-rgb),0.3); }
.lbn { font-size:var(--fs-base); font-weight:600; color:var(--ink); display:flex; align-items:center; flex-wrap:wrap; gap:4px; }
.lbme { font-size:var(--fs-xs); color:var(--accent-light); background:rgba(var(--accent-rgb),0.12); padding:1px 6px; border-radius:var(--r-sm); font-weight:700; }
.lbs { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.4); margin-top:2px; }
.lbp { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-xl); letter-spacing:0.5px; }
.lbp.top { color:var(--accent-light); filter:drop-shadow(0 0 8px rgba(var(--accent-light-rgb),0.3)); }
.lbp.nm { color:var(--ink); }
.lbpl { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.3); font-weight:600; text-align:right; }
.rc { background:rgba(var(--ink-rgb),0.03); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); overflow:hidden; margin-bottom:10px; }
.rrow { display:flex; gap:14px; align-items:flex-start; padding:14px 16px; border-bottom:1px solid rgba(var(--ink-rgb),0.05); }
.rrow:last-child { border-bottom:none; }
.ric { width:42px; height:42px; border-radius:var(--r-md); display:flex; align-items:center; justify-content:center; font-size:var(--fs-xl); flex-shrink:0; }
.rtit { font-size:var(--fs-base); font-weight:700; color:var(--ink); margin-bottom:5px; }
.rtxt { font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.65); line-height:1.65; }
.prow { display:flex; align-items:center; gap:14px; padding:14px 16px; border-bottom:1px solid rgba(var(--ink-rgb),0.05); }
.prow:last-child { border-bottom:none; }
.pic2 { width:48px; height:48px; border-radius:var(--r-md); display:flex; align-items:center; justify-content:center; font-size:var(--fs-2xl); flex-shrink:0; }
.pnm { font-size:var(--fs-base); font-weight:600; color:var(--ink); }
.pamt { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-2xl); letter-spacing:1px; flex-shrink:0; }
.ar { display:flex; align-items:center; justify-content:space-between; padding:12px 16px; border-bottom:1px solid rgba(var(--ink-rgb),0.05); gap:8px; }
.ar:last-child { border-bottom:none; }
.an { font-size:var(--fs-md); font-weight:700; color:var(--ink); }
.at { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.45); margin-top:2px; }
.aedt { background:rgba(var(--ink-rgb),0.07); border:1px solid rgba(var(--ink-rgb),0.1); color:rgba(var(--ink-rgb),0.75); padding:6px 12px; border-radius:var(--r-md); font-size:var(--fs-sm); font-weight:600; cursor:pointer; font-family:inherit; }
.ares-btn { background:rgba(var(--accent-rgb),0.1); border:1px solid rgba(var(--accent-rgb),0.25); color:var(--accent-light); padding:6px 12px; border-radius:var(--r-md); font-size:var(--fs-sm); font-weight:600; cursor:pointer; font-family:inherit; }
.mo { position:fixed; inset:0; background:rgba(0,0,0,0.8); display:flex; align-items:flex-end; justify-content:center; z-index:100; backdrop-filter:blur(20px); }
.mbox { background:var(--bg-raised); border:1px solid rgba(var(--ink-rgb),0.1); border-radius:var(--r-lg) var(--r-lg) 0 0; padding:28px 22px; width:100%; max-width:480px; max-height:92vh; overflow-y:auto; }
.mh { width:36px; height:4px; background:rgba(var(--ink-rgb),0.15); border-radius:var(--r-pill); margin:0 auto 20px; }
.mtt { font-size:var(--fs-lg); font-weight:700; color:var(--ink); margin-bottom:4px; }
.mst { font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.4); margin-bottom:20px; }
.rbtn { flex:1; padding:15px 8px; background:rgba(var(--ink-rgb),0.04); border:1.5px solid rgba(var(--ink-rgb),0.1); border-radius:var(--r-md); color:rgba(var(--ink-rgb),0.65); cursor:pointer; font-family:inherit; font-size:var(--fs-xl); font-weight:700; transition:all 0.18s; }
.rbtn:hover { background:rgba(var(--accent-rgb),0.12); border-color:var(--accent); color:var(--accent-light); }
.mi { width:100%; padding:12px 14px; background:rgba(var(--ink-rgb),0.05); border:1px solid rgba(var(--ink-rgb),0.1); border-radius:var(--r-md); color:var(--ink); font-family:inherit; font-size:var(--fs-input); outline:none; margin-bottom:8px; }
.mi:focus { border-color:rgba(var(--accent-rgb),0.4); }
.mi::placeholder { color:rgba(var(--ink-rgb),0.25); }
.mprim { width:100%; padding:14px; background:linear-gradient(135deg,var(--accent-deep),var(--accent)); border:none; border-radius:var(--r-md); color:var(--ink); font-family:inherit; font-size:var(--fs-base); font-weight:700; cursor:pointer; }
.msec { width:100%; padding:12px; background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.1); border-radius:var(--r-md); color:rgba(var(--ink-rgb),0.5); font-family:inherit; font-size:var(--fs-base); font-weight:500; cursor:pointer; }
.msel { width:100%; padding:12px 14px; background:rgba(var(--ink-rgb),0.05); border:1px solid rgba(var(--ink-rgb),0.1); border-radius:var(--r-md); color:var(--ink); font-family:inherit; font-size:var(--fs-input); outline:none; margin-bottom:8px; }
.toast { position:fixed; bottom:110px; left:50%; transform:translateX(-50%); background:rgba(var(--surface-rgb),0.96); border:1px solid rgba(var(--accent-rgb),0.25); color:var(--ink); padding:10px 20px; border-radius:var(--r-pill); font-size:var(--fs-base); font-weight:600; z-index:200; white-space:nowrap; animation:toastIn 0.25s ease; backdrop-filter:blur(20px); }
@keyframes toastIn { from{opacity:0;transform:translateX(-50%) translateY(8px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }
.chat-wrap { display:flex; flex-direction:column; position:relative; }
.chat-new { position:absolute; left:50%; bottom:76px; transform:translateX(-50%); z-index:2; padding:8px 14px; border-radius:var(--r-pill); border:none; background:var(--accent); color:var(--ink); font-family:inherit; font-size:var(--fs-md); font-weight:700; box-shadow:0 6px 20px rgba(0,0,0,0.4); cursor:pointer; white-space:nowrap; }
.chat-msgs { flex:1; min-height:0; overflow-y:auto; padding:0 0 8px; display:flex; flex-direction:column; }
/* kto jest teraz online: nagłówek czatu jak w Wiadomościach na iPhonie */
.chat-head { flex-shrink:0; display:flex; align-items:center; justify-content:center; gap:8px; width:calc(100% + 2 * var(--gutter)); margin:0 calc(-1 * var(--gutter)); min-height:40px; padding:6px 14px; border:none; border-bottom:.5px solid rgba(var(--ink-rgb),0.1); background:rgba(var(--surface-rgb),0.6); backdrop-filter:blur(20px) saturate(170%); -webkit-backdrop-filter:blur(20px) saturate(170%); color:var(--ink); cursor:pointer; font-family:-apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, system-ui, sans-serif; }
.chat-head:focus-visible { outline:2px solid rgba(var(--win-rgb),0.6); outline-offset:-2px; }
.ch-stack { display:flex; align-items:center; flex-shrink:0; }
.ch-av, .ch-more { position:relative; border-radius:50%; box-shadow:0 0 0 2px var(--bg); }
.ch-av + .ch-av, .ch-av + .ch-more { margin-left:-7px; }
.ch-more { width:24px; height:24px; display:flex; align-items:center; justify-content:center; background:rgba(var(--ink-rgb),0.16); font-size:var(--fs-xs); font-weight:600; letter-spacing:-.3px; }
.ch-sub { display:flex; align-items:center; gap:6px; min-width:0; font-size:var(--fs-md); font-weight:500; color:var(--win-light); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ch-sub i { width:7px; height:7px; border-radius:50%; background:var(--win); flex-shrink:0; box-shadow:0 0 0 3px rgba(var(--win-rgb),0.18); }
.ch-chev { flex-shrink:0; color:rgba(var(--ink-rgb),0.35); }
.chat-head.quiet .ch-sub { color:rgba(var(--ink-rgb),0.45); }
.chat-head.quiet .ch-sub i { background:rgba(var(--ink-rgb),0.3); box-shadow:none; }
.ol-bg { position:fixed; inset:0; z-index:170; display:flex; align-items:flex-end; justify-content:center; background:rgba(0,0,0,0.45); backdrop-filter:blur(4px); -webkit-backdrop-filter:blur(4px); animation:ol-fade .25s ease; }
.ol-sheet { width:100%; max-width:480px; max-height:78vh; max-height:78dvh; overflow-y:auto; overscroll-behavior:contain; padding:0 14px calc(24px + env(safe-area-inset-bottom)); border-radius:24px 24px 0 0; background:var(--bg-raised); box-shadow:0 -10px 40px rgba(0,0,0,0.4); font-family:-apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, system-ui, sans-serif; animation:ol-up .42s cubic-bezier(.2,.9,.2,1); }
@keyframes ol-fade { from { opacity:0; } }
@keyframes ol-up { from { transform:translateY(100%); } }
.ol-grab { width:38px; height:5px; border-radius:3px; background:rgba(var(--ink-rgb),0.25); margin:8px auto 6px; }
.ol-top { display:flex; align-items:center; justify-content:space-between; padding:6px 4px 4px; }
.ol-top b { display:block; font-size:var(--fs-xl); font-weight:700; letter-spacing:-.4px; }
.ol-top span { font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.5); }
.ol-x { width:32px; height:32px; border-radius:50%; border:none; display:flex; align-items:center; justify-content:center; background:rgba(var(--ink-rgb),0.1); color:rgba(var(--ink-rgb),0.7); cursor:pointer; }
.ol-h { font-size:var(--fs-md); font-weight:600; color:rgba(var(--ink-rgb),0.5); padding:18px 4px 7px; }
.ol-grp { border-radius:var(--r-md); background:rgba(var(--ink-rgb),0.05); overflow:hidden; }
.ol-row { display:flex; align-items:center; gap:12px; padding:9px 14px; position:relative; }
.ol-row + .ol-row::before { content:""; position:absolute; top:0; left:64px; right:0; border-top:.5px solid rgba(var(--ink-rgb),0.1); }
.ol-tx { flex:1; min-width:0; }
.ol-tx b { display:flex; align-items:center; gap:6px; font-size:var(--fs-base); font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ol-tx > span { display:block; font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.5); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ol-me { font-size:var(--fs-xs); font-weight:600; padding:1px 6px; border-radius:6px; background:rgba(var(--ink-rgb),0.12); color:rgba(var(--ink-rgb),0.75); }
.ol-on { font-size:var(--fs-sm); font-weight:600; color:var(--win-light); }
.ol-grp.off .con-av { opacity:.5; filter:grayscale(.6); }
.ol-row .con-av i { box-shadow:0 0 0 2.5px var(--bg-raised); }
.con-av { position:relative; display:block; flex-shrink:0; }
.con-av i { position:absolute; right:-1px; bottom:-1px; width:12px; height:12px; border-radius:50%; background:var(--win); box-shadow:0 0 0 2.5px var(--bg); }
.con-av.sm i { width:9px; height:9px; right:-1px; bottom:-1px; box-shadow:0 0 0 2px var(--bg); }
.chat-msgs > :first-child { margin-top:auto; }
.cdt { text-align:center; margin:14px 0 10px; }
.cdt span { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.35); background:rgba(var(--ink-rgb),0.05); padding:3px 12px; border-radius:var(--r-lg); }
.cbw { display:flex; flex-direction:column; margin-bottom:3px; }
.cbw.first { margin-top:14px; }
.crow { display:flex; align-items:flex-start; gap:6px; }
.crow.me { flex-direction:row-reverse; }
.cb { padding:9px 13px; border-radius:var(--r-lg); max-width:76%; word-break:break-word; font-size:var(--fs-base); line-height:1.4; }
.cb.mine { background:linear-gradient(135deg,var(--accent-deep),var(--accent)); color:var(--ink); font-weight:500; }
.cb.theirs { background:rgba(var(--ink-rgb),0.08); color:var(--ink); }
.cb.mine.head { border-top-right-radius:4px; }
.cb.theirs.head { border-top-left-radius:4px; }
.csnd { font-size:var(--fs-sm); font-weight:700; color:rgba(var(--ink-rgb),0.7); margin:0 0 4px 36px; }
.csnd span { font-weight:500; color:rgba(var(--ink-rgb),0.35); }
.ctm { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.35); margin:0 4px 4px; text-align:right; }
.chat-bar { flex-shrink:0; background:var(--bg); padding:8px 0 12px; display:flex; gap:8px; align-items:center; border-top:1px solid rgba(var(--ink-rgb),0.07); }
.cin { flex:1; padding:11px 16px; background:rgba(var(--ink-rgb),0.05); border:1px solid rgba(var(--ink-rgb),0.09); border-radius:var(--r-lg); color:var(--ink); font-family:inherit; font-size:var(--fs-input); outline:none; }
.cin:focus { border-color:rgba(var(--accent-rgb),0.3); }
.cin::placeholder { color:rgba(var(--ink-rgb),0.25); }
.csend { width:38px; height:38px; background:linear-gradient(135deg,var(--accent-deep),var(--accent)); border:none; border-radius:50%; color:var(--ink); font-size:var(--fs-lg); cursor:pointer; display:flex; align-items:center; justify-content:center; font-weight:700; flex-shrink:0; }
.csend:disabled { background:rgba(var(--ink-rgb),0.07); color:rgba(var(--ink-rgb),0.2); }
.empty { text-align:center; padding:50px 0; color:rgba(var(--ink-rgb),0.3); }
.ei { font-size:var(--fs-d1); margin-bottom:10px; }
.et { font-size:var(--fs-lg); font-weight:600; color:rgba(var(--ink-rgb),0.45); }
.es { font-size:var(--fs-md); margin-top:4px; }

.league-tab .lbadge { position:absolute; top:-6px; right:-6px; min-width:20px; height:20px; padding:0 5px; border-radius:var(--r-pill); background:var(--loss); color:var(--ink); font-size:var(--fs-xs); font-weight:800; display:flex; align-items:center; justify-content:center; border:2px solid var(--bg); }
.picks { margin-top:12px; display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
.pcol { background:rgba(var(--ink-rgb),0.03); border:1px solid rgba(var(--ink-rgb),0.07); border-radius:var(--r-md); padding:8px 6px; min-width:0; }
.pcol.win { border-color:rgba(var(--win-rgb),0.5); background:rgba(var(--win-rgb),0.07); }
.pcol.lose { opacity:0.55; }
.pcol h4 { font-size:var(--fs-xs); font-weight:800; text-align:center; margin:0 0 6px; letter-spacing:0.5px; }
.pwho { display:flex; align-items:center; gap:5px; padding:3px 2px; min-width:0; }
.pwho span { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.8); font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.pwho.me span { color:var(--accent-light); font-weight:800; }
.pnone { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.25); text-align:center; padding:4px 0; }
.pmissing { margin-top:8px; font-size:var(--fs-xs); color:rgba(var(--warn-rgb),0.85); font-weight:600; }

.rs { border-radius:var(--r-lg); overflow:hidden; border:1px solid rgba(var(--gold-rgb),0.3); background:linear-gradient(160deg, rgba(var(--gold-rgb),0.10), rgba(var(--ink-rgb),0.02) 55%); margin-bottom:14px; }
.rs-top { padding:12px 14px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(var(--ink-rgb),0.06); }
.rs-title { font-size:var(--fs-lg); font-weight:700; color:var(--ink); }
.rs-sub { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.45); font-weight:600; }
.rs-x { width:36px; height:36px; border-radius:50%; background:rgba(var(--ink-rgb),0.06); border:none; color:rgba(var(--ink-rgb),0.5); font-size:var(--fs-md); cursor:pointer; flex-shrink:0; }
.rs-sec { font-size:var(--fs-xs); font-weight:700; color:rgba(var(--ink-rgb),0.45); text-transform:uppercase; letter-spacing:0.8px; padding:10px 14px 2px; }
.rs-row { display:flex; align-items:center; gap:10px; padding:8px 14px; }
.rs-pos { width:22px; text-align:center; font-family:'Bebas Neue',sans-serif; font-size:var(--fs-lg); color:rgba(var(--ink-rgb),0.5); flex-shrink:0; }
.rs-name { font-size:var(--fs-base); font-weight:700; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.rs-det { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.45); margin-top:1px; }
.rs-val { margin-left:auto; font-family:'Bebas Neue',sans-serif; font-size:var(--fs-xl); text-align:right; flex-shrink:0; }
.rs-hl { display:flex; align-items:center; gap:10px; padding:11px 14px; border-top:1px solid rgba(var(--ink-rgb),0.06); }
.rs-ic { width:34px; height:34px; border-radius:var(--r-md); display:flex; align-items:center; justify-content:center; font-size:var(--fs-lg); flex-shrink:0; }

.st-chips { display:flex; gap:6px; margin-bottom:12px; overflow-x:auto; padding-bottom:2px; }
.st-chip { padding:7px 12px; border-radius:var(--r-lg); font-size:var(--fs-sm); font-weight:700; border:1px solid rgba(var(--ink-rgb),0.1); background:transparent; color:rgba(var(--ink-rgb),0.55); white-space:nowrap; cursor:pointer; font-family:inherit; }
.st-chip.on { background:rgba(var(--accent-rgb),0.15); border-color:var(--accent); color:var(--accent-light); }
.st-card { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); padding:14px; margin-bottom:10px; }
.st-big { display:flex; align-items:flex-end; gap:12px; margin:12px 0 4px; }
.st-pct { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-d2); line-height:0.85; color:var(--accent-light); }
.st-pctl { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.55); line-height:1.4; padding-bottom:4px; }
.st-note { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.45); margin-top:6px; }
.st-bar { height:8px; border-radius:var(--r-sm); background:rgba(var(--ink-rgb),0.07); overflow:hidden; }
.st-bar > div { height:100%; border-radius:var(--r-sm); }
.st-split-row { display:flex; justify-content:space-between; font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.75); margin-bottom:5px; font-weight:600; }
.st-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px; }
.st-tile { background:rgba(var(--ink-rgb),0.03); border:1px solid rgba(var(--ink-rgb),0.07); border-radius:var(--r-md); padding:10px 12px; min-width:0; }
.st-tile .t { font-size:var(--fs-xs); font-weight:700; color:rgba(var(--ink-rgb),0.45); text-transform:uppercase; letter-spacing:0.3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.st-tile .v { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-2xl); color:var(--ink); line-height:1.1; margin-top:2px; }
.st-tile .d { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.45); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.st-rec { display:flex; align-items:center; gap:10px; padding:10px 0; border-top:1px solid rgba(var(--ink-rgb),0.05); }
.st-rec:first-child { border-top:none; padding-top:0; }
.st-rec:last-child { padding-bottom:0; }
.st-rec .n { font-size:var(--fs-md); font-weight:700; color:var(--ink); }
.st-rec .w { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.45); }
.st-rec .val { margin-left:auto; font-family:'Bebas Neue',sans-serif; font-size:var(--fs-xl); color:var(--gold); flex-shrink:0; }
.lbr.click { cursor:pointer; }
.cmp-head { display:grid; grid-template-columns:1fr auto 1fr; align-items:center; margin-bottom:10px; }
.cmp-p { display:flex; flex-direction:column; align-items:center; gap:5px; font-size:var(--fs-md); font-weight:700; color:var(--ink); min-width:0; }
.cmp-p span { max-width:120px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.cmp { display:grid; grid-template-columns:60px 1fr 60px; align-items:center; gap:8px; padding:9px 0; border-top:1px solid rgba(var(--ink-rgb),0.05); }
.cmp .v { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-xl); text-align:center; color:rgba(var(--ink-rgb),0.75); }
.cmp .v.win { color:var(--win); }
.cmp .v.lose { color:rgba(var(--ink-rgb),0.4); }
.cmp .m { text-align:center; font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.5); font-weight:600; }

.lbrank.col { display:flex; flex-direction:column; align-items:center; gap:2px; }
.rdelta { font-size:var(--fs-xs); font-weight:800; line-height:1; }


.app { padding-bottom:110px; }
.toast { bottom:96px; }
.fnav { position:fixed; bottom:12px; left:50%; transform:translateX(-50%); width:calc(min(100%, 480px) - 2 * var(--gutter)); background:rgba(var(--surface-rgb),0.94); backdrop-filter:blur(14px); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); display:flex; justify-content:space-around; padding:7px 6px; z-index:50; box-shadow:0 10px 30px rgba(0,0,0,0.4); }
.fni { position:relative; display:flex; align-items:center; gap:6px; padding:9px 12px; border-radius:var(--r-lg); color:rgba(var(--ink-rgb),0.5); background:none; border:none; font-family:inherit; font-weight:600; font-size:var(--fs-base); cursor:pointer; }
.fni svg { width:22px; height:22px; }
.fni .l { display:none; }
.fni.on { background:var(--ink-soft); color:var(--bg); }
.fni.on .l { display:inline; }
.fni:focus-visible { outline:2px solid var(--accent-light); outline-offset:2px; }

.more-menu { display:flex; flex-direction:column; background:rgba(var(--ink-rgb),0.03); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); overflow:hidden; }
.more-menu button { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:16px; border:none; border-top:1px solid rgba(var(--ink-rgb),0.06); background:none; color:var(--ink); font-family:inherit; font-size:var(--fs-lg); font-weight:600; cursor:pointer; text-align:left; }
.more-menu button:first-child { border-top:none; }
.more-menu button span { color:rgba(var(--ink-rgb),0.4); font-size:var(--fs-md); font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.more-menu button.danger { color:var(--loss); }
.more-back { background:none; border:none; color:var(--accent-light); font-family:inherit; font-size:var(--fs-base); font-weight:600; padding:2px var(--inset) 12px; cursor:pointer; }

.brand { display:flex; align-items:center; gap:9px; flex-shrink:0; }
.pitch-mark { color:var(--ink); flex-shrink:0; display:block; }
.brand .logo { font-size:var(--fs-xl); letter-spacing:1.5px; line-height:1; }
.mepill { display:flex; align-items:center; gap:8px; background:rgba(0,0,0,0.45); border:1px solid rgba(var(--ink-rgb),0.1); border-radius:var(--r-lg); padding:4px 12px 4px 4px; backdrop-filter:blur(8px); min-width:0; cursor:pointer; font-family:inherit; color:var(--ink); }
.mepill:hover { border-color:rgba(var(--accent-rgb),0.45); }
.mepill .n { font-size:var(--fs-base); font-weight:600; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.mepill .o { display:flex; align-items:center; gap:5px; font-size:var(--fs-sm); font-weight:600; color:var(--win-light); white-space:nowrap; flex-shrink:0; }
.mepill .o i { width:6px; height:6px; border-radius:50%; background:var(--win); display:block; }
@media (max-width: 420px) { .mepill .o .w { display:none; } }

button:focus-visible, [role="button"]:focus-visible { outline:2px solid var(--accent-light); outline-offset:2px; }
.picker-tile { font-family:inherit; color:inherit; width:100%; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation:none !important; transition:none !important; } }

/* TABELA — jak tablica wyników */
.tb-list { border-bottom:1px solid rgba(var(--ink-rgb),0.08); }
.tb-row { display:grid; grid-template-columns:38px 32px minmax(0,1fr) auto; align-items:center; gap:10px; padding:12px 2px; border-top:1px solid rgba(var(--ink-rgb),0.08); cursor:pointer; }
.tb-row.me { background:linear-gradient(90deg, rgba(var(--accent-rgb),0.16), transparent 75%); margin:0 calc(-1 * var(--gutter)); padding-left:var(--gutter); padding-right:calc(var(--gutter) + 2px); border-left:2px solid var(--accent); }
.tb-pos { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-2xl); line-height:0.9; text-align:center; color:rgba(var(--ink-rgb),0.45); }
.tb-pos small { display:block; font-family:'Inter',sans-serif; font-weight:700; font-size:var(--fs-xs); margin-top:3px; }
.tb-pos.g1 { color:var(--medal-1); } .tb-pos.g2 { color:var(--medal-2); } .tb-pos.g3 { color:var(--medal-3); }
.tb-up { color:var(--win); } .tb-down { color:var(--loss); } .tb-same { color:rgba(var(--ink-rgb),0.3); }
.tb-nm { font-size:var(--fs-base); font-weight:600; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.tb-nm .ty { font-size:var(--fs-sm); color:var(--accent-light); font-weight:700; margin-left:5px; }
.tb-nm .st { color:var(--gold); font-size:var(--fs-md); font-weight:700; margin-left:6px; }
.tb-sub { font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.45); margin-top:2px; }
.tb-pts { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-2xl); letter-spacing:0.5px; text-align:right; color:var(--ink); font-variant-numeric:tabular-nums; }
.tb-pts { line-height:1; white-space:nowrap; }
.tb-pts small { display:block; margin-top:4px; font-family:'Inter',sans-serif; font-size:var(--fs-md); font-weight:600; letter-spacing:0; }
.tb-pts .plus { color:var(--win); } .tb-pts .minus { color:var(--loss); }
.tb-row.lead .tb-pts { color:var(--accent-light); }

/* TŁO: murawa nocą ze światłem reflektorów u góry */
.app { background-color:var(--bg); background-image:radial-gradient(ellipse 120% 35% at 50% 0%, rgba(233,239,230,0.07), transparent 60%); }

/* Zwarty nagłówek na Statystykach, Czacie i w „Więcej” — sama belka z logo */
.hdr { min-height:0; }
.app.no-leagues.no-stats .hdr { padding-bottom:14px; }
.app.no-leagues.no-stats .hdr-top { margin-bottom:0; }

/* CZAT: wypełnia dokładnie miejsce między belką a dolnym menu */
.app.chat-mode { height:100vh; height:100dvh; min-height:0; display:flex; flex-direction:column; padding-bottom:82px; overflow:hidden; }
.app.chat-mode .hdr { flex-shrink:0; }
.app.chat-mode .ct { flex:1; min-height:0; display:flex; flex-direction:column; padding-bottom:0; }
.app.chat-mode .chat-wrap { flex:1; min-height:0; }

/* CZCIONKI: przyciski i pola formularzy dziedziczą Inter (przeglądarki domyślnie dają im własną czcionkę) */
button, input, select, textarea { font-family:inherit; }

/* ── STREFA KUPONÓW ── */
.cz-card { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); overflow:hidden; margin-bottom:12px; }
.cz-testbar { display:flex; gap:10px; align-items:flex-start; padding:12px 14px; border-radius:var(--r-lg); margin-bottom:12px; background:rgba(var(--gold-rgb),0.10); border:1px solid rgba(var(--gold-rgb),0.35); font-size:var(--fs-md); line-height:1.5; color:rgba(var(--ink-rgb),0.85); }
.cz-testbar .i { font-size:var(--fs-lg); line-height:1.2; }
.cz-testbar b { color:var(--gold); }
.cz-test { font-size:var(--fs-xs); font-weight:800; color:var(--gold); border:1px solid rgba(var(--gold-rgb),0.45); background:rgba(var(--gold-rgb),0.1); padding:2px 8px; border-radius:var(--r-pill); margin-left:8px; vertical-align:middle; }
.cz-hero { padding:16px; background:linear-gradient(160deg, rgba(var(--accent-rgb),0.16), rgba(var(--ink-rgb),0.02) 60%); }
.cz-title { font-size:var(--fs-lg); font-weight:800; color:var(--ink); }
.cz-sub { font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.6); margin-top:3px; }
.cz-countdown { display:flex; gap:8px; margin-top:12px; }
.cz-cd { flex:1; background:rgba(0,0,0,0.3); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-md); padding:8px 10px; }
.cz-cd .v { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-2xl); line-height:1; color:var(--ink); }
.cz-cd .l { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.45); font-weight:700; text-transform:uppercase; letter-spacing:0.6px; margin-top:2px; }
.cz-meter { display:flex; justify-content:space-between; align-items:center; gap:12px; padding:12px 16px; border-top:1px solid rgba(var(--ink-rgb),0.08); font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.6); }
.cz-meter b { color:var(--ink); }
.cz-bar { flex:1; max-width:140px; height:6px; border-radius:var(--r-pill); background:rgba(var(--ink-rgb),0.1); overflow:hidden; }
.cz-bar > div { height:100%; background:var(--accent-light); border-radius:var(--r-pill); transition:width 0.3s; }
.cz-people { display:flex; align-items:center; gap:8px; padding:0 16px 14px; font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.45); }
.cz-stack { display:flex; }
.cz-stack > * { margin-left:-7px; box-shadow:0 0 0 2px var(--bg); }
.cz-stack > *:first-child { margin-left:0; }
.cz-how { padding:4px 16px; }
.cz-how-head { width:100%; display:flex; justify-content:space-between; align-items:center; background:none; border:none; color:var(--ink); font-size:var(--fs-base); font-weight:700; padding:12px 0; cursor:pointer; text-align:left; }
.cz-how-head span { color:rgba(var(--ink-rgb),0.45); font-size:var(--fs-md); font-weight:500; }
.cz-how ol { list-style:none; counter-reset:k; margin:2px 0 8px; }
.cz-how li { counter-increment:k; display:grid; grid-template-columns:24px 1fr; gap:8px; font-size:var(--fs-md); line-height:1.5; color:rgba(var(--ink-rgb),0.75); margin-bottom:10px; }
.cz-how li::before { content:counter(k); width:22px; height:22px; border-radius:50%; background:rgba(var(--accent-rgb),0.18); color:var(--accent-light); font-size:var(--fs-sm); font-weight:800; display:flex; align-items:center; justify-content:center; }
.cz-how li b { color:var(--ink); }
.cz-day { font-size:var(--fs-md); font-weight:700; color:rgba(var(--ink-rgb),0.6); margin:14px var(--inset) 6px; }
.cz-row { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); padding:12px; margin-bottom:8px; }
.cz-row.picked { border-color:rgba(var(--accent-light-rgb),0.6); background:rgba(var(--accent-rgb),0.07); }
.cz-rtop { display:flex; justify-content:space-between; font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.45); font-weight:600; margin-bottom:8px; }
.cz-rtop .mine { color:var(--accent-light); }
.cz-teams { font-size:var(--fs-base); font-weight:600; color:var(--ink); margin-bottom:10px; }
.cz-teams small { color:rgba(var(--ink-rgb),0.45); font-weight:500; margin:0 6px; font-size:var(--fs-base); }
.cz-picks { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
.cz-pk { border:1.5px solid rgba(var(--ink-rgb),0.08); background:rgba(var(--ink-rgb),0.04); color:var(--ink); border-radius:var(--r-md); padding:6px 8px; display:flex; justify-content:space-between; align-items:baseline; cursor:pointer; }
.cz-pk .t { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.45); font-weight:700; }
.cz-pk .v { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-lg); }
.cz-pk.sel { background:rgba(var(--accent-rgb),0.18); border-color:var(--accent); }
.cz-pk.sel .t, .cz-pk.sel .v { color:var(--accent-light); }
.cz-hint { text-align:center; font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.45); margin:6px 0 2px; }
.cz-slip-head { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; padding:14px 16px; border-bottom:1px solid rgba(var(--ink-rgb),0.08); }
.cz-status { font-size:var(--fs-sm); font-weight:700; padding:4px 10px; border-radius:var(--r-pill); white-space:nowrap; flex-shrink:0; }
.cz-status.live { color:var(--win); background:rgba(var(--win-rgb),0.12); border:1px solid rgba(var(--win-rgb),0.3); }
.cz-status.won { color:var(--win); background:rgba(var(--win-rgb),0.18); border:1px solid rgba(var(--win-rgb),0.5); }
.cz-status.dead { color:var(--loss); background:rgba(var(--loss-rgb),0.1); border:1px solid rgba(var(--loss-rgb),0.3); }
.cz-status.empty { color:rgba(var(--ink-rgb),0.5); border:1px solid rgba(var(--ink-rgb),0.15); }
.cz-ev { display:grid; grid-template-columns:22px 1fr auto; gap:10px; align-items:center; padding:11px 16px; border-bottom:1px solid rgba(var(--ink-rgb),0.05); }
.cz-ev .st { font-size:var(--fs-base); text-align:center; }
.cz-ev .m { font-size:var(--fs-base); font-weight:600; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.cz-ev .d { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.45); margin-top:1px; }
.cz-ev .o { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-xl); text-align:right; color:var(--ink); }
.cz-ev.killer { background:rgba(var(--loss-rgb),0.07); }
.cz-totals { display:grid; grid-template-columns:1fr 1fr; gap:8px; padding:14px 16px 6px; }
.cz-tot { background:rgba(0,0,0,0.25); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-md); padding:10px 12px; }
.cz-tot .l { font-size:var(--fs-xs); font-weight:700; color:rgba(var(--ink-rgb),0.45); text-transform:uppercase; letter-spacing:0.6px; }
.cz-tot .v { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-2xl); line-height:1.1; color:var(--ink); }
.cz-tot .v.win { color:var(--win); } .cz-tot .v.lost { color:rgba(var(--ink-rgb),0.35); text-decoration:line-through; }
.cz-kill { margin:8px 16px 4px; padding:12px; border-radius:var(--r-md); background:rgba(var(--loss-rgb),0.08); border:1px solid rgba(var(--loss-rgb),0.25); font-size:var(--fs-md); line-height:1.5; color:rgba(var(--ink-rgb),0.85); }
.cz-kill b { color:var(--loss); }
.cz-rule { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.45); padding:10px 16px 14px; line-height:1.5; }
.cz-hist { display:flex; justify-content:space-between; align-items:center; gap:10px; padding:12px 16px; border-top:1px solid rgba(var(--ink-rgb),0.05); font-size:var(--fs-base); color:var(--ink); }
.cz-hist:first-child { border-top:none; }
.cz-hist .d { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.45); margin-top:2px; }
.cz-hist-icon { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-xl); color:rgba(var(--ink-rgb),0.35); }
.cz-hist-icon.won { color:var(--win); } .cz-hist-icon.lost { color:var(--loss); }
.more-menu .badge { color:var(--ink); background:var(--accent); font-size:var(--fs-xs); font-weight:700; padding:2px 8px; border-radius:var(--r-pill); margin-left:8px; }

/* ZMIANA NICKU */
.nick-card { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); padding:16px; }
.nick-card .mi { font-size:var(--fs-input); margin-bottom:6px; }
.nick-card .mi:disabled { opacity:0.5; }
.nick-hint { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.45); margin:0 2px 14px; line-height:1.5; }
.nick-hint.err { color:var(--loss); }
.nick-note { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.45); margin-top:12px; line-height:1.5; }
.mprim:disabled { opacity:0.4; cursor:not-allowed; }

/* AUTOMATYCZNE KURSY */
.odd { position:relative; }
.otr { position:absolute; top:5px; right:7px; font-size:var(--fs-xs); line-height:1; font-weight:800; }
.otr.up { color:var(--win); } .otr.down { color:var(--loss); }
.sync-card { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); padding:14px 16px; margin-bottom:16px; }
.sync-top { display:flex; justify-content:space-between; align-items:center; gap:10px; }
.sync-title { font-size:var(--fs-base); font-weight:700; color:var(--ink); }
.sync-meta { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.5); margin-top:3px; line-height:1.5; }
.sync-meta .err { color:var(--loss); }
.sync-btn { flex-shrink:0; padding:8px 12px; border-radius:var(--r-md); border:1px solid rgba(var(--accent-rgb),0.35); background:rgba(var(--accent-rgb),0.12); color:var(--accent-light); font-size:var(--fs-sm); font-weight:700; cursor:pointer; }
.sync-btn:disabled { opacity:0.5; cursor:wait; }
.sync-miss { margin-top:10px; padding-top:10px; border-top:1px solid rgba(var(--ink-rgb),0.06); font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.6); line-height:1.6; }
.sync-miss b { color:var(--warn); font-weight:700; }
.auto-toggle { display:flex; gap:10px; align-items:flex-start; padding:12px; margin:4px 0 12px; border-radius:var(--r-md); background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.8); line-height:1.45; cursor:pointer; }
.auto-toggle input { margin-top:2px; width:18px; height:18px; accent-color:var(--accent); flex-shrink:0; }
.auto-toggle small { display:block; color:rgba(var(--ink-rgb),0.45); font-size:var(--fs-sm); margin-top:2px; }

.sync-import { width:100%; margin-top:12px; padding:10px 12px; border-radius:var(--r-md); border:1px dashed rgba(var(--ink-rgb),0.18); background:rgba(var(--ink-rgb),0.03); color:var(--ink); font-size:var(--fs-md); font-weight:700; cursor:pointer; text-align:left; font-family:inherit; }
.sync-import span { display:block; font-size:var(--fs-xs); font-weight:500; color:rgba(var(--ink-rgb),0.45); margin-top:2px; }
.sync-import:disabled { opacity:0.5; cursor:wait; }

.sync-sep { margin-top:14px; padding-top:14px; border-top:1px solid rgba(var(--ink-rgb),0.08); }

.cz-pay { margin:4px 16px 6px; padding:10px 12px; border-radius:var(--r-md); background:rgba(0,0,0,0.2); border:1px solid rgba(var(--ink-rgb),0.06); font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.6); }
.cz-pay > div { display:flex; justify-content:space-between; gap:10px; padding:2px 0; }
.cz-pay > div span:last-child { font-variant-numeric:tabular-nums; white-space:nowrap; color:rgba(var(--ink-rgb),0.8); }
.cz-pay .sum { margin-top:4px; padding-top:6px; border-top:1px solid rgba(var(--ink-rgb),0.1); font-weight:700; color:var(--ink); font-size:var(--fs-md); }
.cz-pay .sum span:last-child { color:var(--win); }

.cz-tot .v .cur { font-family:'Inter',sans-serif; font-size:var(--fs-md); font-weight:700; margin-left:4px; letter-spacing:0; }

/* Pula nagród z kuponów */
.cz-pool { background:linear-gradient(160deg, rgba(var(--gold-rgb),0.10), rgba(var(--ink-rgb),0.03) 60%); border-color:rgba(var(--gold-rgb),0.28); }
.cz-pool-head { display:flex; justify-content:space-between; align-items:flex-end; gap:12px; padding:14px 16px 10px; }
.cz-pool-l { font-size:var(--fs-xs); font-weight:700; color:rgba(var(--ink-rgb),0.55); text-transform:uppercase; letter-spacing:0.6px; }
.cz-pool-v { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-d1); line-height:1; color:var(--gold); margin-top:4px; }
.cz-pool-v .cur { font-family:'Inter',sans-serif; font-size:var(--fs-base); font-weight:700; margin-left:5px; letter-spacing:0; }
.cz-pool-stats { text-align:right; font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.5); line-height:1.6; }
.cz-pool-stats .w { color:var(--win); font-weight:700; } .cz-pool-stats .x { color:var(--loss); font-weight:700; }
.cz-pool-split { display:grid; grid-template-columns:1fr 1fr; gap:6px; padding:0 16px; }
.cz-ps { display:grid; grid-template-columns:auto 1fr; column-gap:8px; align-items:center; padding:8px 10px; border-radius:var(--r-md); background:rgba(0,0,0,0.22); border:1px solid rgba(var(--ink-rgb),0.06); }
.cz-ps .e { grid-row:span 2; font-size:var(--fs-xl); line-height:1; }
.cz-ps .n { display:flex; justify-content:space-between; gap:6px; font-size:var(--fs-sm); font-weight:600; color:rgba(var(--ink-rgb),0.8); white-space:nowrap; }
.cz-ps .n span { color:rgba(var(--ink-rgb),0.4); font-weight:700; }
.cz-ps .b { font-size:var(--fs-md); font-weight:700; color:rgba(var(--ink-rgb),0.35); font-variant-numeric:tabular-nums; white-space:nowrap; }
.cz-ps .b.on { color:var(--win); }
.cz-pool-note { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.5); padding:10px 16px 14px; line-height:1.5; }
.cz-pool-note b { color:var(--ink); }
.cz-poolnote { margin:6px 16px 0; padding:9px 12px; border-radius:var(--r-md); background:rgba(var(--gold-rgb),0.08); border:1px solid rgba(var(--gold-rgb),0.22); font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.75); line-height:1.5; }
.cz-poolnote b.up { color:var(--win); } .cz-poolnote b.down { color:var(--loss); }
.cz-hist-r { display:flex; align-items:center; gap:10px; flex-shrink:0; }
.cz-hist-r .amt { font-size:var(--fs-sm); font-weight:700; font-variant-numeric:tabular-nums; white-space:nowrap; }
.cz-hist-r .amt.up { color:var(--win); } .cz-hist-r .amt.down { color:rgba(var(--loss-rgb),0.85); }

/* Regulamin: nagrody z udziałem w puli */
.rp-pool { display:flex; justify-content:space-between; align-items:center; gap:10px; padding:10px 16px; background:rgba(var(--gold-rgb),0.08); border-bottom:1px solid rgba(var(--gold-rgb),0.2); font-size:var(--fs-md); font-weight:600; color:rgba(var(--ink-rgb),0.75); }
.rp-pool b { color:var(--gold); font-variant-numeric:tabular-nums; }
.psub { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.45); margin-top:2px; line-height:1.4; }
.psub > span { white-space:nowrap; }
.psub b { color:var(--win); font-weight:700; }
.pamt .cur { font-family:'Inter',sans-serif; font-size:var(--fs-sm); font-weight:700; margin-left:3px; letter-spacing:0; }

/* Mecz specjalny (typowanie dokładnego wyniku) */
.sp { position:relative; margin-bottom:12px; border-radius:var(--r-lg); overflow:hidden; border:1.5px solid transparent;
  background:linear-gradient(var(--sp-bg),var(--sp-bg)) padding-box, linear-gradient(115deg, var(--sp-a), var(--sp-b)) border-box; box-shadow:0 12px 36px rgba(0,0,0,0.35); }
.sp-bg { position:absolute; inset:0; background-size:cover; background-position:center; }
.sp-ov { position:absolute; inset:0; background:linear-gradient(180deg, rgba(8,10,20,0.35), rgba(8,10,20,0.88)); }
.sp-in { position:relative; padding:14px; display:flex; flex-direction:column; gap:10px; }
.sp-top, .sp-head-in { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; }
.sp-title { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-2xl); letter-spacing:1.5px; line-height:1; color:var(--ink); text-shadow:0 2px 12px rgba(0,0,0,0.6); }
.sp-when { font-size:var(--fs-sm); color:rgba(255,255,255,0.65); margin-top:3px; }
.sp-tag { flex-shrink:0; font-size:var(--fs-xs); font-weight:700; color:var(--on-gold); background:var(--gold); padding:3px 9px; border-radius:var(--r-pill); white-space:nowrap; }
.sp-board { display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:8px; }
.sp-board.static { cursor:pointer; border-radius:var(--r-md); }
.sp-board.static:focus-visible { outline:2px solid var(--gold); outline-offset:4px; }
.sp-team { display:flex; flex-direction:column; align-items:center; gap:6px; min-width:0; font-size:var(--fs-md); font-weight:700; color:var(--ink); text-align:center; text-shadow:0 1px 6px rgba(0,0,0,0.7); }
.sp-team img { filter:drop-shadow(0 2px 8px rgba(0,0,0,0.6)); }
.sp-mid { display:flex; align-items:center; gap:6px; }
.sp-colon { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-d1); color:rgba(255,255,255,0.45); }
.sp-dig { display:flex; flex-direction:column; align-items:center; gap:4px; }
.sp-dig .v { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-d2); line-height:0.9; width:58px; padding-top:6px; text-align:center; color:var(--ink); border-radius:var(--r-md); background:rgba(0,0,0,0.55); border:1px solid rgba(255,255,255,0.12); backdrop-filter:blur(6px); }
.sp-dig button { width:58px; height:32px; border-radius:var(--r-sm); border:1px solid rgba(255,255,255,0.14); background:rgba(0,0,0,0.45); backdrop-filter:blur(6px); color:var(--ink); font-family:inherit; font-size:var(--fs-lg); font-weight:700; line-height:1; cursor:pointer; }
.sp-dig button:disabled { opacity:0.35; cursor:default; }
.sp-pts { font-size:var(--fs-sm); color:rgba(255,255,255,0.6); text-align:center; line-height:1.5; }
.sp-pts b { color:var(--gold); }
.sp-note { font-size:var(--fs-sm); color:var(--gold-light); background:rgba(var(--gold-rgb),0.1); border:1px solid rgba(var(--gold-rgb),0.3); border-radius:var(--r-md); padding:8px 10px; line-height:1.45; }
.sp-actions { display:flex; gap:8px; }
.sp-save { flex:1; padding:13px; border-radius:var(--r-md); border:none; font-family:inherit; font-size:var(--fs-base); font-weight:700; color:var(--on-gold); background:linear-gradient(90deg, var(--gold), var(--gold-light)); cursor:pointer; }
.sp-save:disabled { opacity:0.55; cursor:default; }
.sp-cancel { padding:13px 16px; border-radius:var(--r-md); border:1px solid rgba(255,255,255,0.18); background:rgba(0,0,0,0.4); color:var(--ink); font-family:inherit; font-size:var(--fs-base); font-weight:600; cursor:pointer; }
.sp-head { position:relative; padding:14px 16px; }
.sp-head-in { position:relative; align-items:center; }
.sp-final { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-d1); line-height:1; color:var(--ink); flex-shrink:0; }
.sp-row { display:grid; grid-template-columns:24px 1fr 46px; align-items:center; gap:10px; padding:9px 16px; border-top:1px solid rgba(255,255,255,0.06); font-size:var(--fs-base); color:var(--ink); }
.sp-row.done { grid-template-columns:24px 1fr 46px 104px; }
.sp-row .n { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.sp-row .p { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-xl); text-align:center; }
.sp-row .k { display:flex; flex-direction:column; align-items:flex-end; line-height:1.25; white-space:nowrap; }
.sp-row .k b { font-size:var(--fs-md); font-weight:700; }
.sp-row .k small { font-size:var(--fs-xs); font-weight:600; opacity:0.8; }
.sp-row.ex { background:rgba(var(--gold-rgb),0.08); } .sp-row.ex .k { color:var(--gold); }
.sp-row.w .k { color:var(--win); } .sp-row.x .k { color:rgba(255,255,255,0.35); }
.sp-empty, .sp-missing { padding:10px 16px 12px; font-size:var(--fs-sm); color:rgba(255,255,255,0.45); border-top:1px solid rgba(255,255,255,0.06); }
.sp-dist:empty { display:none; }
.sp .odd { background:rgba(0,0,0,0.5); border-color:rgba(255,255,255,0.14); backdrop-filter:blur(6px); }
.sp .odd:hover:not(:disabled) { background:rgba(var(--gold-rgb),0.12); border-color:rgba(var(--gold-rgb),0.5); }
.sp .odd.sel { background:rgba(var(--gold-rgb),0.18); border-color:var(--gold); }
.sp .odd.sel .ol, .sp .odd.sel .ov { color:var(--gold); }
.sp-odds-wrap { position:relative; padding:12px 16px; border-top:1px solid rgba(255,255,255,0.06); }
.sp-dist > div { margin-top:0 !important; }
.score-in { display:flex; align-items:flex-end; gap:6px; margin-bottom:14px; }
.score-side { flex:1; min-width:0; display:flex; align-items:flex-end; gap:6px; }
.score-in label { flex:1; min-width:0; display:flex; flex-direction:column; gap:6px; font-size:var(--fs-sm); font-weight:600; color:rgba(var(--ink-rgb),0.6); text-align:center; }
.score-in label > span:first-child { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.score-step { display:flex; align-items:center; gap:4px; }
.score-step button { width:34px; height:44px; flex-shrink:0; border-radius:var(--r-md); border:1px solid rgba(var(--ink-rgb),0.12); background:rgba(var(--ink-rgb),0.06); color:var(--ink); font-family:inherit; font-size:var(--fs-xl); font-weight:700; cursor:pointer; }
.score-step button:active { transform:scale(0.94); }
.score-in .mi { flex:1; min-width:0; margin-bottom:0; padding-left:2px; padding-right:2px; text-align:center; font-size:var(--fs-xl); font-weight:700; height:44px; box-sizing:border-box; }
.score-colon { font-size:var(--fs-xl); color:rgba(var(--ink-rgb),0.4); padding-bottom:8px; }
.score-in .mi::-webkit-inner-spin-button, .score-in .mi::-webkit-outer-spin-button { -webkit-appearance:none; margin:0; }
.score-in .mi { -moz-appearance:textfield; appearance:textfield; }

/* ── JOKER ── */
.jk-card { position:relative; display:inline-block; flex-shrink:0; width:22px; height:30px; border-radius:4px; transform:rotate(-8deg);
  box-shadow:0 2px 6px rgba(0,0,0,0.5), inset 0 0 0 1.5px rgba(var(--gold-rgb),0.9); }
.jk-card.xs { width:14px; height:19px; border-radius:3px; transform:rotate(-6deg); box-shadow:0 1px 3px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(var(--gold-rgb),0.9); }
.jk-card.lg { width:42px; height:58px; border-radius:6px; transform:rotate(-8deg); box-shadow:0 4px 14px rgba(0,0,0,0.55), inset 0 0 0 2px rgba(var(--gold-rgb),0.95); }
.jk-card i { position:absolute; right:-8px; bottom:-6px; padding:1px 5px; border-radius:var(--r-sm); background:var(--gold); color:var(--on-gold); font-style:normal;
  font-family:'Bebas Neue',sans-serif; font-size:var(--fs-base); line-height:16px; letter-spacing:0.3px; transform:rotate(8deg); box-shadow:0 2px 6px rgba(0,0,0,0.45); }
.jk-card.dim { filter:grayscale(1) brightness(0.8); opacity:0.55; }

.mc.jk { position:relative; border-color:rgba(var(--gold-rgb),0.7); box-shadow:0 0 0 1px rgba(var(--gold-rgb),0.35), 0 10px 30px rgba(var(--gold-rgb),0.12); background:linear-gradient(180deg, rgba(var(--gold-rgb),0.07), rgba(var(--ink-rgb),0.03) 55%); }
/* Karta jokera położona na herbie wybranej drużyny (albo na środku przy remisie) */
.jk-over { position:relative; display:inline-flex; flex-shrink:0; }
.jk-over > .jk-card { position:absolute; left:50%; top:50%; width:34px; height:46px; border-radius:5px; transform:translate(-50%,-50%) rotate(-9deg); z-index:2; pointer-events:none;
  box-shadow:0 4px 12px rgba(0,0,0,0.6), 0 0 14px rgba(var(--gold-rgb),0.35), inset 0 0 0 2px rgba(var(--gold-rgb),0.95); }
.jk-over.lg > .jk-card { width:48px; height:64px; border-radius:7px; }
.jk-over > .jk-card.dim { filter:grayscale(1) brightness(0.75); opacity:0.75; }
.jk-x { position:absolute; top:-7px; right:-5px; padding:1px 5px; border-radius:var(--r-sm); background:var(--gold); color:var(--on-gold); font-family:'Bebas Neue',sans-serif; font-size:var(--fs-md); line-height:16px; letter-spacing:0.3px; box-shadow:0 2px 6px rgba(0,0,0,0.4); }

.tipok.jk-row { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:6px 6px 6px 12px; min-height:40px; }
.jk-txt { min-width:0; }
.jk-txt small { display:block; margin-top:2px; font-size:var(--fs-sm); font-weight:600; color:rgba(var(--ink-rgb),0.7); }
.jk-txt small b { color:var(--win) !important; }
.jk-txt small em { font-style:normal; font-weight:800; color:var(--loss); }
.mc.jk-burn { border-color:rgba(var(--loss-rgb),0.45); background:linear-gradient(180deg, rgba(var(--loss-rgb),0.07), rgba(var(--ink-rgb),0.03) 55%); }
.res-jk.burn { color:var(--loss); }
.tipok.jk-row.on { background:rgba(var(--gold-rgb),0.14); border-color:rgba(var(--gold-rgb),0.55); color:var(--gold-light); }
.tipok.jk-row.on b { color:var(--gold); font-weight:800; }

.jk-bar { position:relative; display:flex; align-items:center; gap:14px; margin:36px 0 44px; padding:12px 14px 12px 12px; border-radius:var(--r-lg);
  background:linear-gradient(100deg, rgba(var(--gold-rgb),0.13), rgba(var(--gold-rgb),0.03) 70%); border:1px solid rgba(var(--gold-rgb),0.3); }
/* Karta w pasku: duża, przechylona, wystaje nad i pod pasek */
.jk-bar > .jk-card { width:88px; height:122px; border-radius:9px; margin:-42px 10px -42px -4px; transform:rotate(-11deg); z-index:1;
  box-shadow:0 12px 28px rgba(0,0,0,0.6), 0 0 26px rgba(var(--gold-rgb),0.28), inset 0 0 0 3px rgba(var(--gold-rgb),0.95); }
.jk-bar > .jk-card i { font-size:var(--fs-xl); line-height:22px; padding:1px 8px; right:-11px; bottom:-8px; }
.jk-bar .t { font-size:var(--fs-base); font-weight:800; color:var(--ink); }
.jk-bar .s { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.6); margin-top:2px; line-height:1.4; }
.jk-bar .s b { color:var(--gold); font-weight:700; }
.jk-bar .tag { position:absolute; top:-10px; right:12px; flex-shrink:0; font-size:var(--fs-xs); font-weight:800; color:var(--on-gold); background:var(--gold); border-radius:var(--r-pill); padding:3px 9px; }
.jk-bar.used { background:rgba(var(--ink-rgb),0.03); border-color:rgba(var(--ink-rgb),0.1); }
/* Joker: przycisk „Wybierz mecz” i tryb wyboru meczu */
.jk-cta { display:inline-flex; margin-top:8px; padding:6px 12px; border-radius:var(--r-pill); border:none; background:var(--gold); color:var(--on-gold); font-family:inherit; font-size:var(--fs-sm); font-weight:800; cursor:pointer; }
.jk-cta:active { transform:scale(0.96); }
.jk-mini .chg { flex-shrink:0; font-size:var(--fs-sm); font-weight:800; color:var(--gold); }
.jk-mode { position:sticky; top:8px; z-index:20; display:flex; align-items:center; gap:10px; padding:10px 12px; margin:0 0 12px; border-radius:var(--r-md); background:var(--gold); color:var(--on-gold); font-size:var(--fs-md); font-weight:800; box-shadow:0 8px 24px rgba(0,0,0,0.5); }
.jk-mode button { margin-left:auto; padding:6px 12px; border-radius:var(--r-pill); border:none; background:rgba(0,0,0,0.2); color:var(--on-gold); font-family:inherit; font-size:var(--fs-sm); font-weight:800; cursor:pointer; }
.jk-pick { position:relative; }
.jk-pick.no { opacity:0.3; pointer-events:none; }
.jk-pick.ok > :first-child { outline:2px dashed rgba(var(--gold-rgb),0.85); outline-offset:3px; border-radius:var(--r-lg); }
.jk-hit { position:absolute; inset:0; z-index:5; background:none; border:none; cursor:pointer; }
.jk-pill { position:absolute; top:-10px; right:12px; z-index:6; pointer-events:none; font-size:var(--fs-sm); font-weight:800; color:var(--on-gold); background:var(--gold); border-radius:var(--r-pill); padding:4px 10px; box-shadow:0 4px 14px rgba(0,0,0,0.5); }
.jk-pill.here { background:var(--bg-raised); color:var(--gold); border:1px solid var(--gold); }
/* Joker zagrany: pasek zwinięty do jednej linii, szczegóły po dotknięciu */
.jk-mini { display:block; width:100%; margin:4px 0 14px; padding:8px 12px; border-radius:var(--r-md); text-align:left; cursor:pointer; font-family:inherit;
  background:rgba(var(--gold-rgb),0.07); border:1px solid rgba(var(--gold-rgb),0.28); color:var(--ink); }
.jk-mini.burn { background:rgba(var(--ink-rgb),0.03); border-color:rgba(var(--ink-rgb),0.1); }
.jk-mini .row { display:flex; align-items:center; gap:10px; min-width:0; }
.jk-mini .t { flex:1; min-width:0; font-size:var(--fs-md); font-weight:600; color:rgba(var(--ink-rgb),0.85); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.jk-mini .t .k { font-weight:800; color:var(--gold); }
.jk-mini.burn .t .k { color:rgba(var(--ink-rgb),0.6); }
.jk-mini .t .p { display:inline-block; min-width:18px; padding:0 5px; border-radius:var(--r-sm); background:rgba(var(--ink-rgb),0.1); color:var(--ink); font-size:var(--fs-sm); font-weight:800; text-align:center; line-height:18px; }
.jk-mini .v { flex-shrink:0; display:flex; align-items:center; gap:3px; font-family:'Bebas Neue',sans-serif; font-size:var(--fs-lg); letter-spacing:0.3px; line-height:1; }
.jk-mini .v span { color:rgba(var(--ink-rgb),0.3); }
.jk-mini .w { color:var(--win); font-weight:400; }
.jk-mini .l { color:var(--loss); font-weight:400; }
.jk-mini .ch { flex-shrink:0; font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.4); }
.jk-mini .s { display:block; margin:6px 0 1px 32px; font-size:var(--fs-sm); line-height:1.4; color:rgba(var(--ink-rgb),0.65); }
.jk-mini .s b { color:var(--gold); font-weight:700; }
.jk-mini .s b.l { color:var(--loss); }
.res-jk { font-size:var(--fs-sm); font-weight:800; color:var(--gold); display:inline-flex; align-items:center; gap:6px; }
.pwho .jk-card { margin-left:auto; }

/* ── Licznik nieprzeczytanych na ikonie czatu ── */
.nav-badge { position:absolute; top:2px; left:calc(50% + 3px); min-width:18px; height:18px; padding:0 5px; border-radius:var(--r-pill); background:var(--loss); color:var(--ink);
  font-size:var(--fs-xs); font-weight:800; line-height:18px; text-align:center; box-shadow:0 0 0 2px var(--bg); pointer-events:none; }


/* ── Ogłoszenia nad meczami (jeden pasek) ── */
.ann { margin:2px 0 6px; border-radius:var(--r-lg); background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.09); }
.ann.open { background:transparent; border-color:transparent; }
.ann-bar { width:100%; display:flex; align-items:center; gap:10px; padding:9px 12px; background:none; border:none; color:var(--ink); font-family:inherit; cursor:pointer; text-align:left; min-height:46px; }
.ann.open .ann-bar { padding:4px 2px 8px; min-height:0; }
.ann-ic { display:flex; flex-shrink:0; }
.ann-ic i { font-style:normal; width:26px; height:26px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:var(--fs-base);
  background:rgba(var(--ink-rgb),0.1); box-shadow:0 0 0 2px var(--bg); }
.ann-ic i + i { margin-left:-8px; }
.ann-txt { flex:1; min-width:0; font-size:var(--fs-md); font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ann.open .ann-txt { font-size:var(--fs-xs); font-weight:800; letter-spacing:0.6px; text-transform:uppercase; color:rgba(var(--ink-rgb),0.5); }
.ann-more { flex-shrink:0; font-size:var(--fs-xs); font-weight:800; color:rgba(var(--ink-rgb),0.6); background:rgba(var(--ink-rgb),0.08); border-radius:var(--r-pill); padding:2px 7px; }
.ann-dot { flex-shrink:0; width:8px; height:8px; border-radius:50%; background:var(--accent); box-shadow:0 0 8px var(--accent); }
.ann-chev { flex-shrink:0; font-size:var(--fs-sm); font-weight:700; color:rgba(var(--ink-rgb),0.45); }
.ann-body > div + div { margin-top:10px; }

/* ── Rozkład głosów ukryty do oddania typu ── */
.tip-count { margin-top:10px; font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.45); }

/* ── Zakończone mecze: kolejki i krótkie wiersze ── */
.fin { margin-top:8px; }
.fin-toggle { width:100%; padding:12px 16px; background:rgba(var(--ink-rgb),0.03); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-md); color:rgba(var(--ink-rgb),0.55);
  font-family:inherit; font-size:var(--fs-md); font-weight:600; cursor:pointer; display:flex; align-items:center; justify-content:space-between; }
.fin-hint { font-size:var(--fs-xs); opacity:0.7; }
.fr-round { margin-top:8px; border-radius:var(--r-lg); background:rgba(var(--ink-rgb),0.03); border:1px solid rgba(var(--ink-rgb),0.08); overflow:hidden; }
.fr-head { width:100%; display:flex; align-items:center; gap:10px; padding:11px 14px; background:none; border:none; color:var(--ink); font-family:inherit; cursor:pointer; text-align:left; }
.fr-r { flex:1; min-width:0; font-size:var(--fs-base); font-weight:800; }
.fr-r small { display:block; font-size:var(--fs-xs); font-weight:500; color:rgba(var(--ink-rgb),0.45); margin-top:1px; }
.fr-sum { font-size:var(--fs-sm); font-weight:600; color:rgba(var(--ink-rgb),0.6); white-space:nowrap; }
.fr-sum b, .fr-pts { font-weight:800; color:rgba(var(--ink-rgb),0.6); }
.fr-sum b.w, .fr-pts.w { color:var(--win); }
.fr-sum b.l, .fr-pts.l { color:var(--loss); }
.fr-chev { flex-shrink:0; width:14px; text-align:center; font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.4); }
.fr { border-top:1px solid rgba(var(--ink-rgb),0.07); }
.fr.jk { background:linear-gradient(90deg, rgba(var(--gold-rgb),0.10), transparent 70%); }
.fr.jk-burn { background:linear-gradient(90deg, rgba(var(--loss-rgb),0.08), transparent 70%); }
.fr-row { width:100%; display:flex; align-items:center; gap:10px; padding:9px 14px; background:none; border:none; color:var(--ink); font-family:inherit; cursor:pointer; text-align:left; }
.fr-teams { flex:1; min-width:0; display:flex; flex-direction:column; gap:4px; }
.fr-t { display:flex; align-items:center; gap:8px; font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.7); min-width:0; }
.fr-t.win { color:var(--ink); font-weight:700; }
.fr-n { flex:1; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.fr-t b { flex-shrink:0; width:18px; text-align:right; font-family:'Bebas Neue',sans-serif; font-size:var(--fs-lg); font-weight:400; color:inherit; }
.fr-me { flex-shrink:0; display:flex; flex-direction:column; align-items:flex-end; gap:3px; min-width:58px; padding-left:10px; border-left:1px solid rgba(var(--ink-rgb),0.08); }
.fr-pick { display:inline-flex; align-items:center; gap:5px; font-size:var(--fs-xs); font-weight:800; padding:2px 7px; border-radius:var(--r-sm); }
.fr-pick.w { background:rgba(var(--win-rgb),0.15); color:var(--win); }
.fr-pick.l { background:rgba(var(--loss-rgb),0.12); color:rgba(var(--ink-rgb),0.6); }
.fr-pts { font-size:var(--fs-md); }
.fr-none { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.4); }
.fr-det { padding:2px 14px 14px; }
.fr-res { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.55); margin-bottom:8px; }

/* ── Zmiana hasła ── */
.pw-lbl { display:block; font-size:var(--fs-sm); font-weight:700; color:rgba(var(--ink-rgb),0.6); margin:0 2px 6px; }
.nick-card .mi + .pw-lbl { margin-top:10px; }
.pw-show { display:flex; align-items:center; gap:8px; font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.6); margin:10px 2px 12px; cursor:pointer; }
.nick-hint.ok { color:var(--win); }
/* ── START ── */
.lg-back { display:flex; align-items:center; justify-content:space-between; gap:10px; margin:-2px 0 6px; padding:0 var(--inset); }
.lg-back span { font-size:var(--fs-sm); font-weight:800; letter-spacing:0.6px; text-transform:uppercase; color:rgba(var(--ink-rgb),0.45); }
.hm-back { display:flex; align-items:center; gap:6px; background:none; border:none; color:var(--accent-light); font-family:inherit; font-size:var(--fs-base); font-weight:700; padding:4px 0; cursor:pointer; }

/* ── START: tablica ── */
.hm-empty { padding:16px; margin-bottom:10px; border-radius:var(--r-lg); border:1px dashed rgba(var(--ink-rgb),0.14); font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.55); text-align:center; }
.hm-fetched { display:flex; gap:8px; align-items:flex-start; margin-top:8px; padding:8px 10px; border-radius:var(--r-md); background:rgba(var(--win-rgb),0.1); font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.75); line-height:1.4; }
.hm-fetched b { color:var(--win); }
.hm-fetched.wait { background:rgba(var(--ink-rgb),0.06); }
.hm-new { border-radius:var(--r-lg); background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.09); padding:9px 12px; margin-bottom:12px; }
.hm-new.on { border-color:rgba(var(--accent-rgb),0.35); }
.hm-new-line { display:flex; align-items:flex-start; gap:10px; }
.hm-new-line > :first-child { flex-shrink:0; }
.hm-new textarea { flex:1; min-width:0; background:none; border:none; outline:none; resize:none; color:var(--ink); font-family:inherit; font-size:var(--fs-input); line-height:1.4; padding:5px 0; height:30px; overflow-y:auto; }
.hm-new textarea::placeholder { color:rgba(var(--ink-rgb),0.45); }
.hm-new input[type=url] { width:100%; box-sizing:border-box; margin-top:8px; background:rgba(0,0,0,0.3); border:1px solid rgba(var(--ink-rgb),0.12); border-radius:var(--r-md); color:var(--ink); font-family:inherit; font-size:var(--fs-input); padding:8px 10px; outline:none; }
.hm-new .det { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.55); margin-top:6px; }
.hm-new .det .bad { color:var(--loss-light); font-weight:700; }
.hm-new .row { display:flex; align-items:center; gap:8px; margin-top:8px; padding-top:8px; border-top:1px solid rgba(var(--ink-rgb),0.07); }
.hm-new .row .sp { flex:1; }
.hm-new .as { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.5); white-space:nowrap; }
.hm-new .as b { color:rgba(var(--ink-rgb),0.8); font-weight:700; }
.hm-new .lnk { background:none; border:none; padding:2px 4px; color:var(--accent-light); font-family:inherit; font-size:var(--fs-sm); font-weight:700; cursor:pointer; white-space:nowrap; }
.hm-new label { font-size:var(--fs-md); display:flex; align-items:center; gap:3px; }
.hm-new .cnt { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.45); }
.hm-new .cancel { padding:6px 10px; border:none; border-radius:var(--r-sm); background:none; color:rgba(var(--ink-rgb),0.6); font-family:inherit; font-weight:700; font-size:var(--fs-md); cursor:pointer; }
.hm-new .pub { padding:7px 13px; border:none; border-radius:var(--r-sm); background:var(--accent); color:var(--ink); font-family:inherit; font-weight:800; font-size:var(--fs-md); cursor:pointer; }
.hm-new .pub:disabled { opacity:0.45; cursor:default; }
.hm-fetched.no { background:rgba(var(--loss-rgb),0.1); color:var(--loss-light); }
.hm-post { --post-pad:14px; position:relative; border-radius:var(--r-lg); background:rgba(var(--ink-rgb),0.05); border:1px solid rgba(var(--ink-rgb),0.11); padding:var(--post-pad); margin-bottom:16px; box-shadow:0 8px 22px rgba(0,0,0,0.28); }
.hm-post.pin { border-color:rgba(var(--gold-rgb),0.4); background:linear-gradient(180deg, rgba(var(--gold-rgb),0.08), rgba(var(--ink-rgb),0.03)); }
.hm-ph .pin { margin-left:auto; font-size:var(--fs-xs); font-weight:800; color:var(--gold); white-space:nowrap; }
.hm-ph .badge { display:inline-block; margin-left:6px; font-size:var(--fs-xs); font-weight:900; letter-spacing:0.5px; padding:2px 6px; border-radius:var(--r-sm); background:rgba(var(--accent-rgb),0.2); color:var(--accent-light); vertical-align:2px; }
.hm-dots-w { margin-left:auto; position:relative; align-self:flex-start; }
.hm-ph .pin + .hm-dots-w { margin-left:4px; }
.hm-dots { background:none; border:none; color:rgba(var(--ink-rgb),0.55); font-size:var(--fs-xl); font-weight:900; padding:0 4px 6px; cursor:pointer; line-height:1; letter-spacing:1px; }
.hm-menu { position:absolute; right:0; top:28px; z-index:5; background:var(--bg-raised); border:1px solid rgba(var(--ink-rgb),0.15); border-radius:var(--r-md); padding:6px; box-shadow:0 12px 30px rgba(0,0,0,0.55); min-width:190px; }
.hm-menu button { display:block; width:100%; text-align:left; padding:10px 12px; background:none; border:none; color:var(--ink); font-family:inherit; font-size:var(--fs-base); font-weight:600; border-radius:var(--r-sm); cursor:pointer; }
.hm-menu button:hover { background:rgba(var(--ink-rgb),0.06); }
.hm-menu button.del { color:var(--loss-light); }
.hm-confirm { display:flex; align-items:center; gap:8px; margin:0 0 10px; padding:9px 10px 9px 12px; border-radius:var(--r-md); background:rgba(var(--loss-rgb),0.14); font-size:var(--fs-md); color:var(--loss-light); font-weight:700; }
.hm-confirm button { padding:7px 12px; border-radius:var(--r-sm); border:none; font-family:inherit; font-weight:800; font-size:var(--fs-md); cursor:pointer; }
.hm-confirm .y { margin-left:auto; background:var(--loss); color:var(--ink); }
.hm-confirm .n { background:rgba(var(--ink-rgb),0.1); color:var(--ink); }
.hm-cm { display:flex; gap:8px; align-items:flex-start; }
.hm-cm .rm { display:block; background:none; border:none; padding:3px 0 0 4px; color:rgba(var(--ink-rgb),0.4); font-family:inherit; font-size:var(--fs-xs); font-weight:700; cursor:pointer; }
.hm-cm .rmq { display:flex; align-items:center; gap:8px; padding:4px 0 0 4px; font-size:var(--fs-xs); font-weight:700; color:var(--loss-light); }
.hm-cm .rmq button { background:var(--loss); color:var(--ink); border:none; border-radius:var(--r-sm); padding:3px 9px; font-family:inherit; font-size:var(--fs-xs); font-weight:800; cursor:pointer; }
.hm-cm .rmq button.n { background:rgba(var(--ink-rgb),0.1); color:var(--ink); }
.hm-more { width:100%; margin:2px 0 8px; padding:10px; border-radius:var(--r-md); background:none; border:1px dashed rgba(var(--ink-rgb),0.15); color:rgba(var(--ink-rgb),0.6); font-family:inherit; font-size:var(--fs-md); font-weight:600; cursor:pointer; }

/* ── START: załączniki we wpisach (YouTube, X, link) ── */
.hm-yt { position:relative; display:block; margin-top:12px; border-radius:var(--r-md); overflow:hidden; aspect-ratio:16/9; background:var(--black) center/cover; border:none; padding:0; width:100%; cursor:pointer; }
.hm-yt::after { content:''; position:absolute; inset:0; background:linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.6)); pointer-events:none; }
.hm-yt .play { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:64px; height:44px; border-radius:var(--r-md); background:var(--yt-red); display:flex; align-items:center; justify-content:center; z-index:1; box-shadow:0 6px 20px rgba(0,0,0,0.5); }
.hm-yt .play::before { content:''; border-left:16px solid var(--ink); border-top:10px solid transparent; border-bottom:10px solid transparent; margin-left:4px; }
.hm-yt .src { position:absolute; left:12px; bottom:10px; z-index:1; font-size:var(--fs-sm); font-weight:700; color:var(--ink); }
.hm-yt iframe { width:100%; height:100%; border:0; display:block; }
.hm-yt:has(iframe)::after { display:none; }
.hm-link { display:flex; align-items:center; gap:12px; margin-top:12px; padding:12px; border-radius:var(--r-md); background:rgba(0,0,0,0.25); border:1px solid rgba(var(--ink-rgb),0.1); color:var(--ink); text-decoration:none; }
.hm-link .ic { width:40px; height:40px; border-radius:var(--r-md); display:flex; align-items:center; justify-content:center; flex-shrink:0; background:var(--black); color:var(--ink); font-weight:900; font-size:var(--fs-lg); }
.hm-link .ic.web { background:rgba(var(--ink-rgb),0.12); }
.hm-link .tt { font-size:var(--fs-base); font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.hm-link .dd { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.5); margin-top:2px; }
.hm-link .go { margin-left:auto; color:rgba(var(--ink-rgb),0.4); font-size:var(--fs-lg); }
.hm-xp { margin-top:12px; border-radius:var(--r-md); border:1px solid rgba(var(--ink-rgb),0.12); background:rgba(0,0,0,0.28); padding:12px 12px 10px; }
.hm-xp .xh { display:flex; align-items:center; gap:10px; }
.hm-xp .xa { width:38px; height:38px; border-radius:50%; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:var(--fs-base); color:var(--ink); background:rgba(var(--ink-rgb),0.15); object-fit:cover; }
.hm-xp .nm { font-size:var(--fs-base); font-weight:800; color:var(--ink); display:flex; align-items:center; gap:4px; line-height:1.2; }
.hm-xp .vf { display:inline-flex; align-items:center; justify-content:center; width:15px; height:15px; border-radius:50%; background:var(--x-blue); color:var(--ink); font-size:var(--fs-xs); font-weight:900; }
.hm-xp .hd { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.5); margin-top:1px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.hm-xp .xl { margin-left:auto; align-self:flex-start; color:var(--ink); font-size:var(--fs-lg); font-weight:900; text-decoration:none; opacity:0.85; }
.hm-xp .xt { margin-top:10px; font-size:var(--fs-base); line-height:1.45; color:rgba(var(--ink-rgb),0.92); white-space:pre-wrap; word-break:break-word; }
.hm-xp .xt.clamp { display:-webkit-box; -webkit-line-clamp:8; -webkit-box-orient:vertical; overflow:hidden; }
.hm-xp .ent { color:var(--x-blue); text-decoration:none; }
.hm-xp .xmore { background:none; border:none; padding:4px 0 0; color:var(--x-blue); font-family:inherit; font-size:var(--fs-base); font-weight:600; cursor:pointer; }
.hm-xp .xm { margin-top:10px; border-radius:var(--r-md); overflow:hidden; display:grid; gap:2px; border:1px solid rgba(var(--ink-rgb),0.1); }
.hm-xp .xm.n2, .hm-xp .xm.n3, .hm-xp .xm.n4 { grid-template-columns:1fr 1fr; }
.hm-xp .xm img { width:100%; display:block; object-fit:cover; }
.hm-xp .xm.n1 img { max-height:420px; }
.hm-xp .xm.n2 img, .hm-xp .xm.n3 img, .hm-xp .xm.n4 img { aspect-ratio:1; height:100%; }
.hm-xp .xm.n3 img:first-child { grid-row:span 2; aspect-ratio:auto; }
.hm-xp .xv { position:relative; display:block; width:100%; padding:0; border:none; background:var(--black) center/cover; aspect-ratio:16/9; cursor:pointer; }
.hm-xp .xv .play { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:56px; height:56px; border-radius:50%; background:var(--x-blue); display:flex; align-items:center; justify-content:center; box-shadow:0 6px 20px rgba(0,0,0,0.5); }
.hm-xp .xv .play::before { content:''; border-left:17px solid var(--ink); border-top:11px solid transparent; border-bottom:11px solid transparent; margin-left:5px; }
.hm-xp .xv .dur { position:absolute; left:10px; bottom:10px; font-size:var(--fs-sm); font-weight:700; color:var(--ink); background:rgba(0,0,0,0.6); padding:2px 7px; border-radius:var(--r-sm); }
.hm-xp .xv .err { position:absolute; right:10px; bottom:10px; font-size:var(--fs-sm); font-weight:700; color:var(--ink); background:rgba(0,0,0,0.7); padding:4px 9px; border-radius:var(--r-sm); }
.hm-xp .xvid { width:100%; display:block; max-height:480px; background:var(--black); }
.hm-xp .xq { margin-top:10px; padding:10px 12px; border-radius:var(--r-md); border:1px solid rgba(var(--ink-rgb),0.12); }
.hm-xp .xq .qn { font-size:var(--fs-md); font-weight:800; color:var(--ink); }
.hm-xp .xq .qn span { font-weight:500; color:rgba(var(--ink-rgb),0.5); }
.hm-xp .xq .qt { font-size:var(--fs-base); line-height:1.4; color:rgba(var(--ink-rgb),0.85); margin-top:3px; white-space:pre-wrap; word-break:break-word; }
.hm-xp .xf { display:flex; align-items:center; gap:14px; margin-top:10px; font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.5); }
.hm-xp .xf a { margin-left:auto; color:var(--x-blue); font-weight:700; text-decoration:none; }
/* Wpis z X i film z YouTube na całą szerokość karty wpisu (bez pustych pasków po bokach);
   tekst wpisu z X zaczyna się w tej samej linii co tekst posta, a zdjęcia i filmy sięgają krawędzi */
.hm-post > .hm-xp { margin-left:calc(-1 * var(--post-pad)); margin-right:calc(-1 * var(--post-pad)); padding-left:var(--post-pad); padding-right:var(--post-pad);
  border-radius:0; border-left:none; border-right:none; }
.hm-post > .hm-yt { width:calc(100% + 2 * var(--post-pad)); margin-left:calc(-1 * var(--post-pad)); border-radius:0; }
.hm-post > .hm-xp .xm { margin-left:calc(-1 * var(--post-pad)); margin-right:calc(-1 * var(--post-pad)); border-radius:0; border-left:none; border-right:none; }
/* ── Klasy zamiast stylów wpisanych w komponenty ── */
/* Pomocnicze: mają pierwszeństwo, tak jak dawne style w komponentach */
.min0 { min-width:0 !important; }
.grow { flex:1 !important; min-width:0 !important; }
.mb0 { margin-bottom:0 !important; } .mb5 { margin-bottom:5px !important; } .mb10 { margin-bottom:10px !important; }
.mt6 { margin-top:6px !important; } .mt16 { margin-top:16px !important; } .ml6 { margin-left:6px !important; }
.row8 { display:flex; gap:8px; }
.bb0 { border-bottom:none !important; }
.c-win { color:var(--win) !important; } .c-warn { color:var(--warn) !important; } .c-loss { color:var(--loss) !important; }
.c-ink { color:var(--ink) !important; } .c-accent { color:var(--accent-light) !important; }
/* Jedna etykieta drukowanymi literami w całej aplikacji */
.cap { font-size:var(--fs-xs); font-weight:700; letter-spacing:1px; text-transform:uppercase; color:rgba(var(--ink-rgb),0.45); }
.adm-cap { margin:4px 0 8px; }
.rs-det.rs-cap { margin-top:0; font-size:var(--fs-xs); font-weight:700; letter-spacing:1px; text-transform:uppercase; }
/* Ekran ładowania */
.boot { min-height:100vh; background:var(--bg); display:flex; align-items:center; justify-content:center; flex-direction:column; gap:12px; }
.boot-logo { width:52px; height:52px; background:linear-gradient(135deg,var(--accent-deep),var(--accent)); border-radius:var(--r-lg); display:flex; align-items:center; justify-content:center; font-size:var(--fs-2xl); }
.boot-label { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-base); color:rgba(var(--accent-light-rgb),0.6); letter-spacing:3px; }
/* Wybór klubu (arkusz od dołu) */
.sheet-bg { position:fixed; inset:0; background:rgba(0,0,0,0.88); z-index:200; display:flex; align-items:flex-end; justify-content:center; backdrop-filter:blur(20px); -webkit-backdrop-filter:blur(20px); }
.sheet { background:var(--bg-raised); border:1px solid rgba(var(--ink-rgb),0.1); border-radius:var(--r-lg) var(--r-lg) 0 0; padding:28px 20px 48px; width:100%; max-width:480px; max-height:90vh; display:flex; flex-direction:column; }
.sheet-note { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.45); text-align:center; margin-bottom:18px; }
.sheet-lg { padding:10px 4px 6px; }
.sheet-skip { width:100%; padding:10px; background:transparent; border:none; color:rgba(var(--ink-rgb),0.45); font-family:inherit; font-size:var(--fs-md); cursor:pointer; margin-top:6px; }
/* Rozkład głosów */
.dist { display:flex; flex-direction:column; gap:5px; margin-top:10px; }
.dist-bar { display:flex; height:8px; border-radius:var(--r-pill); overflow:hidden; gap:2px; }
.dist-legend { display:flex; justify-content:space-between; }
.dist-item { display:flex; align-items:center; gap:4px; }
.dist-lbl { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.45); font-weight:700; }
/* Ankieta */
.poll { background:rgba(var(--poll-rgb),0.04); border:1px solid rgba(var(--poll-rgb),0.15); border-radius:var(--r-lg); margin-bottom:12px; overflow:hidden; }
.poll-head { padding:10px 14px; background:rgba(var(--poll-rgb),0.06); border-bottom:1px solid rgba(var(--poll-rgb),0.1); display:flex; justify-content:space-between; align-items:center; }
.poll-tag { font-size:var(--fs-xs); font-weight:700; color:var(--poll); background:rgba(var(--poll-rgb),0.1); border:1px solid rgba(var(--poll-rgb),0.2); padding:3px 10px; border-radius:var(--r-pill); }
.poll-count { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.45); font-weight:600; }
.poll-body { padding:14px 14px 12px; }
.poll-q { font-size:var(--fs-base); font-weight:700; color:var(--ink); margin-bottom:12px; line-height:1.4; }
/* Karta hitu */
.fm-time { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-xl); letter-spacing:0.5px; color:rgba(var(--ink-rgb),0.9); text-shadow:0 1px 8px rgba(0,0,0,0.8); }
.fm-x { width:22px; height:22px; border-radius:50%; background:rgba(0,0,0,0.6); border:1.5px solid rgba(var(--ink-rgb),0.6); display:flex; align-items:center; justify-content:center; font-family:'Bebas Neue',sans-serif; font-size:var(--fs-md); color:var(--ink); }
/* Panel admina */
.adm-poll-btn { flex:1; padding:14px; background:rgba(var(--poll-rgb),0.1); border:1px solid rgba(var(--poll-rgb),0.25); border-radius:var(--r-md); color:var(--poll); font-family:inherit; font-size:var(--fs-base); font-weight:700; cursor:pointer; }
.adm-poll-q { font-size:var(--fs-md); font-weight:700; color:var(--ink); margin-bottom:4px; }
.adm-poll-meta { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.45); margin-bottom:8px; }
.adm-pad { padding:0 16px 12px; }
.adm-ok { font-size:var(--fs-xs); color:var(--win); font-weight:600; }
.chip-warn { font-size:var(--fs-xs); font-weight:600; color:var(--warn); background:rgba(var(--warn-rgb),0.08); border:1px solid rgba(var(--warn-rgb),0.2); padding:2px 9px; border-radius:var(--r-pill); }
.adm-pick { font-size:var(--fs-xl); font-weight:700; }
.adm-pick-n { font-size:var(--fs-xs); margin-top:4px; color:rgba(var(--ink-rgb),0.45); }
.adm-del { padding:0 14px; background:rgba(var(--loss-rgb),0.08); border:1px solid rgba(var(--loss-rgb),0.2); color:var(--loss); border-radius:var(--r-md); cursor:pointer; font-family:inherit; font-size:var(--fs-lg); flex-shrink:0; }
.adm-add-opt { width:100%; padding:10px; background:rgba(var(--poll-rgb),0.06); border:1px dashed rgba(var(--poll-rgb),0.25); border-radius:var(--r-md); color:var(--poll); font-family:inherit; font-size:var(--fs-md); font-weight:600; cursor:pointer; margin-bottom:16px; }
/* Tabela: porównanie graczy */
.m.cmp-lbl { text-align:left; font-size:var(--fs-md); }
.cmp-vs { font-family:'Bebas Neue',sans-serif; font-size:var(--fs-lg); color:rgba(var(--ink-rgb),0.35); }
.cmp-verdict { text-align:center; font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.65); margin-top:12px; }
.lb-note { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.5); margin:-4px var(--inset) 8px; }
/* Podsumowanie kolejki */
.rs-ic.win { background:rgba(var(--win-rgb),0.15); } .rs-ic.loss { background:rgba(var(--loss-rgb),0.15); }
/* Regulamin i nagrody */
.link-strong { color:var(--accent-light); font-weight:700; }
.pz-leader { font-size:var(--fs-md); font-weight:700; color:rgba(var(--ink-rgb),0.7); }
.pz-pts { margin-left:auto; font-size:var(--fs-sm); font-weight:700; color:rgba(var(--ink-rgb),0.45); }
.pz-none { padding-left:60px; font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.35); }
/* Statystyki */
.st-me-name { font-size:var(--fs-base); font-weight:700; color:var(--ink); }
.st-me-sub { font-size:var(--fs-xs); color:rgba(var(--ink-rgb),0.45); }
.st-verdict { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.6); margin-top:10px; }
/* Adresy stron w tekście wpisów, komentarzy i czatu */
.lnk-in { color:var(--accent-light); text-decoration:underline; text-underline-offset:2px; word-break:break-all; }
.cb.mine .lnk-in { color:var(--ink); }
/* ── Start: wpisy czytelniejsze, komentarze w osobnym panelu ── */
.hm-ph { display:flex; align-items:center; gap:12px; margin-bottom:12px; }
.hm-ph .who { font-size:var(--fs-lg); font-weight:800; color:var(--ink); line-height:1.2; }
.hm-ph .when { font-size:var(--fs-sm); color:rgba(var(--ink-rgb),0.5); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.hm-txt { font-size:var(--fs-lg); line-height:1.45; color:var(--ink); white-space:pre-wrap; word-break:break-word; }
.hm-cpanel { margin:14px calc(-1 * var(--post-pad)) calc(-1 * var(--post-pad)); padding:12px var(--post-pad); background:linear-gradient(rgba(var(--accent-rgb),0.08), rgba(var(--accent-rgb),0.08)), rgba(0,0,0,0.3);
  border-top:1px solid rgba(var(--accent-rgb),0.2); border-radius:0 0 var(--r-lg) var(--r-lg); }
.hm-chead { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px; }
.hm-allc { background:none; border:none; padding:0; color:var(--accent-light); font-family:inherit; font-size:var(--fs-sm); font-weight:700; cursor:pointer; }
.hm-cms { display:flex; flex-direction:column; gap:10px; margin-bottom:12px; }
.hm-cm .bb { display:inline-block; max-width:100%; background:rgba(var(--ink-rgb),0.09); border-radius:4px var(--r-md) var(--r-md) var(--r-md); padding:8px 12px; }
.hm-cm .nm { font-size:var(--fs-md); font-weight:800; color:var(--ink); }
.hm-cm .nm span { font-size:var(--fs-xs); font-weight:500; color:rgba(var(--ink-rgb),0.45); margin-left:6px; }
.hm-cm .tx { font-size:var(--fs-base); line-height:1.4; color:rgba(var(--ink-rgb),0.92); word-break:break-word; white-space:pre-wrap; margin-top:1px; }
.hm-cform { display:flex; gap:8px; align-items:center; }
.hm-cform .cin { flex:1; min-width:0; padding:8px 14px; font-size:var(--fs-input); background:rgba(var(--ink-rgb),0.07); border-color:rgba(var(--ink-rgb),0.1); }
.hm-cform .csend { width:36px; height:36px; flex-shrink:0; font-size:var(--fs-base); }
/* Wpis z X: gracz udostępnia (mała linijka + jego komentarz w dymku), autorem karty jest konto z X */
.hm-post.share .hm-ph { gap:8px; margin-bottom:10px; }
.hm-share { flex:1; min-width:0; font-size:var(--fs-md); color:rgba(var(--ink-rgb),0.55); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.hm-share b { color:var(--ink); font-weight:800; }
.hm-share .badge { display:inline-block; margin:0 4px 0 6px; font-size:var(--fs-xs); font-weight:800; letter-spacing:0.5px; padding:1px 6px; border-radius:var(--r-sm); background:rgba(var(--accent-rgb),0.2); color:var(--accent-light); }
.hm-say { display:inline-block; max-width:100%; padding:8px 12px; border-radius:4px var(--r-md) var(--r-md) var(--r-md); background:rgba(var(--ink-rgb),0.09);
  font-size:var(--fs-base); line-height:1.4; color:var(--ink); white-space:pre-wrap; word-break:break-word; }
.hm-post.share .hm-xp { margin-top:10px; }
.hm-post.share .hm-xp .xa { width:44px; height:44px; }
.hm-post.share .hm-xp .nm { font-size:var(--fs-lg); }
/* ── DZIADY WRAPPED (podsumowanie roku) ── */
.wr-inv-bg { position:fixed; inset:0; z-index:250; display:flex; align-items:center; justify-content:center; padding:20px; background:rgba(0,0,0,0.72); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); animation:wr-fade 0.3s ease; }
.wr-inv { width:100%; max-width:320px; padding:26px 22px 16px; border-radius:24px; text-align:center; background:linear-gradient(160deg,#c4f35a 0%,#1ed760 45%,#0b6b3a 100%); color:#0a1a10; box-shadow:0 24px 70px rgba(0,0,0,0.6); animation:wr-rise 0.45s cubic-bezier(.2,.8,.2,1); }
.wr-gift { font-size:56px; line-height:1; animation:wr-bob 1.6s ease-in-out infinite; }
.wr-inv .t { font-family:'Bebas Neue',sans-serif; font-size:32px; line-height:1; letter-spacing:0.5px; margin:12px 0 8px; }
.wr-inv .s { font-size:var(--fs-base); font-weight:600; line-height:1.4; opacity:0.8; margin-bottom:18px; }
.wr-inv .go { width:100%; padding:14px; border:none; border-radius:var(--r-pill); background:#0a1a10; color:#fff; font-family:inherit; font-size:var(--fs-lg); font-weight:800; cursor:pointer; }
.wr-inv .later { margin-top:6px; padding:10px 16px; background:none; border:none; font-family:inherit; font-size:var(--fs-md); font-weight:700; color:#0a1a10; opacity:0.7; cursor:pointer; }
@keyframes wr-fade { from { opacity:0; } }
@keyframes wr-rise { from { opacity:0; transform:translateY(24px) scale(0.96); } }
@keyframes wr-bob { 50% { transform:translateY(-6px) rotate(-6deg); } }

.wr { position:fixed; inset:0; z-index:300; background:#000; display:flex; justify-content:center; animation:wr-fade 0.25s ease; -webkit-user-select:none; user-select:none; }
.wr-frame { position:relative; width:100%; max-width:480px; height:100%; overflow:hidden; }
.wr-bars { position:absolute; top:12px; left:12px; right:12px; z-index:5; display:flex; gap:4px; }
.wr-bars i { flex:1; height:3px; border-radius:2px; background:rgba(255,255,255,0.28); overflow:hidden; position:relative; }
.wr-bars i.done { background:#fff; }
.wr-bars i.now::after { content:''; position:absolute; inset:0; background:#fff; transform-origin:left; animation:wr-bar 0.6s ease-out both; }
@keyframes wr-bar { from { transform:scaleX(0); } }
.wr-x { position:absolute; top:24px; right:10px; z-index:6; width:40px; height:40px; border-radius:50%; border:none; background:rgba(0,0,0,0.28); color:#fff; font-size:var(--fs-lg); cursor:pointer; }
.wr-tap { position:absolute; top:70px; bottom:0; z-index:4; background:none; border:none; padding:0; cursor:pointer; -webkit-tap-highlight-color:transparent; }
.wr-tap.l { left:0; width:30%; } .wr-tap.r { right:0; width:70%; }
.wr-tap:focus-visible { outline:2px solid rgba(255,255,255,0.5); outline-offset:-6px; }
.wr-end { position:absolute; left:20px; right:20px; bottom:max(20px, 3vh); z-index:6; display:flex; gap:10px; }
.wr-end button { padding:14px; border-radius:var(--r-pill); font-family:inherit; font-size:var(--fs-base); font-weight:800; cursor:pointer; }
.wr-again { flex:0 0 auto; border:1.5px solid rgba(5,20,12,0.35); background:none; color:#05140c; }
.wr-done { flex:1; border:none; background:#05140c; color:#fff; }
.wr-stage { position:absolute; inset:0; animation:wr-in 0.45s cubic-bezier(.2,.8,.2,1); }
@keyframes wr-in { from { opacity:0; transform:scale(1.04); } }

.wr-card { position:absolute; inset:0; padding:max(64px, 9vh) 24px 28px; display:flex; flex-direction:column; justify-content:center; color:#fff; overflow:hidden; text-shadow:0 1px 14px rgba(0,0,0,0.18); }
.wr-card > * { position:relative; animation:wr-up 0.6s cubic-bezier(.2,.8,.2,1) both; }
.wr-card > :nth-child(2) { animation-delay:0.08s; } .wr-card > :nth-child(3) { animation-delay:0.16s; } .wr-card > :nth-child(4) { animation-delay:0.24s; }
.wr-card > :nth-child(5) { animation-delay:0.32s; } .wr-card > :nth-child(6) { animation-delay:0.4s; } .wr-card > :nth-child(n+7) { animation-delay:0.48s; }
@keyframes wr-up { from { opacity:0; transform:translateY(18px); } }
.wr-kick { font-size:var(--fs-sm); font-weight:800; letter-spacing:2px; text-transform:uppercase; opacity:0.8; margin-bottom:10px; }
.wr-huge { font-family:'Bebas Neue',sans-serif; font-size:min(150px, 19vh); line-height:0.85; letter-spacing:-1px; }
.wr-huge.sm { font-size:min(112px, 14vh); margin:10px 0 2px; }
.wr-big { font-family:'Bebas Neue',sans-serif; font-size:min(56px, 7.5vh); line-height:0.95; letter-spacing:0.5px; overflow-wrap:anywhere; }
.wr-big.long { font-size:min(40px, 5.5vh); }
.wr-p { font-size:var(--fs-lg); line-height:1.4; font-weight:500; margin:12px 0 0; opacity:0.93; }
.wr-p.sm { font-size:var(--fs-base); }
.wr-p b { font-weight:800; }
.wr-hint { margin-top:min(40px, 5vh); font-size:var(--fs-sm); font-weight:700; opacity:0.65; }
.wr-num { font-family:'Bebas Neue',sans-serif; font-size:min(96px, 12vh); line-height:0.9; }
.wr-num small { font-size:0.45em; margin-left:4px; }
.wr-num.sm { font-size:min(72px, 9vh); }
.wr-lbl { font-size:var(--fs-base); font-weight:800; text-transform:uppercase; letter-spacing:1px; opacity:0.85; }
.wr-tier { font-family:'Bebas Neue',sans-serif; font-size:min(44px, 6vh); line-height:1; letter-spacing:0.5px; margin-top:8px; }
.wr-tier.big { font-size:min(56px, 7.5vh); margin-top:14px; }
.wr-stats { display:flex; gap:8px; margin-top:min(18px, 2.2vh); }
.wr-stats span { flex:1; min-width:0; padding:10px 4px; border-radius:var(--r-md); background:rgba(0,0,0,0.25); text-align:center; font-size:var(--fs-xs); font-weight:700; text-transform:uppercase; letter-spacing:0.4px; }
.wr-stats b { display:block; font-family:'Bebas Neue',sans-serif; font-size:min(34px, 4.5vh); font-weight:400; letter-spacing:0; }
.wr-foot { margin-top:12px; font-size:var(--fs-sm); font-weight:600; opacity:0.75; line-height:1.4; }
.wr-foot.top { margin-top:4px; }
.wr-like { margin-top:10px; padding:12px 14px; border-radius:var(--r-md); background:rgba(0,0,0,0.25); font-size:var(--fs-lg); font-weight:800; line-height:1.35; display:flex; gap:10px; align-items:flex-start; }
.wr-like span { font-size:26px; line-height:1; flex-shrink:0; }

.wr-intro { background:radial-gradient(circle at 20% 15%, #c4f35a 0%, transparent 45%), radial-gradient(circle at 90% 85%, #1ed760 0%, transparent 50%), linear-gradient(160deg,#0b6b3a,#04130b); }
.wr-intro .wr-huge { color:#c4f35a; }
.wr-club { background:radial-gradient(130% 55% at 50% 0%, rgba(var(--club),0.95) 0%, rgba(var(--club),0.35) 50%, transparent 78%), radial-gradient(circle at 90% 100%, rgba(255,59,92,0.5), transparent 55%), #0b0d10; }
.wr-club .wr-kick { text-shadow:0 1px 8px rgba(0,0,0,0.55); }
.wr-crest { width:min(96px, 12vh); height:min(96px, 12vh); border-radius:50%; background:rgba(255,255,255,0.95); display:flex; align-items:center; justify-content:center; box-shadow:0 10px 30px rgba(0,0,0,0.35); font-size:40px; }
.wr-crest img { width:75%; height:75%; object-fit:contain; }
.wr-team { font-family:'Bebas Neue',sans-serif; font-size:min(32px, 4.4vh); letter-spacing:0.5px; margin:10px 0 6px; }
.wr-heart-row { display:flex; align-items:center; gap:14px; }
.wr-heart { width:min(100px, 12vh); aspect-ratio:10/9; flex-shrink:0; }
.wr-fill { animation:wr-fill 1.1s cubic-bezier(.2,.8,.2,1) 0.2s both; }
@keyframes wr-fill { from { transform:translateY(90px); } }
.wr-type { background:radial-gradient(circle at 15% 85%, rgba(196,243,90,0.85) 0%, transparent 40%), linear-gradient(200deg,#7c3aed 0%,#3b0d8c 55%,#13052e 100%); }
.wr-emoji { font-size:min(72px, 9vh); line-height:1.1; }
.wr-ring-row { display:flex; align-items:center; gap:16px; margin-top:min(20px, 2.5vh); }
.wr-ring { width:min(110px, 13vh); height:min(110px, 13vh); flex-shrink:0; }
.wr-arc { animation:wr-arc 1.2s cubic-bezier(.2,.8,.2,1) 0.2s both; }
@keyframes wr-arc { from { stroke-dashoffset:327; } }
.wr-split { display:flex; gap:3px; margin-top:14px; height:30px; border-radius:var(--r-sm); overflow:hidden; }
.wr-split i { flex-basis:0; font-style:normal; display:flex; align-items:center; justify-content:center; font-size:var(--fs-xs); font-weight:800; background:rgba(255,255,255,0.92); color:#13052e; white-space:nowrap; min-width:54px; text-shadow:none; }
.wr-split i:nth-child(2) { background:#c4f35a; } .wr-split i:nth-child(3) { background:rgba(255,255,255,0.6); }
.wr-odds { background:radial-gradient(circle at 85% 12%, #ffd23f 0%, transparent 45%), linear-gradient(165deg,#ff6b1a 0%,#c2185b 60%,#3a0420 100%); }
.wr-odds .wr-huge { color:#fff3c4; text-shadow:0 8px 30px rgba(0,0,0,0.3); }
.wr-match { font-size:var(--fs-lg); font-weight:700; margin-top:8px; line-height:1.3; }
.wr-match span { display:block; font-size:var(--fs-sm); font-weight:600; opacity:0.8; margin-top:2px; }
.wr-dots { display:grid; grid-template-columns:repeat(20, 1fr); gap:min(4px, 0.5vh); margin-top:min(18px, 2.2vh); max-width:min(300px, 40vh); }
.wr-dots i { aspect-ratio:1; border-radius:50%; background:rgba(255,255,255,0.22); }
.wr-dots i.on { background:#fff3c4; box-shadow:0 0 8px rgba(255,243,196,0.8); animation:wr-pop 0.4s both; }
@keyframes wr-pop { from { transform:scale(0); } }
.wr-joker { align-items:center; text-align:center; background:radial-gradient(circle at 50% 28%, rgba(255,210,63,0.5), transparent 55%), linear-gradient(180deg,#3a2a00 0%,#120c00 100%); }
.wr-jk { margin:0 0 min(26px, 3vh); }
.wr-jk .jk-card.lg { width:min(110px, 14vh); height:min(152px, 19.4vh); border-radius:12px; box-shadow:0 18px 50px rgba(0,0,0,0.6), inset 0 0 0 3px rgba(var(--gold-rgb),0.95); animation:wr-flip 0.9s cubic-bezier(.2,.8,.2,1) 0.15s both; }
.wr-jk .jk-card.lg i { right:-18px; bottom:-12px; padding:2px 10px; font-size:28px; line-height:30px; border-radius:10px; }
@keyframes wr-flip { from { transform:rotateY(180deg) rotate(-8deg) scale(0.6); opacity:0; } to { transform:rotate(-8deg); } }
.wr-joker .wr-stats { width:100%; }
.wr-joker .wr-num { color:#ffd23f; margin-top:min(16px, 2vh); }
.wr-joker .wr-num.neg { color:#ff8a8a; }
.wr-twin { background:radial-gradient(circle at 20% 20%, rgba(45,212,191,0.9) 0%, transparent 45%), linear-gradient(170deg,#0f766e 0%,#063b37 60%,#021a18 100%); }
.wr-pair { display:flex; margin-bottom:14px; }
.wr-pair > div:last-child { margin-left:-18px; box-shadow:0 0 0 4px #0b5d56; }
.wr-pair > div:has(img) { background:rgba(255,255,255,0.95) !important; }
.wr-sep { height:1px; background:rgba(255,255,255,0.22); margin:min(22px, 2.6vh) 0 16px; }
.wr-opp { display:flex; gap:12px; align-items:center; font-size:var(--fs-base); line-height:1.35; }
.wr-opp span { display:block; font-size:var(--fs-sm); opacity:0.75; }
.wr-opp > div:has(img) { background:rgba(255,255,255,0.95) !important; }
.wr-round { background:radial-gradient(circle at 90% 90%, #60a5fa 0%, transparent 45%), linear-gradient(160deg,#1d4ed8 0%,#0b1f5c 60%,#050b20 100%); }
.wr-lg { display:flex; align-items:center; gap:8px; font-size:var(--fs-base); font-weight:700; margin-bottom:8px; }
.wr-lg img { width:28px; height:28px; object-fit:contain; }
.wr-sum { padding-bottom:96px; background:linear-gradient(160deg,#c4f35a 0%,#1ed760 35%,#0b6b3a 72%,#04130b 100%); color:#05140c; text-shadow:none; }
.wr-poster { background:#05140c; color:#fff; border-radius:24px; padding:18px; box-shadow:0 20px 50px rgba(0,0,0,0.4); }
.wr-me { display:flex; gap:12px; align-items:center; margin-bottom:16px; }
.wr-me b { display:block; font-size:var(--fs-xl); font-weight:800; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.wr-me b.long { font-size:var(--fs-base); }
.wr-me span { display:block; font-size:var(--fs-sm); opacity:0.78; }
.wr-grid { display:grid; grid-template-columns:1fr 1fr; gap:min(10px, 1.2vh); }
.wr-grid div { min-width:0; padding:min(10px, 1.2vh) 12px; border-radius:var(--r-md); background:rgba(255,255,255,0.07); }
.wr-grid span { display:block; font-size:var(--fs-xs); font-weight:700; text-transform:uppercase; letter-spacing:0.8px; opacity:0.6; }
.wr-grid b { display:block; font-family:'Bebas Neue',sans-serif; font-size:min(34px, 4.4vh); font-weight:400; color:#c4f35a; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.wr-grid b small { font-size:0.5em; color:#fff; opacity:0.6; }
.wr-grid b.t { font-size:min(26px, 3.4vh); line-height:min(34px, 4.4vh); }
.wr-sum .wr-p { font-weight:700; }
@media (max-height:700px) {
  .wr-p { font-size:var(--fs-base); margin-top:8px; }
  .wr-p.sm, .wr-like { font-size:var(--fs-md); }
  .wr-like { padding:9px 12px; }
  .wr-split { height:26px; }
}
.more-menu button.wr-menu { background:linear-gradient(100deg, rgba(196,243,90,0.16), rgba(30,215,96,0.06)); }
.more-menu button.wr-menu span { color:#c4f35a; font-weight:700; }
`;
