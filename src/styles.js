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
}

* { box-sizing:border-box; margin:0; padding:0; -webkit-font-smoothing:antialiased; }
body { background:var(--bg); font-family:'Inter',sans-serif; }
::-webkit-scrollbar { width:0; }
.lg-screen { min-height:100vh; min-height:100dvh; position:relative; overflow:hidden; background:var(--bg); color:var(--ink); font-family:'Inter',sans-serif; }
.lg-bg { position:fixed; inset:0; background-size:cover; background-position:center; background-color:var(--bg); }
.lg-bg::after { content:""; position:absolute; inset:0; background:linear-gradient(180deg, rgba(var(--bg-rgb),0.35) 0%, rgba(var(--bg-rgb),0.45) 40%, rgba(var(--bg-rgb),0.88) 72%, rgba(var(--bg-rgb),0.96) 100%); }
.lg-main { position:relative; max-width:440px; min-height:100vh; min-height:100dvh; margin:0 auto; padding:28px 20px 28px; display:flex; flex-direction:column; }
.lg-space { flex:1; min-height:40px; }
.lg-brand { display:flex; align-items:center; gap:9px; font-family:'Bebas Neue',sans-serif; font-size:24px; letter-spacing:1.5px; color:var(--ink); text-shadow:0 2px 12px rgba(0,0,0,0.6); }
.lg-brand span { color:var(--accent-light); }
.lg-h1 { text-shadow:0 2px 24px rgba(0,0,0,0.5); font-size:42px; line-height:1.02; font-weight:800; letter-spacing:-1.6px; color:var(--ink); }
.lg-lead { margin-top:12px; font-size:15px; line-height:1.55; color:rgba(var(--ink-rgb),0.82); text-shadow:0 1px 12px rgba(0,0,0,0.6); max-width:34ch; }
.lg-card { margin-top:20px; padding:22px 18px 18px; border-radius:24px; background:rgba(18,32,25,0.82); backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px); border:1px solid rgba(var(--ink-rgb),0.08); box-shadow:0 20px 50px rgba(0,0,0,0.35); }
.lg-title { font-size:20px; font-weight:700; letter-spacing:-0.3px; color:var(--ink); margin-bottom:16px; }
.lg-note { font-size:14px; line-height:1.5; color:rgba(var(--ink-rgb),0.7); margin:-6px 0 14px; }
.lg-field { display:block; margin-bottom:14px; }
.lg-field > span:first-child { display:flex; font-size:13px; font-weight:600; color:rgba(var(--ink-rgb),0.7); margin-bottom:7px; }
.lg-label-row { justify-content:space-between; align-items:center; }
.lg-field input { width:100%; height:50px; padding:0 14px; border-radius:14px; border:1px solid rgba(var(--ink-rgb),0.12); background:rgba(var(--ink-rgb),0.04); color:var(--ink); font-family:inherit; font-size:16px; outline:none; transition:border-color 0.15s, background 0.15s; }
.lg-field input:focus { border-color:rgba(var(--ink-rgb),0.55); background:rgba(var(--ink-rgb),0.07); }
.lg-pw { position:relative; display:block; }
.lg-pw input { padding-right:76px; }
.lg-eye { position:absolute; right:6px; top:50%; transform:translateY(-50%); height:38px; padding:0 12px; border:none; border-radius:10px; background:transparent; color:rgba(var(--ink-rgb),0.6); font-family:inherit; font-size:13px; font-weight:600; cursor:pointer; }
.lg-eye:hover { background:rgba(var(--ink-rgb),0.06); }
.lg-err { margin:-2px 0 12px; padding:10px 12px; border-radius:12px; background:rgba(var(--loss-rgb),0.12); color:#ff8a80; font-size:13.5px; font-weight:500; }
.lg-ok { margin:-2px 0 14px; padding:10px 12px; border-radius:12px; background:rgba(var(--win-rgb),0.14); color:#7ee29a; font-size:14px; font-weight:500; line-height:1.45; }
.lg-cta { width:100%; height:52px; border:none; border-radius:14px; background:var(--ink); color:var(--bg); font-family:inherit; font-size:16px; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:transform 0.1s, opacity 0.15s; }
.lg-cta:active { transform:scale(0.98); }
.lg-cta:disabled { opacity:0.6; cursor:default; }
.lg-spin { width:20px; height:20px; border-radius:50%; border:2.5px solid rgba(var(--bg-rgb),0.25); border-top-color:var(--bg); animation:lgspin 0.8s linear infinite; }
@keyframes lgspin { to { transform:rotate(360deg); } }
.lg-switch { margin-top:14px; text-align:center; font-size:14px; color:rgba(var(--ink-rgb),0.6); }
.lg-resend { margin-bottom:10px; }
.lg-link { border:none; background:none; padding:0; font-family:inherit; font-size:13px; font-weight:600; color:rgba(var(--ink-rgb),0.7); cursor:pointer; text-decoration:underline; text-underline-offset:3px; text-decoration-color:rgba(var(--ink-rgb),0.3); }
.lg-link.strong { font-size:14px; color:var(--ink); }
.lg-help { margin-top:20px; text-align:center; font-size:13px; line-height:1.6; color:rgba(var(--ink-rgb),0.55); }
.lg-help a { color:var(--ink); font-weight:600; text-decoration:underline; text-underline-offset:3px; text-decoration-color:rgba(var(--ink-rgb),0.3); white-space:nowrap; }
.lg-main > * { animation:lgin 0.5s ease both; }
.lg-main > :nth-child(2) { animation-delay:0.05s; } .lg-main > :nth-child(3) { animation-delay:0.1s; } .lg-main > :nth-child(4) { animation-delay:0.15s; } .lg-main > :nth-child(5) { animation-delay:0.2s; }
@keyframes lgin { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
@media (prefers-reduced-motion: reduce) { .lg-main > *, .lg-spin { animation:none; } }
.app { min-height:100vh; background:var(--bg); max-width:480px; margin:0 auto; padding-bottom:100px; font-family:'Inter',sans-serif; }
.hdr { position:relative; overflow:hidden; padding:0 0 20px; min-height:200px; }
.hdr-photo { position:absolute; inset:0; background-image:url('${STADIUM_URL}'); background-size:cover; background-position:center 35%; filter:brightness(0.22) saturate(0.7); }
.hdr-ov { position:absolute; inset:0; background:linear-gradient(180deg,rgba(var(--bg-rgb),0.15) 0%,rgba(var(--bg-rgb),0.45) 55%,var(--bg) 100%); }
.hdr-ct { position:relative; z-index:2; padding:20px 18px 0; }
.hdr-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; gap:8px; }
.logo { font-family:'Bebas Neue',sans-serif; font-size:26px; color:var(--ink); letter-spacing:2px; flex-shrink:0; }
.logo span { color:var(--accent-light); }
.league-tabs { display:flex; gap:10px; margin:-8px -18px 8px; padding:8px 18px; overflow-x:auto; scrollbar-width:none; }
.league-tabs::-webkit-scrollbar { display:none; }
.league-tab { width:60px; height:60px; border-radius:16px; border:2px solid rgba(var(--ink-rgb),0.1); background:rgba(0,0,0,0.4); display:flex; align-items:center; justify-content:center; cursor:pointer; transition:all 0.2s; flex-shrink:0; position:relative; backdrop-filter:blur(8px); }
.league-tab:hover { border-color:rgba(var(--accent-rgb),0.35); }
.league-tab.active { border-color:var(--accent); background:rgba(var(--accent-rgb),0.15); box-shadow:0 0 0 3px rgba(var(--accent-rgb),0.12); }
.league-tab img { width:40px; height:40px; object-fit:contain; }
.league-tab .ldot { position:absolute; bottom:-8px; left:50%; transform:translateX(-50%); width:4px; height:4px; background:var(--accent); border-radius:50%; opacity:0; }
.league-tab.active .ldot { opacity:1; }
.stats { display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px; }
.sbox { background:rgba(0,0,0,0.5); border:1px solid rgba(var(--ink-rgb),0.1); border-radius:14px; padding:10px 12px; backdrop-filter:blur(10px); }
.slbl { font-size:10px; font-weight:700; color:rgba(var(--ink-rgb),0.45); text-transform:uppercase; letter-spacing:0.8px; margin-bottom:3px; }
.sval { font-family:'Bebas Neue',sans-serif; font-size:26px; color:var(--ink); letter-spacing:1px; line-height:1; }
.sval.b { color:var(--accent-light); filter:drop-shadow(0 0 8px rgba(var(--accent-light-rgb),0.4)); }
.ct { padding:14px; }
.sh { font-size:12px; font-weight:700; color:rgba(var(--ink-rgb),0.5); letter-spacing:1.5px; text-transform:uppercase; margin-bottom:10px; padding:0 2px; }
.mc { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); margin-bottom:10px; overflow:hidden; transition:border-color 0.2s,transform 0.15s; }
.mc:hover { border-color:rgba(var(--accent-rgb),0.25); transform:translateY(-1px); }
.mt2 { padding:9px 14px; background:rgba(var(--ink-rgb),0.02); border-bottom:1px solid rgba(var(--ink-rgb),0.06); display:flex; justify-content:space-between; align-items:center; }
.mb2 { padding:14px; }
.tms { display:flex; align-items:center; justify-content:space-between; margin-bottom:14px; gap:6px; }
.tm { display:flex; align-items:center; gap:7px; flex:1; min-width:0; }
.tm.r { flex-direction:row-reverse; }
.tn { font-size:13px; font-weight:700; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.tm.r .tn { text-align:right; }
.vs-sep { flex-shrink:0; text-align:center; }
.vs-time { font-family:'Bebas Neue',sans-serif; font-size:18px; color:rgba(var(--ink-rgb),0.8); letter-spacing:0.5px; }
/* Dziad miesiąca — ogłoszenie na początku miesiąca */
.dz-card { border-radius:var(--r-lg); overflow:hidden; border:1px solid rgba(245,208,169,0.35); background:linear-gradient(160deg, rgba(245,208,169,0.13), rgba(var(--ink-rgb),0.02) 55%); margin-bottom:14px; }
.dz-win { display:flex; align-items:center; gap:14px; padding:14px 16px; }
.dz-big { font-size:44px; line-height:1; flex-shrink:0; }
.dz-name { font-family:'Bebas Neue',sans-serif; font-size:30px; letter-spacing:1px; color:#f5d0a9; line-height:1.05; text-transform:uppercase; }
.dz-name .lbme { font-family:'Inter',sans-serif; text-transform:none; vertical-align:middle; }
.dz-det { font-size:12.5px; color:rgba(var(--ink-rgb),0.65); margin-top:4px; }
.dz-foot { padding:10px 16px 14px; font-size:12px; color:rgba(var(--ink-rgb),0.6); border-top:1px solid rgba(var(--ink-rgb),0.06); line-height:1.5; }
/* Regulamin: ściąga + pytania */
.cheat { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); padding:6px 0; margin-bottom:10px; }
.cheat > div { display:flex; gap:12px; align-items:center; padding:9px 16px; font-size:14px; color:rgba(var(--ink-rgb),0.85); line-height:1.4; }
.cheat i { font-style:normal; width:22px; text-align:center; font-size:16px; flex-shrink:0; }
.cheat b, .qa-a b { color:var(--ink); }
.qa { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); overflow:hidden; margin-bottom:10px; }
.qa > div + div { border-top:1px solid rgba(var(--ink-rgb),0.07); }
.qa-q { width:100%; display:flex; align-items:center; gap:12px; padding:14px 16px; background:none; border:none; color:var(--ink); font-family:inherit; font-size:14.5px; font-weight:600; text-align:left; cursor:pointer; }
.qa-q span:first-child { flex:1; }
.qa-ch { color:rgba(var(--ink-rgb),0.45); font-size:18px; transition:transform 0.2s; }
.qa .open .qa-ch { transform:rotate(90deg); }
.qa-a { padding:0 16px 14px; font-size:13.5px; line-height:1.55; color:rgba(var(--ink-rgb),0.8); }
/* Tabela: przełącznik ogólna / liga */
.lb-scope { display:flex; gap:4px; padding:4px; margin:0 0 4px; border-radius:var(--r-pill); background:rgba(var(--ink-rgb),0.05); border:1px solid rgba(var(--ink-rgb),0.08); }
.lb-scope button { flex:1; padding:9px 10px; border:none; border-radius:var(--r-pill); background:none; color:rgba(var(--ink-rgb),0.65); font-family:inherit; font-size:13px; font-weight:700; cursor:pointer; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.lb-scope button.on { background:var(--ink); color:var(--bg); }
/* Lista nadchodzących: kolejka + zakres dat, mecze pogrupowane po dniach */
.up-head { display:flex; justify-content:space-between; align-items:baseline; gap:10px; margin:18px 2px 2px; }
.up-head b { font-family:'Bebas Neue',sans-serif; font-size:22px; letter-spacing:0.8px; color:var(--ink); font-weight:400; white-space:nowrap; }
.up-head span { font-size:12px; color:rgba(var(--ink-rgb),0.6); font-weight:600; text-align:right; }
.up-head i { font-style:normal; color:var(--loss); font-weight:700; }
.up-day { font-size:12px; font-weight:700; color:rgba(var(--ink-rgb),0.6); margin:12px 2px 8px; }
.vs-result { font-family:'Bebas Neue',sans-serif; font-size:22px; color:var(--accent-light); letter-spacing:1px; }
.odds { display:flex; gap:8px; }
.odd { flex:1; border-radius:var(--r-md); padding:10px 6px; text-align:center; background:rgba(var(--ink-rgb),0.04); border:1.5px solid rgba(var(--ink-rgb),0.08); cursor:pointer; transition:all 0.18s; }
.odd:hover:not(:disabled) { background:rgba(var(--accent-rgb),0.1); border-color:rgba(var(--accent-rgb),0.4); }
.odd.sel { background:rgba(var(--accent-rgb),0.15); border-color:var(--accent); }
.odd.ok { background:rgba(var(--win-rgb),0.1); border-color:var(--win); }
.odd.no { opacity:0.3; }
.odd:disabled { cursor:default; }
.ol { font-size:11px; color:rgba(var(--ink-rgb),0.5); font-weight:600; }
.odd.sel .ol { color:rgba(var(--accent-light-rgb),0.8); }
.odd.ok .ol { color:var(--win); }
.ov { font-family:'Bebas Neue',sans-serif; font-size:22px; color:var(--ink); letter-spacing:0.5px; margin-top:2px; }
.odd.sel .ov { color:var(--accent-light); }
.odd.ok .ov { color:var(--win); }
.tipok { margin-top:10px; background:rgba(var(--accent-rgb),0.08); border:1px solid rgba(var(--accent-rgb),0.2); border-radius:10px; padding:8px 12px; font-size:13px; color:var(--accent-light); font-weight:600; }
.lck { margin-top:10px; font-size:13px; color:var(--loss); text-align:center; font-weight:600; }
.res-w { background:rgba(var(--win-rgb),0.15); color:var(--win); font-size:11px; font-weight:700; padding:3px 10px; border-radius:var(--r-lg); }
.res-l { background:rgba(var(--loss-rgb),0.12); color:var(--loss); font-size:11px; font-weight:700; padding:3px 10px; border-radius:var(--r-lg); }
.res-n { background:rgba(var(--ink-rgb),0.07); color:rgba(var(--ink-rgb),0.4); font-size:11px; font-weight:700; padding:3px 10px; border-radius:var(--r-lg); }
.lbc { background:rgba(var(--ink-rgb),0.02); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); overflow:hidden; }
.lbr { display:flex; align-items:center; gap:10px; padding:13px 16px; border-bottom:1px solid rgba(var(--ink-rgb),0.05); }
.lbr:last-child { border-bottom:none; }
.lbr.me { background:rgba(var(--accent-rgb),0.05); border-left:2px solid var(--accent); }
.lbrank { font-size:20px; width:28px; text-align:center; flex-shrink:0; }
.lbrn { font-family:'Bebas Neue',sans-serif; font-size:17px; color:rgba(var(--ink-rgb),0.3); }
.lbn { font-size:15px; font-weight:600; color:var(--ink); display:flex; align-items:center; flex-wrap:wrap; gap:4px; }
.lbme { font-size:10px; color:var(--accent-light); background:rgba(var(--accent-rgb),0.12); padding:1px 6px; border-radius:6px; font-weight:700; }
.lbs { font-size:11px; color:rgba(var(--ink-rgb),0.4); margin-top:2px; }
.lbp { font-family:'Bebas Neue',sans-serif; font-size:24px; letter-spacing:0.5px; }
.lbp.top { color:var(--accent-light); filter:drop-shadow(0 0 8px rgba(var(--accent-light-rgb),0.3)); }
.lbp.nm { color:var(--ink); }
.lbpl { font-size:10px; color:rgba(var(--ink-rgb),0.3); font-weight:600; text-align:right; }
.rc { background:rgba(var(--ink-rgb),0.03); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); overflow:hidden; margin-bottom:10px; }
.rrow { display:flex; gap:14px; align-items:flex-start; padding:14px 16px; border-bottom:1px solid rgba(var(--ink-rgb),0.05); }
.rrow:last-child { border-bottom:none; }
.ric { width:42px; height:42px; border-radius:var(--r-md); display:flex; align-items:center; justify-content:center; font-size:20px; flex-shrink:0; }
.rtit { font-size:15px; font-weight:700; color:var(--ink); margin-bottom:5px; }
.rtxt { font-size:13px; color:rgba(var(--ink-rgb),0.65); line-height:1.65; }
.prow { display:flex; align-items:center; gap:14px; padding:14px 16px; border-bottom:1px solid rgba(var(--ink-rgb),0.05); }
.prow:last-child { border-bottom:none; }
.pic2 { width:48px; height:48px; border-radius:14px; display:flex; align-items:center; justify-content:center; font-size:26px; flex-shrink:0; }
.pnm { font-size:14px; font-weight:600; color:var(--ink); }
.pamt { font-family:'Bebas Neue',sans-serif; font-size:26px; letter-spacing:1px; flex-shrink:0; }
.ar { display:flex; align-items:center; justify-content:space-between; padding:12px 16px; border-bottom:1px solid rgba(var(--ink-rgb),0.05); gap:8px; }
.ar:last-child { border-bottom:none; }
.an { font-size:13px; font-weight:700; color:var(--ink); }
.at { font-size:11px; color:rgba(var(--ink-rgb),0.45); margin-top:2px; }
.aedt { background:rgba(var(--ink-rgb),0.07); border:1px solid rgba(var(--ink-rgb),0.1); color:rgba(var(--ink-rgb),0.75); padding:6px 12px; border-radius:10px; font-size:12px; font-weight:600; cursor:pointer; font-family:inherit; }
.ares-btn { background:rgba(var(--accent-rgb),0.1); border:1px solid rgba(var(--accent-rgb),0.25); color:var(--accent-light); padding:6px 12px; border-radius:10px; font-size:12px; font-weight:600; cursor:pointer; font-family:inherit; }
.mo { position:fixed; inset:0; background:rgba(0,0,0,0.8); display:flex; align-items:flex-end; justify-content:center; z-index:100; backdrop-filter:blur(20px); }
.mbox { background:var(--bg-raised); border:1px solid rgba(var(--ink-rgb),0.1); border-radius:24px 24px 0 0; padding:28px 22px; width:100%; max-width:480px; max-height:92vh; overflow-y:auto; }
.mh { width:36px; height:4px; background:rgba(var(--ink-rgb),0.15); border-radius:2px; margin:0 auto 20px; }
.mtt { font-size:18px; font-weight:700; color:var(--ink); margin-bottom:4px; }
.mst { font-size:13px; color:rgba(var(--ink-rgb),0.4); margin-bottom:20px; }
.rbtn { flex:1; padding:15px 8px; background:rgba(var(--ink-rgb),0.04); border:1.5px solid rgba(var(--ink-rgb),0.1); border-radius:14px; color:rgba(var(--ink-rgb),0.65); cursor:pointer; font-family:inherit; font-size:20px; font-weight:700; transition:all 0.18s; }
.rbtn:hover { background:rgba(var(--accent-rgb),0.12); border-color:var(--accent); color:var(--accent-light); }
.mi { width:100%; padding:12px 14px; background:rgba(var(--ink-rgb),0.05); border:1px solid rgba(var(--ink-rgb),0.1); border-radius:var(--r-md); color:var(--ink); font-family:inherit; font-size:14px; outline:none; margin-bottom:8px; }
.mi:focus { border-color:rgba(var(--accent-rgb),0.4); }
.mi::placeholder { color:rgba(var(--ink-rgb),0.25); }
.mprim { width:100%; padding:14px; background:linear-gradient(135deg,var(--accent-deep),var(--accent)); border:none; border-radius:14px; color:var(--ink); font-family:inherit; font-size:15px; font-weight:700; cursor:pointer; }
.msec { width:100%; padding:12px; background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.1); border-radius:14px; color:rgba(var(--ink-rgb),0.5); font-family:inherit; font-size:14px; font-weight:500; cursor:pointer; }
.msel { width:100%; padding:12px 14px; background:rgba(var(--ink-rgb),0.05); border:1px solid rgba(var(--ink-rgb),0.1); border-radius:var(--r-md); color:var(--ink); font-family:inherit; font-size:14px; outline:none; margin-bottom:8px; }
.toast { position:fixed; bottom:110px; left:50%; transform:translateX(-50%); background:rgba(var(--surface-rgb),0.96); border:1px solid rgba(var(--accent-rgb),0.25); color:var(--ink); padding:10px 20px; border-radius:var(--r-pill); font-size:14px; font-weight:600; z-index:200; white-space:nowrap; animation:toastIn 0.25s ease; backdrop-filter:blur(20px); }
@keyframes toastIn { from{opacity:0;transform:translateX(-50%) translateY(8px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }
.chat-wrap { display:flex; flex-direction:column; position:relative; }
.chat-new { position:absolute; left:50%; bottom:76px; transform:translateX(-50%); z-index:2; padding:8px 14px; border-radius:var(--r-pill); border:none; background:var(--accent); color:#fff; font-family:inherit; font-size:13px; font-weight:700; box-shadow:0 6px 20px rgba(0,0,0,0.4); cursor:pointer; white-space:nowrap; }
.chat-msgs { flex:1; min-height:0; overflow-y:auto; padding:0 0 8px; display:flex; flex-direction:column; }
.chat-msgs > :first-child { margin-top:auto; }
.cdt { text-align:center; margin:14px 0 10px; }
.cdt span { font-size:11px; color:rgba(var(--ink-rgb),0.35); background:rgba(var(--ink-rgb),0.05); padding:3px 12px; border-radius:var(--r-lg); }
.cbw { display:flex; flex-direction:column; margin-bottom:3px; }
.cbw.first { margin-top:14px; }
.crow { display:flex; align-items:flex-start; gap:6px; }
.crow.me { flex-direction:row-reverse; }
.cb { padding:9px 13px; border-radius:var(--r-lg); max-width:76%; word-break:break-word; font-size:15px; line-height:1.4; }
.cb.mine { background:linear-gradient(135deg,var(--accent-deep),var(--accent)); color:var(--ink); font-weight:500; }
.cb.theirs { background:rgba(var(--ink-rgb),0.08); color:var(--ink); }
.cb.mine.head { border-top-right-radius:4px; }
.cb.theirs.head { border-top-left-radius:4px; }
.csnd { font-size:12px; font-weight:700; color:rgba(var(--ink-rgb),0.7); margin:0 0 4px 36px; }
.csnd span { font-weight:500; color:rgba(var(--ink-rgb),0.35); }
.ctm { font-size:11px; color:rgba(var(--ink-rgb),0.35); margin:0 4px 4px; text-align:right; }
.chat-bar { flex-shrink:0; background:var(--bg); padding:8px 0 12px; display:flex; gap:8px; align-items:center; border-top:1px solid rgba(var(--ink-rgb),0.07); }
.cin { flex:1; padding:11px 16px; background:rgba(var(--ink-rgb),0.05); border:1px solid rgba(var(--ink-rgb),0.09); border-radius:var(--r-lg); color:var(--ink); font-family:inherit; font-size:15px; outline:none; }
.cin:focus { border-color:rgba(var(--accent-rgb),0.3); }
.cin::placeholder { color:rgba(var(--ink-rgb),0.25); }
.csend { width:38px; height:38px; background:linear-gradient(135deg,var(--accent-deep),var(--accent)); border:none; border-radius:50%; color:var(--ink); font-size:16px; cursor:pointer; display:flex; align-items:center; justify-content:center; font-weight:700; flex-shrink:0; }
.csend:disabled { background:rgba(var(--ink-rgb),0.07); color:rgba(var(--ink-rgb),0.2); }
.empty { text-align:center; padding:50px 0; color:rgba(var(--ink-rgb),0.3); }
.ei { font-size:40px; margin-bottom:10px; }
.et { font-size:16px; font-weight:600; color:rgba(var(--ink-rgb),0.45); }
.es { font-size:13px; margin-top:4px; }

.league-tab .lbadge { position:absolute; top:-6px; right:-6px; min-width:20px; height:20px; padding:0 5px; border-radius:10px; background:var(--loss); color:var(--ink); font-size:11px; font-weight:800; display:flex; align-items:center; justify-content:center; border:2px solid var(--bg); }
.picks { margin-top:12px; display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
.pcol { background:rgba(var(--ink-rgb),0.03); border:1px solid rgba(var(--ink-rgb),0.07); border-radius:var(--r-md); padding:8px 6px; min-width:0; }
.pcol.win { border-color:rgba(var(--win-rgb),0.5); background:rgba(var(--win-rgb),0.07); }
.pcol.lose { opacity:0.55; }
.pcol h4 { font-size:10px; font-weight:800; text-align:center; margin:0 0 6px; letter-spacing:0.5px; }
.pwho { display:flex; align-items:center; gap:5px; padding:3px 2px; min-width:0; }
.pwho span { font-size:11px; color:rgba(var(--ink-rgb),0.8); font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.pwho.me span { color:var(--accent-light); font-weight:800; }
.pnone { font-size:10px; color:rgba(var(--ink-rgb),0.25); text-align:center; padding:4px 0; }
.pmissing { margin-top:8px; font-size:11px; color:rgba(var(--warn-rgb),0.85); font-weight:600; }

.rs { border-radius:var(--r-lg); overflow:hidden; border:1px solid rgba(var(--gold-rgb),0.3); background:linear-gradient(160deg, rgba(var(--gold-rgb),0.10), rgba(var(--ink-rgb),0.02) 55%); margin-bottom:14px; }
.rs-top { padding:12px 14px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(var(--ink-rgb),0.06); }
.rs-title { font-size:16px; font-weight:700; color:var(--ink); }
.rs-sub { font-size:11px; color:rgba(var(--ink-rgb),0.45); font-weight:600; }
.rs-x { width:36px; height:36px; border-radius:50%; background:rgba(var(--ink-rgb),0.06); border:none; color:rgba(var(--ink-rgb),0.5); font-size:13px; cursor:pointer; flex-shrink:0; }
.rs-sec { font-size:10px; font-weight:700; color:rgba(var(--ink-rgb),0.45); text-transform:uppercase; letter-spacing:0.8px; padding:10px 14px 2px; }
.rs-row { display:flex; align-items:center; gap:10px; padding:8px 14px; }
.rs-pos { width:22px; text-align:center; font-family:'Bebas Neue',sans-serif; font-size:18px; color:rgba(var(--ink-rgb),0.5); flex-shrink:0; }
.rs-name { font-size:14px; font-weight:700; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.rs-det { font-size:11px; color:rgba(var(--ink-rgb),0.45); margin-top:1px; }
.rs-val { margin-left:auto; font-family:'Bebas Neue',sans-serif; font-size:22px; text-align:right; flex-shrink:0; }
.rs-hl { display:flex; align-items:center; gap:10px; padding:11px 14px; border-top:1px solid rgba(var(--ink-rgb),0.06); }
.rs-ic { width:34px; height:34px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:17px; flex-shrink:0; }

.st-chips { display:flex; gap:6px; margin-bottom:12px; overflow-x:auto; padding-bottom:2px; }
.st-chip { padding:7px 12px; border-radius:var(--r-lg); font-size:12px; font-weight:700; border:1px solid rgba(var(--ink-rgb),0.1); background:transparent; color:rgba(var(--ink-rgb),0.55); white-space:nowrap; cursor:pointer; font-family:inherit; }
.st-chip.on { background:rgba(var(--accent-rgb),0.15); border-color:var(--accent); color:var(--accent-light); }
.st-card { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); padding:14px; margin-bottom:10px; }
.st-big { display:flex; align-items:flex-end; gap:12px; margin:12px 0 4px; }
.st-pct { font-family:'Bebas Neue',sans-serif; font-size:56px; line-height:0.85; color:var(--accent-light); }
.st-pctl { font-size:12px; color:rgba(var(--ink-rgb),0.55); line-height:1.4; padding-bottom:4px; }
.st-note { font-size:11px; color:rgba(var(--ink-rgb),0.45); margin-top:6px; }
.st-bar { height:8px; border-radius:var(--r-sm); background:rgba(var(--ink-rgb),0.07); overflow:hidden; }
.st-bar > div { height:100%; border-radius:var(--r-sm); }
.st-split-row { display:flex; justify-content:space-between; font-size:12px; color:rgba(var(--ink-rgb),0.75); margin-bottom:5px; font-weight:600; }
.st-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px; }
.st-tile { background:rgba(var(--ink-rgb),0.03); border:1px solid rgba(var(--ink-rgb),0.07); border-radius:14px; padding:10px 12px; min-width:0; }
.st-tile .t { font-size:10px; font-weight:700; color:rgba(var(--ink-rgb),0.45); text-transform:uppercase; letter-spacing:0.6px; }
.st-tile .v { font-family:'Bebas Neue',sans-serif; font-size:26px; color:var(--ink); line-height:1.1; margin-top:2px; }
.st-tile .d { font-size:11px; color:rgba(var(--ink-rgb),0.45); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.st-rec { display:flex; align-items:center; gap:10px; padding:10px 0; border-top:1px solid rgba(var(--ink-rgb),0.05); }
.st-rec:first-child { border-top:none; padding-top:0; }
.st-rec:last-child { padding-bottom:0; }
.st-rec .n { font-size:13px; font-weight:700; color:var(--ink); }
.st-rec .w { font-size:11px; color:rgba(var(--ink-rgb),0.45); }
.st-rec .val { margin-left:auto; font-family:'Bebas Neue',sans-serif; font-size:22px; color:var(--gold); flex-shrink:0; }
.lbr.click { cursor:pointer; }
.cmp-head { display:grid; grid-template-columns:1fr auto 1fr; align-items:center; margin-bottom:10px; }
.cmp-p { display:flex; flex-direction:column; align-items:center; gap:5px; font-size:13px; font-weight:700; color:var(--ink); min-width:0; }
.cmp-p span { max-width:120px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.cmp { display:grid; grid-template-columns:60px 1fr 60px; align-items:center; gap:8px; padding:9px 0; border-top:1px solid rgba(var(--ink-rgb),0.05); }
.cmp .v { font-family:'Bebas Neue',sans-serif; font-size:21px; text-align:center; color:rgba(var(--ink-rgb),0.75); }
.cmp .v.win { color:var(--win); }
.cmp .v.lose { color:rgba(var(--ink-rgb),0.4); }
.cmp .m { text-align:center; font-size:11px; color:rgba(var(--ink-rgb),0.5); font-weight:600; }

.lbrank.col { display:flex; flex-direction:column; align-items:center; gap:2px; }
.rdelta { font-size:10px; font-weight:800; line-height:1; }


.app { padding-bottom:110px; }
.toast { bottom:96px; }
.fnav { position:fixed; bottom:12px; left:50%; transform:translateX(-50%); width:calc(min(100%, 480px) - 24px); background:rgba(var(--surface-rgb),0.94); backdrop-filter:blur(14px); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); display:flex; justify-content:space-around; padding:7px 6px; z-index:50; box-shadow:0 10px 30px rgba(0,0,0,0.4); }
.fni { position:relative; display:flex; align-items:center; gap:6px; padding:9px 12px; border-radius:16px; color:rgba(var(--ink-rgb),0.5); background:none; border:none; font-family:inherit; font-weight:600; font-size:14px; cursor:pointer; }
.fni svg { width:22px; height:22px; }
.fni .l { display:none; }
.fni.on { background:#E9EFE6; color:var(--bg); }
.fni.on .l { display:inline; }
.fni:focus-visible { outline:2px solid var(--accent-light); outline-offset:2px; }

.more-menu { display:flex; flex-direction:column; background:rgba(var(--ink-rgb),0.03); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); overflow:hidden; }
.more-menu button { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:16px; border:none; border-top:1px solid rgba(var(--ink-rgb),0.06); background:none; color:var(--ink); font-family:inherit; font-size:16px; font-weight:600; cursor:pointer; text-align:left; }
.more-menu button:first-child { border-top:none; }
.more-menu button span { color:rgba(var(--ink-rgb),0.4); font-size:13px; font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.more-menu button.danger { color:var(--loss); }
.more-back { background:none; border:none; color:var(--accent-light); font-family:inherit; font-size:14px; font-weight:600; padding:2px 2px 12px; cursor:pointer; }

.brand { display:flex; align-items:center; gap:9px; flex-shrink:0; }
.pitch-mark { color:var(--ink); flex-shrink:0; display:block; }
.brand .logo { font-size:24px; letter-spacing:1.5px; line-height:1; }
.mepill { display:flex; align-items:center; gap:8px; background:rgba(0,0,0,0.45); border:1px solid rgba(var(--ink-rgb),0.1); border-radius:var(--r-lg); padding:4px 12px 4px 4px; backdrop-filter:blur(8px); min-width:0; cursor:pointer; font-family:inherit; color:var(--ink); }
.mepill:hover { border-color:rgba(var(--accent-rgb),0.45); }
.mepill .n { font-size:14px; font-weight:600; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.mepill .o { display:flex; align-items:center; gap:5px; font-size:12px; font-weight:600; color:var(--win-light); white-space:nowrap; flex-shrink:0; }
.mepill .o i { width:6px; height:6px; border-radius:50%; background:var(--win); display:block; }
@media (max-width: 420px) { .mepill .o .w { display:none; } }

button:focus-visible, [role="button"]:focus-visible { outline:2px solid var(--accent-light); outline-offset:2px; }
.picker-tile { font-family:inherit; color:inherit; width:100%; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation:none !important; transition:none !important; } }

/* TABELA — jak tablica wyników */
.tb-list { border-bottom:1px solid rgba(var(--ink-rgb),0.08); }
.tb-row { display:grid; grid-template-columns:38px 32px 1fr auto; align-items:center; gap:10px; padding:12px 2px; border-top:1px solid rgba(var(--ink-rgb),0.08); cursor:pointer; }
.tb-row.me { background:linear-gradient(90deg, rgba(var(--accent-rgb),0.16), transparent 75%); margin:0 -14px; padding-left:16px; padding-right:16px; border-left:2px solid var(--accent); }
.tb-pos { font-family:'Bebas Neue',sans-serif; font-size:30px; line-height:0.9; text-align:center; color:rgba(var(--ink-rgb),0.45); }
.tb-pos small { display:block; font-family:'Inter',sans-serif; font-weight:700; font-size:11px; margin-top:3px; }
.tb-pos.g1 { color:var(--medal-1); } .tb-pos.g2 { color:var(--medal-2); } .tb-pos.g3 { color:var(--medal-3); }
.tb-up { color:var(--win); } .tb-down { color:var(--loss); } .tb-same { color:rgba(var(--ink-rgb),0.3); }
.tb-nm { font-size:16px; font-weight:600; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.tb-nm .ty { font-size:12px; color:var(--accent-light); font-weight:700; margin-left:5px; }
.tb-nm .st { color:var(--gold); font-size:13px; font-weight:700; margin-left:6px; }
.tb-sub { font-size:13px; color:rgba(var(--ink-rgb),0.45); margin-top:2px; }
.tb-sub .plus { color:var(--win); } .tb-sub .minus { color:var(--loss); }
.tb-pts { font-family:'Bebas Neue',sans-serif; font-size:26px; letter-spacing:0.5px; text-align:right; color:var(--ink); font-variant-numeric:tabular-nums; }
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
.cz-testbar { display:flex; gap:10px; align-items:flex-start; padding:12px 14px; border-radius:16px; margin-bottom:12px; background:rgba(var(--gold-rgb),0.10); border:1px solid rgba(var(--gold-rgb),0.35); font-size:13px; line-height:1.5; color:rgba(var(--ink-rgb),0.85); }
.cz-testbar .i { font-size:18px; line-height:1.2; }
.cz-testbar b { color:var(--gold); }
.cz-test { font-size:11px; font-weight:800; color:var(--gold); border:1px solid rgba(var(--gold-rgb),0.45); background:rgba(var(--gold-rgb),0.1); padding:2px 8px; border-radius:var(--r-pill); margin-left:8px; vertical-align:middle; }
.cz-hero { padding:16px; background:linear-gradient(160deg, rgba(var(--accent-rgb),0.16), rgba(var(--ink-rgb),0.02) 60%); }
.cz-title { font-size:17px; font-weight:800; color:var(--ink); }
.cz-sub { font-size:13px; color:rgba(var(--ink-rgb),0.6); margin-top:3px; }
.cz-countdown { display:flex; gap:8px; margin-top:12px; }
.cz-cd { flex:1; background:rgba(0,0,0,0.3); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-md); padding:8px 10px; }
.cz-cd .v { font-family:'Bebas Neue',sans-serif; font-size:26px; line-height:1; color:var(--ink); }
.cz-cd .l { font-size:10px; color:rgba(var(--ink-rgb),0.45); font-weight:700; text-transform:uppercase; letter-spacing:0.6px; margin-top:2px; }
.cz-meter { display:flex; justify-content:space-between; align-items:center; gap:12px; padding:12px 16px; border-top:1px solid rgba(var(--ink-rgb),0.08); font-size:13px; color:rgba(var(--ink-rgb),0.6); }
.cz-meter b { color:var(--ink); }
.cz-bar { flex:1; max-width:140px; height:6px; border-radius:6px; background:rgba(var(--ink-rgb),0.1); overflow:hidden; }
.cz-bar > div { height:100%; background:var(--accent-light); border-radius:6px; transition:width 0.3s; }
.cz-people { display:flex; align-items:center; gap:8px; padding:0 16px 14px; font-size:12px; color:rgba(var(--ink-rgb),0.45); }
.cz-stack { display:flex; }
.cz-stack > * { margin-left:-7px; box-shadow:0 0 0 2px var(--bg); }
.cz-stack > *:first-child { margin-left:0; }
.cz-how { padding:4px 16px; }
.cz-how-head { width:100%; display:flex; justify-content:space-between; align-items:center; background:none; border:none; color:var(--ink); font-size:15px; font-weight:700; padding:12px 0; cursor:pointer; text-align:left; }
.cz-how-head span { color:rgba(var(--ink-rgb),0.45); font-size:13px; font-weight:500; }
.cz-how ol { list-style:none; counter-reset:k; margin:2px 0 8px; }
.cz-how li { counter-increment:k; display:grid; grid-template-columns:24px 1fr; gap:8px; font-size:13px; line-height:1.5; color:rgba(var(--ink-rgb),0.75); margin-bottom:10px; }
.cz-how li::before { content:counter(k); width:22px; height:22px; border-radius:50%; background:rgba(var(--accent-rgb),0.18); color:var(--accent-light); font-size:12px; font-weight:800; display:flex; align-items:center; justify-content:center; }
.cz-how li b { color:var(--ink); }
.cz-day { font-size:13px; font-weight:700; color:rgba(var(--ink-rgb),0.6); margin:14px 2px 6px; }
.cz-row { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:16px; padding:12px; margin-bottom:8px; }
.cz-row.picked { border-color:rgba(var(--accent-light-rgb),0.6); background:rgba(var(--accent-rgb),0.07); }
.cz-rtop { display:flex; justify-content:space-between; font-size:11px; color:rgba(var(--ink-rgb),0.45); font-weight:600; margin-bottom:8px; }
.cz-rtop .mine { color:var(--accent-light); }
.cz-teams { font-size:14px; font-weight:600; color:var(--ink); margin-bottom:10px; }
.cz-teams small { color:rgba(var(--ink-rgb),0.45); font-weight:500; margin:0 6px; font-size:14px; }
.cz-picks { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
.cz-pk { border:1.5px solid rgba(var(--ink-rgb),0.08); background:rgba(var(--ink-rgb),0.04); color:var(--ink); border-radius:10px; padding:6px 8px; display:flex; justify-content:space-between; align-items:baseline; cursor:pointer; }
.cz-pk .t { font-size:11px; color:rgba(var(--ink-rgb),0.45); font-weight:700; }
.cz-pk .v { font-family:'Bebas Neue',sans-serif; font-size:19px; }
.cz-pk.sel { background:rgba(var(--accent-rgb),0.18); border-color:var(--accent); }
.cz-pk.sel .t, .cz-pk.sel .v { color:var(--accent-light); }
.cz-hint { text-align:center; font-size:12px; color:rgba(var(--ink-rgb),0.45); margin:6px 0 2px; }
.cz-slip-head { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; padding:14px 16px; border-bottom:1px solid rgba(var(--ink-rgb),0.08); }
.cz-status { font-size:12px; font-weight:700; padding:4px 10px; border-radius:var(--r-pill); white-space:nowrap; flex-shrink:0; }
.cz-status.live { color:var(--win); background:rgba(var(--win-rgb),0.12); border:1px solid rgba(var(--win-rgb),0.3); }
.cz-status.won { color:var(--win); background:rgba(var(--win-rgb),0.18); border:1px solid rgba(var(--win-rgb),0.5); }
.cz-status.dead { color:var(--loss); background:rgba(var(--loss-rgb),0.1); border:1px solid rgba(var(--loss-rgb),0.3); }
.cz-status.empty { color:rgba(var(--ink-rgb),0.5); border:1px solid rgba(var(--ink-rgb),0.15); }
.cz-ev { display:grid; grid-template-columns:22px 1fr auto; gap:10px; align-items:center; padding:11px 16px; border-bottom:1px solid rgba(var(--ink-rgb),0.05); }
.cz-ev .st { font-size:15px; text-align:center; }
.cz-ev .m { font-size:14px; font-weight:600; color:var(--ink); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.cz-ev .d { font-size:12px; color:rgba(var(--ink-rgb),0.45); margin-top:1px; }
.cz-ev .o { font-family:'Bebas Neue',sans-serif; font-size:22px; text-align:right; color:var(--ink); }
.cz-ev.killer { background:rgba(var(--loss-rgb),0.07); }
.cz-totals { display:grid; grid-template-columns:1fr 1fr; gap:8px; padding:14px 16px 6px; }
.cz-tot { background:rgba(0,0,0,0.25); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:14px; padding:10px 12px; }
.cz-tot .l { font-size:10px; font-weight:700; color:rgba(var(--ink-rgb),0.45); text-transform:uppercase; letter-spacing:0.6px; }
.cz-tot .v { font-family:'Bebas Neue',sans-serif; font-size:28px; line-height:1.1; color:var(--ink); }
.cz-tot .v.win { color:var(--win); } .cz-tot .v.lost { color:rgba(var(--ink-rgb),0.35); text-decoration:line-through; }
.cz-kill { margin:8px 16px 4px; padding:12px; border-radius:14px; background:rgba(var(--loss-rgb),0.08); border:1px solid rgba(var(--loss-rgb),0.25); font-size:13px; line-height:1.5; color:rgba(var(--ink-rgb),0.85); }
.cz-kill b { color:var(--loss); }
.cz-rule { font-size:12px; color:rgba(var(--ink-rgb),0.45); padding:10px 16px 14px; line-height:1.5; }
.cz-hist { display:flex; justify-content:space-between; align-items:center; gap:10px; padding:12px 16px; border-top:1px solid rgba(var(--ink-rgb),0.05); font-size:14px; color:var(--ink); }
.cz-hist:first-child { border-top:none; }
.cz-hist .d { font-size:12px; color:rgba(var(--ink-rgb),0.45); margin-top:2px; }
.cz-hist-icon { font-family:'Bebas Neue',sans-serif; font-size:22px; color:rgba(var(--ink-rgb),0.35); }
.cz-hist-icon.won { color:var(--win); } .cz-hist-icon.lost { color:var(--loss); }
.more-menu .badge { color:var(--ink); background:var(--accent); font-size:11px; font-weight:700; padding:2px 8px; border-radius:var(--r-pill); margin-left:8px; }

/* ZMIANA NICKU */
.nick-card { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); padding:16px; }
.nick-card .mi { font-size:16px; margin-bottom:6px; }
.nick-card .mi:disabled { opacity:0.5; }
.nick-hint { font-size:12px; color:rgba(var(--ink-rgb),0.45); margin:0 2px 14px; line-height:1.5; }
.nick-hint.err { color:var(--loss); }
.nick-note { font-size:12px; color:rgba(var(--ink-rgb),0.45); margin-top:12px; line-height:1.5; }
.mprim:disabled { opacity:0.4; cursor:not-allowed; }

/* AUTOMATYCZNE KURSY */
.odd { position:relative; }
.otr { position:absolute; top:5px; right:7px; font-size:9px; line-height:1; font-weight:800; }
.otr.up { color:var(--win); } .otr.down { color:var(--loss); }
.sync-card { background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:var(--r-lg); padding:14px 16px; margin-bottom:16px; }
.sync-top { display:flex; justify-content:space-between; align-items:center; gap:10px; }
.sync-title { font-size:14px; font-weight:700; color:var(--ink); }
.sync-meta { font-size:12px; color:rgba(var(--ink-rgb),0.5); margin-top:3px; line-height:1.5; }
.sync-meta .err { color:var(--loss); }
.sync-btn { flex-shrink:0; padding:8px 12px; border-radius:var(--r-md); border:1px solid rgba(var(--accent-rgb),0.35); background:rgba(var(--accent-rgb),0.12); color:var(--accent-light); font-size:12px; font-weight:700; cursor:pointer; }
.sync-btn:disabled { opacity:0.5; cursor:wait; }
.sync-miss { margin-top:10px; padding-top:10px; border-top:1px solid rgba(var(--ink-rgb),0.06); font-size:12px; color:rgba(var(--ink-rgb),0.6); line-height:1.6; }
.sync-miss b { color:var(--warn); font-weight:700; }
.auto-toggle { display:flex; gap:10px; align-items:flex-start; padding:12px; margin:4px 0 12px; border-radius:var(--r-md); background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.08); font-size:13px; color:rgba(var(--ink-rgb),0.8); line-height:1.45; cursor:pointer; }
.auto-toggle input { margin-top:2px; width:18px; height:18px; accent-color:var(--accent); flex-shrink:0; }
.auto-toggle small { display:block; color:rgba(var(--ink-rgb),0.45); font-size:12px; margin-top:2px; }

.sync-import { width:100%; margin-top:12px; padding:10px 12px; border-radius:var(--r-md); border:1px dashed rgba(var(--ink-rgb),0.18); background:rgba(var(--ink-rgb),0.03); color:var(--ink); font-size:13px; font-weight:700; cursor:pointer; text-align:left; font-family:inherit; }
.sync-import span { display:block; font-size:11px; font-weight:500; color:rgba(var(--ink-rgb),0.45); margin-top:2px; }
.sync-import:disabled { opacity:0.5; cursor:wait; }

.sync-sep { margin-top:14px; padding-top:14px; border-top:1px solid rgba(var(--ink-rgb),0.08); }

.cz-pay { margin:4px 16px 6px; padding:10px 12px; border-radius:var(--r-md); background:rgba(0,0,0,0.2); border:1px solid rgba(var(--ink-rgb),0.06); font-size:12px; color:rgba(var(--ink-rgb),0.6); }
.cz-pay > div { display:flex; justify-content:space-between; gap:10px; padding:2px 0; }
.cz-pay > div span:last-child { font-variant-numeric:tabular-nums; white-space:nowrap; color:rgba(var(--ink-rgb),0.8); }
.cz-pay .sum { margin-top:4px; padding-top:6px; border-top:1px solid rgba(var(--ink-rgb),0.1); font-weight:700; color:var(--ink); font-size:13px; }
.cz-pay .sum span:last-child { color:var(--win); }

.cz-tot .v .cur { font-family:'Inter',sans-serif; font-size:13px; font-weight:700; margin-left:4px; letter-spacing:0; }

/* Pula nagród z kuponów */
.cz-pool { background:linear-gradient(160deg, rgba(var(--gold-rgb),0.10), rgba(var(--ink-rgb),0.03) 60%); border-color:rgba(var(--gold-rgb),0.28); }
.cz-pool-head { display:flex; justify-content:space-between; align-items:flex-end; gap:12px; padding:14px 16px 10px; }
.cz-pool-l { font-size:11px; font-weight:700; color:rgba(var(--ink-rgb),0.55); text-transform:uppercase; letter-spacing:0.6px; }
.cz-pool-v { font-family:'Bebas Neue',sans-serif; font-size:40px; line-height:1; color:var(--gold); margin-top:4px; }
.cz-pool-v .cur { font-family:'Inter',sans-serif; font-size:15px; font-weight:700; margin-left:5px; letter-spacing:0; }
.cz-pool-stats { text-align:right; font-size:12px; color:rgba(var(--ink-rgb),0.5); line-height:1.6; }
.cz-pool-stats .w { color:var(--win); font-weight:700; } .cz-pool-stats .x { color:var(--loss); font-weight:700; }
.cz-pool-split { display:grid; grid-template-columns:1fr 1fr; gap:6px; padding:0 16px; }
.cz-ps { display:grid; grid-template-columns:auto 1fr; column-gap:8px; align-items:center; padding:8px 10px; border-radius:var(--r-md); background:rgba(0,0,0,0.22); border:1px solid rgba(var(--ink-rgb),0.06); }
.cz-ps .e { grid-row:span 2; font-size:20px; line-height:1; }
.cz-ps .n { display:flex; justify-content:space-between; gap:6px; font-size:12px; font-weight:600; color:rgba(var(--ink-rgb),0.8); white-space:nowrap; }
.cz-ps .n span { color:rgba(var(--ink-rgb),0.4); font-weight:700; }
.cz-ps .b { font-size:13px; font-weight:700; color:rgba(var(--ink-rgb),0.35); font-variant-numeric:tabular-nums; white-space:nowrap; }
.cz-ps .b.on { color:var(--win); }
.cz-pool-note { font-size:12px; color:rgba(var(--ink-rgb),0.5); padding:10px 16px 14px; line-height:1.5; }
.cz-pool-note b { color:var(--ink); }
.cz-poolnote { margin:6px 16px 0; padding:9px 12px; border-radius:var(--r-md); background:rgba(var(--gold-rgb),0.08); border:1px solid rgba(var(--gold-rgb),0.22); font-size:12px; color:rgba(var(--ink-rgb),0.75); line-height:1.5; }
.cz-poolnote b.up { color:var(--win); } .cz-poolnote b.down { color:var(--loss); }
.cz-hist-r { display:flex; align-items:center; gap:10px; flex-shrink:0; }
.cz-hist-r .amt { font-size:12px; font-weight:700; font-variant-numeric:tabular-nums; white-space:nowrap; }
.cz-hist-r .amt.up { color:var(--win); } .cz-hist-r .amt.down { color:rgba(var(--loss-rgb),0.85); }

/* Regulamin: nagrody z udziałem w puli */
.rp-pool { display:flex; justify-content:space-between; align-items:center; gap:10px; padding:10px 16px; background:rgba(var(--gold-rgb),0.08); border-bottom:1px solid rgba(var(--gold-rgb),0.2); font-size:13px; font-weight:600; color:rgba(var(--ink-rgb),0.75); }
.rp-pool b { color:var(--gold); font-variant-numeric:tabular-nums; }
.psub { font-size:12px; color:rgba(var(--ink-rgb),0.45); margin-top:2px; line-height:1.4; }
.psub > span { white-space:nowrap; }
.psub b { color:var(--win); font-weight:700; }
.pamt .cur { font-family:'Inter',sans-serif; font-size:12px; font-weight:700; margin-left:3px; letter-spacing:0; }

/* Mecz specjalny (typowanie dokładnego wyniku) */
.sp { position:relative; margin-bottom:12px; border-radius:var(--r-lg); overflow:hidden; border:1.5px solid transparent;
  background:linear-gradient(#0c1220,#0c1220) padding-box, linear-gradient(115deg, var(--sp-a), var(--sp-b)) border-box; box-shadow:0 12px 36px rgba(0,0,0,0.35); }
.sp-bg { position:absolute; inset:0; background-size:cover; background-position:center; }
.sp-ov { position:absolute; inset:0; background:linear-gradient(180deg, rgba(8,10,20,0.35), rgba(8,10,20,0.88)); }
.sp-in { position:relative; padding:14px; display:flex; flex-direction:column; gap:10px; }
.sp-top, .sp-head-in { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; }
.sp-title { font-family:'Bebas Neue',sans-serif; font-size:28px; letter-spacing:1.5px; line-height:1; color:#fff; text-shadow:0 2px 12px rgba(0,0,0,0.6); }
.sp-when { font-size:12px; color:rgba(255,255,255,0.65); margin-top:3px; }
.sp-tag { flex-shrink:0; font-size:11px; font-weight:700; color:#14100a; background:var(--gold); padding:3px 9px; border-radius:var(--r-pill); white-space:nowrap; }
.sp-board { display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:8px; }
.sp-board.static { cursor:pointer; border-radius:var(--r-md); }
.sp-board.static:focus-visible { outline:2px solid var(--gold); outline-offset:4px; }
.sp-team { display:flex; flex-direction:column; align-items:center; gap:6px; min-width:0; font-size:13px; font-weight:700; color:#fff; text-align:center; text-shadow:0 1px 6px rgba(0,0,0,0.7); }
.sp-team img { filter:drop-shadow(0 2px 8px rgba(0,0,0,0.6)); }
.sp-mid { display:flex; align-items:center; gap:6px; }
.sp-colon { font-family:'Bebas Neue',sans-serif; font-size:46px; color:rgba(255,255,255,0.45); }
.sp-dig { display:flex; flex-direction:column; align-items:center; gap:4px; }
.sp-dig .v { font-family:'Bebas Neue',sans-serif; font-size:64px; line-height:0.9; width:58px; padding-top:6px; text-align:center; color:#fff; border-radius:12px; background:rgba(0,0,0,0.55); border:1px solid rgba(255,255,255,0.12); backdrop-filter:blur(6px); }
.sp-dig button { width:58px; height:32px; border-radius:9px; border:1px solid rgba(255,255,255,0.14); background:rgba(0,0,0,0.45); backdrop-filter:blur(6px); color:#fff; font-family:inherit; font-size:18px; font-weight:700; line-height:1; cursor:pointer; }
.sp-dig button:disabled { opacity:0.35; cursor:default; }
.sp-pts { font-size:12px; color:rgba(255,255,255,0.6); text-align:center; line-height:1.5; }
.sp-pts b { color:var(--gold); }
.sp-note { font-size:12px; color:#fde68a; background:rgba(var(--gold-rgb),0.1); border:1px solid rgba(var(--gold-rgb),0.3); border-radius:var(--r-md); padding:8px 10px; line-height:1.45; }
.sp-actions { display:flex; gap:8px; }
.sp-save { flex:1; padding:13px; border-radius:14px; border:none; font-family:inherit; font-size:15px; font-weight:700; color:#14100a; background:linear-gradient(90deg, var(--gold), #ffd866); cursor:pointer; }
.sp-save:disabled { opacity:0.55; cursor:default; }
.sp-cancel { padding:13px 16px; border-radius:14px; border:1px solid rgba(255,255,255,0.18); background:rgba(0,0,0,0.4); color:#fff; font-family:inherit; font-size:14px; font-weight:600; cursor:pointer; }
.sp-head { position:relative; padding:14px 16px; }
.sp-head-in { position:relative; align-items:center; }
.sp-final { font-family:'Bebas Neue',sans-serif; font-size:44px; line-height:1; color:#fff; flex-shrink:0; }
.sp-row { display:grid; grid-template-columns:24px 1fr 46px; align-items:center; gap:10px; padding:9px 16px; border-top:1px solid rgba(255,255,255,0.06); font-size:14px; color:#fff; }
.sp-row.done { grid-template-columns:24px 1fr 46px 104px; }
.sp-row .n { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.sp-row .p { font-family:'Bebas Neue',sans-serif; font-size:22px; text-align:center; }
.sp-row .k { display:flex; flex-direction:column; align-items:flex-end; line-height:1.25; white-space:nowrap; }
.sp-row .k b { font-size:13px; font-weight:700; }
.sp-row .k small { font-size:11px; font-weight:600; opacity:0.8; }
.sp-row.ex { background:rgba(var(--gold-rgb),0.08); } .sp-row.ex .k { color:var(--gold); }
.sp-row.w .k { color:var(--win); } .sp-row.x .k { color:rgba(255,255,255,0.35); }
.sp-empty, .sp-missing { padding:10px 16px 12px; font-size:12px; color:rgba(255,255,255,0.45); border-top:1px solid rgba(255,255,255,0.06); }
.sp-dist:empty { display:none; }
.sp .odd { background:rgba(0,0,0,0.5); border-color:rgba(255,255,255,0.14); backdrop-filter:blur(6px); }
.sp .odd:hover:not(:disabled) { background:rgba(var(--gold-rgb),0.12); border-color:rgba(var(--gold-rgb),0.5); }
.sp .odd.sel { background:rgba(var(--gold-rgb),0.18); border-color:var(--gold); }
.sp .odd.sel .ol, .sp .odd.sel .ov { color:var(--gold); }
.sp-odds-wrap { position:relative; padding:12px 16px; border-top:1px solid rgba(255,255,255,0.06); }
.sp-dist > div { margin-top:0 !important; }
.score-in { display:flex; align-items:flex-end; gap:10px; margin-bottom:12px; }
.score-in label { flex:1; display:flex; flex-direction:column; gap:6px; font-size:12px; font-weight:600; color:rgba(var(--ink-rgb),0.6); }
.score-in .mi { margin-bottom:0; text-align:center; font-size:22px; font-weight:700; }
.score-in b { font-size:24px; color:rgba(var(--ink-rgb),0.4); padding-bottom:10px; }

/* ── JOKER ── */
.jk-card { position:relative; display:inline-block; flex-shrink:0; width:22px; height:30px; border-radius:4px; transform:rotate(-8deg);
  box-shadow:0 2px 6px rgba(0,0,0,0.5), inset 0 0 0 1.5px rgba(var(--gold-rgb),0.9); }
.jk-card.xs { width:14px; height:19px; border-radius:3px; transform:rotate(-6deg); box-shadow:0 1px 3px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(var(--gold-rgb),0.9); }
.jk-card.lg { width:42px; height:58px; border-radius:6px; transform:rotate(-8deg); box-shadow:0 4px 14px rgba(0,0,0,0.55), inset 0 0 0 2px rgba(var(--gold-rgb),0.95); }
.jk-card i { position:absolute; right:-8px; bottom:-6px; padding:1px 5px; border-radius:6px; background:var(--gold); color:#2a1a00; font-style:normal;
  font-family:'Bebas Neue',sans-serif; font-size:14px; line-height:16px; letter-spacing:0.3px; transform:rotate(8deg); box-shadow:0 2px 6px rgba(0,0,0,0.45); }
.jk-card.dim { filter:grayscale(1) brightness(0.8); opacity:0.55; }

.mc.jk { position:relative; border-color:rgba(var(--gold-rgb),0.7); box-shadow:0 0 0 1px rgba(var(--gold-rgb),0.35), 0 10px 30px rgba(var(--gold-rgb),0.12); background:linear-gradient(180deg, rgba(var(--gold-rgb),0.07), rgba(var(--ink-rgb),0.03) 55%); }
/* Karta jokera położona na herbie wybranej drużyny (albo na środku przy remisie) */
.jk-over { position:relative; display:inline-flex; flex-shrink:0; }
.jk-over > .jk-card { position:absolute; left:50%; top:50%; width:34px; height:46px; border-radius:5px; transform:translate(-50%,-50%) rotate(-9deg); z-index:2; pointer-events:none;
  box-shadow:0 4px 12px rgba(0,0,0,0.6), 0 0 14px rgba(var(--gold-rgb),0.35), inset 0 0 0 2px rgba(var(--gold-rgb),0.95); }
.jk-over.lg > .jk-card { width:48px; height:64px; border-radius:7px; }
.jk-over > .jk-card.dim { filter:grayscale(1) brightness(0.75); opacity:0.75; }
.jk-x { position:absolute; top:-7px; right:-5px; padding:1px 5px; border-radius:6px; background:var(--gold); color:#2a1a00; font-family:'Bebas Neue',sans-serif; font-size:13px; line-height:16px; letter-spacing:0.3px; box-shadow:0 2px 6px rgba(0,0,0,0.4); }

.tipok.jk-row { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:6px 6px 6px 12px; min-height:40px; }
.jk-txt { min-width:0; }
.jk-txt small { display:block; margin-top:2px; font-size:11.5px; font-weight:600; color:rgba(var(--ink-rgb),0.7); }
.jk-txt small b { color:var(--win) !important; }
.jk-txt small em { font-style:normal; font-weight:800; color:var(--loss); }
.mc.jk-burn { border-color:rgba(var(--loss-rgb),0.45); background:linear-gradient(180deg, rgba(var(--loss-rgb),0.07), rgba(var(--ink-rgb),0.03) 55%); }
.res-jk.burn { color:var(--loss); }
.tipok.jk-row.on { background:rgba(var(--gold-rgb),0.14); border-color:rgba(var(--gold-rgb),0.55); color:#fde68a; }
.tipok.jk-row.on b { color:var(--gold); font-weight:800; }
.jk-btn { display:inline-flex; align-items:center; gap:7px; flex-shrink:0; padding:5px 10px 5px 8px; border-radius:999px; cursor:pointer; font-family:inherit;
  background:rgba(var(--gold-rgb),0.12); border:1px solid rgba(var(--gold-rgb),0.45); color:var(--gold); font-size:12px; font-weight:800; transition:all 0.15s; }
.jk-btn:active { transform:scale(0.96); }
.jk-btn.away { background:rgba(var(--ink-rgb),0.05); border-color:rgba(var(--ink-rgb),0.15); color:rgba(var(--ink-rgb),0.6); }
.jk-btn.on { background:transparent; border-color:rgba(var(--gold-rgb),0.4); color:rgba(253,230,138,0.85); font-weight:700; }

.jk-bar { position:relative; display:flex; align-items:center; gap:14px; margin:36px 0 44px; padding:12px 14px 12px 12px; border-radius:var(--r-lg);
  background:linear-gradient(100deg, rgba(var(--gold-rgb),0.13), rgba(var(--gold-rgb),0.03) 70%); border:1px solid rgba(var(--gold-rgb),0.3); }
/* Karta w pasku: duża, przechylona, wystaje nad i pod pasek */
.jk-bar > .jk-card { width:88px; height:122px; border-radius:9px; margin:-42px 10px -42px -4px; transform:rotate(-11deg); z-index:1;
  box-shadow:0 12px 28px rgba(0,0,0,0.6), 0 0 26px rgba(var(--gold-rgb),0.28), inset 0 0 0 3px rgba(var(--gold-rgb),0.95); }
.jk-bar > .jk-card i { font-size:21px; line-height:22px; padding:1px 8px; right:-11px; bottom:-8px; }
.jk-bar .t { font-size:14px; font-weight:800; color:var(--ink); }
.jk-bar .s { font-size:12px; color:rgba(var(--ink-rgb),0.6); margin-top:2px; line-height:1.4; }
.jk-bar .s b { color:var(--gold); font-weight:700; }
.jk-bar .tag { position:absolute; top:-10px; right:12px; flex-shrink:0; font-size:11px; font-weight:800; color:#2a1a00; background:var(--gold); border-radius:999px; padding:3px 9px; }
.jk-bar.used { background:rgba(var(--ink-rgb),0.03); border-color:rgba(var(--ink-rgb),0.1); }
.res-jk { font-size:12px; font-weight:800; color:var(--gold); display:inline-flex; align-items:center; gap:6px; }
.pwho .jk-card { margin-left:auto; }

/* ── Licznik nieprzeczytanych na ikonie czatu ── */
.nav-badge { position:absolute; top:2px; left:calc(50% + 3px); min-width:18px; height:18px; padding:0 5px; border-radius:9px; background:var(--loss); color:#fff;
  font-size:11px; font-weight:800; line-height:18px; text-align:center; box-shadow:0 0 0 2px var(--bg); pointer-events:none; }


/* ── Rozkład głosów ukryty do oddania typu ── */
.tip-count { margin-top:10px; font-size:12px; color:rgba(var(--ink-rgb),0.45); }

/* ── Zakończone mecze: kolejki i krótkie wiersze ── */
.fin { margin-top:8px; }
.fin-toggle { width:100%; padding:12px 16px; background:rgba(var(--ink-rgb),0.03); border:1px solid rgba(var(--ink-rgb),0.08); border-radius:14px; color:rgba(var(--ink-rgb),0.55);
  font-family:inherit; font-size:13px; font-weight:600; cursor:pointer; display:flex; align-items:center; justify-content:space-between; }
.fin-hint { font-size:11px; opacity:0.7; }
.fr-round { margin-top:8px; border-radius:var(--r-lg); background:rgba(var(--ink-rgb),0.03); border:1px solid rgba(var(--ink-rgb),0.08); overflow:hidden; }
.fr-head { width:100%; display:flex; align-items:center; gap:10px; padding:11px 14px; background:none; border:none; color:var(--ink); font-family:inherit; cursor:pointer; text-align:left; }
.fr-r { flex:1; min-width:0; font-size:14px; font-weight:800; }
.fr-r small { display:block; font-size:11px; font-weight:500; color:rgba(var(--ink-rgb),0.45); margin-top:1px; }
.fr-sum { font-size:12px; font-weight:600; color:rgba(var(--ink-rgb),0.6); white-space:nowrap; }
.fr-sum b, .fr-pts { font-weight:800; color:rgba(var(--ink-rgb),0.6); }
.fr-sum b.w, .fr-pts.w { color:var(--win); }
.fr-sum b.l, .fr-pts.l { color:var(--loss); }
.fr-chev { flex-shrink:0; width:14px; text-align:center; font-size:11px; color:rgba(var(--ink-rgb),0.4); }
.fr { border-top:1px solid rgba(var(--ink-rgb),0.07); }
.fr.jk { background:linear-gradient(90deg, rgba(var(--gold-rgb),0.10), transparent 70%); }
.fr.jk-burn { background:linear-gradient(90deg, rgba(var(--loss-rgb),0.08), transparent 70%); }
.fr-row { width:100%; display:flex; align-items:center; gap:10px; padding:9px 14px; background:none; border:none; color:var(--ink); font-family:inherit; cursor:pointer; text-align:left; }
.fr-teams { flex:1; min-width:0; display:flex; flex-direction:column; gap:4px; }
.fr-t { display:flex; align-items:center; gap:8px; font-size:13px; color:rgba(var(--ink-rgb),0.7); min-width:0; }
.fr-t.win { color:var(--ink); font-weight:700; }
.fr-n { flex:1; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.fr-t b { flex-shrink:0; width:18px; text-align:right; font-family:'Bebas Neue',sans-serif; font-size:17px; font-weight:400; color:inherit; }
.fr-me { flex-shrink:0; display:flex; flex-direction:column; align-items:flex-end; gap:3px; min-width:58px; padding-left:10px; border-left:1px solid rgba(var(--ink-rgb),0.08); }
.fr-pick { display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:800; padding:2px 7px; border-radius:6px; }
.fr-pick.w { background:rgba(var(--win-rgb),0.15); color:var(--win); }
.fr-pick.l { background:rgba(var(--loss-rgb),0.12); color:rgba(var(--ink-rgb),0.6); }
.fr-pts { font-size:13px; }
.fr-none { font-size:11px; color:rgba(var(--ink-rgb),0.4); }
.fr-det { padding:2px 14px 14px; }
.fr-res { font-size:12px; color:rgba(var(--ink-rgb),0.55); margin-bottom:8px; }

/* ── Zmiana hasła ── */
.pw-lbl { display:block; font-size:12px; font-weight:700; color:rgba(var(--ink-rgb),0.6); margin:0 2px 6px; }
.nick-card .mi + .pw-lbl { margin-top:10px; }
.pw-show { display:flex; align-items:center; gap:8px; font-size:13px; color:rgba(var(--ink-rgb),0.6); margin:10px 2px 12px; cursor:pointer; }
.nick-hint.ok { color:var(--win); }
/* ── START: karta „do typowania”, kafelki lig ── */
.hm-sec { font-size:11px; font-weight:800; letter-spacing:0.7px; text-transform:uppercase; color:rgba(var(--ink-rgb),0.5); margin:22px 2px 10px; }
.hm-week { border-radius:var(--r-lg); padding:16px; background:linear-gradient(135deg, rgba(var(--accent-rgb),0.22), rgba(var(--accent-rgb),0.06)); border:1px solid rgba(var(--accent-rgb),0.35); }
.hm-week.calm { background:rgba(var(--ink-rgb),0.04); border-color:rgba(var(--ink-rgb),0.09); }
.hm-week .t { font-size:12px; font-weight:700; color:rgba(var(--ink-rgb),0.6); }
.hm-week .h { font-family:'Bebas Neue',sans-serif; font-size:30px; letter-spacing:0.5px; color:var(--ink); line-height:1.05; margin:4px 0 10px; }
.hm-week .h b { color:var(--accent-light); font-weight:400; }
.hm-week .s { font-size:13px; color:rgba(var(--ink-rgb),0.55); }
.hm-chips { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px; }
.hm-chips:empty { display:none; }
.hm-chip { display:inline-flex; align-items:center; gap:6px; font-size:12px; font-weight:700; padding:5px 10px; border-radius:999px; background:rgba(0,0,0,0.25); color:rgba(var(--ink-rgb),0.85); max-width:100%; }
.hm-chip.warn { background:rgba(var(--loss-rgb),0.18); color:#fca5a5; }
.hm-chip.gold { background:rgba(var(--gold-rgb),0.16); color:var(--gold); }
.hm-cta { width:100%; padding:13px; border:none; border-radius:14px; background:var(--accent); color:#fff; font-family:inherit; font-size:15px; font-weight:800; cursor:pointer; }
.hm-leagues { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.hm-lg { position:relative; text-align:left; padding:14px; border-radius:var(--r-lg); background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.09); color:var(--ink); font-family:inherit; cursor:pointer; min-height:112px; display:flex; flex-direction:column; }
.hm-lg:active { transform:scale(0.98); }
.hm-lg img { width:34px; height:34px; object-fit:contain; margin-bottom:10px; }
.hm-lg .n { font-size:14px; font-weight:800; }
.hm-lg .i { font-size:12px; color:rgba(var(--ink-rgb),0.55); margin-top:3px; line-height:1.35; }
.hm-lg .b { position:absolute; top:12px; right:12px; font-size:11px; font-weight:800; padding:3px 8px; border-radius:999px; background:var(--loss); color:#fff; }
.hm-lg .b.ok { background:rgba(var(--win-rgb),0.18); color:var(--win); }
.hm-lg.wide { grid-column:1 / -1; min-height:0; flex-direction:row; align-items:center; gap:12px; padding-right:96px; }
.hm-lg.wide img { margin:0; flex-shrink:0; }
.hm-lg.wide .b { top:50%; transform:translateY(-50%); }
.lg-back { display:flex; align-items:center; justify-content:space-between; gap:10px; margin:-2px 0 6px; }
.lg-back span { font-size:12px; font-weight:800; letter-spacing:0.6px; text-transform:uppercase; color:rgba(var(--ink-rgb),0.45); }
.hm-back { display:flex; align-items:center; gap:6px; background:none; border:none; color:var(--accent-light); font-family:inherit; font-size:14px; font-weight:700; padding:4px 0; cursor:pointer; }

/* ── START: tablica ── */
.hm-empty { padding:16px; margin-bottom:10px; border-radius:var(--r-lg); border:1px dashed rgba(var(--ink-rgb),0.14); font-size:13px; color:rgba(var(--ink-rgb),0.55); text-align:center; }
.hm-start { display:flex; align-items:center; gap:10px; width:100%; padding:10px 12px; border-radius:var(--r-lg); background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.09); margin-bottom:12px; cursor:pointer; font-family:inherit; }
.hm-start .ph { flex:1; font-size:14px; color:rgba(var(--ink-rgb),0.45); text-align:left; }
.hm-start .ic { font-size:12px; font-weight:700; color:rgba(var(--ink-rgb),0.4); }
.hm-new { border-radius:var(--r-lg); border:1px dashed rgba(var(--accent-rgb),0.5); padding:14px; background:rgba(var(--accent-rgb),0.05); margin-bottom:12px; }
.hm-new-who { display:flex; align-items:center; gap:8px; font-size:13px; font-weight:800; color:var(--ink); margin-bottom:10px; }
.hm-new textarea, .hm-new input[type=url] { width:100%; box-sizing:border-box; background:rgba(0,0,0,0.3); border:1px solid rgba(var(--ink-rgb),0.12); border-radius:12px; color:var(--ink); font-family:inherit; font-size:15px; padding:11px 12px; outline:none; }
.hm-new textarea:focus, .hm-new input[type=url]:focus { border-color:rgba(var(--accent-rgb),0.5); }
.hm-new textarea { min-height:84px; resize:vertical; margin-bottom:8px; line-height:1.45; }
.hm-new .det { font-size:12px; color:rgba(var(--ink-rgb),0.55); margin-top:6px; }
.hm-new .det .bad { color:#fca5a5; font-weight:700; }
.hm-new .row { display:flex; align-items:center; gap:8px; margin-top:12px; }
.hm-new .row .sp { flex:1; }
.hm-new label { font-size:13px; color:rgba(var(--ink-rgb),0.75); display:flex; align-items:center; gap:6px; }
.hm-new .cnt { font-size:12px; color:rgba(var(--ink-rgb),0.45); }
.hm-new .cancel { padding:10px 14px; border:none; border-radius:12px; background:rgba(var(--ink-rgb),0.08); color:var(--ink); font-family:inherit; font-weight:700; font-size:14px; cursor:pointer; }
.hm-new .pub { padding:10px 16px; border:none; border-radius:12px; background:var(--accent); color:#fff; font-family:inherit; font-weight:800; font-size:14px; cursor:pointer; }
.hm-new .pub:disabled { opacity:0.45; cursor:default; }
.hm-fetched { display:flex; gap:8px; align-items:flex-start; margin-top:8px; padding:8px 10px; border-radius:10px; background:rgba(var(--win-rgb),0.1); font-size:12px; color:rgba(var(--ink-rgb),0.75); line-height:1.4; }
.hm-fetched b { color:var(--win); }
.hm-fetched.wait { background:rgba(var(--ink-rgb),0.06); }
.hm-fetched.no { background:rgba(var(--loss-rgb),0.1); color:#fca5a5; }
.hm-post { position:relative; border-radius:var(--r-lg); background:rgba(var(--ink-rgb),0.04); border:1px solid rgba(var(--ink-rgb),0.09); padding:14px; margin-bottom:10px; }
.hm-post.pin { border-color:rgba(var(--gold-rgb),0.4); background:linear-gradient(180deg, rgba(var(--gold-rgb),0.08), rgba(var(--ink-rgb),0.03)); }
.hm-ph { display:flex; align-items:center; gap:10px; margin-bottom:10px; }
.hm-ph .who { font-size:13px; font-weight:800; color:var(--ink); }
.hm-ph .when { font-size:11px; color:rgba(var(--ink-rgb),0.45); }
.hm-ph .pin { margin-left:auto; font-size:11px; font-weight:800; color:var(--gold); white-space:nowrap; }
.hm-ph .badge { display:inline-block; margin-left:6px; font-size:9px; font-weight:900; letter-spacing:0.5px; padding:2px 6px; border-radius:6px; background:rgba(var(--accent-rgb),0.2); color:var(--accent-light); vertical-align:2px; }
.hm-sys { width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; background:rgba(var(--ink-rgb),0.1); font-size:16px; flex-shrink:0; }
.hm-txt { font-size:15px; line-height:1.5; color:rgba(var(--ink-rgb),0.9); white-space:pre-wrap; word-break:break-word; }
.hm-sysrow { font-size:14px; color:rgba(var(--ink-rgb),0.85); line-height:1.45; }
.hm-sysrow b { color:var(--ink); }
.hm-det { margin-top:8px; padding:0; background:none; border:none; color:var(--accent-light); font-family:inherit; font-size:12px; font-weight:700; cursor:pointer; }
.hm-det-body { margin-top:10px; }
.hm-det-body .rs, .hm-det-body .dz-card { margin-bottom:0; }
.rs-cap { margin-top:0 !important; font-weight:700; text-transform:uppercase; letter-spacing:0.8px; font-size:10px !important; }
.hm-pollwrap > div { margin-bottom:0 !important; }
.hm-dots-w { margin-left:auto; position:relative; align-self:flex-start; }
.hm-ph .pin + .hm-dots-w { margin-left:4px; }
.hm-dots { background:none; border:none; color:rgba(var(--ink-rgb),0.55); font-size:20px; font-weight:900; padding:0 4px 6px; cursor:pointer; line-height:1; letter-spacing:1px; }
.hm-menu { position:absolute; right:0; top:28px; z-index:5; background:#18201e; border:1px solid rgba(var(--ink-rgb),0.15); border-radius:12px; padding:6px; box-shadow:0 12px 30px rgba(0,0,0,0.55); min-width:190px; }
.hm-menu button { display:block; width:100%; text-align:left; padding:10px 12px; background:none; border:none; color:var(--ink); font-family:inherit; font-size:14px; font-weight:600; border-radius:8px; cursor:pointer; }
.hm-menu button:hover { background:rgba(var(--ink-rgb),0.06); }
.hm-menu button.del { color:#fca5a5; }
.hm-confirm { display:flex; align-items:center; gap:8px; margin:0 0 10px; padding:9px 10px 9px 12px; border-radius:10px; background:rgba(var(--loss-rgb),0.14); font-size:13px; color:#fca5a5; font-weight:700; }
.hm-confirm button { padding:7px 12px; border-radius:8px; border:none; font-family:inherit; font-weight:800; font-size:13px; cursor:pointer; }
.hm-confirm .y { margin-left:auto; background:var(--loss); color:#fff; }
.hm-confirm .n { background:rgba(var(--ink-rgb),0.1); color:var(--ink); }
.hm-foot { display:flex; align-items:center; gap:10px; margin-top:12px; padding-top:10px; border-top:1px solid rgba(var(--ink-rgb),0.07); }
.hm-foot .cbtn { background:none; border:none; color:rgba(var(--ink-rgb),0.6); font-family:inherit; font-size:13px; font-weight:700; padding:0; cursor:pointer; }
.hm-cms { margin-top:10px; display:flex; flex-direction:column; gap:8px; }
.hm-cm { display:flex; gap:8px; align-items:flex-start; }
.hm-cm .bb { display:inline-block; max-width:100%; box-sizing:border-box; background:rgba(var(--ink-rgb),0.06); border-radius:4px 14px 14px 14px; padding:7px 11px; }
.hm-cm .nm { font-size:12px; font-weight:800; color:var(--ink); }
.hm-cm .nm span { font-weight:500; color:rgba(var(--ink-rgb),0.4); margin-left:6px; }
.hm-cm .tx { font-size:14px; line-height:1.4; color:rgba(var(--ink-rgb),0.88); word-break:break-word; white-space:pre-wrap; }
.hm-cm .rm { display:block; background:none; border:none; padding:3px 0 0 4px; color:rgba(var(--ink-rgb),0.4); font-family:inherit; font-size:11px; font-weight:700; cursor:pointer; }
.hm-cm .rmq { display:flex; align-items:center; gap:8px; padding:4px 0 0 4px; font-size:11px; font-weight:700; color:#fca5a5; }
.hm-cm .rmq button { background:var(--loss); color:#fff; border:none; border-radius:6px; padding:3px 9px; font-family:inherit; font-size:11px; font-weight:800; cursor:pointer; }
.hm-cm .rmq button.n { background:rgba(var(--ink-rgb),0.1); color:var(--ink); }
.hm-allc { background:none; border:none; padding:0; color:rgba(var(--ink-rgb),0.5); font-family:inherit; font-size:12px; font-weight:700; cursor:pointer; text-align:left; }
.hm-cform { display:flex; gap:8px; align-items:center; margin-top:10px; }
.hm-cform .cin { padding:9px 14px; font-size:14px; min-width:0; }
.hm-cform .csend { width:36px; height:36px; font-size:14px; }
.hm-more { width:100%; margin:2px 0 8px; padding:10px; border-radius:12px; background:none; border:1px dashed rgba(var(--ink-rgb),0.15); color:rgba(var(--ink-rgb),0.6); font-family:inherit; font-size:13px; font-weight:600; cursor:pointer; }

/* ── START: załączniki we wpisach (YouTube, X, link) ── */
.hm-yt { position:relative; display:block; margin-top:12px; border-radius:12px; overflow:hidden; aspect-ratio:16/9; background:#000 center/cover; border:none; padding:0; width:100%; cursor:pointer; }
.hm-yt::after { content:''; position:absolute; inset:0; background:linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.6)); pointer-events:none; }
.hm-yt .play { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:64px; height:44px; border-radius:12px; background:#ff0033; display:flex; align-items:center; justify-content:center; z-index:1; box-shadow:0 6px 20px rgba(0,0,0,0.5); }
.hm-yt .play::before { content:''; border-left:16px solid #fff; border-top:10px solid transparent; border-bottom:10px solid transparent; margin-left:4px; }
.hm-yt .src { position:absolute; left:12px; bottom:10px; z-index:1; font-size:12px; font-weight:700; color:#fff; }
.hm-yt iframe { width:100%; height:100%; border:0; display:block; }
.hm-yt:has(iframe)::after { display:none; }
.hm-link { display:flex; align-items:center; gap:12px; margin-top:12px; padding:12px; border-radius:12px; background:rgba(0,0,0,0.25); border:1px solid rgba(var(--ink-rgb),0.1); color:var(--ink); text-decoration:none; }
.hm-link .ic { width:40px; height:40px; border-radius:10px; display:flex; align-items:center; justify-content:center; flex-shrink:0; background:#000; color:#fff; font-weight:900; font-size:18px; }
.hm-link .ic.web { background:rgba(var(--ink-rgb),0.12); }
.hm-link .tt { font-size:14px; font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.hm-link .dd { font-size:12px; color:rgba(var(--ink-rgb),0.5); margin-top:2px; }
.hm-link .go { margin-left:auto; color:rgba(var(--ink-rgb),0.4); font-size:18px; }
.hm-xp { margin-top:12px; border-radius:14px; border:1px solid rgba(var(--ink-rgb),0.12); background:rgba(0,0,0,0.28); padding:12px 12px 10px; }
.hm-xp .xh { display:flex; align-items:center; gap:10px; }
.hm-xp .xa { width:38px; height:38px; border-radius:50%; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:15px; color:#fff; background:#333; object-fit:cover; }
.hm-xp .nm { font-size:14px; font-weight:800; color:var(--ink); display:flex; align-items:center; gap:4px; line-height:1.2; }
.hm-xp .vf { display:inline-flex; align-items:center; justify-content:center; width:15px; height:15px; border-radius:50%; background:#1d9bf0; color:#fff; font-size:9px; font-weight:900; }
.hm-xp .hd { font-size:12px; color:rgba(var(--ink-rgb),0.5); margin-top:1px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.hm-xp .xl { margin-left:auto; align-self:flex-start; color:var(--ink); font-size:19px; font-weight:900; text-decoration:none; opacity:0.85; }
.hm-xp .xt { margin-top:10px; font-size:15px; line-height:1.45; color:rgba(var(--ink-rgb),0.92); white-space:pre-wrap; word-break:break-word; }
.hm-xp .xt.clamp { display:-webkit-box; -webkit-line-clamp:8; -webkit-box-orient:vertical; overflow:hidden; }
.hm-xp .ent { color:#1d9bf0; text-decoration:none; }
.hm-xp .xmore { background:none; border:none; padding:4px 0 0; color:#1d9bf0; font-family:inherit; font-size:14px; font-weight:600; cursor:pointer; }
.hm-xp .xm { margin-top:10px; border-radius:12px; overflow:hidden; display:grid; gap:2px; border:1px solid rgba(var(--ink-rgb),0.1); }
.hm-xp .xm.n2, .hm-xp .xm.n3, .hm-xp .xm.n4 { grid-template-columns:1fr 1fr; }
.hm-xp .xm img { width:100%; display:block; object-fit:cover; }
.hm-xp .xm.n1 img { max-height:420px; }
.hm-xp .xm.n2 img, .hm-xp .xm.n3 img, .hm-xp .xm.n4 img { aspect-ratio:1; height:100%; }
.hm-xp .xm.n3 img:first-child { grid-row:span 2; aspect-ratio:auto; }
.hm-xp .xv { position:relative; display:block; width:100%; padding:0; border:none; background:#000 center/cover; aspect-ratio:16/9; cursor:pointer; }
.hm-xp .xv .play { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:56px; height:56px; border-radius:50%; background:#1d9bf0; display:flex; align-items:center; justify-content:center; box-shadow:0 6px 20px rgba(0,0,0,0.5); }
.hm-xp .xv .play::before { content:''; border-left:17px solid #fff; border-top:11px solid transparent; border-bottom:11px solid transparent; margin-left:5px; }
.hm-xp .xv .dur { position:absolute; left:10px; bottom:10px; font-size:12px; font-weight:700; color:#fff; background:rgba(0,0,0,0.6); padding:2px 7px; border-radius:6px; }
.hm-xp .xvid { width:100%; display:block; max-height:480px; background:#000; }
.hm-xp .xq { margin-top:10px; padding:10px 12px; border-radius:12px; border:1px solid rgba(var(--ink-rgb),0.12); }
.hm-xp .xq .qn { font-size:13px; font-weight:800; color:var(--ink); }
.hm-xp .xq .qn span { font-weight:500; color:rgba(var(--ink-rgb),0.5); }
.hm-xp .xq .qt { font-size:14px; line-height:1.4; color:rgba(var(--ink-rgb),0.85); margin-top:3px; white-space:pre-wrap; word-break:break-word; }
.hm-xp .xf { display:flex; align-items:center; gap:14px; margin-top:10px; font-size:12px; color:rgba(var(--ink-rgb),0.5); }
.hm-xp .xf a { margin-left:auto; color:#1d9bf0; font-weight:700; text-decoration:none; }
`;
