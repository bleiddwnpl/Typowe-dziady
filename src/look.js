// Nowy wygląd: krój pisma, belka z tytułem, dolne menu, mecz jako połówki boiska, tabela, kupony.
// Doklejane na końcu `css` w styles.js.
const FONT = "https://cdn.jsdelivr.net/npm/@fontsource-variable/mona-sans@5.3.1/files/mona-sans";
// Piłka ze sceny 3D jako mały obrazek (menu, przycisk serii strzałów)
const BALL = "data:image/webp;base64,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";
export const look = `
@font-face { font-family:'Mona Sans'; font-style:normal; font-weight:200 900; font-stretch:75% 125%; font-display:swap; src:url('${FONT}-latin-wdth-normal.woff2') format('woff2'); unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; }
@font-face { font-family:'Mona Sans'; font-style:normal; font-weight:200 900; font-stretch:75% 125%; font-display:swap; src:url('${FONT}-latin-ext-wdth-normal.woff2') format('woff2'); unicode-range:U+0100-02BA,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB; }

body { background:var(--bg); color:var(--ink); }
.app { background:var(--bg); color:var(--ink); padding-bottom:calc(84px + env(safe-area-inset-bottom)); overflow-x:clip; }
.ct { padding:4px var(--gutter) 14px; }
button { -webkit-tap-highlight-color:transparent; touch-action:manipulation; }
:focus-visible { outline:2px solid var(--accent-light); outline-offset:2px; }
.sh { font-size:var(--fs-lg); font-weight:680; color:var(--ink); margin:20px 0 9px; padding:0 var(--inset); }
.lbme { background:var(--fill); color:var(--ink-2); }

/* ── MURAWA: jedyny mocny motyw. Pasy koszenia pod tym, co wybrałeś, i na karcie z Twoim miejscem ── */
.turf, .mz.sel, .cz-o.sel { background:repeating-linear-gradient(90deg, var(--turf) 0 22px, var(--turf-2) 22px 44px); color:#fff; }

/* ── BELKA Z TYTUŁEM ── */
.top { display:flex; align-items:center; gap:10px; min-height:54px; padding:8px calc(var(--gutter) + var(--inset)) 6px; }
.top h1 { flex:0 1 auto; min-width:0; font-size:26px; line-height:1.1; font-weight:760; font-stretch:108%; letter-spacing:-.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.top .brand { display:flex; align-items:center; gap:9px; }
.top .brand svg { color:var(--accent-light); flex-shrink:0; }
.top .brand h1 { font-size:21px; font-stretch:112%; font-weight:800; }
.top .slot { flex:1; min-width:0; display:flex; justify-content:flex-end; }
.top .bk { display:flex; align-items:center; justify-content:center; width:38px; height:38px; margin:0 -4px 0 -10px; border:none; border-radius:50%; background:none; color:var(--ink); cursor:pointer; }
.top .on { display:flex; align-items:center; gap:6px; font-size:var(--fs-md); font-weight:600; color:var(--ink-2); }
.top .on i { width:8px; height:8px; border-radius:50%; background:var(--win); }
.top .me { position:relative; flex-shrink:0; padding:0; border:none; border-radius:50%; background:none; cursor:pointer; }
.top .me::before { content:""; position:absolute; inset:-6px; }
.top .me.on2 { box-shadow:0 0 0 2px var(--bg), 0 0 0 4px var(--accent-light); }

/* ── DOLNE MENU: przy krawędzi, zawsze z podpisami ── */
.nav { position:fixed; left:50%; bottom:0; transform:translateX(-50%); z-index:50; width:100%; max-width:480px; display:flex; padding:6px 4px calc(6px + env(safe-area-inset-bottom)); background:rgba(var(--surface-rgb),.93); backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px); border-top:1px solid var(--line); }
.nav button { flex:1; min-width:0; position:relative; display:flex; flex-direction:column; align-items:center; gap:3px; padding:2px 0 1px; border:none; background:none; color:var(--ink-3); font-family:inherit; font-size:11.5px; font-weight:600; cursor:pointer; }
.nav .ic { display:flex; align-items:center; justify-content:center; width:54px; height:30px; border-radius:15px; transition:background .2s; }
.nav svg { width:23px; height:23px; }
.nav button.on { color:var(--ink); font-weight:700; }
.nav button.on .ic { background:var(--accent); color:#fff; }
.nav .nb { position:absolute; top:0; left:calc(50% + 6px); min-width:18px; height:18px; padding:0 5px; border-radius:9px; background:var(--loss-fill); color:#fff; font-size:11px; font-weight:700; line-height:18px; text-align:center; box-shadow:0 0 0 2px var(--surface); }


/* ── WYBÓR LIGI: herby lig, wybrana z nazwą ── */
.lgc { display:flex; gap:6px; margin:0 calc(-1 * var(--gutter)) 12px; padding:2px var(--gutter); overflow-x:auto; scrollbar-width:none; }
.lgc::-webkit-scrollbar { display:none; }
.lgc button { position:relative; flex:0 0 auto; display:flex; align-items:center; gap:6px; height:42px; min-width:42px; padding:0; border:none; border-radius:21px; background:var(--surface); color:var(--ink); font-family:inherit; font-size:var(--fs-base); font-weight:650; cursor:pointer; }
.lgc .ic { width:42px; height:42px; border-radius:50%; display:flex; align-items:center; justify-content:center; background:#123222; }
.lgc .ic img { width:27px; height:27px; object-fit:contain; }
.lgc .tx { padding:0 15px; }
.lgc button.on { background:var(--ink); color:var(--bg); }
.lgc button.on .t { padding-right:14px; white-space:nowrap; }
.lgc .n { position:absolute; top:-2px; right:-2px; min-width:19px; height:19px; padding:0 5px; border-radius:10px; background:var(--gold); color:var(--on-gold); font-size:11.5px; font-weight:750; line-height:19px; text-align:center; box-shadow:0 0 0 2px var(--bg); }

/* ── NAGŁÓWEK KOLEJKI ── */
.rh { display:flex; align-items:center; gap:10px; min-height:36px; margin:0 var(--inset) 8px; }
.rh > div { flex:1; min-width:0; }
.rh b { white-space:nowrap; font-size:var(--fs-xl); font-weight:720; font-stretch:104%; letter-spacing:-.3px; }
.rh span { margin-left:8px; font-size:var(--fs-md); color:var(--ink-3); white-space:nowrap; }
.news { flex-shrink:0; display:flex; align-items:center; gap:7px; height:36px; padding:0 14px; border:none; border-radius:18px; background:var(--surface); color:var(--ink); font-family:inherit; font-size:var(--fs-md); font-weight:650; cursor:pointer; }
.news .d { width:8px; height:8px; border-radius:50%; background:var(--loss-fill); }
.news-body { margin-bottom:12px; } .news-body > div + div { margin-top:10px; }

/* ── JOKER ── */
.mz .jk-over > .jk-card { width:31px; height:42px; margin-top:-3px; }
.jk-mini { margin:2px 0 14px !important; background:var(--surface) !important; border:none !important; box-shadow:inset 0 0 0 1.5px rgba(var(--gold-rgb),.75) !important; border-radius:var(--r-md) !important; padding:10px 12px !important; }
.jk-mini.burn { box-shadow:none !important; }
.jk-mini .t .k, .jk-mini .chg, .jk-mini .s b, .res-jk { color:var(--gold-ink); }
.jk-mode { top:8px; border-radius:var(--r-md); }
.jk-pick { position:relative; }
.jk-pick.ok > :first-child { outline:none; box-shadow:inset 0 0 0 2px var(--gold); border-radius:18px; }
.jk-pill { top:auto; bottom:8px; right:50%; transform:translateX(50%); }
.jk-pill.here { background:var(--ink); color:var(--bg); border:none; }

/* ── MECZ: lewa połowa boiska, środek, prawa połowa. Dotykasz drużyny, a jej połowa się zazielenia ── */
.dayh { margin:14px var(--inset) 7px; font-size:var(--fs-base); font-weight:650; color:var(--ink-2); }
.dayh:first-letter { text-transform:uppercase; }
.day { border-radius:var(--r-lg); background:var(--surface); overflow:hidden; }
.mrow { position:relative; padding:6px; }
.mrow + .mrow, .jk-pick + .jk-pick > .mrow, .jk-pick + .mrow, .mrow + .jk-pick > .mrow { border-top:1px solid var(--line); }
.mzs { display:grid; grid-template-columns:minmax(0,1fr) 82px minmax(0,1fr); gap:4px; }
.mz { position:relative; display:flex; flex-direction:column; align-items:center; min-width:0; padding:10px 6px 9px; border:none; border-radius:var(--r-md); background:var(--fill); color:var(--ink); font-family:inherit; cursor:pointer; transition:background-color .2s, opacity .2s; }
.mz:active:not(:disabled) { opacity:.75; }
.mz .c { display:flex; align-items:center; justify-content:center; height:32px; }
.mz .c.tm { font-size:var(--fs-lg); font-weight:700; }
.mz .n { max-width:100%; margin-top:5px; font-size:var(--fs-base); font-weight:650; line-height:1.2; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.mz.x .n { font-weight:550; color:var(--ink-2); }
.mz .o { display:flex; align-items:baseline; gap:5px; margin-top:2px; font-size:var(--fs-lg); font-weight:700; line-height:1.25; }
.mz .o small { font-size:var(--fs-sm); font-weight:600; color:var(--ink-3); }
.mz .o .otr { position:static; font-size:9px; align-self:center; }
.mz.sel, .mz.sel .n, .mz.sel .o small { color:#fff; }
.mz.sel .o .otr { color:rgba(255,255,255,.85); }
.mz.sel .tick { position:absolute; top:8px; right:8px; }
.mz:disabled { cursor:default; }
.mzs.lck { margin:0; } .mzs.lck .mz:not(.sel) { opacity:.55; }
.mz .jk-x { font-family:var(--font); font-weight:800; font-size:12.5px; line-height:18px; top:-4px; right:-2px; }
.mrow.jk .mz.sel { box-shadow:inset 0 0 0 2px var(--gold); }
.crew { display:grid; grid-template-columns:minmax(0,1fr) 82px minmax(0,1fr); gap:4px; padding:5px 0 2px; font-size:var(--fs-sm); font-weight:600; color:var(--ink-3); text-align:center; }
.crew i { display:block; height:4px; margin:0 10px 3px; border-radius:2px; background:var(--fill); overflow:hidden; }
.crew i::after { content:""; display:block; height:100%; width:var(--w); border-radius:2px; background:var(--ink-3); }
.crew .top1 { color:var(--ink); } .crew .top1 i::after { background:var(--accent-light); }
.crew.one { display:block; padding:6px 0 3px; font-weight:500; }
.mrow .lck { margin:8px 0 2px; }
.mrow .picks { margin:8px 4px 4px; }
.pcol { background:var(--fill); border:none; }

/* Mecz wyróżnionego klubu: to samo sterowanie na zdjęciu */
.mrow.feat { padding:0; background:#0c1712; }
.feat .ph { position:absolute; inset:0; overflow:hidden; }
.feat .ph > div { position:absolute; inset:0; background-size:cover; background-position:center 30%; transition:filter .4s; }
.feat .ph::after { content:""; position:absolute; inset:0; background:linear-gradient(180deg, rgba(5,14,9,.05) 0%, rgba(5,14,9,.5) 45%, rgba(5,14,9,.9) 100%); }
.feat .in { position:relative; padding:58px 6px 6px; }
.feat .mz { background:rgba(255,255,255,.13); backdrop-filter:blur(14px) saturate(150%); -webkit-backdrop-filter:blur(14px) saturate(150%); }
.feat .mz.sel { background:repeating-linear-gradient(90deg, var(--turf) 0 22px, var(--turf-2) 22px 44px); }
.feat .crew { color:rgba(255,255,255,.75); } .feat .crew i { background:rgba(255,255,255,.18); } .feat .crew i::after { background:rgba(255,255,255,.7); }
.feat .crew .top1 { color:#fff; } .feat .crew .top1 i::after { background:#fff; }
.day > .sp, .day > .jk-pick > .sp { margin:0; border-radius:0 !important; box-shadow:none !important; border:none !important; }
.sp { font-family:var(--font); } .sp-title { font-size:21px; font-weight:740; font-stretch:106%; text-shadow:none; }
.sp .odd { background:rgba(255,255,255,.1); border-color:transparent; }
.sp-save { background:var(--gold); border-radius:var(--r-md); }
.sp-dig .v { font-size:44px; line-height:58px; padding:0; height:60px; }

/* Stare kratki kursów (zakończone mecze, mecz specjalny) */
.odd { border-radius:var(--r-md); background:var(--fill); border:1.5px solid transparent; }
.odd.ok { background:rgba(var(--win-rgb),.12); border-color:transparent; }
.ov { font-size:var(--fs-lg); }
.fin-toggle { border:none; border-radius:var(--r-md); background:var(--surface); color:var(--ink); font-weight:650; padding:14px 16px; }
.fr-pick.l { color:var(--ink-2); }

/* ── TABELA ── */
.tb { border-radius:var(--r-lg); background:var(--surface); overflow:hidden; }
.tbr { width:100%; display:grid; grid-template-columns:30px 38px minmax(0,1fr) auto; align-items:center; gap:10px; min-height:60px; padding:8px 14px 8px 8px; border:none; background:none; color:var(--ink); font-family:inherit; text-align:left; cursor:pointer; position:relative; }
.tbr + .tbr::before { content:""; position:absolute; top:0; left:88px; right:0; border-top:1px solid var(--line); }
.tbr.me { background:rgba(var(--accent-rgb),.13); }
.tbr .p { text-align:center; font-size:var(--fs-lg); font-weight:700; line-height:1.1; color:var(--ink-2); }
.tbr .p small { display:block; margin-top:2px; font-size:10.5px; font-weight:700; }
.tbr .p .up { color:var(--win); } .tbr .p .dn { color:var(--loss); }
.tbr .p.g1 { color:var(--medal-1); } .tbr .p.g2 { color:var(--medal-2); } .tbr .p.g3 { color:var(--medal-3); }
.tbr .n { display:flex; align-items:center; gap:6px; min-width:0; font-size:var(--fs-base); font-weight:680; }
.tbr .n > span:first-child { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.tbr .n .long { font-stretch:82%; letter-spacing:-.1px; }
.tbr .n .ty { flex-shrink:0; padding:1px 7px; border-radius:7px; background:var(--accent); color:#fff; font-size:11.5px; font-weight:700; }
.tbr .d { margin-top:1px; font-size:var(--fs-sm); color:var(--ink-3); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.tbr .d em { font-style:normal; font-weight:650; color:var(--gold-ink); }
.tbr .v { text-align:right; font-size:var(--fs-lg); font-weight:720; white-space:nowrap; }
.tbr .v small { display:block; margin-top:1px; font-size:var(--fs-sm); font-weight:620; }
.tbr .v .plus { color:var(--win); } .tbr .v .minus { color:var(--loss); }
.tb-foot { margin:10px var(--inset) 0; font-size:var(--fs-sm); line-height:1.5; color:var(--ink-3); }

/* ── KUPONY ── */
.czh { position:relative; overflow:hidden; margin-bottom:12px; padding:15px 16px 14px; border-radius:var(--r-lg); }
.czh .t { font-size:var(--fs-md); font-weight:550; color:rgba(255,255,255,.88); }
.czh .c { margin:2px 0 12px; font-size:23px; line-height:1.15; font-weight:740; font-stretch:104%; letter-spacing:-.6px; }
.czh .m { height:7px; border-radius:4px; background:rgba(255,255,255,.26); overflow:hidden; }
.czh .m > div { height:100%; border-radius:4px; background:#fff; transition:width .3s; }
.czh .r { display:flex; align-items:center; gap:8px; margin-top:9px; font-size:var(--fs-md); color:rgba(255,255,255,.88); }
.czh .r b { color:#fff; } .czh .r .sp1 { flex:1; }
.czh .cz-stack > * { box-shadow:0 0 0 2px var(--turf); background:#fff !important; }
.czr { display:grid; grid-template-columns:minmax(0,1fr) 172px; align-items:center; gap:8px; padding:10px 8px 10px 14px; }
.czr + .czr { border-top:1px solid var(--line); }
.czr .w { font-size:var(--fs-sm); color:var(--ink-3); margin-bottom:4px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.czr .tt { display:flex; align-items:center; gap:7px; min-width:0; font-size:14.5px; font-weight:640; line-height:22px; }
.czr .tt span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.cz-os { display:grid; grid-template-columns:repeat(3,1fr); gap:4px; }
.cz-o { height:48px; padding:0; border:none; border-radius:12px; background:var(--fill); color:var(--ink); font-family:inherit; font-size:var(--fs-base); font-weight:680; cursor:pointer; }
.cz-o small { display:block; font-size:11.5px; font-weight:600; line-height:1.2; color:var(--ink-3); }
.cz-o.sel small { color:rgba(255,255,255,.85); }
.cz-pool { background:var(--surface); }
.cz-pool-v { color:var(--gold-ink); }
.cz-ps, .cz-pay, .cz-tot { border:none; }
.cz-status { border:none !important; }

/* ── TABLICA ── */
.hm-new { background:var(--surface); border:none; padding:10px 14px; }
.hm-new.on { box-shadow:inset 0 0 0 1.5px var(--accent-light); }
.hm-new .pub { border-radius:var(--r-pill); font-weight:700; padding:9px 16px; }
.hm-post { background:var(--surface); border:none; box-shadow:none; margin-bottom:12px; }
.hm-post.pin { background:var(--surface); box-shadow:inset 0 0 0 1.5px rgba(var(--gold-rgb),.75); }
.hm-ph .pin { color:var(--gold-ink); font-weight:650; font-size:var(--fs-sm); }
.hm-ph .badge, .hm-share .badge { font-weight:700; background:var(--fill); color:var(--ink-2); }
.hm-xp { background:none; border:1px solid var(--line); }
.hm-link { border:none; background:var(--fill); }
.hm-xp .xm { border:none; }
.hm-cpanel { background:var(--fill) !important; border-top:none !important; }
.hm-cpanel.bare { background:none !important; padding-top:0 !important; padding-bottom:10px !important; }
.hm-cbtn { display:inline-flex; align-items:center; height:36px; padding:0 14px; border:none; border-radius:18px; background:var(--fill); color:var(--ink-2); font-family:inherit; font-size:var(--fs-md); font-weight:650; cursor:pointer; }
.hm-chead .cap { font-size:var(--fs-md) !important; font-weight:650 !important; color:var(--ink-2) !important; }

/* ── CZAT ── */
.app.chat-mode { padding-bottom:calc(60px + env(safe-area-inset-bottom)); }
.app.chat-mode .ct { padding-top:0; }
.chat-head { display:flex; align-items:center; gap:7px; max-width:100%; min-width:0; height:36px; padding:0 4px; border:none; background:none; color:var(--ink); font-family:inherit; cursor:pointer; }
.ch-stack { display:flex; flex-shrink:0; }
.ch-av, .ch-more { position:relative; border-radius:50%; box-shadow:0 0 0 2px var(--bg); background:var(--bg); }
.ch-av + .ch-av, .ch-av + .ch-more { margin-left:-7px; }
.ch-more { width:24px; height:24px; display:flex; align-items:center; justify-content:center; background:var(--surface); font-size:11.5px; font-weight:650; }
.ch-sub { display:block; min-width:0; font-size:var(--fs-md); font-weight:600; color:var(--ink-2); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ch-sub i { display:inline-block; width:8px; height:8px; margin-right:6px; border-radius:50%; background:var(--win); }
.chat-head.quiet .ch-sub { color:var(--ink-3); } .chat-head.quiet .ch-sub i { background:var(--ink-3); }
.ch-chev { display:none; }
.cb { padding:9px 14px; } .cb.theirs { background:var(--surface); } .cb.mine { background:var(--accent); font-weight:500; }
.cb.mine .lnk-in { color:#fff; }
.cin { background:var(--surface); border:none; border-radius:var(--r-pill); min-height:44px; }
.csend { width:44px; height:44px; }
.chat-bar { border-top:none; padding:6px 0 10px; }
.hm-cm .bb { background:var(--surface) !important; }
.hm-cform .cin { background:var(--surface); }

/* ── TY: profil i ustawienia ── */
.pf { display:flex; align-items:center; gap:14px; margin:4px var(--inset) 16px; }
.pf b { display:block; font-size:var(--fs-xl); font-weight:720; }
.pf span { font-size:var(--fs-md); color:var(--ink-3); }
.more-menu { border:none; margin-bottom:12px; }
.more-menu button { padding:15px 16px; min-height:52px; border-top-color:var(--line); font-size:var(--fs-base); font-weight:620; }
.more-menu button.wr-menu { background:none; } .more-menu button.wr-menu span { color:var(--ink-3); font-weight:500; }
.sg { display:grid; grid-auto-flow:column; grid-auto-columns:1fr; gap:3px; padding:3px; border-radius:12px; background:var(--fill); }
.sg button { height:36px; text-align:center; border:none; border-radius:9px; background:none; color:var(--ink-2); font-family:inherit; font-size:var(--fs-md); font-weight:650; cursor:pointer; }
.sg button.on { background:var(--ink); color:var(--bg); }
.look-row { display:flex; align-items:center; gap:12px; padding:9px 10px 9px 16px; border-top:1px solid var(--line); font-size:var(--fs-base); font-weight:620; }
.look-row .sg { flex:0 0 190px; margin-left:auto; }

/* ── POZOSTAŁE ── */
.pcol h4 { color:var(--ink-2); } .pcol.win h4 { color:var(--win); }
.pwho span { font-stretch:80%; letter-spacing:0; }
.lck { color:var(--ink-2); }
.jk .mz.sel .tick { display:none; }
.sp-pts { text-wrap:balance; }
.st-card .sh { margin:0 0 10px; padding:0; }
.ol-grp { background:var(--fill); } .ol-grp.off .con-av { opacity:.6; }
.cap, .rs-sec, .fr-r { font-weight:650; }
.st-card, .st-tile, .cheat, .qa, .nick-card, .sync-card, .fr-round, .cz-card, .lbc, .rc { border:none; }
.st-pct { color:var(--accent-light); font-size:50px; font-weight:760; font-stretch:106%; letter-spacing:-2px; }
.st-chip { height:38px; padding:0 14px; border:none; background:var(--surface); color:var(--ink-2); border-radius:19px; font-size:var(--fs-md); font-weight:650; }
.st-chip.on { background:var(--ink); color:var(--bg); }
.st-rec .val, .rs-val { font-size:var(--fs-lg); } .st-rec .val { color:var(--gold-ink); }
.mbox, .sheet { border:none; border-radius:26px 26px 0 0; }
.mo, .sheet-bg { background:rgba(4,12,8,.6); backdrop-filter:blur(6px); -webkit-backdrop-filter:blur(6px); }
.mprim, .msec, .lg-cta { border-radius:var(--r-md); min-height:50px; }
.msec { border:none; background:var(--fill); color:var(--ink); font-weight:650; }
.toast { bottom:calc(80px + env(safe-area-inset-bottom)); border:none; background:var(--ink); color:var(--bg); font-size:var(--fs-md); font-weight:650; padding:12px 18px; box-shadow:var(--shadow); max-width:calc(100vw - 32px); overflow:hidden; text-overflow:ellipsis; }
.rs, .dz-card, .poll { background:var(--surface); border:none; }
.rs-val { color:var(--ink); } .poll-tag, .poll-head { background:none; border:none; } .poll-tag { padding:0; font-size:var(--fs-md); }
.boot-logo { display:none; } .boot-label { color:var(--ink-2); font-weight:600; }
.lg-h1 { font-weight:780; font-stretch:106%; letter-spacing:-1.4px; }
.lg-screen { background:#0A1410; }
.lg-brand { font-family:var(--font); font-weight:800; font-stretch:112%; letter-spacing:-.2px; } .lg-brand span { color:inherit; }
.lg-card { border:none; }
.lg-cta { background:var(--accent); color:#fff; }
@media (max-width:345px) { .top { gap:7px; } .top h1 { font-size:22px; } .top .brand h1 { font-size:18px; font-stretch:100%; } .top .on { white-space:nowrap; font-size:var(--fs-sm); gap:5px; } .rh > div span { display:none; } .look-row { padding-left:14px; gap:8px; } .look-row .sg { flex-basis:auto; } .sg button { padding:0 8px; font-size:var(--fs-sm); } .cz-ps { min-width:0; } .czr { grid-template-columns:minmax(0,1fr) 150px; } .mzs, .crew { grid-template-columns:minmax(0,1fr) 72px minmax(0,1fr); } }
@media (prefers-reduced-motion:reduce) { .mz, .nav .ic { transition:none; } }
/* ════════ STADION: strzał, menu z piłką, mecze w barwach klubów, jedenastka ════════ */
@property --s { syntax:'<percentage>'; inherits:true; initial-value:50%; }

/* ── SCENA ── */
.stg { position:relative; overflow:hidden; background:linear-gradient(180deg, #0a1a1c 0 33%, #17663a 45%, #1f8a48); color:#fff; font-family:var(--font); user-select:none; -webkit-user-select:none; }
.stg.home { width:100%; aspect-ratio:360/490; }
.stg.full { position:fixed; inset:0; z-index:80; max-width:480px; margin:0 auto; animation:stgIn .35s ease both; }
@keyframes stgIn { from { opacity:0; transform:scale(1.04); } }
.stg canvas { position:absolute; inset:0; width:100%; height:100%; display:block; }
.stg-x { position:absolute; z-index:4; top:calc(12px + env(safe-area-inset-top)); right:12px; width:44px; height:44px; border:none; border-radius:50%; background:rgba(4,14,10,.5); color:#fff; font-size:17px; cursor:pointer; }
.stg-info { position:absolute; left:44px; right:44px; z-index:2; text-align:center; pointer-events:none; animation:drop .4s cubic-bezier(.2,.9,.3,1.2) both; text-shadow:0 1px 10px rgba(0,0,0,.65); }
.stg-info b { display:block; font-size:25px; line-height:1.1; font-weight:800; font-stretch:112%; letter-spacing:-.6px; white-space:nowrap; }
.stg-info span { display:block; margin-top:2px; font-size:14px; font-weight:600; color:rgba(255,255,255,.86); }
@keyframes drop { from { opacity:0; transform:translateY(-14px); } }
.stg-goal { position:absolute; z-index:2; display:grid; grid-template-columns:repeat(3,1fr); }
.stg-goal button { position:relative; min-width:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2px; padding:0 2px 16px; border:none; background:none; color:#fff; font-family:inherit; cursor:pointer; text-shadow:0 1px 8px rgba(0,0,0,.85), 0 0 2px rgba(0,0,0,.5); animation:hang .5s cubic-bezier(.2,.9,.3,1.25) both; transition:opacity .3s; }
.stg-goal .draw { animation-delay:.06s; } .stg-goal .away { animation-delay:.12s; }
@keyframes hang { from { opacity:0; transform:translateY(-46px) scale(.8); } }
.stg-goal .cr { filter:drop-shadow(0 4px 10px rgba(0,0,0,.6)); height:48px; display:flex; align-items:center; }
.stg-goal .x { height:48px; font-size:40px; line-height:48px; font-weight:850; font-stretch:115%; }
.stg-goal .n { max-width:100%; margin-top:3px; font-size:15px; line-height:1.15; font-weight:720; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.stg-goal .o { font-size:21px; line-height:1.1; font-weight:800; font-stretch:106%; letter-spacing:-.4px; }
.stg-goal .dim { opacity:.5; }
.stg-goal .aim > *, .stg-goal .on > * { transform:scale(1.07); }
.stg-goal button > * { transition:transform .2s; }
.stg-goal .hit > * { animation:hitP .5s cubic-bezier(.2,1.6,.4,1); }
@keyframes hitP { 25% { transform:scale(1.34); } }
.stg-ball { position:absolute; z-index:3; border-radius:50%; touch-action:none; cursor:grab; }
/* Miejsce i punkty namalowane na murawie, w perspektywie */
.stg-paint { position:absolute; left:0; right:0; z-index:1; display:flex; justify-content:space-between; padding:0 12px; perspective:300px; pointer-events:none; color:rgba(255,255,255,.8); }
.stg-paint > div { width:35%; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; transform-origin:50% 100%; transform:rotateX(52deg); }
.stg-paint b { font-size:74px; line-height:.92; font-weight:850; font-stretch:92%; letter-spacing:-3px; }
.stg-paint > div + div b { font-stretch:78%; }
.stg-paint span { font-size:21px; font-weight:800; }
.stg-msg { position:absolute; left:20px; right:20px; bottom:calc(86px + env(safe-area-inset-bottom)); z-index:2; text-align:center; font-size:16px; font-weight:680; text-shadow:0 1px 8px rgba(0,0,0,.7); }
.stg-bar { position:absolute; left:6px; right:6px; bottom:24px; z-index:4; display:flex; align-items:center; }
.stg.full .stg-bar { bottom:calc(22px + env(safe-area-inset-bottom)); }
.stg-bar > button { width:48px; height:44px; border:none; background:none; color:#fff; cursor:pointer; filter:drop-shadow(0 1px 4px rgba(0,0,0,.6)); } .stg-bar > button:disabled { visibility:hidden; }
.stg-bar .mid { flex:1; min-width:0; text-align:center; font-size:14.5px; font-weight:700; text-shadow:0 1px 6px rgba(0,0,0,.75); }
.stg-bar small { display:block; margin-top:6px; font-size:13px; font-weight:650; color:#fff; } .stg-bar small button { border:none; background:none; color:#fff; font:inherit; text-decoration:underline; text-underline-offset:3px; cursor:pointer; padding:4px; margin:-4px; }
.segs { display:flex; gap:4px; } .segs i { flex:1; height:5px; border-radius:3px; background:rgba(255,255,255,.3); box-shadow:0 1px 3px rgba(0,0,0,.35); transition:background .3s; } .segs i.now { outline:2px solid #fff; outline-offset:1px; }
.sg-conf { position:absolute; inset:0; z-index:5; pointer-events:none; overflow:hidden; } .sg-conf i { position:absolute; top:-14px; height:12px; border-radius:2px; animation:conf 2s cubic-bezier(.3,.2,.6,1) both; }
@keyframes conf { to { transform:translateY(620px) rotate(var(--r)) rotateX(720deg); opacity:.2; } }

/* Wejście: gasną ciemności, zapalają się jupitery, kamera zjeżdża za piłkę */
.stg-title { position:absolute; left:0; right:0; top:17%; z-index:6; text-align:center; font-size:58px; line-height:.92; font-weight:880; font-stretch:122%; letter-spacing:-2.6px; color:#fff; text-shadow:0 0 40px rgba(170,230,255,.55); pointer-events:none; animation:ttl 2.5s ease both; }
@keyframes ttl { 0%, 9% { opacity:0; transform:scale(1.12); } 13% { opacity:1; } 15% { opacity:.25; } 19% { opacity:1; transform:scale(1); } 66% { opacity:1; transform:scale(.98); } 100% { opacity:0; transform:scale(.8) translateY(-60px); } }
.stg.enter .stg-info { animation-delay:2.1s; } .stg.enter .stg-goal button { animation-delay:2.05s; } .stg.enter .stg-goal .draw { animation-delay:2.17s; } .stg.enter .stg-goal .away { animation-delay:2.29s; }
.stg.enter .stg-paint, .stg.enter .stg-bar { animation:fadeIn .6s 2.5s both; }
@keyframes fadeIn { from { opacity:0; } }
.app.enter .top.over { animation:fadeIn .5s 2.1s both; }
.app.enter .sheet-up { animation:rise .7s 1.9s cubic-bezier(.2,.8,.2,1) both; }
.app.enter .nav { animation:navUp .7s 2s cubic-bezier(.2,.9,.2,1) both; }
@keyframes rise { from { transform:translateY(240px); } } @keyframes navUp { from { transform:translate(-50%,140px); } }

/* ── START: belka na scenie, wpisy na arkuszu, który na nią nachodzi ── */
.app { position:relative; padding-bottom:calc(104px + env(safe-area-inset-bottom)); }
.top.over { position:absolute; left:0; right:0; top:0; z-index:5; }
.top.over .brand h1 { font-size:20px; font-stretch:114%; text-shadow:0 1px 10px rgba(0,0,0,.6); } .top.over .on { color:#fff; text-shadow:0 1px 6px rgba(0,0,0,.6); }
.top h1 { font-stretch:114%; font-weight:820; font-size:28px; }
.sheet-up { position:relative; z-index:3; margin-top:-20px; padding-top:12px; border-radius:26px 26px 0 0; background:var(--bg); }

/* ── MENU: szklana belka, na środku prawdziwa piłka ── */
.nav { bottom:calc(10px + env(safe-area-inset-bottom)); width:calc(100% - 20px); max-width:440px; padding:7px 6px 6px; border:none; border-radius:32px; background:rgba(12,27,20,.9); backdrop-filter:blur(22px) saturate(160%); -webkit-backdrop-filter:blur(22px) saturate(160%); box-shadow:0 12px 34px rgba(0,0,0,.4), inset 0 0 0 1px rgba(255,255,255,.09); }
.nav button { color:rgba(255,255,255,.68); font-size:11.5px; } .nav button.on { color:#fff; }
.nav .ic { height:28px; } .nav button.on .ic { background:none; color:#63D397; }
.nav .nb { box-shadow:0 0 0 2px #0f2119; }
.nav .ball { justify-content:flex-end; color:#fff; font-weight:700; }
.nav .ball .ic, .nav .ball.on .ic { position:absolute; left:50%; top:-30px; width:62px; height:62px; margin-left:-31px; border-radius:50%; background:url("${BALL}") center/100% no-repeat; box-shadow:0 0 0 5px rgba(12,27,20,.9), 0 8px 18px rgba(0,0,0,.45); transition:transform .5s cubic-bezier(.2,.8,.2,1); }
.nav .ball:active .ic { transform:scale(.92); } .nav .ball.on .ic { transform:rotate(72deg); box-shadow:0 0 0 4px #1E9457, 0 8px 22px rgba(30,148,87,.55); }
.nav .ball .nb { top:-34px; left:calc(50% + 14px); min-width:22px; height:22px; line-height:22px; border-radius:11px; font-size:12.5px; }
.toast { bottom:calc(112px + env(safe-area-inset-bottom)); }
.app.chat-mode { padding-bottom:calc(92px + env(safe-area-inset-bottom)); }

/* ── MECZE: karta w barwach obu klubów. Wybrana drużyna zalewa kartę swoim kolorem ── */
.acts { display:flex; gap:10px; margin:2px 0 12px; } .acts:empty { display:none; }
.go-shoot { flex:1; min-width:0; display:flex; align-items:center; gap:12px; height:58px; padding:0 14px 0 7px; border:none; border-radius:29px; background:repeating-linear-gradient(90deg, #17914F 0 26px, #1FA45C 26px 52px); color:#fff; font-family:inherit; font-size:17px; text-align:left; cursor:pointer; }
.go-shoot .bl { flex-shrink:0; width:46px; height:46px; background:url("${BALL}") center/100% no-repeat; filter:drop-shadow(0 4px 6px rgba(0,0,0,.35)); transition:transform .5s; } .go-shoot:active .bl { transform:rotate(120deg); } .go-shoot b { min-width:0; font-size:18px; line-height:1.15; font-weight:800; font-stretch:106%; } .go-shoot small { display:block; font-size:12.5px; font-weight:600; font-stretch:100%; white-space:nowrap; opacity:.92; }
.jk-tile { position:relative; flex:0 0 auto; height:58px; padding:0 18px 0 70px; border:none; border-radius:20px; background:linear-gradient(180deg, #FFD766, #F0AE18); color:#2a1a00; font-family:inherit; font-size:16px; font-weight:780; cursor:pointer; }
.acts .jk-tile:only-child { flex:1; text-align:left; }
.jk-tile .jk-card.lg { position:absolute; left:10px; top:50%; width:50px; height:70px; margin-top:-35px; border-radius:7px; transform:rotate(-9deg); } .jk-tile .jk-card i { background:#2a1a00; color:#FFD766; font-family:var(--font); font-size:13px; font-weight:800; line-height:18px; padding:0 6px; } .jk-tile:disabled { filter:saturate(.35); opacity:.75; }
.jk-mode small { display:block; font-size:12.5px; font-weight:600; opacity:.8; }
.day.duels { background:none; border-radius:0; overflow:visible; display:grid; gap:10px; }
.mrow, .mrow + .mrow { padding:0; border:none !important; border-radius:24px; background:var(--surface); overflow:hidden; }
.duel { --s:50%; position:relative; overflow:hidden; border-radius:24px; isolation:isolate; transition:--s .55s cubic-bezier(.3,1.25,.4,1); }
.duel.p-home { --s:118%; } .duel.p-away { --s:-18%; }
.duel .cl { position:absolute; inset:0; z-index:-1; background:linear-gradient(180deg, rgba(255,255,255,.14), rgba(255,255,255,0) 45%, rgba(0,0,0,.2)), linear-gradient(104deg, var(--h) calc(var(--s) - .2%), var(--a) calc(var(--s) + .2%)); }
.duel.p-draw .cl { background:linear-gradient(180deg, rgba(0,0,0,.05), rgba(0,0,0,.42)), linear-gradient(104deg, var(--h) 49.8%, var(--a) 50.2%); }
.duel .mzs { grid-template-columns:minmax(0,1fr) 74px minmax(0,1fr); gap:0; align-items:stretch; }
.duel .mz { backdrop-filter:none !important; -webkit-backdrop-filter:none !important; padding:14px 6px 13px; border-radius:0; background:none !important; box-shadow:none !important; transition:opacity .3s; }
.duel .mz .c { height:42px; filter:drop-shadow(0 3px 7px rgba(0,0,0,.3)); }
.duel .mz .n { margin-top:7px; font-size:17px; font-weight:760; letter-spacing:-.2px; }
.duel .mz .n.lg { font-stretch:80%; }
.duel .mz .o { margin-top:1px; font-size:22px; font-weight:820; font-stretch:106%; letter-spacing:-.5px; line-height:1.15; }
.duel .mz .o small { display:none; }
.duel .h, .duel .h .n, .duel.p-home .mz, .duel.p-home .mz .n { color:var(--hi); } .duel .a, .duel .a .n { color:var(--ai); } .duel.p-away .h, .duel.p-away .h .n { color:var(--ai); } .duel.p-home .a, .duel.p-home .a .n { color:var(--hi); }
.duel .x { margin:9px 0; padding:0 2px; border-radius:18px !important; background:rgba(6,16,11,.86) !important; justify-content:center; }
.duel .mz.x, .duel .mz.x .n { color:#fff !important; } .duel .mz.x .c { height:auto; filter:none; font-size:17px; font-weight:780; } .duel .mz.x .n { margin-top:7px; font-size:12.5px; font-weight:600; opacity:.75; } .duel .mz.x .o { font-size:18px; }
.duel .mz.x.sel { background:#fff !important; } .duel .mz.x.sel, .duel .mz.x.sel .n { color:#0C1B13 !important; opacity:1; }
.duel[class*=" p-"] .mz:not(.sel):not(.x) { opacity:.62; }
.duel.p-home .h .c, .duel.p-away .a .c { transform:scale(1.12); } .duel .mz .c { transition:transform .4s cubic-bezier(.2,1.5,.4,1); }
.duel .mz.sel .tick { top:12px; right:12px; } .duel .h.sel .tick { right:auto; left:14px; } .duel .x.sel .tick { top:7px; right:7px; }
.mzs.lck .mz:not(.sel) { opacity:.5; }
.duel.feat .ph { position:absolute; inset:0; z-index:-2; } .duel.feat .ph > div { position:absolute; inset:0; background-size:cover; background-position:center 28%; }
.duel.feat .mzs { padding-top:72px; } .duel.feat .cl { -webkit-mask:linear-gradient(180deg, transparent 12px, #000 104px); mask:linear-gradient(180deg, transparent 12px, #000 104px); }
.duel .mz .otr { color:inherit !important; opacity:.8; }
.jk-mini .t { font-stretch:86%; letter-spacing:0; }
.mrow.jk .duel { box-shadow:none; } .mrow.jk { box-shadow:0 0 0 2.5px var(--gold); } .mrow.jk .mz.sel { box-shadow:none !important; }
.duel .mz .jk-over > .jk-card { width:42px; height:57px; margin-top:0; border-radius:6px; } .duel .mz .jk-x { top:10px; right:12px; } .duel .h .jk-x { right:auto; left:12px; }
.jk-pick.ok > :first-child { border-radius:24px; box-shadow:0 0 0 2.5px var(--gold); } .jk-pick .jk-pill { bottom:-9px; }
.crewb { display:flex; align-items:center; gap:9px; padding:8px 14px 9px; font-size:12.5px; font-weight:680; color:var(--ink-2); }
.crewb i { flex:1; display:flex; gap:2px; height:6px; border-radius:3px; overflow:hidden; } .crewb u { display:block; background:var(--ink-3); } .crewb span { min-width:32px; } .crewb span:last-child { text-align:right; }
.mrow .crew.one { padding:7px 0 8px; } .mrow .picks { margin:2px 10px 10px; } .mrow .pmissing { margin:0 14px 10px; }
.day > .sp, .day > .jk-pick > .sp { border-radius:24px !important; }

/* ── TABELA: jedenastka na boisku ── */
.xi { position:relative; aspect-ratio:360/435; margin:0 calc(-1 * var(--gutter)); overflow:hidden; background:#0d3a20; }
.xi canvas { position:absolute; inset:0; width:100%; height:100%; }
.xi::after { content:""; position:absolute; inset:auto 0 0; height:60px; background:linear-gradient(180deg, transparent, var(--bg0,rgba(0,0,0,.35))); pointer-events:none; }
.xi button { position:absolute; z-index:1; transform:translate(-50%,-100%); display:flex; flex-direction:column; align-items:center; width:92px; padding:0; border:none; background:none; color:#fff; font-family:inherit; cursor:pointer; animation:spawn .5s cubic-bezier(.2,1.3,.4,1) both; }
@keyframes spawn { from { opacity:0; transform:translate(-50%,-150%); } }
.xi .av { position:relative; border-radius:50%; background:#fff; box-shadow:0 0 0 2px #fff, 0 12px 10px -6px rgba(0,0,0,.6); line-height:0; } .xi .av > :first-child { background:#fff !important; border:none !important; }
.xi .av i { position:absolute; left:-7px; top:-5px; min-width:20px; height:20px; padding:0 4px; border-radius:10px; background:#0C1B13; color:#fff; font-style:normal; font-size:12px; font-weight:780; line-height:20px; text-align:center; }
.xi .r0 .av { box-shadow:0 0 0 4px #F6C445, 0 16px 14px -8px rgba(0,0,0,.65); } .xi .r0 .av i { background:#F6C445; color:#2a1a00; left:-6px; top:-4px; min-width:24px; height:24px; line-height:24px; border-radius:12px; font-size:14px; }
.xi .me .av { box-shadow:0 0 0 3px #63D397, 0 12px 10px -6px rgba(0,0,0,.6); }
.xi .nm { max-width:100%; margin-top:5px; font-size:13px; line-height:1.15; font-weight:720; font-stretch:84%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; text-shadow:0 1px 5px rgba(0,0,0,.9), 0 0 2px rgba(0,0,0,.6); } .xi .r0 { width:150px; } .xi .r2 { width:113px; } .xi .r0 .nm { font-size:18px; font-weight:800; font-stretch:100%; } .xi .r3, .xi .r4 { width:84px; } .xi .r3 .nm, .xi .r4 .nm { font-size:12px; margin-top:4px; }
.xi button:not(.r0) .nm.long { font-size:11.5px; font-stretch:75%; letter-spacing:-.35px; }
.xi .pt { font-size:12.5px; font-weight:650; text-shadow:0 1px 5px rgba(0,0,0,.9); } .xi .r0 .pt { font-size:15px; font-weight:750; }
.xi-note { margin:12px var(--inset) 12px; font-size:14px; line-height:1.45; color:var(--ink-2); } .xi-note b { font-weight:720; color:var(--ink); }

/* ── LOGOWANIE na tle stadionu ── */
.lg-bg canvas { position:absolute; left:50%; top:0; width:100%; max-width:560px; height:100%; transform:translateX(-50%); }
.lg-bg::after { background:linear-gradient(180deg, rgba(5,14,10,.1) 0%, rgba(5,14,10,.12) 34%, rgba(5,14,10,.72) 62%, rgba(5,14,10,.92) 100%); }
.lg-h1 { font-stretch:114%; font-weight:850; font-size:40px; }

/* ── KUPON: bilet z perforacją ── */
.czh { padding-bottom:16px; border-radius:24px; -webkit-mask:radial-gradient(circle 10px at 0 62%, transparent 98%, #000) left/51% 100% no-repeat, radial-gradient(circle 10px at 100% 62%, transparent 98%, #000) right/51% 100% no-repeat; mask:radial-gradient(circle 10px at 0 62%, transparent 98%, #000) left/51% 100% no-repeat, radial-gradient(circle 10px at 100% 62%, transparent 98%, #000) right/51% 100% no-repeat; }
.czh .c { font-size:27px; font-stretch:104%; font-weight:820; letter-spacing:-1px; margin-bottom:18px; white-space:nowrap; }
.czh .m { margin-top:4px; }
@media (max-width:345px) { .jk-tile { padding:0 12px 0 64px; font-size:15px; } .go-shoot { gap:8px; padding-right:8px; } .go-shoot small { font-size:12px; font-stretch:88%; } }
@media (prefers-reduced-motion:reduce) { .stg *, .app.enter *, .xi button, .duel { animation:none !important; transition:none !important; } .stg-title { display:none; } }
`;
