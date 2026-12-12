# Code complet — Site Moyenne 2ème Prépa Académie Navale

Copie chaque bloc dans le fichier du même nom (Ctrl+A puis Ctrl+V puis Ctrl+S).
Les icônes (dossier `icons/`) sont des images : prends-les depuis le zip.

## 1. `index.html`

```html
<!DOCTYPE html>
<html lang="fr" dir="ltr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0b1f3a">
<title>Calcul Moyenne — 2ème Prépa Académie Navale</title>
<link rel="manifest" href="manifest.json">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Moyenne Navale">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="stylesheet" href="style.css">
</head>
<body>

<header>
  <div class="wrap">
    <div class="logo" aria-hidden="true">
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#e0b04a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><line x1="12" y1="7.5" x2="12" y2="21"/><line x1="8" y1="11" x2="16" y2="11"/><path d="M4 14c0 4 3.6 7 8 7s8-3 8-7"/><path d="M4 14l-1.5 1.5M4 14l1.8 1"/><path d="M20 14l1.5 1.5M20 14l-1.8 1"/></svg>
    </div>
    <div class="titles">
      <h1 data-i="title"></h1>
      <p data-i="subtitle"></p>
    </div>
    <div class="hdr-actions">
      <button class="theme-btn" id="theme-btn" aria-label="Mode sombre">🌙</button>
      <div class="lang" role="group" aria-label="Langue">
        <button data-lang="fr">FR</button>
        <button data-lang="ar">ع</button>
      </div>
    </div>
  </div>
  <svg class="waves" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
    <path fill="rgba(255,255,255,.08)" d="M0,40 C240,80 480,0 720,30 C960,60 1200,10 1440,40 L1440,80 L0,80 Z"/>
    <path class="wave-bg" d="M0,55 C260,85 520,25 760,50 C1000,75 1220,35 1440,55 L1440,80 L0,80 Z"/>
  </svg>
</header>

<nav class="tabs">
  <div class="tabbar">
    <button data-tab="s1"><span data-i="s1"></span><small id="tab-s1">—</small></button>
    <button data-tab="s2"><span data-i="s2"></span><small id="tab-s2">—</small></button>
    <button data-tab="res"><span data-i="result"></span><small id="tab-res">—</small></button>
  </div>
</nav>

<main>
  <section class="section" id="sec-s1"></section>
  <section class="section" id="sec-s2"></section>
  <section class="section" id="sec-res"></section>
  <footer data-i="footer"></footer>
</main>

<div class="dock">
  <div class="wrap">
    <div class="it"><div class="l" data-i="s1"></div><div class="v" id="d-s1">—</div></div>
    <div class="it"><div class="l" data-i="s2"></div><div class="v" id="d-s2">—</div></div>
    <div class="it main"><div class="l" data-i="general"></div><div class="v" id="d-g">—</div><div class="st" id="d-status"></div></div>
  </div>
</div>

<!-- Relevé de notes : caché à l'écran, utilisé pour le PDF (impression) -->
<div id="releve"></div>

<script src="data.js"></script>
<script src="messages.js"></script>
<script src="script.js"></script>
</body>
</html>
```

## 2. `style.css`

```css
/* =========================================
   style.css — Design du site (couleurs, tailles, mise en page)
   ========================================= */

/* ---------- Couleurs : mode clair ---------- */
:root{
  --navy:#0b1f3a; --navy2:#13325c; --sea:#1d5fa8; --gold:#e0b04a; --gold2:#f4d58d;
  --bg:#eef3f9; --card:#ffffff; --text:#14213d; --muted:#6b7a90; --line:#dde5f0;
  --heading:#13325c; --soft:#f4f7fc; --input:#fafcff; --chip:#eef3fb;
  --okbg:#e6f6ef; --warnbg:#fdf3e2; --badbg:#fbe9e9;
  --exambg:#fffbf0; --examline:#e9d6a6; --ghostbg:#ffffff; --ghostline:#f1cccc;
  --tabon:#0b1f3a; --shadow:rgba(11,31,58,.12);
  --ok:#1f9d6b; --warn:#e09b2d; --bad:#d64545; --radius:16px;
}
/* ---------- Couleurs : mode sombre ---------- */
body.dark{
  --bg:#0a1424; --card:#12213a; --text:#e6edf7; --muted:#93a3ba; --line:#22385a;
  --heading:#9cc3f0; --soft:#172a47; --input:#0f1c31; --chip:#1a3050;
  --okbg:rgba(31,157,107,.18); --warnbg:rgba(224,155,45,.18); --badbg:rgba(214,69,69,.18);
  --exambg:#1d2132; --examline:#6b5a2e; --ghostbg:transparent; --ghostline:#6a3333;
  --tabon:#1d5fa8; --shadow:rgba(0,0,0,.35);
  --ok:#3cc48e; --warn:#f0b04a; --bad:#ff7070;
}

*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%}
body{font-family:"Segoe UI",system-ui,-apple-system,Roboto,"Noto Sans Arabic",Tahoma,sans-serif;background:var(--bg);color:var(--text);min-height:100vh;padding-bottom:110px;transition:background .3s,color .3s}
[dir=rtl] body{font-family:"Noto Sans Arabic","Segoe UI",Tahoma,system-ui,sans-serif}

/* ---------- Header ---------- */
header{background:linear-gradient(135deg,var(--navy) 0%,var(--navy2) 60%,var(--sea) 100%);color:#fff;position:relative;overflow:hidden;padding:22px 18px 54px}
header .wrap{max-width:980px;margin:0 auto;display:flex;align-items:center;gap:14px}
.logo{width:54px;height:54px;flex:none;border-radius:50%;background:rgba(255,255,255,.08);border:2px solid var(--gold);display:grid;place-items:center}
.titles{flex:1;min-width:0}
.titles h1{font-size:clamp(1.15rem,3.6vw,1.6rem);font-weight:800;letter-spacing:.2px}
.titles p{opacity:.85;font-size:.92rem;margin-top:3px}
.hdr-actions{display:flex;align-items:center;gap:8px;flex:none}
.lang{display:flex;background:rgba(255,255,255,.12);border-radius:999px;padding:3px}
.lang button{border:0;background:transparent;color:#fff;font-weight:700;padding:7px 12px;border-radius:999px;cursor:pointer;font-size:.85rem}
.lang button.on{background:var(--gold);color:var(--navy)}
.theme-btn{width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:1.05rem;cursor:pointer;display:grid;place-items:center;transition:.2s}
.theme-btn:hover{background:rgba(255,255,255,.22)}
.waves{position:absolute;left:0;right:0;bottom:-1px;width:100%;height:40px}
.wave-bg{fill:var(--bg);transition:fill .3s}

/* ---------- Tabs ---------- */
.tabs{max-width:980px;margin:-30px auto 0;padding:0 14px;position:relative;z-index:2}
.tabbar{display:grid;grid-template-columns:repeat(3,1fr);background:var(--card);border-radius:14px;padding:5px;box-shadow:0 8px 24px var(--shadow);gap:4px}
.tabbar button{border:0;background:transparent;padding:11px 6px;border-radius:10px;font-weight:700;color:var(--muted);cursor:pointer;font-size:.95rem;transition:.2s}
.tabbar button.on{background:var(--tabon);color:#fff}
.tabbar button small{display:block;font-weight:600;font-size:.75rem;opacity:.8;margin-top:2px;direction:ltr}

main{max-width:980px;margin:18px auto 0;padding:0 14px}
.section{display:none}
.section.on{display:block;animation:fade .25s ease}
@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}

/* ---------- Module & subject cards ---------- */
.module{margin-bottom:18px}
.module-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 4px 8px}
.module-h h2{font-size:1rem;color:var(--heading);display:flex;align-items:center;gap:8px}
.module-h h2::before{content:"";width:6px;height:18px;border-radius:3px;background:var(--gold)}
.module-h .mavg{font-size:.85rem;color:var(--muted);font-weight:600}
.module-h .mavg b{color:var(--text)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:12px}
.subj{background:var(--card);border-radius:var(--radius);padding:14px;box-shadow:0 2px 10px var(--shadow);border:1px solid var(--line);position:relative;transition:border-color .2s,background .3s}
.subj.done{border-color:rgba(31,157,107,.45)}
.subj-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px}
.subj-name{font-weight:700;font-size:.98rem;line-height:1.3}
.avg{min-width:64px;text-align:center;border-radius:12px;padding:6px 8px;background:var(--soft);flex:none}
.avg .v{font-size:1.25rem;font-weight:800;direction:ltr}
.avg .l{font-size:.68rem;color:var(--muted);font-weight:600}
.avg.g{background:var(--okbg)}.avg.g .v{color:var(--ok)}
.avg.o{background:var(--warnbg)}.avg.o .v{color:var(--warn)}
.avg.r{background:var(--badbg)}.avg.r .v{color:var(--bad)}
.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(62px,1fr));gap:8px}
.f label{display:block;font-size:.72rem;font-weight:700;color:var(--muted);margin-bottom:4px;text-align:center}
.f input{width:100%;border:1.5px solid var(--line);border-radius:10px;padding:10px 4px;font-size:1rem;text-align:center;font-weight:700;color:var(--text);background:var(--input);outline:none;direction:ltr;transition:.15s}
.f input:focus{border-color:var(--sea);box-shadow:0 0 0 3px rgba(29,95,168,.25)}
.f input.bad{border-color:var(--bad);background:var(--badbg)}
.f.exam input{border-color:var(--examline);background:var(--exambg)}
.f input::placeholder{color:var(--muted);opacity:.6}
.hint{margin-top:10px;font-size:.8rem;border-radius:10px;padding:8px 10px;background:var(--soft);color:var(--heading);display:none}
.hint.show{display:block}
.hint.no{background:var(--badbg);color:var(--bad)}
.hint.yes{background:var(--okbg);color:var(--ok)}
.hint b{direction:ltr;display:inline-block}

/* Bandeau objectif en haut du S2 */
.banner{border-radius:14px;padding:12px 14px;margin:0 0 14px;font-size:.9rem;font-weight:600;display:none;align-items:center;gap:10px;border:1px solid var(--line);background:var(--card)}
.banner.show{display:flex}
.banner .ico{font-size:1.3rem}
.banner b{direction:ltr;display:inline-block;font-size:1.05rem}
.banner.info{border-color:rgba(29,95,168,.35)}
.banner.yes{background:var(--okbg);color:var(--ok);border-color:transparent}
.banner.no{background:var(--badbg);color:var(--bad);border-color:transparent}

.toolbar{display:flex;justify-content:flex-end;gap:8px;margin:4px 0 14px;flex-wrap:wrap}
.btn{border:0;border-radius:10px;padding:9px 14px;font-weight:700;cursor:pointer;font-size:.85rem;display:inline-flex;align-items:center;gap:6px;transition:.15s}
.btn.ghost{background:var(--ghostbg);color:var(--bad);border:1.5px solid var(--ghostline)}
.btn.ghost:hover{background:var(--badbg)}
.btn.prim{background:var(--navy);color:#fff}
body.dark .btn.prim{background:var(--sea)}
.btn.prim:hover{filter:brightness(1.15)}
.btn.gold{background:var(--gold);color:var(--navy)}
.btn.gold:hover{filter:brightness(1.07)}

/* ---------- Result ---------- */
.res-hero{background:linear-gradient(135deg,var(--navy),var(--sea));color:#fff;border-radius:22px;padding:22px;display:flex;align-items:center;gap:22px;flex-wrap:wrap;box-shadow:0 10px 30px var(--shadow)}
.ring{width:150px;height:150px;flex:none;position:relative;margin:auto}
.ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.ring .center{position:absolute;inset:0;display:grid;place-items:center;text-align:center}
.ring .big{font-size:2.1rem;font-weight:900;direction:ltr}
.ring .sm{font-size:.75rem;opacity:.85}
.res-info{flex:1;min-width:220px}
.res-info h3{font-size:1.2rem;margin-bottom:6px}
.mention{display:inline-block;background:var(--gold);color:var(--navy);font-weight:800;padding:5px 14px;border-radius:999px;margin:6px 0 10px}
.formula{font-size:.88rem;opacity:.9;direction:ltr;unicode-bidi:isolate;background:rgba(255,255,255,.1);padding:8px 12px;border-radius:10px;display:inline-block}
.prov{font-size:.8rem;opacity:.85;margin-top:8px}
.decision{display:block;width:max-content;font-weight:900;font-size:1.05rem;letter-spacing:.5px;padding:6px 16px;border-radius:10px;margin:4px 0 2px}
.decision.pass{background:#1f9d6b;color:#fff}
.decision.fail{background:#d64545;color:#fff}

.card{background:var(--card);border-radius:var(--radius);padding:16px;border:1px solid var(--line);transition:background .3s}
.card-title{font-weight:800;color:var(--heading);font-size:1rem;margin-bottom:4px;display:flex;align-items:center;gap:8px}
.card-sub{font-size:.82rem;color:var(--muted);margin-bottom:12px}
.card-sub b{direction:ltr;display:inline-block;color:var(--text)}

.sem-cards{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}
.sem-card .t{font-size:.85rem;color:var(--muted);font-weight:700}
.sem-card .v{font-size:1.8rem;font-weight:900;margin:4px 0;direction:ltr;unicode-bidi:isolate}
[dir=rtl] .sem-card .v{text-align:right}
.sem-card .s{font-size:.78rem;color:var(--muted)}
.bar{height:6px;border-radius:3px;background:var(--soft);margin-top:8px;overflow:hidden}
.bar i{display:block;height:100%;background:var(--sea);border-radius:3px;transition:width .4s}

/* Simulation */
.sim{margin:14px 0}
.sim-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.sim-item{border-radius:12px;padding:12px 8px;text-align:center;background:var(--soft);border:1px solid var(--line)}
.sim-item .tg{font-size:.75rem;color:var(--muted);font-weight:700}
.sim-item .tg b{direction:ltr;display:inline-block;color:var(--text);font-size:.9rem}
.sim-item .nd{font-size:1.35rem;font-weight:900;margin-top:4px;direction:ltr}
.sim-item .nd.small{font-size:.85rem;padding-top:6px}
.sim-item.ok{background:var(--okbg);border-color:transparent}.sim-item.ok .nd{color:var(--ok)}
.sim-item.mid .nd{color:var(--sea)}
body.dark .sim-item.mid .nd{color:#7fb3ee}
.sim-item.ko{background:var(--badbg);border-color:transparent}.sim-item.ko .nd{color:var(--bad)}
.sim-custom{display:flex;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap;font-size:.88rem;font-weight:600}
.sim-custom input{width:80px;border:1.5px solid var(--line);border-radius:10px;padding:8px;font-size:1rem;text-align:center;font-weight:700;color:var(--text);background:var(--input);outline:none;direction:ltr}
.sim-custom input:focus{border-color:var(--sea)}
.sim-custom .out{font-weight:800}
.sim-custom .out b{direction:ltr;display:inline-block}
.sim-warn{font-size:.78rem;color:var(--warn);margin-top:10px}

/* Export relevé */
.export{margin:14px 0}
.export .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.export input{flex:1;min-width:200px;border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;font-size:.95rem;color:var(--text);background:var(--input);outline:none}
.export input:focus{border-color:var(--sea)}

table{width:100%;border-collapse:collapse;background:var(--card);border-radius:var(--radius);overflow:hidden;border:1px solid var(--line);font-size:.9rem}
th,td{padding:10px 12px;text-align:start;border-bottom:1px solid var(--line)}
th{background:var(--soft);font-size:.78rem;color:var(--muted);text-transform:uppercase;letter-spacing:.3px}
td.n{direction:ltr;text-align:center;font-weight:700}
th.n{text-align:center}
tr.modrow{background:var(--soft)}
tr:last-child td{border-bottom:0}
.tbl-title{font-weight:800;color:var(--heading);margin:18px 4px 8px}

/* ---------- Sticky bottom summary ---------- */
.dock{position:fixed;left:0;right:0;bottom:0;z-index:10;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(11,31,58,.96);backdrop-filter:blur(8px);color:#fff;box-shadow:0 -6px 20px rgba(0,0,0,.18)}
.dock .wrap{max-width:980px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr 1.3fr;gap:8px}
.dock .it{text-align:center;padding:4px;border-radius:10px}
.dock .it .l{font-size:.7rem;opacity:.75;font-weight:600}
.dock .it .v{font-size:1.25rem;font-weight:800;direction:ltr}
.dock .it.main{background:rgba(224,176,74,.15);border:1px solid rgba(224,176,74,.5)}
.dock .it.main .v{color:var(--gold2)}
.dock .st{font-size:.68rem;font-weight:800;margin-top:1px}
.dock .st.pass{color:#7fe0b4}.dock .st.fail{color:#ff9b9b}

footer{text-align:center;color:var(--muted);font-size:.78rem;margin:26px 0 10px}


/* ---------- Simulation permanente (cases vides = 0) ---------- */
.banner.sim{background:rgba(139,92,246,.1);border-color:rgba(139,92,246,.4);color:var(--text);font-weight:500}
.contrib-info{font-size:.78rem;color:var(--muted);margin:0 4px 12px;line-height:1.5}
.contrib{font-size:.7rem;font-weight:800;color:var(--ok);text-align:center;margin-top:3px;min-height:1em;direction:ltr}
body.simmode .f input:placeholder-shown{border-style:dashed}


/* ---------- Célébration & fenêtres ---------- */
.confetti{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:200}
.modal-overlay{position:fixed;inset:0;z-index:150;background:rgba(5,12,25,.55);backdrop-filter:blur(4px);display:grid;place-items:center;padding:18px;animation:ovIn .25s ease}
@keyframes ovIn{from{opacity:0}to{opacity:1}}
.modal{background:var(--card);color:var(--text);border-radius:22px;padding:26px 22px 20px;width:min(380px,100%);text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.35);border:1px solid var(--line);animation:pop .45s cubic-bezier(.2,1.4,.4,1)}
@keyframes pop{from{transform:scale(.6) translateY(30px);opacity:0}to{transform:none;opacity:1}}
.modal.celebrate{background:linear-gradient(160deg,var(--navy),var(--sea));color:#fff;border:2px solid var(--gold)}
.modal.celebrate.big{box-shadow:0 0 0 6px rgba(224,176,74,.25),0 20px 60px rgba(0,0,0,.4)}
.cel-emoji{font-size:3.4rem;line-height:1;animation:bounce 1s ease infinite alternate}
@keyframes bounce{from{transform:translateY(0) rotate(-6deg)}to{transform:translateY(-8px) rotate(6deg)}}
.cel-title{font-size:1.5rem;font-weight:900;margin:10px 0 6px}
.modal.celebrate .cel-title{color:var(--gold2)}
.cel-title.custom{font-size:1.3rem;line-height:1.35;word-break:break-word}
.cel-text{font-size:.95rem;opacity:.9;margin-bottom:14px;line-height:1.5}
.cel-avg{display:flex;flex-direction:column;gap:2px;margin-bottom:16px;font-size:.85rem;opacity:.95}
.cel-avg b{font-size:2rem;font-weight:900;color:#fff}
.cel-close{width:100%;justify-content:center;padding:12px;font-size:1rem}
.modal.welcome input{width:100%;border:1.5px solid var(--line);border-radius:12px;padding:12px;font-size:1rem;text-align:center;color:var(--text);background:var(--input);outline:none;margin-bottom:14px}
.modal.welcome input:focus{border-color:var(--sea)}
.modal-actions{display:flex;gap:10px}
.modal-actions .btn{flex:1;justify-content:center;padding:11px}
.btn.ghost-n{background:transparent;color:var(--muted);border:1.5px solid var(--line)}
.btn.replay{background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.3);margin:4px 0 6px}
.btn.replay:hover{background:rgba(255,255,255,.24)}
@media (max-width:520px){.btn.replay{margin:4px auto 6px}}

/* ---------- Relevé (caché à l'écran, visible à l'impression) ---------- */
#releve{display:none}

@media (max-width:520px){
  header{padding:16px 14px 50px}
  .logo{width:44px;height:44px}
  .titles p{font-size:.8rem}
  .lang button{padding:6px 10px}
  .theme-btn{width:34px;height:34px}
  .sem-cards{grid-template-columns:1fr}
  .sim-grid{grid-template-columns:1fr 1fr}
  .res-hero{padding:18px;text-align:center;justify-content:center}
  .decision{margin:4px auto 2px}
  .grid{grid-template-columns:1fr}
}

/* ---------- Impression : seulement le relevé ---------- */
@media print{
  @page{size:A4;margin:12mm}
  *{transition:none!important;animation:none!important}
  body{padding:0;background:#fff!important;color:#000}
  body > *:not(#releve){display:none!important}
  #releve{display:block;font-size:11pt;color:#14213d}
  #releve .r-head{background:#0b1f3a!important;color:#fff;padding:14px 18px;border-radius:8px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  #releve .r-head .school{font-size:15pt;font-weight:800}
  #releve .r-head .yr{opacity:.85;font-size:10pt}
  #releve .r-head .tt{color:#e0b04a;font-weight:800;font-size:13pt;margin-top:4px}
  #releve .r-meta{display:flex;justify-content:space-between;margin:10px 2px;font-size:10pt}
  #releve h4{margin:12px 0 4px;color:#13325c;font-size:11.5pt}
  #releve table{border:1px solid #ccd6e4;border-radius:0;font-size:10pt;background:#fff}
  #releve th,#releve td{padding:5px 8px;border-bottom:1px solid #e1e8f1;color:#14213d}
  #releve th{background:#eef3f9!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  #releve tr.modrow td{background:#f4f7fc!important;font-weight:700;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  #releve tr.semrow td{font-weight:800;border-top:2px solid #13325c}
  #releve td.sub{padding-inline-start:20px;color:#444}
  #releve .r-final{margin-top:14px;border:2px solid #13325c;border-radius:8px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;gap:10px}
  #releve .r-final .big{font-size:20pt;font-weight:900;direction:ltr}
  #releve .r-final .dec{font-weight:900;font-size:12pt}
  #releve .r-final .dec.pass{color:#1f9d6b}#releve .r-final .dec.fail{color:#d64545}
  #releve .r-foot{margin-top:10px;font-size:8.5pt;color:#6b7a90;text-align:center}
}
```

## 3. `data.js`

```js
/* =========================================
   data.js — Matières, coefficients et pourcentages
   👉 Pour modifier une matière ou un coefficient, c'est ICI.
   ========================================= */

/* ======================================================================
   DONNÉES — Matières, coefficients et pondérations
   Type A : Test 15% | DS 35% | Examen 50%
   Type B : Test 15% | TP 20% | DS 25% | Examen 40%
   t:2 => 2 tests (moyenne des deux) ; d:2 => 2 DS (moyenne des deux)
   ====================================================================== */
const TYPES = {
  A: { test:.15, ds:.35, ex:.50 },
  B: { test:.15, tp:.20, ds:.25, ex:.40 }
};

const SEMESTERS = {
  s1: [
    { fr:"Mathématiques", ar:"الرياضيات", subjects:[
      { id:"an3",  fr:"Analyse 3",  ar:"التحليل 3", coef:1.5, type:"A", t:2, d:2 },
      { id:"alg3", fr:"Algèbre 3",  ar:"الجبر 3",   coef:1.5, type:"A", t:2, d:2 },
      { id:"stat", fr:"Statistiques", ar:"الإحصاء", coef:1.5, type:"A" }
    ]},
    { fr:"Physique", ar:"الفيزياء", subjects:[
      { id:"elm",  fr:"Électromagnétisme", ar:"الكهرومغناطيسية", coef:3, type:"B", d:2 },
      { id:"optg", fr:"Optique géométrique", ar:"البصريات الهندسية", coef:1, type:"B" },
      { id:"sc",   fr:"Physique des semi-conducteurs", ar:"فيزياء أشباه الموصلات", coef:1.5, type:"A" }
    ]},
    { fr:"Chimie", ar:"الكيمياء", subjects:[
      { id:"chmin", fr:"Chimie minérale", ar:"الكيمياء المعدنية", coef:1.5, type:"B" }
    ]},
    { fr:"Informatique", ar:"الإعلامية", subjects:[
      { id:"info3", fr:"Informatique 3", ar:"الإعلامية 3", coef:2, type:"A" }
    ]},
    { fr:"Conception et fabrication mécanique", ar:"التصميم والتصنيع الميكانيكي", subjects:[
      { id:"cm2",  fr:"Conception mécanique 2", ar:"التصميم الميكانيكي 2", coef:2, type:"A" },
      { id:"msi3", fr:"Mécanique des solides indéformables 3", ar:"ميكانيك الأجسام الصلبة 3", coef:1.5, type:"A" }
    ]},
    { fr:"Systèmes techniques automatisés", ar:"الأنظمة التقنية الآلية", subjects:[
      { id:"elec", fr:"Électronique", ar:"الإلكترونيك", coef:2, type:"B", d:2 }
    ]},
    { fr:"Langues", ar:"اللغات", subjects:[
      { id:"ang3", fr:"Anglais 3",  ar:"الإنجليزية 3", coef:1.5, type:"A" },
      { id:"fr3",  fr:"Français 3", ar:"الفرنسية 3",  coef:1.5, type:"A" }
    ]}
  ],
  s2: [
    { fr:"Mathématiques", ar:"الرياضيات", subjects:[
      { id:"an4",  fr:"Analyse 4", ar:"التحليل 4", coef:1.5, type:"A", t:2, d:2 },
      { id:"alg4", fr:"Algèbre 4", ar:"الجبر 4",   coef:1.5, type:"A", t:2, d:2 },
      { id:"anum", fr:"Analyse numérique", ar:"التحليل العددي", coef:1.5, type:"A" }
    ]},
    { fr:"Chimie", ar:"الكيمياء", subjects:[
      { id:"chorg", fr:"Chimie organique",   ar:"الكيمياء العضوية",  coef:1,   type:"B" },
      { id:"chind", fr:"Chimie industrielle", ar:"الكيمياء الصناعية", coef:1.5, type:"B" }
    ]},
    { fr:"Physique", ar:"الفيزياء", subjects:[
      { id:"tth",  fr:"Transferts thermiques", ar:"التحويلات الحرارية", coef:1.5, type:"A" },
      { id:"optw", fr:"Optique ondulatoire",   ar:"البصريات الموجية",   coef:2,   type:"B" },
      { id:"opel", fr:"Opto-électronique",     ar:"الإلكترونيات الضوئية", coef:1, type:"B" }
    ]},
    { fr:"Informatique", ar:"الإعلامية", subjects:[
      { id:"info4", fr:"Informatique 4", ar:"الإعلامية 4", coef:2, type:"A" }
    ]},
    { fr:"Conception et fabrication mécanique", ar:"التصميم والتصنيع الميكانيكي", subjects:[
      { id:"msi4", fr:"Mécanique des solides indéformables 4", ar:"ميكانيك الأجسام الصلبة 4", coef:1, type:"A" },
      { id:"popb", fr:"Procédés d'obtention des pièces brutes", ar:"طرق الحصول على القطع الخام", coef:1.5, type:"B" }
    ]},
    { fr:"Systèmes techniques automatisés", ar:"الأنظمة التقنية الآلية", subjects:[
      { id:"isa",  fr:"Initiation aux systèmes automatisés", ar:"مدخل إلى الأنظمة الآلية", coef:1.5, type:"A" },
      { id:"isn2", fr:"Initiation aux sciences de la navigation 2", ar:"مدخل إلى علوم الملاحة 2", coef:1, type:"A" },
      { id:"auto", fr:"Automatique", ar:"التحكم الآلي", coef:1.5, type:"B" }
    ]},
    { fr:"Langues", ar:"اللغات", subjects:[
      { id:"ang4", fr:"Anglais 4",  ar:"الإنجليزية 4", coef:1.5, type:"A" },
      { id:"fr4",  fr:"Français 4", ar:"الفرنسية 4",  coef:1.5, type:"A" }
    ]}
  ]
};
```

## 4. `messages.js`

```js
/* =========================================
   messages.js — Messages personnalisés quand un étudiant réussit 🎉
   👉 Pour ajouter quelqu'un : copie une ligne et change le nom et le message.
      Format :  { name:"prénom nom", msg:"le message" },
   👉 Les noms qui ne sont pas dans la liste ont le message normal ("Bravo ... !").
   ⚠️ Ce fichier est public sur GitHub : n'écris rien de privé.
   ========================================= */
const CUSTOM_MESSAGES = [
  { name:"moemen trabelsi", msg:"Mabrouk naje7 ya Greda ! 🔥" },
  { name:"mohamed aziz zambaa", msg:"Mabrouk naje7 ya trend 💪" },
  { name:"ahmed achour ben abdelatif", msg:"Mabrouk naje7 ya brillll 🔥" },
  { name:"bachir belkhiria", msg:"Mabrouk naje7 ya bichaaaa 407 🔥" },
  { name:"med ali noomen", msg:"Mabrouk naje7 ya namla w yzi bla taktik 🔥" },
  { name:"houssem hadded", msg:"Mabrouk naje7 ya fst9i ( no Risk no story ) 🔥" },
  { name:"anas kchrid", msg:"Mabrouk naje7 haka slktha b zok 🔥" },
  { name:"baha cherfi", msg:"Mabrouk naje7 ya chrouf 🔥" },
  { name:"med amin khaled", msg:"Mabrouk naje7 ya conar 🔥" },
  { name:"akrem ayouni", msg:"Mabrouk naje7 ya ayouni 🔥" },
  { name:"wael jadlawi", msg:"Mabrouk naje7 ya jabjoub (rak skrtha il 9rya yzi brk) 🔥" },
  { name:"rouayed karkni", msg:"Mabrouk naje7 ya Gabsi ( fr7ti , ch5ti , tfrhti ) 🔥" }
];
```

## 5. `script.js`

```js
/* =========================================
   script.js — Calculs, langues et interactions
   ========================================= */

const I18N = {
  fr:{
    title:"Calcul de Moyenne", subtitle:"2ème année prépa — Académie Navale",
    s1:"Semestre 1", s2:"Semestre 2", result:"Résultat", general:"Moyenne générale",
    test:"Test", tp:"TP", ds:"DS", ex:"Examen", avg:"Moyenne", coef:"coef",
    module:"Module", subject:"Matière", semAvg:"Moyenne du semestre",
    totalCoef:"Total coef", complete:"matières complètes", of:"sur",
    provisional:"Moyenne provisoire : les notes pas encore saisies comptent comme 0.",
    needExam:"Note minimale à l'examen pour avoir 10/20 :",
    impossible:"Impossible d'atteindre 10/20 dans cette matière (même avec 20 à l'examen).",
    already:"10/20 assuré même avec 0 à l'examen 👌",
    reset:"Tout effacer", resetAll:"Tout effacer", print:"Imprimer",
    confirmReset:"Effacer toutes les notes de ce semestre ?",
    confirmAll:"Effacer toutes les notes (S1 et S2) ?",
    noData:"Remplis tes notes dans les onglets Semestre 1 et Semestre 2 pour voir ton résultat.",
    m:["Très bien","Bien","Assez bien","Passable","Insuffisant"],
    detail:"Détail par module", admis:"ADMIS", ajourne:"AJOURNÉ", decision:"Décision", toPass:"Il te manque",
    points:"point(s)",
    footer:"Les notes sont enregistrées automatiquement sur ton appareil. • Moyenne générale = (2 × S1 + 3 × S2) / 5",
    // Simulation
    simTitle:"Simulation : combien te faut-il au Semestre 2 ?",
    simSub:"Calculée à partir de ta moyenne du Semestre 1 :",
    target:"Objectif", simOk:"Assuré ✅", simKo:"Impossible ❌",
    simCustom:"Ton objectif personnel :", simNeed:"il te faut", simAtS2:"au S2",
    simNoS1:"Remplis d'abord tes notes du Semestre 1 pour voir la simulation.",
    simProv:"⚠️ Semestre 1 incomplet : simulation provisoire.",
    s2Need:"Pour être admis, il te faut au moins", s2NeedEnd:"de moyenne au Semestre 2.",
    s2Ok:"Admission assurée même avec 0 au Semestre 2 👌",
    s2Ko:"Même avec 20 au Semestre 2, impossible d'atteindre 10 de moyenne générale.",
    // Mode simulation par note
    contribInfo:"Les cases vides comptent comme 0 : ta moyenne monte à chaque note que tu ajoutes. Le petit chiffre vert sous chaque note = ce qu'elle rapporte à la moyenne du semestre.",
    contribTitle:"points ajoutés à la moyenne du semestre",
    // Célébration
    welcomeTitle:"Bienvenue", welcomeText:"Écris ton prénom et ton nom. Une surprise t'attend quand tu réussis 🎉 (il s'affichera aussi sur ton relevé de notes).",
    welcomePh:"Prénom et nom", welcomeOk:"C'est parti 🚀", welcomeSkip:"Plus tard",
    bravo:"Bravo", celebS1:"Tu as validé le Semestre 1 !", celebS2:"Tu as validé le Semestre 2 !",
    celebG:"Tu es ADMIS ! Félicitations pour ton année 🏆", withAvg:"avec une moyenne de",
    celebClose:"Merci 😍", replay:"Revoir la fête",
    // Thème
    dark:"Mode sombre", light:"Mode clair",
    // Relevé
    exportTitle:"Relevé de notes", exportSub:"Télécharge un relevé propre de toutes tes moyennes.",
    name:"Nom et prénom", namePh:"Nom et prénom (optionnel)",
    pdf:"Télécharger PDF", img:"Télécharger image",
    releveTitle:"RELEVÉ DE NOTES", school:"Académie Navale", year:"2ème année préparatoire",
    date:"Date", mentionL:"Mention", releveFoot:"Document généré automatiquement — à titre indicatif uniquement.",
    pdfTip:"Dans la fenêtre d'impression, choisis « Enregistrer au format PDF »."
  },
  ar:{
    title:"حساب المعدل", subtitle:"السنة الثانية تحضيري — الأكاديمية البحرية",
    s1:"السداسي 1", s2:"السداسي 2", result:"النتيجة", general:"المعدل العام",
    test:"اختبار", tp:"تطبيقي", ds:"فرض", ex:"امتحان", avg:"المعدل", coef:"ضارب",
    module:"الوحدة", subject:"المادة", semAvg:"معدل السداسي",
    totalCoef:"مجموع الضوارب", complete:"مواد مكتملة", of:"من",
    provisional:"معدل مؤقت : الأعداد اللي مازالت ما تحطّتش تتحسب 0.",
    needExam:"أدنى عدد في الامتحان للحصول على 10/20 :",
    impossible:"لا يمكن الوصول إلى 10/20 في هذه المادة (حتى بـ 20 في الامتحان).",
    already:"10/20 مضمونة حتى بـ 0 في الامتحان 👌",
    reset:"امسح الكل", resetAll:"امسح الكل", print:"طباعة",
    confirmReset:"مسح كل أعداد هذا السداسي؟",
    confirmAll:"مسح كل الأعداد (السداسي 1 و 2)؟",
    noData:"أدخل أعدادك في السداسي 1 والسداسي 2 باش تشوف النتيجة.",
    m:["حسن جدا","حسن","قريب من الحسن","مقبول","غير كاف"],
    detail:"التفاصيل حسب الوحدة", admis:"ناجح", ajourne:"راسب", decision:"القرار", toPass:"ينقصك",
    points:"نقطة",
    footer:"الأعداد تتسجّل أوتوماتيكيا على جهازك. • المعدل العام = (2 × س1 + 3 × س2) / 5",
    // Simulation
    simTitle:"محاكاة : قدّاش يلزمك في السداسي 2 ؟",
    simSub:"محسوبة حسب معدلك في السداسي 1 :",
    target:"الهدف", simOk:"مضمون ✅", simKo:"مستحيل ❌",
    simCustom:"هدفك الشخصي :", simNeed:"يلزمك", simAtS2:"في السداسي 2",
    simNoS1:"أدخل أعداد السداسي 1 أولا باش تشوف المحاكاة.",
    simProv:"⚠️ السداسي 1 غير مكتمل : المحاكاة مؤقتة.",
    s2Need:"باش تنجح، يلزمك على الأقل", s2NeedEnd:"كمعدل في السداسي 2.",
    s2Ok:"النجاح مضمون حتى بـ 0 في السداسي 2 👌",
    s2Ko:"حتى بـ 20 في السداسي 2، مستحيل توصل لـ 10 في المعدل العام.",
    // Mode simulation par note
    contribInfo:"الخانات الفارغة تتحسب 0 : معدلك يطلع مع كل عدد تزيدو. الرقم الأخضر الصغير تحت كل عدد = قدّاش يزيد في معدل السداسي.",
    contribTitle:"نقاط تتزاد لمعدل السداسي",
    // Célébration
    welcomeTitle:"مرحبا بيك", welcomeText:"اكتب اسمك ولقبك. فما مفاجأة تستناك كي تنجح 🎉 (ويظهر زادة في كشف الأعداد).",
    welcomePh:"الاسم واللقب", welcomeOk:"يلا نبداو 🚀", welcomeSkip:"من بعد",
    bravo:"مبروك", celebS1:"نجحت في السداسي 1 !", celebS2:"نجحت في السداسي 2 !",
    celebG:"ناجح ! مبروك عليك العام 🏆", withAvg:"بمعدل",
    celebClose:"شكرا 😍", replay:"عاود الاحتفال",
    // Thème
    dark:"الوضع الليلي", light:"الوضع النهاري",
    // Relevé
    exportTitle:"كشف الأعداد", exportSub:"حمّل كشف منظم فيه معدلاتك الكل.",
    name:"الاسم واللقب", namePh:"الاسم واللقب (اختياري)",
    pdf:"تحميل PDF", img:"تحميل صورة",
    releveTitle:"كشف الأعداد", school:"الأكاديمية البحرية", year:"السنة الثانية تحضيري",
    date:"التاريخ", mentionL:"الملاحظة", releveFoot:"وثيقة مولّدة أوتوماتيكيا — للاستئناس فقط.",
    pdfTip:"في نافذة الطباعة، اختار « Enregistrer au format PDF »."
  }
};

/* ---------------- State & storage ---------------- */
const KEY = "moyenne-navale-2prepa-v1";
const PASS = 10;                   // Seuil de réussite : Admis si moyenne générale >= 10
const SIM_TARGETS = [10, 12, 14, 16];  // Objectifs affichés dans la simulation
let store = { lang:"fr", tab:"s1", notes:{}, theme:null, goal:"", name:"", welcomed:false, cel:{} };
function load(){ try{ const s = JSON.parse(localStorage.getItem(KEY)); if(s) store = Object.assign(store, s); }catch(e){} }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(store)); }catch(e){} }
load();

const T = k => I18N[store.lang][k];
const fmt = v => (v==null || isNaN(v)) ? "—" : (Math.round(v*100)/100).toFixed(2);
const num = s => {
  if(s==null) return null; s = String(s).trim().replace(",", ".");
  if(s==="") return null;
  const n = Number(s); return (isNaN(n) || n<0 || n>20) ? NaN : n;
};
const cls = v => v==null||isNaN(v) ? "" : v>=12 ? "g" : v>=10 ? "o" : "r";
const esc = s => String(s??"").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* Moyenne nécessaire au S2 pour avoir "target" en moyenne générale */
const needS2 = (s1, target) => (5*target - 2*s1) / 3;

/* Semestre de chaque matière + total des coefficients par semestre */
const SUBJ_SEM = {}, SEM_COEF = {};
Object.keys(SEMESTERS).forEach(k=>{
  SEM_COEF[k] = 0;
  SEMESTERS[k].forEach(m=>m.subjects.forEach(s=>{ SUBJ_SEM[s.id] = k; SEM_COEF[k] += s.coef; }));
});
/* Poids d'une case dans la moyenne de la matière (ex: Test 1 sur 2 tests = 15% / 2) */
function fieldWeight(sub, k){
  const w = TYPES[sub.type];
  if(k[0]==="t") return w.test / (sub.t||1);
  if(k[0]==="d") return w.ds / (sub.d||1);
  if(k==="tp") return w.tp || 0;
  return w.ex;
}
/* Ce qu'une note rapporte à la moyenne du semestre */
function contribution(sub, k, v){
  return v * fieldWeight(sub, k) * sub.coef / SEM_COEF[SUBJ_SEM[sub.id]];
}

/* list of input fields for a subject */
function fieldsOf(sub){
  const f = [];
  const nt = sub.t||1, nd = sub.d||1;
  for(let i=1;i<=nt;i++) f.push({k:"t"+i, lbl: T("test")+(nt>1?" "+i:"")});
  if(TYPES[sub.type].tp) f.push({k:"tp", lbl:T("tp")});
  for(let i=1;i<=nd;i++) f.push({k:"d"+i, lbl: T("ds")+(nd>1?" "+i:"")});
  f.push({k:"ex", lbl:T("ex"), exam:true});
  return f;
}

/* Calcul d'une matière (simulation permanente : case vide = 0)
   avg      : moyenne de la matière, cases vides comptées comme 0
   filled   : au moins une note saisie
   complete : toutes les notes saisies
   partial/need : contrôle continu réel et note nécessaire à l'examen (si tout sauf l'examen est saisi) */
function calcSubject(sub){
  const n = store.notes[sub.id] || {};
  const w = TYPES[sub.type];
  const keys = fieldsOf(sub).map(f=>f.k);
  const real = k => { const v = num(n[k]); return (v==null || isNaN(v)) ? null : v; };
  const z = k => real(k) ?? 0;
  const mean = (pfx, cnt, get) => { let t=0; for(let i=1;i<=cnt;i++){ const v=get(pfx+i); if(v==null) return null; t+=v; } return t/cnt; };
  const nt = sub.t||1, nd = sub.d||1;
  const cc = get => {
    const test = mean("t", nt, get), ds = mean("d", nd, get), tp = w.tp ? get("tp") : 0;
    if(test==null || ds==null || tp==null) return null;
    return test*w.test + ds*w.ds + (w.tp ? tp*w.tp : 0);
  };
  const filled = keys.some(k => real(k)!=null);
  const complete = keys.every(k => real(k)!=null);
  const avg = cc(z) + z("ex")*w.ex;
  const partial = cc(real);
  const need = partial!=null ? (10 - partial) / w.ex : null;
  return { avg, partial, need, filled, complete };
}
/* Moyenne à afficher pour une matière ("—" si aucune note) */
const shownAvg = s => { const r = calcSubject(s); return r.filled ? r.avg : null; };

function calcSemester(key){
  let sum=0, done=0, total=0, totalCoef=0, any=false;
  const modules = SEMESTERS[key].map(m=>{
    let ms=0, mc=0, mdone=0, many=false;
    m.subjects.forEach(s=>{
      const r = calcSubject(s);
      total++; totalCoef += s.coef; sum += r.avg*s.coef;
      ms += r.avg*s.coef; mc += s.coef;
      if(r.complete){ done++; mdone++; }
      if(r.filled){ any = true; many = true; }
    });
    return { m, avg: many ? ms/mc : null, complete: mdone===m.subjects.length };
  });
  // Semestre sans aucune note => "—" ; sinon les cases vides comptent comme 0
  return { avg: any ? sum/totalCoef : null, done, total, totalCoef, complete: done===total, modules };
}

function calcAll(){
  const r1 = calcSemester("s1"), r2 = calcSemester("s2");
  const g = (r1.avg!=null && r2.avg!=null) ? (2*r1.avg + 3*r2.avg)/5 : null;
  return { r1, r2, g };
}

function mention(v){
  const m = T("m");
  if(v==null) return "—";
  return v>=16?m[0] : v>=14?m[1] : v>=12?m[2] : v>=10?m[3] : m[4];
}

/* ---------------- Render semester ---------------- */
function renderSemester(key){
  const sec = document.getElementById("sec-"+key);
  const L = store.lang;
  let h = `<div class="toolbar">
      <button class="btn ghost" data-reset="${key}">↺ ${T("reset")}</button>
    </div>`;
  h += `<div class="contrib-info">ⓘ ${T("contribInfo")}</div>`;
  if(key==="s2") h += `<div class="banner" id="s2-banner"></div>`;
  SEMESTERS[key].forEach((m, mi)=>{
    h += `<div class="module"><div class="module-h"><h2>${m[L]}</h2><span class="mavg" id="mavg-${key}-${mi}"></span></div><div class="grid">`;
    m.subjects.forEach(s=>{
      h += `<div class="subj" id="card-${s.id}">
        <div class="subj-top">
          <div><div class="subj-name">${s[L]}</div></div>
          <div class="avg" id="avg-${s.id}"><div class="v">—</div><div class="l">${T("avg")}</div></div>
        </div>
        <div class="fields">`;
      fieldsOf(s).forEach(f=>{
        const v = (store.notes[s.id]||{})[f.k] ?? "";
        h += `<div class="f${f.exam?" exam":""}"><label for="${s.id}-${f.k}">${f.lbl}</label>
          <input id="${s.id}-${f.k}" inputmode="decimal" autocomplete="off" placeholder="0" data-s="${s.id}" data-k="${f.k}" value="${esc(v)}">
          <div class="contrib" id="c-${s.id}-${f.k}" title="${T("contribTitle")}"></div></div>`;
      });
      h += `</div><div class="hint" id="hint-${s.id}"></div></div>`;
    });
    h += `</div></div>`;
  });
  sec.innerHTML = h;
}

/* ---------------- Update computed values ---------------- */
function updateSubject(s){
  const r = calcSubject(s);
  const box = document.getElementById("avg-"+s.id);
  if(!box) return;
  const a = r.filled ? r.avg : null;
  box.className = "avg " + cls(a);
  box.querySelector(".v").textContent = fmt(a);
  document.getElementById("card-"+s.id).classList.toggle("done", r.complete);
  const hint = document.getElementById("hint-"+s.id);
  const n = store.notes[s.id]||{};
  fieldsOf(s).forEach(f=>{
    const el = document.getElementById(`c-${s.id}-${f.k}`);
    if(!el) return;
    const v = num(n[f.k]);
    el.textContent = (v==null || isNaN(v)) ? "" : "+" + contribution(s, f.k, v).toFixed(2);
  });
  const exEmpty = num(n.ex)==null;
  if(r.partial!=null && exEmpty){
    hint.className = "hint show";
    if(r.need > 20){ hint.classList.add("no"); hint.textContent = T("impossible"); }
    else if(r.need <= 0){ hint.classList.add("yes"); hint.textContent = T("already"); }
    else hint.innerHTML = `${T("needExam")} <b>${fmt(Math.ceil(r.need*100 - 1e-9)/100)}</b>`;
  } else hint.className = "hint";
}

/* Bandeau en haut du S2 : moyenne S2 nécessaire pour être admis */
function updateS2Banner(r1){
  const b = document.getElementById("s2-banner");
  if(!b) return;
  if(r1.avg==null){ b.className = "banner"; return; }
  const need = needS2(r1.avg, PASS);
  if(need <= 0){ b.className = "banner show yes"; b.innerHTML = `<span class="ico">🎉</span><span>${T("s2Ok")}</span>`; }
  else if(need > 20){ b.className = "banner show no"; b.innerHTML = `<span class="ico">⚠️</span><span>${T("s2Ko")}</span>`; }
  else { b.className = "banner show info"; b.innerHTML = `<span class="ico">🎯</span><span>${T("s2Need")} <b>${fmt(Math.ceil(need*100 - 1e-9)/100)}</b> ${T("s2NeedEnd")}</span>`; }
}

function updateAll(){
  const { r1, r2, g } = calcAll();
  ["s1","s2"].forEach(k=>{
    const r = k==="s1"?r1:r2;
    r.modules.forEach((mm,i)=>{
      const el = document.getElementById(`mavg-${k}-${i}`);
      if(el) el.innerHTML = mm.avg!=null ? `${T("avg")} : <b dir="ltr">${fmt(mm.avg)}</b>` : "";
    });
    SEMESTERS[k].forEach(m=>m.subjects.forEach(updateSubject));
  });
  updateS2Banner(r1);
  const set = (id,v)=>{ const e=document.getElementById(id); if(e) e.textContent = fmt(v); };
  set("d-s1", r1.avg); set("d-s2", r2.avg); set("d-g", g);
  const st = document.getElementById("d-status");
  if(st){ st.textContent = g==null ? "" : (g>=PASS ? "✅ "+T("admis") : "❌ "+T("ajourne")); st.className = "st " + (g==null?"":g>=PASS?"pass":"fail"); }
  set("tab-s1", r1.avg); set("tab-s2", r2.avg); set("tab-res", g);
  renderResult(r1, r2, g);
  checkCelebrations(r1, r2, g);
}

/* ---------------- Simulation ---------------- */
function simItemHTML(s1, target){
  const need = needS2(s1, target);
  let c, txt;
  if(need <= 0){ c = "ok"; txt = `<div class="nd small">${T("simOk")}</div>`; }
  else if(need > 20){ c = "ko"; txt = `<div class="nd small">${T("simKo")}</div>`; }
  else { c = "mid"; txt = `<div class="nd">${fmt(Math.ceil(need*100 - 1e-9)/100)}</div>`; }
  return `<div class="sim-item ${c}"><div class="tg">${T("target")} <b>${target}</b></div>${txt}</div>`;
}
function simCustomOut(s1){
  const t = num(store.goal);
  if(t==null || isNaN(t) || s1==null) return "";
  const need = needS2(s1, t);
  if(need <= 0) return `<span style="color:var(--ok)">${T("simOk")}</span>`;
  if(need > 20) return `<span style="color:var(--bad)">${T("simKo")}</span>`;
  return `${T("simNeed")} <b>${fmt(Math.ceil(need*100 - 1e-9)/100)}</b> ${T("simAtS2")}`;
}
function simHTML(r1){
  if(r1.avg==null) return `<div class="card sim"><div class="card-title">🔮 ${T("simTitle")}</div><div class="card-sub" style="margin:0">${T("simNoS1")}</div></div>`;
  return `<div class="card sim">
    <div class="card-title">🔮 ${T("simTitle")}</div>
    <div class="card-sub">${T("simSub")} <b>${fmt(r1.avg)}</b></div>
    <div class="sim-grid">${SIM_TARGETS.map(t=>simItemHTML(r1.avg, t)).join("")}</div>
    <div class="sim-custom">
      <span>${T("simCustom")}</span>
      <input id="goal-input" inputmode="decimal" placeholder="15" value="${esc(store.goal)}">
      <span class="out" id="goal-out">${simCustomOut(r1.avg)}</span>
    </div>
    ${!r1.complete ? `<div class="sim-warn">${T("simProv")}</div>` : ""}
  </div>`;
}

/* ---------------- Result tab ---------------- */
function renderResult(r1, r2, g){
  const sec = document.getElementById("sec-res");
  const L = store.lang;
  const pct = g==null ? 0 : Math.max(0, Math.min(1, g/20));
  const C = 2*Math.PI*62;
  const prov = !(r1.complete && r2.complete);
  const empty = r1.avg==null && r2.avg==null;
  let h = "";
  if(empty){
    h += `<div class="card" style="text-align:center;padding:28px;color:var(--muted)">⚓<br><br>${T("noData")}</div>`;
  }
  h += `<div class="res-hero" ${empty ? 'style="display:none"':''}>
    <div class="ring">
      <svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="62" stroke="rgba(255,255,255,.15)" stroke-width="12" fill="none"/>
      <circle cx="70" cy="70" r="62" stroke="${g==null?'#fff':g>=PASS?'#f4d58d':'#ff8a8a'}" stroke-width="12" fill="none" stroke-linecap="round"
        stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pct)}" style="transition:stroke-dashoffset .6s"/></svg>
      <div class="center"><div><div class="big">${fmt(g)}</div><div class="sm">/ 20</div></div></div>
    </div>
    <div class="res-info">
      <h3>${T("general")}</h3>
      ${g!=null ? `<div class="decision ${g>=PASS?'pass':'fail'}">${g>=PASS?'✅ '+T("admis"):'❌ '+T("ajourne")}</div>` : ""}
      ${bestLevel(r1, r2, g) ? `<button class="btn replay" data-replay>🎉 ${T("replay")}</button>` : ""}
      <div class="mention">${mention(g)}</div><br>
      ${g!=null && g<PASS ? `<div class="prov">${T("toPass")} <b dir="ltr">${fmt(PASS-g)}</b> ${T("points")}</div>` : ""}
      <span class="formula" dir="ltr">(2 × ${fmt(r1.avg)} + 3 × ${fmt(r2.avg)}) / 5 = ${fmt(g)}</span>
      ${prov && g!=null ? `<div class="prov">⚠️ ${T("provisional")}</div>` : ""}
    </div>
  </div>
  <div class="sem-cards">
    ${[["s1",r1],["s2",r2]].map(([k,r])=>`
      <div class="card sem-card"><div class="t">${T(k)}</div>
        <div class="v" style="color:${r.avg==null?'var(--muted)':r.avg>=10?'var(--ok)':'var(--bad)'}">${fmt(r.avg)}</div>
        <div class="s">${r.done} ${T("of")} ${r.total} ${T("complete")}</div>
        <div class="bar"><i style="width:${r.done/r.total*100}%"></i></div>
      </div>`).join("")}
  </div>
  ${simHTML(r1)}
  <div class="card export">
    <div class="card-title">📄 ${T("exportTitle")}</div>
    <div class="card-sub">${T("exportSub")}</div>
    <div class="row">
      <input id="name-input" placeholder="${T("namePh")}" value="${esc(store.name)}" autocomplete="name">
      <button class="btn prim" data-export="pdf">📄 ${T("pdf")}</button>
      <button class="btn gold" data-export="img">🖼 ${T("img")}</button>
    </div>
  </div>`;
  [["s1",r1],["s2",r2]].forEach(([k,r])=>{
    h += `<div class="tbl-title">${T("detail")} — ${T(k)}</div>
    <table><thead><tr><th>${T("subject")}</th><th class="n">${T("avg")}</th></tr></thead><tbody>`;
    r.modules.forEach(mm=>{
      h += `<tr class="modrow"><td><b>${mm.m[L]}</b></td><td class="n">${fmt(mm.avg)}</td></tr>`;
      mm.m.subjects.forEach(s=>{
        const a = shownAvg(s);
        h += `<tr><td style="padding-inline-start:26px;color:var(--muted)">${s[L]}</td>
          <td class="n" style="color:${a==null?'var(--muted)':a>=10?'var(--ok)':'var(--bad)'}">${fmt(a)}</td></tr>`;
      });
    });
    h += `</tbody></table>`;
  });
  h += `<div class="toolbar" style="margin-top:16px">
    <button class="btn ghost" data-reset="all">🗑 ${T("resetAll")}</button></div>`;
  sec.innerHTML = h;
}

/* ---------------- Relevé de notes : version PDF (impression) ---------------- */
function today(){
  return new Date().toLocaleDateString(store.lang==="ar" ? "ar-TN" : "fr-FR", { day:"2-digit", month:"2-digit", year:"numeric" });
}
function renderReleveHTML(){
  const { r1, r2, g } = calcAll();
  const L = store.lang;
  let h = `<div class="r-head">
      <div class="school">⚓ ${T("school")}</div>
      <div class="yr">${T("year")}</div>
      <div class="tt">${T("releveTitle")}</div>
    </div>
    <div class="r-meta"><span><b>${T("name")} :</b> ${esc(store.name) || "—"}</span><span><b>${T("date")} :</b> ${today()}</span></div>`;
  [["s1",r1],["s2",r2]].forEach(([k,r])=>{
    h += `<h4>${T(k)}</h4><table><thead><tr><th>${T("subject")}</th><th class="n">${T("avg")}</th></tr></thead><tbody>`;
    r.modules.forEach(mm=>{
      h += `<tr class="modrow"><td>${mm.m[L]}</td><td class="n">${fmt(mm.avg)}</td></tr>`;
      mm.m.subjects.forEach(s=>{ h += `<tr><td class="sub">${s[L]}</td><td class="n">${fmt(shownAvg(s))}</td></tr>`; });
    });
    h += `<tr class="semrow"><td>${T("semAvg")}</td><td class="n">${fmt(r.avg)}</td></tr></tbody></table>`;
  });
  h += `<div class="r-final">
      <div><div>${T("general")}</div><div class="big">${fmt(g)} / 20</div><div dir="ltr" style="font-size:9pt;color:#6b7a90">(2 × ${fmt(r1.avg)} + 3 × ${fmt(r2.avg)}) / 5</div></div>
      <div style="text-align:end"><div>${T("mentionL")} : <b>${mention(g)}</b></div>
        ${g!=null ? `<div class="dec ${g>=PASS?'pass':'fail'}">${T("decision")} : ${g>=PASS?T("admis"):T("ajourne")}</div>` : ""}</div>
    </div>
    <div class="r-foot">${T("releveFoot")}</div>`;
  document.getElementById("releve").innerHTML = h;
}
function exportPDF(){
  renderReleveHTML();
  setTimeout(()=> window.print(), 50);
}
window.addEventListener("beforeprint", renderReleveHTML);

/* ---------------- Relevé de notes : version image (PNG) ---------------- */
function exportImage(){
  const { r1, r2, g } = calcAll();
  const L = store.lang, rtl = L==="ar";
  const W = 900, P = 40, SC = 2;
  const FONT = rtl ? '"Noto Sans Arabic","Segoe UI",Tahoma,sans-serif' : '"Segoe UI",Roboto,Tahoma,sans-serif';

  // Construire la liste des lignes
  const rows = [];
  [["s1",r1],["s2",r2]].forEach(([k,r])=>{
    rows.push({ t:"sem", label:T(k) });
    rows.push({ t:"th" });
    r.modules.forEach(mm=>{
      rows.push({ t:"mod", label:mm.m[L], v:mm.avg });
      mm.m.subjects.forEach(s=> rows.push({ t:"sub", label:s[L], v:shownAvg(s) }));
    });
    rows.push({ t:"semavg", label:T("semAvg"), v:r.avg });
  });
  const HH = { sem:48, th:30, mod:32, sub:28, semavg:46 };
  const headH = 130, metaH = 56, finalH = 140, footH = 50;
  const H = headH + metaH + rows.reduce((a,r)=>a+HH[r.t],0) + finalH + footH + 20;

  const cv = document.createElement("canvas");
  cv.width = W*SC; cv.height = H*SC;
  const c = cv.getContext("2d");
  c.scale(SC, SC);
  c.direction = rtl ? "rtl" : "ltr";
  c.textBaseline = "middle";
  const xS = rtl ? W-P : P, xE = rtl ? P : W-P;
  const alS = rtl ? "right" : "left", alE = rtl ? "left" : "right";
  const txt = (s, x, y, font, color, align)=>{ c.font = font; c.fillStyle = color; c.textAlign = align; c.fillText(s, x, y); };
  const LTR = s => "\u200E" + s + "\u200E";   // force l'ordre gauche→droite (chiffres en arabe)
  const colorOf = v => v==null ? "#9aa6b8" : v>=10 ? "#1f9d6b" : "#d64545";

  // Fond
  c.fillStyle = "#ffffff"; c.fillRect(0,0,W,H);
  // En-tête
  const grd = c.createLinearGradient(0,0,W,headH);
  grd.addColorStop(0,"#0b1f3a"); grd.addColorStop(1,"#1d5fa8");
  c.fillStyle = grd; c.fillRect(0,0,W,headH);
  c.fillStyle = "#e0b04a"; c.fillRect(0,headH-5,W,5);
  txt("⚓ " + T("school"), xS, 40, `800 26px ${FONT}`, "#ffffff", alS);
  txt(T("year"), xS, 72, `500 16px ${FONT}`, "rgba(255,255,255,.85)", alS);
  txt(T("releveTitle"), xS, 102, `800 20px ${FONT}`, "#f4d58d", alS);

  // Nom + date
  let y = headH + metaH/2 + 2;
  txt(`${T("name")} : ${store.name || "—"}`, xS, y, `600 15px ${FONT}`, "#14213d", alS);
  txt(`${T("date")} : ${LTR(today())}`, xE, y, `500 14px ${FONT}`, "#6b7a90", alE);
  y = headH + metaH;

  // Lignes
  rows.forEach(r=>{
    const h = HH[r.t], cy = y + h/2;
    if(r.t==="sem"){
      txt(r.label, xS, cy+6, `800 19px ${FONT}`, "#13325c", alS);
    } else if(r.t==="th"){
      c.fillStyle = "#eef3f9"; c.fillRect(P, y, W-2*P, h);
      txt(T("subject").toUpperCase(), xS + (rtl?-10:10), cy, `700 12px ${FONT}`, "#6b7a90", alS);
      txt(T("avg").toUpperCase(), xE + (rtl?10:-10), cy, `700 12px ${FONT}`, "#6b7a90", alE);
    } else if(r.t==="mod"){
      c.fillStyle = "#f4f7fc"; c.fillRect(P, y, W-2*P, h);
      txt(r.label, xS + (rtl?-10:10), cy, `700 15px ${FONT}`, "#14213d", alS);
      txt(fmt(r.v), xE + (rtl?10:-10), cy, `800 15px ${FONT}`, "#14213d", alE);
    } else if(r.t==="sub"){
      txt(r.label, xS + (rtl?-30:30), cy, `500 14px ${FONT}`, "#4a5568", alS);
      txt(fmt(r.v), xE + (rtl?10:-10), cy, `700 14px ${FONT}`, colorOf(r.v), alE);
    } else if(r.t==="semavg"){
      c.fillStyle = "#13325c"; c.fillRect(P, y+4, W-2*P, 2);
      txt(r.label, xS + (rtl?-10:10), cy+4, `800 16px ${FONT}`, "#13325c", alS);
      txt(fmt(r.v), xE + (rtl?10:-10), cy+4, `900 18px ${FONT}`, colorOf(r.v), alE);
    }
    if(r.t==="mod" || r.t==="sub"){ c.fillStyle = "#e6ecf4"; c.fillRect(P, y+h-1, W-2*P, 1); }
    y += h;
  });

  // Bloc final
  y += 14;
  const bx = P, bw = W-2*P, bh = finalH-24;
  c.fillStyle = "#0b1f3a";
  if(c.roundRect){ c.beginPath(); c.roundRect(bx, y, bw, bh, 14); c.fill(); } else c.fillRect(bx, y, bw, bh);
  txt(T("general"), xS + (rtl?-20:20), y+28, `600 15px ${FONT}`, "rgba(255,255,255,.8)", alS);
  txt(LTR(`${fmt(g)} / 20`), xS + (rtl?-20:20), y+66, `900 36px ${FONT}`, "#f4d58d", alS);
  txt(LTR(`(2 × ${fmt(r1.avg)} + 3 × ${fmt(r2.avg)}) / 5`), xS + (rtl?-20:20), y+bh-18, `500 12px ${FONT}`, "rgba(255,255,255,.65)", alS);
  txt(`${T("mentionL")} : ${mention(g)}`, xE + (rtl?20:-20), y+36, `700 16px ${FONT}`, "#ffffff", alE);
  if(g!=null){
    txt(g>=PASS ? "✅ "+T("admis") : "❌ "+T("ajourne"), xE + (rtl?20:-20), y+72, `900 22px ${FONT}`, g>=PASS ? "#7fe0b4" : "#ff9b9b", alE);
  }
  y += bh;

  // Pied
  txt(T("releveFoot"), W/2, y + footH/2 + 8, `500 12px ${FONT}`, "#9aa6b8", "center");

  // Téléchargement
  const fileName = "releve-notes" + (store.name ? "-" + store.name.trim().replace(/\s+/g,"-") : "") + ".png";
  cv.toBlob(b=>{
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b); a.download = fileName;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=> URL.revokeObjectURL(a.href), 3000);
  }, "image/png");
}

/* ---------------- Messages personnalisés (messages.js) ---------------- */
/* Variantes d'écriture d'un même prénom */
const NAME_ALIASES = {
  med:"mohamed", mohammed:"mohamed", mouhamed:"mohamed", muhammad:"mohamed", mhamed:"mohamed", mohamad:"mohamed", mohammad:"mohamed",
  amine:"amin", ameen:"amin", moamen:"moemen", mouemen:"moemen", mo2men:"moemen", momen:"moemen",
  bahaa:"baha", baha2:"baha", akram:"akrem", wa2el:"wael", wail:"wael", wa2il:"wael", houssam:"houssem", hossem:"houssem", bechir:"bachir", bashir:"bachir",
  achref:"achraf", ahmad:"ahmed", abdellatif:"abdelatif", haddad:"hadded", noomane:"noomen", nooman:"noomen"
};
/* Nettoie un nom : minuscules, sans accents, sans ponctuation, variantes unifiées */
function nameTokens(str){
  return String(str||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/[^a-z0-9\s]/g," ").split(/\s+/).filter(Boolean)
    .map(t => NAME_ALIASES[t] || t);
}
/* Petits mots qu'on peut oublier ou ajouter : "ben", "el"... */
const NAME_PARTICLES = ["ben","bin","ibn","b","el","al","ould"];
/* Distance entre deux mots (nombre de lettres à changer / ajouter / enlever) */
function lev(a, b){
  const d = Array.from({length:a.length+1}, (_,i)=>[i]);
  for(let j=1;j<=b.length;j++) d[0][j] = j;
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++)
    d[i][j] = Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return d[a.length][b.length];
}
/* Forme "phonétique" d'un mot, pour que les différentes façons d'écrire un nom se ressemblent :
   rouayed = roueyed = rwayed, jadlaoui = jadlawi, hadded = haddad, bel5iria = belkhiria, karkny = karkni */
function phon(w){
  return w
    .replace(/3/g,"a").replace(/7/g,"h").replace(/9/g,"k").replace(/5/g,"kh").replace(/8/g,"gh").replace(/2/g,"")
    .replace(/q/g,"k").replace(/ck/g,"k").replace(/c(?=[eiy])/g,"s").replace(/c(?!h)/g,"k").replace(/sh/g,"ch").replace(/ph/g,"f").replace(/dh/g,"d").replace(/th/g,"t")
    .replace(/ou|oo|w/g,"u").replace(/o/g,"u").replace(/ee|ie|y/g,"i").replace(/e/g,"a")
    .replace(/(.)\1+/g,"$1");
}
const skeleton = p => p.replace(/[aiu]/g,"");     // squelette sans voyelles : ruayad -> ryd
/* Deux mots sont "pareils" si leur forme phonétique est identique, ou presque identique pour les mots longs */
function sameWord(a, b){
  if(a===b) return true;
  const pa = phon(a), pb = phon(b);
  if(pa===pb) return true;
  const L = Math.min(pa.length, pb.length);
  if(L < 5) return false;                                  // mots courts (anas/anis, amin/amir) : il faut la même forme
  if(pa[0]===pb[0] && skeleton(pa)===skeleton(pb) && skeleton(pa).length>=3 && lev(pa,pb)<=2) return true;   // même début, mêmes consonnes
  return lev(pa, pb) <= (L >= 8 ? 2 : 1);                  // petite faute de frappe acceptée
}
/* Mots d'un nom de la liste + mots collés deux à deux ("benabdelatif", "medali") */
function entryWords(name){
  const tk = nameTokens(name);
  const raw = String(name).toLowerCase().split(/\s+/).filter(Boolean);
  const out = tk.slice();
  for(let i=0;i<tk.length-1;i++) out.push(tk[i]+tk[i+1]);
  for(let i=0;i<raw.length-1;i++) out.push(raw[i]+raw[i+1]);
  return out;
}
/* ---------- Noms écrits en arabe ----------
   On transforme les lettres arabes en lettres latines, puis on compare avec la liste.
   En arabe les voyelles courtes ne s'écrivent pas : "مؤمن" = m-u-m-n doit correspondre à "moemen". */
const AR_LETTERS = {
  "ا":"a","أ":"a","إ":"a","آ":"a","ٱ":"a","ب":"b","ت":"t","ث":"t","ج":"j","ح":"h","خ":"kh","د":"d","ذ":"d",
  "ر":"r","ز":"z","س":"s","ش":"ch","ص":"s","ض":"d","ط":"t","ظ":"d","ع":"3","غ":"gh","ف":"f","ق":"k","ك":"k",
  "ل":"l","م":"m","ن":"n","ه":"h","ة":"a","و":"u","ي":"i","ى":"a","ئ":"i","ؤ":"u","ء":"","پ":"b","ڤ":"v","گ":"g","چ":"ch"
};
const AR_PARTICLES = ["بن","بنت","ابن","إبن","ولد","بو"];
const isArabic = t => /[\u0621-\u064A]/.test(t);
/* Découpe un nom arabe en mots translittérés : "مؤمن الطرابلسي" -> ["mumn","trablsi"] */
function arabicTokens(str){
  const clean = String(str||"").replace(/[\u064B-\u065F\u0670\u0640]/g,"")   // harakat + tatweel
    .replace(/عبد\s+ال/g,"عبدال").replace(/[^\u0621-\u064A\s]/g," ");
  return clean.split(/\s+/).filter(t => t && !AR_PARTICLES.includes(t)).map(t=>{
    if(t.length>3 && t.startsWith("ال")) t = t.slice(2);       // article : الطرابلسي -> طرابلسي
    if(t.endsWith("ه") && t.length>2) t = t.slice(0,-1)+"ة";   // ه finale = ة
    return [...t].map(c => AR_LETTERS[c] ?? "").join("").replace(/nb/g,"mb").replace(/(.)\1+/g,"$1");
  }).filter(Boolean);
}
/* Forme latine "proche de l'arabe" (on garde e pour le distinguer de a) */
function latinForAr(w){
  return w
    .replace(/3/g,"a").replace(/7/g,"h").replace(/9/g,"k").replace(/5/g,"kh").replace(/8/g,"gh").replace(/2/g,"")
    .replace(/q/g,"k").replace(/ck/g,"k").replace(/c(?=[eiy])/g,"s").replace(/c(?!h)/g,"k").replace(/sh/g,"ch")
    .replace(/ph/g,"f").replace(/dh/g,"d").replace(/th/g,"t")
    .replace(/(ou|oo|w)(?=[aeiouy])/g,"W")        // "ou"/"w" devant une voyelle = consonne و (rouayed, wael)
    .replace(/ou|oo|w/g,"u").replace(/o/g,"u").replace(/ee|ie|y/g,"i")
    .replace(/(.)\1+/g,"$1");
}
const LAT_V = "aeiu";
/* Une lettre arabe et une lettre latine vont-elles ensemble ? */
function arCompat(ar, la){
  if(ar===la) return true;
  if(ar==="u") return la==="W";             // و
  if(ar==="a") return la==="e";
  if(ar==="i") return la==="e";
  if(ar==="3") return LAT_V.includes(la);   // ع = n'importe quelle voyelle (noomen = نعمان)
  return false;
}
/* Compare un mot arabe translittéré avec un mot latin.
   Gratuit : sauter une voyelle latine (sauf la 1ère lettre), sauter un ع. Sinon chaque différence coûte 1. */
function arMatch(ar, latin){
  const la = latinForAr(latin), n = ar.length, m = la.length;
  const INF = 99, d = Array.from({length:n+1}, ()=>Array(m+1).fill(INF));
  d[0][0] = 0;
  for(let i=0;i<=n;i++) for(let j=0;j<=m;j++){
    const c = d[i][j]; if(c>=INF) continue;
    if(j<m){
      const free = LAT_V.includes(la[j]) && j>0;          // voyelle courte latine absente en arabe
      d[i][j+1] = Math.min(d[i][j+1], c + (free?0:1));
    }
    if(i<n) d[i+1][j] = Math.min(d[i+1][j], c + (ar[i]==="3"?0:1));
    if(i<n && j<m) d[i+1][j+1] = Math.min(d[i+1][j+1], c + (arCompat(ar[i], la[j])?0:1));
  }
  return d[n][m] <= (n>=6 ? 1 : 0);
}

/* Cherche le message de l'étudiant : tous les mots tapés doivent ressembler aux mots d'UN SEUL nom de la liste.
   Marche avec les lettres latines ET arabes. */
function findCustomMessage(name){
  if(typeof CUSTOM_MESSAGES==="undefined") return null;
  const str = String(name||"");
  const ar = isArabic(str) ? arabicTokens(str) : [];
  let typed = nameTokens(str);
  const core = typed.filter(t => !NAME_PARTICLES.includes(t));
  if(core.length) typed = core;
  if(!typed.length && !ar.length) return null;
  const glued = typed.join("");
  const found = CUSTOM_MESSAGES.filter(e=>{
    const words = entryWords(e.name);
    const okLatin = typed.every(t => words.some(x => sameWord(t, x)));
    const okArabic = ar.every(t => words.some(x => arMatch(t, x)));
    if(okLatin && okArabic) return true;
    // nom latin tapé tout collé : "rouayedkarkni"
    return !ar.length && typed.length===1 && glued.length>=8 && sameWord(glued, nameTokens(e.name).filter(t=>!NAME_PARTICLES.includes(t)).join(""));
  });
  return found.length===1 ? found[0].msg : null;   // 0 ou plusieurs résultats => message normal
}

/* ---------------- Célébration quand on réussit 🎉 ---------------- */
let celebrateArmed = false;   // true seulement quand l'utilisateur vient de taper une note

/* Les cases vides comptent comme 0 : une moyenne ≥ 10 est donc une réussite garantie */
function passedLevels(r1, r2, g){
  const ok = r => r.avg!=null && r.avg>=PASS;
  return {
    s1: ok(r1),
    s2: ok(r2),
    g: g!=null && g>=PASS
  };
}
function bestLevel(r1, r2, g){
  const p = passedLevels(r1, r2, g);
  return p.g ? "g" : p.s2 ? "s2" : p.s1 ? "s1" : null;
}
function checkCelebrations(r1, r2, g){
  const p = passedLevels(r1, r2, g);
  store.cel = store.cel || {};
  let show = null;
  ["s1","s2","g"].forEach(k=>{
    if(p[k] && !store.cel[k] && celebrateArmed) show = k;   // le plus important gagne (g > s2 > s1)
    store.cel[k] = p[k];                                     // retombe à false si la moyenne passe sous 10
  });
  save();
  if(show) celebrate(show, r1, r2, g);
}

function celebrate(level, r1, r2, g){
  if(!r1){ const a = calcAll(); r1 = a.r1; r2 = a.r2; g = a.g; }
  const avg = level==="g" ? g : level==="s2" ? r2.avg : r1.avg;
  const name = (store.name||"").trim();
  const custom = findCustomMessage(name);
  const title = custom ? esc(custom) : name ? `${T("bravo")} ${esc(name)} !` : `${T("bravo")} !`;
  const text = level==="g" ? T("celebG") : level==="s2" ? T("celebS2") : T("celebS1");
  const big = level==="g";
  closeModal();
  const ov = document.createElement("div");
  ov.className = "modal-overlay";
  ov.innerHTML = `<div class="modal celebrate ${big?"big":""}" role="dialog" aria-modal="true">
      <div class="cel-emoji">${big ? "🏆" : "🎉"}</div>
      <h2 class="cel-title ${custom?"custom":""}" dir="auto">${title}</h2>
      <p class="cel-text">${text}</p>
      <div class="cel-avg"><span>${T("withAvg")}</span><b dir="ltr">${fmt(avg)} / 20</b></div>
      <button class="btn gold cel-close" data-close>${T("celebClose")}</button>
    </div>`;
  document.body.appendChild(ov);
  confetti(big ? 2 : 1);
  try{ navigator.vibrate && navigator.vibrate(big ? [80,60,80,60,200] : [60,40,120]); }catch(e){}
}

/* Fenêtre de bienvenue : demande le prénom une seule fois */
function showWelcome(){
  closeModal();
  const ov = document.createElement("div");
  ov.className = "modal-overlay";
  ov.innerHTML = `<div class="modal welcome" role="dialog" aria-modal="true">
      <div class="cel-emoji">⚓</div>
      <h2 class="cel-title">${T("welcomeTitle")}</h2>
      <p class="cel-text">${T("welcomeText")}</p>
      <input id="welcome-name" placeholder="${T("welcomePh")}" autocomplete="name" maxlength="60" dir="auto">
      <div class="modal-actions">
        <button class="btn ghost-n" data-welcome="skip">${T("welcomeSkip")}</button>
        <button class="btn gold" data-welcome="ok">${T("welcomeOk")}</button>
      </div>
    </div>`;
  document.body.appendChild(ov);
  setTimeout(()=>{ const i = document.getElementById("welcome-name"); if(i) i.focus(); }, 250);
}
function closeWelcome(saveName){
  if(saveName){
    const v = (document.getElementById("welcome-name")||{}).value || "";
    if(v.trim()) store.name = v.trim();
  }
  store.welcomed = true; save(); closeModal();
  const ni = document.getElementById("name-input"); if(ni) ni.value = store.name || "";
}
function closeModal(){ document.querySelectorAll(".modal-overlay").forEach(m=>m.remove()); }

/* Confettis (sans librairie) */
function confetti(power){
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = document.createElement("canvas");
  cv.className = "confetti";
  document.body.appendChild(cv);
  const c = cv.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio||1, 2);
  const resize = ()=>{ cv.width = innerWidth*dpr; cv.height = innerHeight*dpr; c.setTransform(dpr,0,0,dpr,0,0); };
  resize(); addEventListener("resize", resize);
  const colors = ["#e0b04a","#f4d58d","#1d5fa8","#4fa3ff","#1f9d6b","#ffffff","#ff6b6b","#b388ff"];
  const parts = [];
  const burst = (x, y, angle, n)=>{
    for(let i=0;i<n;i++){
      const a = angle + (Math.random()-.5)*0.9, v = 9 + Math.random()*9;
      parts.push({ x, y, vx:Math.cos(a)*v, vy:Math.sin(a)*v, w:6+Math.random()*6, h:8+Math.random()*8,
        r:Math.random()*Math.PI, vr:(Math.random()-.5)*0.4, color:colors[i%colors.length],
        shape:Math.random()<.25 ? "circle" : "rect", life:0 });
    }
  };
  const n = reduce ? 40 : 110*power;
  const fire = ()=>{
    burst(0, innerHeight, -Math.PI/3, n/2);              // canon en bas à gauche
    burst(innerWidth, innerHeight, -2*Math.PI/3, n/2);    // canon en bas à droite
  };
  fire();
  if(power>1 && !reduce){ setTimeout(fire, 700); setTimeout(()=>burst(innerWidth/2, innerHeight*0.35, -Math.PI/2, 120), 1300); }
  let t0 = performance.now();
  (function frame(now){
    c.clearRect(0,0,innerWidth,innerHeight);
    parts.forEach(p=>{
      p.vy += 0.28; p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life++;
      c.save(); c.translate(p.x, p.y); c.rotate(p.r);
      c.fillStyle = p.color;
      if(p.shape==="circle"){ c.beginPath(); c.arc(0,0,p.w/2,0,Math.PI*2); c.fill(); }
      else c.fillRect(-p.w/2, -p.h/2, p.w, p.h*Math.abs(Math.cos(p.life*0.1))+2);
      c.restore();
    });
    for(let i=parts.length-1;i>=0;i--) if(parts[i].y > innerHeight+40) parts.splice(i,1);
    if(parts.length && now - t0 < 9000) requestAnimationFrame(frame);
    else { removeEventListener("resize", resize); cv.remove(); }
  })(t0);
}

/* ---------------- Thème (clair / sombre) ---------------- */
function applyTheme(){
  let dark = store.theme;
  if(dark==null){ try{ dark = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }catch(e){ dark = "light"; } }
  const isDark = dark==="dark";
  document.body.classList.toggle("dark", isDark);
  const b = document.getElementById("theme-btn");
  b.textContent = isDark ? "☀️" : "🌙";
  b.title = isDark ? T("light") : T("dark");
  b.setAttribute("aria-label", b.title);
}

/* ---------------- Language / tabs ---------------- */
function applyLang(){
  const L = store.lang;
  document.documentElement.lang = L;
  document.documentElement.dir = L==="ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i]").forEach(e=> e.textContent = T(e.dataset.i));
  document.querySelectorAll("[data-lang]").forEach(b=> b.classList.toggle("on", b.dataset.lang===L));
  document.title = T("title") + " — " + T("subtitle");
  document.body.classList.add("simmode");
  renderSemester("s1"); renderSemester("s2");
  updateAll();
  applyTheme();
}
function applyTab(){
  document.querySelectorAll("[data-tab]").forEach(b=> b.classList.toggle("on", b.dataset.tab===store.tab));
  document.querySelectorAll(".section").forEach(s=> s.classList.toggle("on", s.id==="sec-"+store.tab));
}

/* ---------------- Events ---------------- */
document.addEventListener("click", e=>{
  const lb = e.target.closest("[data-lang]");
  if(lb){ store.lang = lb.dataset.lang; save(); applyLang(); return; }
  const tb = e.target.closest("[data-tab]");
  if(tb){ store.tab = tb.dataset.tab; save(); applyTab(); window.scrollTo({top:0,behavior:"smooth"}); return; }
  if(e.target.closest("#theme-btn")){
    store.theme = document.body.classList.contains("dark") ? "light" : "dark";
    save(); applyTheme(); return;
  }
  if(e.target.closest("[data-replay]")){ const a = calcAll(); const l = bestLevel(a.r1, a.r2, a.g); if(l) celebrate(l, a.r1, a.r2, a.g); return; }
  const wb = e.target.closest("[data-welcome]");
  if(wb){ closeWelcome(wb.dataset.welcome==="ok"); return; }
  if(e.target.closest("[data-close]") || e.target.classList.contains("modal-overlay")){
    if(document.querySelector(".modal.welcome")) closeWelcome(false); else closeModal();
    return;
  }
  const ex = e.target.closest("[data-export]");
  if(ex){ ex.dataset.export==="pdf" ? exportPDF() : exportImage(); return; }
  const rb = e.target.closest("[data-reset]");
  if(rb){
    const k = rb.dataset.reset;
    if(!confirm(k==="all" ? T("confirmAll") : T("confirmReset"))) return;
    if(k==="all") store.notes = {};
    else SEMESTERS[k].forEach(m=>m.subjects.forEach(s=> delete store.notes[s.id]));
    save(); applyLang();
  }
});
document.addEventListener("input", e=>{
  const inp = e.target;
  // Objectif personnel (simulation) : mise à jour sans tout redessiner
  if(inp.id==="goal-input"){
    store.goal = inp.value; save();
    const v = num(inp.value);
    inp.style.borderColor = (v!==null && isNaN(v)) ? "var(--bad)" : "";
    const out = document.getElementById("goal-out");
    if(out) out.innerHTML = simCustomOut(calcSemester("s1").avg);
    return;
  }
  // Nom pour le relevé
  if(inp.id==="name-input"){ store.name = inp.value; save(); return; }
  // Notes
  if(!inp.dataset || !inp.dataset.s) return;
  const v = num(inp.value);
  inp.classList.toggle("bad", v!==null && isNaN(v));
  (store.notes[inp.dataset.s] ||= {})[inp.dataset.k] = inp.value;
  save();
  celebrateArmed = true; updateAll(); celebrateArmed = false;
});
/* Enter => next field ; Échap => fermer la fenêtre */
document.addEventListener("keydown", e=>{
  if(e.target.id==="welcome-name" && e.key==="Enter"){ closeWelcome(true); return; }
  if(e.key==="Escape" && document.querySelector(".modal-overlay")){
    if(document.querySelector(".modal.welcome")) closeWelcome(false); else closeModal();
    return;
  }
  if(e.key==="Enter" && e.target.dataset && e.target.dataset.s){
    e.preventDefault();
    const all = [...document.querySelectorAll(".section.on input[data-s]")];
    const i = all.indexOf(e.target); if(all[i+1]) all[i+1].focus();
  }
});

applyLang(); applyTab();
if(!store.welcomed && !store.name) setTimeout(showWelcome, 400);

/* ---------------- Application Android (PWA) ---------------- */
/* Enregistre le service worker pour que le site s'installe comme une application et marche hors ligne */
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load", ()=> navigator.serviceWorker.register("sw.js").catch(()=>{}));
}
```

## 6. `manifest.json`

```json
{
  "name": "Calcul Moyenne — 2ème Prépa Académie Navale",
  "short_name": "Moyenne Navale",
  "description": "Calcule ta moyenne de 2ème année prépa à l'Académie Navale (S1, S2, moyenne générale, simulation).",
  "lang": "fr",
  "start_url": "./index.html",
  "scope": "./",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#0b1f3a",
  "theme_color": "#0b1f3a",
  "icons": [
    { "src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

## 7. `sw.js`

```js
/* =========================================
   sw.js — Service Worker : permet au site de marcher SANS internet
   👉 Après chaque modification du site, augmente le numéro de VERSION
      (v1 → v2 → v3...) pour que les téléphones téléchargent la nouvelle version.
   ========================================= */
const VERSION = "v6";
const CACHE = "moyenne-navale-" + VERSION;
const FILES = [
  "./", "./index.html", "./style.css", "./data.js", "./messages.js", "./script.js", "./manifest.json",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png"
];

/* Installation : on met tous les fichiers en mémoire */
self.addEventListener("install", e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});

/* Activation : on supprime les anciennes versions */
self.addEventListener("activate", e=>{
  e.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

/* Requêtes : d'abord internet (pour avoir la dernière version), sinon la mémoire (hors ligne) */
self.addEventListener("fetch", e=>{
  if(e.request.method!=="GET") return;
  e.respondWith(
    fetch(e.request)
      .then(res=>{
        const copy = res.clone();
        caches.open(CACHE).then(c=>c.put(e.request, copy));
        return res;
      })
      .catch(()=>caches.match(e.request, { ignoreSearch:true }).then(r=> r || caches.match("./index.html")))
  );
});
```

