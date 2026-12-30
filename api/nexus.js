import crypto from 'crypto';
import { INDEX } from '../nexus-engine/_build/index.mjs';
import { CORE } from '../nexus-engine/_build/system.mjs';

// NEXUS 2.0 members page. One shared code, server-side check, 30-day cookie.
const PASS_HASH = '2b3576320ead277aa5f13d452ef55e30f1d448748fdc30447c50a2f69b371b1f';
const TOKEN = '126b21a0ed10f356ece4692fb4652d9357898a6d8f4adb75781a1dd26f98c828';
const COOKIE = 'nx_gate';
const MAX_AGE = 60 * 60 * 24 * 30;

const DOC = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NEXUS 2.0 — Career Advisory · LYC Partners</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;450;500;600&display=swap">
<style>
:root{
  --r:14px;
  --mag:#E6007E; --mag2:#FF2E9A;
  --bg:#070707; --bg2:#0B0B0B; --panel:#0F0F0F; --panel2:#141414;
  --line:#242424; --line2:#1B1B1B;
  --ink:#F7F5F2; --ink2:#C7C1B9; --muted:#8B8580; --faint:#5E5A55;
  --shadow:0 24px 60px rgba(0,0,0,.55);
  --glow:rgba(230,0,126,.30);
}
html[data-theme="light"] .orb circle[fill^="url"]{opacity:.35}
html[data-theme="light"]{
  --mag:#C4006A; --mag2:#E6007E;
  --bg:#FBFAF7; --bg2:#FFFFFF; --panel:#FFFFFF; --panel2:#F4F1EB;
  --line:#DED8CD; --line2:#E9E4DA;
  --ink:#141210; --ink2:#3B3630; --muted:#6E675C; --faint:#9A9288;
  --shadow:0 24px 60px rgba(30,20,10,.14);
  --glow:rgba(196,0,106,.22);
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;max-width:100%}
body{background:var(--bg);color:var(--ink);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;font-size:14px;
  -webkit-font-smoothing:antialiased;min-height:100vh;overflow-x:hidden}
body::before{content:"";position:fixed;inset:-20% -10% auto -10%;height:520px;pointer-events:none;z-index:0;
  background:radial-gradient(560px 380px at 18% 0%,var(--glow),transparent 70%)}
::selection{background:var(--mag);color:#fff}
a{color:inherit;text-decoration:none}
button{font-family:inherit}
.serif{font-family:'Playfair Display',Georgia,serif}
.lab{font-size:9.5px;letter-spacing:.20em;text-transform:uppercase;color:var(--muted);font-weight:500}

/* ---------- header ---------- */
.top{position:sticky;top:0;z-index:40;height:60px;display:flex;align-items:center;gap:12px;
  padding:0 18px;border-bottom:1px solid var(--line2);background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(14px)}
.mark{display:flex;align-items:center;gap:9px}
.sq{width:8px;height:8px;background:var(--mag);flex:none}
.wm{font-size:11.5px;letter-spacing:.19em;text-transform:uppercase;font-weight:600}
.wm i{font-style:normal;color:var(--muted);letter-spacing:.06em;text-transform:none;font-weight:400;font-size:11px}
.tr{margin-left:auto;display:flex;align-items:center;gap:8px}
.ibtn{width:34px;height:34px;border-radius:9px;border:1px solid var(--line);background:var(--panel);color:var(--ink2);
  display:grid;place-items:center;cursor:pointer}
.ibtn:hover{border-color:var(--mag);color:var(--ink)}
.ghost{border:1px solid var(--line);background:var(--panel);border-radius:9px;padding:8px 12px;font-size:11.5px;color:var(--ink2);cursor:pointer;display:flex;align-items:center;gap:7px}
.ghost:hover{border-color:var(--mag);color:var(--ink)}
.pillbtn{border:0;background:var(--mag);color:#fff;border-radius:999px;padding:8px 15px;font-size:11px;letter-spacing:.10em;
  text-transform:uppercase;font-weight:600;cursor:pointer}
.pillbtn:hover{background:var(--mag2)}
.avbtn{width:32px;height:32px;border-radius:50%;background:var(--panel2);border:1px solid var(--line);color:var(--ink);font-size:10.5px;font-weight:600;cursor:pointer}

/* ---------- chat stage ---------- */
.stage{position:relative;z-index:1;max-width:760px;margin:0 auto;padding:34px 18px 150px;min-height:calc(100vh - 60px)}
.intro{text-align:center;padding:14px 0 8px}
.intro h1{font-family:'Playfair Display',Georgia,serif;font-weight:500;font-size:clamp(27px,4.4vw,38px);line-height:1.1;letter-spacing:-.02em;margin:16px 0 10px}
.intro p{margin:0 auto;max-width:52ch;font-size:13.2px;line-height:1.65;color:var(--ink2)}
.intro p b{color:var(--ink);font-weight:500}
.thread{display:flex;flex-direction:column;gap:22px;margin-top:26px}
.msg{display:flex;gap:12px;align-items:flex-start}
.msg .mini{width:30px;height:30px;flex:none;border-radius:50%;border:1px solid var(--line);background:var(--panel);display:grid;place-items:center;overflow:hidden}
.msg .body{max-width:62ch}
.msg .body p{margin:0 0 9px;font-size:13.8px;line-height:1.68;color:var(--ink)}
.msg .body p:last-child{margin-bottom:0}
.msg .body strong{font-weight:600}
.mine{justify-content:flex-end}
.mine .body{background:var(--panel2);border:1px solid var(--line);border-radius:14px 14px 4px 14px;padding:11px 14px;max-width:52ch}
.mine .body p{color:var(--ink)}
.src{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.srct{font-size:10.5px;padding:3px 9px;border:1px solid var(--line);border-radius:999px;color:var(--ink2);background:var(--panel);display:inline-flex;gap:6px;align-items:center}
.srct i{width:4px;height:4px;background:var(--mag);border-radius:50%}
.typing{display:flex;gap:4px;align-items:center;padding:2px 0}
.typing i{width:5px;height:5px;border-radius:50%;background:var(--muted);animation:bl 1.1s infinite}
.typing i:nth-child(2){animation-delay:.16s}
.typing i:nth-child(3){animation-delay:.32s}
@keyframes bl{0%,60%,100%{opacity:.25;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}

/* ---------- composer ---------- */
.composer{position:fixed;left:0;right:0;bottom:0;z-index:30;padding:10px 18px 16px;
  background:linear-gradient(to top,var(--bg) 62%,color-mix(in srgb,var(--bg) 60%,transparent))}
.cwrap{max-width:760px;margin:0 auto}
.box{border:1px solid var(--line);background:var(--panel);border-radius:16px;padding:10px 12px 8px;box-shadow:var(--shadow)}
.box:focus-within{border-color:var(--mag)}
.row1{display:flex;align-items:flex-end;gap:10px}
textarea{flex:1;border:0;outline:0;resize:none;background:transparent;color:var(--ink);font-family:inherit;font-size:13.8px;
  line-height:1.5;max-height:140px;padding:6px 2px;min-height:26px}
textarea::placeholder{color:var(--faint)}
.send{width:34px;height:34px;border-radius:50%;border:0;background:var(--mag);color:#fff;cursor:pointer;display:grid;place-items:center;flex:none}
.send:hover{background:var(--mag2)}
.send:disabled{opacity:.45;cursor:default}
.modes{display:flex;align-items:center;gap:3px;padding:0 2px 8px;border-bottom:1px solid var(--line2);margin-bottom:7px}
.mode{border:1px solid transparent;background:transparent;color:var(--muted);font-size:11px;padding:4px 10px;border-radius:999px;cursor:pointer}
.mode:hover{color:var(--ink)}
.mode.on{background:var(--panel2);color:var(--ink);border-color:var(--line)}
.libtoggle{margin-left:auto;display:flex;gap:6px;align-items:center;font-size:10.5px;color:var(--muted);cursor:pointer;white-space:nowrap}
.libtoggle input{accent-color:var(--mag);width:13px;height:13px;cursor:pointer}
.libtoggle.on{color:var(--ink)}
.row2{display:flex;align-items:center;gap:6px;padding:6px 0 2px}
.chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;-webkit-mask-image:linear-gradient(to right,#000 90%,transparent);mask-image:linear-gradient(to right,#000 90%,transparent);padding-right:12px}
.chips::-webkit-scrollbar{display:none}
.chip{white-space:nowrap;font-size:11px;border:1px solid var(--line);background:var(--bg2);border-radius:999px;padding:5px 10px;color:var(--ink2);cursor:pointer}
.chip:hover{border-color:var(--mag);color:var(--ink)}
.foot{font-size:10.5px;color:var(--faint);text-align:center;margin-top:9px;letter-spacing:.02em}
.foot b{color:var(--muted);font-weight:500}

/* ---------- orb ---------- */
.orb{position:relative;display:inline-grid;place-items:center}
.orb svg{display:block;overflow:visible}
.orb .rot{transform-origin:50% 50%;animation:spin 22s linear infinite}
.orb .rot2{transform-origin:50% 50%;animation:spin 14s linear infinite reverse}
.orb .pulse{animation:pul 3.4s ease-in-out infinite}
.orb .p2{animation:pul 3.4s ease-in-out infinite .7s}
.orb .p3{animation:pul 3.4s ease-in-out infinite 1.5s}
.orb .p4{animation:pul 3.4s ease-in-out infinite 2.2s}
.orb.speaking .rot{animation-duration:6s}
.orb.speaking .rot2{animation-duration:4s}
.orb.speaking .core{animation:beat .9s ease-in-out infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pul{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes beat{0%,100%{r:6.5}50%{r:8.5}}
.intro .orb{width:88px;height:88px}
.mini .orb{width:20px;height:20px}

/* ---------- drawer ---------- */
.scrim{position:fixed;inset:0;background:rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .2s;z-index:50}
.scrim.on{opacity:1;pointer-events:auto}
.drawer{position:fixed;top:0;right:0;height:100%;width:440px;max-width:94vw;z-index:60;background:var(--bg2);
  border-left:1px solid var(--line);box-shadow:var(--shadow);transform:translateX(102%);transition:transform .26s cubic-bezier(.3,.8,.3,1);
  display:flex;flex-direction:column}
.drawer.on{transform:translateX(0)}
.dh{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line2)}
.dh .t{font-family:'Playfair Display',Georgia,serif;font-size:19px}
.dh .x{margin-left:auto;width:30px;height:30px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink2);cursor:pointer;display:grid;place-items:center}
.tabs{display:flex;gap:4px;padding:10px 12px;border-bottom:1px solid var(--line2);overflow-x:auto;scrollbar-width:none}
.tabs::-webkit-scrollbar{display:none}
.tab{border:0;background:transparent;color:var(--muted);font-size:11.5px;padding:6px 9px;border-radius:999px;cursor:pointer;white-space:nowrap}
.tab.on{background:var(--mag);color:#fff;font-weight:600}
.dbody{flex:1;overflow-y:auto;padding:16px}
.pane{display:none}
.pane.on{display:block}
.card{background:var(--panel);border:1px solid var(--line2);border-radius:var(--r);padding:14px;margin-bottom:12px}
.card.mag{border-color:color-mix(in srgb,var(--mag) 45%,var(--line));background:color-mix(in srgb,var(--mag) 7%,var(--panel))}
.ch{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.ch h3{margin:0;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink);font-weight:600}
.ch .sp{margin-left:auto;font-size:10.5px;color:var(--muted)}
.stat{display:flex;gap:8px}
.stat .n{font-family:'Playfair Display',Georgia,serif;font-size:26px;line-height:1}
.stat .n em{color:var(--mag);font-style:normal}
.stat .l{font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-top:8px}
.bar{height:4px;background:var(--panel2);border-radius:3px;overflow:hidden;margin-top:10px}
.bar i{display:block;height:100%;background:var(--mag);width:37%}
.row{display:flex;gap:10px;align-items:flex-start;padding:11px 0;border-top:1px solid var(--line2)}
.row:first-child{border-top:0;padding-top:2px}
.dot{width:6px;height:6px;background:var(--mag);margin-top:6px;flex:none}
.row .tt{font-size:12.6px;line-height:1.4;color:var(--ink)}
.row .dd{font-size:11px;color:var(--muted);margin-top:3px;line-height:1.5}
.pill{font-size:10px;padding:3px 8px;border-radius:999px;border:1px solid var(--line);color:var(--ink2);background:var(--panel2);white-space:nowrap}
.pill.mag{background:color-mix(in srgb,var(--mag) 12%,transparent);border-color:color-mix(in srgb,var(--mag) 40%,var(--line));color:var(--mag)}
.pill.ok{background:color-mix(in srgb,#3BA55D 12%,transparent);border-color:color-mix(in srgb,#3BA55D 40%,var(--line));color:#2E8B4C}
html[data-theme="dark"] .pill.ok{color:#8FD9A9}
.pill.warn{background:color-mix(in srgb,#D98324 14%,transparent);border-color:color-mix(in srgb,#D98324 40%,var(--line));color:#B06A16}
html[data-theme="dark"] .pill.warn{color:#EDBE7C}
table{width:100%;border-collapse:collapse}
th{text-align:left;font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--faint);font-weight:500;padding:8px 0 8px 8px;border-bottom:1px solid var(--line2)}
td{padding:9px 0 9px 8px;border-bottom:1px solid var(--line2);font-size:12px;vertical-align:top;color:var(--ink)}
tr:last-child td{border-bottom:0}
.bands{display:flex;flex-direction:column;gap:9px}
.band{display:flex;align-items:center;gap:8px}
.band .nm{font-size:11.5px;color:var(--ink2);width:132px;flex:none}
.band .sh{display:flex;gap:3px}
.band .sh i{width:15px;height:5px;background:var(--line);border-radius:2px}
.band .sh i.f{background:var(--mag)}
.band .lv{font-size:10.5px;color:var(--muted);margin-left:auto}
.big{font-family:'Playfair Display',Georgia,serif;font-size:17px;line-height:1.5;color:var(--ink);margin:0}

/* ---------- connection sheet ---------- */
.modal{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(0,0,0,.6);backdrop-filter:blur(4px);overflow-y:auto}
.modal.on{display:flex}
.sheet{width:100%;max-width:560px;background:var(--bg2);border:1px solid var(--line);border-radius:18px;padding:0;overflow:hidden;box-shadow:var(--shadow)}
.sh-h{padding:18px 20px 12px;border-bottom:1px solid var(--line2);display:flex;align-items:center;gap:10px}
.sh-h .t{font-family:'Playfair Display',Georgia,serif;font-size:22px}
.sh-h .x{margin-left:auto;background:none;border:0;color:var(--muted);font-size:20px;cursor:pointer;line-height:1}
.sh-b{padding:18px 20px;max-height:70vh;overflow-y:auto}
.sh-f{padding:12px 20px 18px;border-top:1px solid var(--line2);display:flex;gap:8px;align-items:center}
.opt{display:flex;gap:10px;align-items:flex-start;border:1px solid var(--line);border-radius:12px;padding:12px;margin-bottom:9px;background:var(--panel);cursor:pointer}
.opt.on{border-color:var(--mag);background:color-mix(in srgb,var(--mag) 7%,var(--panel))}
.opt .t{font-size:12.8px}
.opt .d{font-size:11px;color:var(--muted);margin-top:3px;line-height:1.5}
.opt .rt{margin-left:auto}
input[type=text],input[type=password],select{width:100%;height:40px;padding:0 11px;font-size:13px;font-family:inherit;
  color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:9px;outline:none}
input:focus,select:focus{border-color:var(--mag)}
.field{margin-bottom:11px}
.field label{display:block;font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-bottom:6px}
.note{font-size:11px;color:var(--muted);line-height:1.6}
.note b{color:var(--ink);font-weight:500}
pre{background:var(--panel2);border:1px solid var(--line2);border-radius:10px;padding:12px;font-size:11px;line-height:1.6;
  color:var(--ink2);white-space:pre-wrap;word-break:break-word;margin:0 0 10px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;max-height:210px;overflow:auto}
.copy{border:1px solid var(--line);background:var(--panel);border-radius:8px;padding:6px 10px;font-size:10.5px;color:var(--ink2);cursor:pointer}
.copy:hover{border-color:var(--mag);color:var(--ink)}
.toast{position:fixed;left:50%;bottom:132px;transform:translateX(-50%) translateY(10px);background:var(--ink);color:var(--bg);
  padding:9px 14px;border-radius:999px;font-size:11.5px;opacity:0;transition:.22s;z-index:90;pointer-events:none}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}

/* ---------- mobile ---------- */
@media (max-width:760px){
  .stage{padding:22px 14px 160px}
  .intro h1{font-size:26px}
  .drawer{width:100%;max-width:100%}
  .composer{padding:8px 12px 12px}
  .top{padding:0 12px}
  .wm i{display:none}
}

.chint{margin:0 auto 14px;max-width:520px;display:flex;align-items:center;gap:9px;justify-content:center;
  font:500 12px/1.4 var(--sans);letter-spacing:.02em;color:#e6e2df;background:rgba(236,0,140,.09);
  border:1px solid rgba(236,0,140,.35);padding:9px 14px;cursor:pointer}
.chint:hover{background:rgba(236,0,140,.16)}
.chint .pin{width:6px;height:6px;border-radius:50%;background:var(--mag);box-shadow:0 0 8px var(--mag)}

.pgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px}
.pgrid .opt{margin:0;padding:10px 11px;flex-direction:column;gap:2px}
.pgrid .opt .t{font-size:12px;font-weight:600}
.pgrid .opt .d{font-size:10.5px;margin-top:1px}
.pgrid .opt:last-child:nth-child(odd){grid-column:span 2}
</style>
</head>
<body>

<header class="top">
  <div class="mark"><span class="sq"></span><span class="wm">NEXUS <i>2.0 &nbsp;· career advisory</i></span></div>
  <div class="tr">
    <button class="ibtn" id="themeBtn" onclick="toggleTheme()" title="Light / dark" aria-label="Light or dark">
      <svg id="themeIcon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 13.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 9.5z"/></svg>
    </button>
    <button class="ghost" onclick="openDrawer('progress')">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="4" width="7" height="7" rx="1.4"/><rect x="13.5" y="4" width="7" height="7" rx="1.4"/><rect x="3.5" y="13" width="7" height="7" rx="1.4"/><rect x="13.5" y="13" width="7" height="7" rx="1.4"/></svg>
      Panels
    </button>
    <button class="avbtn" onclick="openDrawer('profile')" title="Your profile">KH</button>
  </div>
</header>

<main class="stage" id="stage">
  <div class="intro" id="intro">
    <span class="orb" id="orbMain"></span>
    <h1><span id="greet">Good afternoon</span>, Kevin.</h1>
    <p><b>A senior-level thinking partner, from LYC Partners.</b> Career architecture, board readiness, cross-border roles, interview preparation — and the patterns underneath them. Every answer names where it came from, and it runs on your own model — your key stays in this browser. The panels hold your plan, your reports and your record.</p>
    <div class="chint" id="chint" onclick="openConnect()"><span class="pin"></span>Connect your model to start — one key, forty seconds. Until then the answers are samples.</div>
  </div>

  <div class="thread" id="thread"></div>
</main>

<div class="composer">
  <div class="cwrap">
    <div class="box">
      <div class="modes">
        <button class="mode on" data-m="advise" onclick="setMode('advise')">Advise</button>
        <button class="mode" data-m="plan" onclick="setMode('plan')">Plan</button>
        <button class="mode" data-m="reflect" onclick="setMode('reflect')">Reflect</button>
        <label class="libtoggle" id="libWrap"><input type="checkbox" id="libOnly" onchange="setLib(this.checked)"><span>Library only</span></label>
      </div>
      <div class="row1">
        <textarea id="input" rows="1" placeholder="Ask NEXUS anything — a decision, a room, a market…"></textarea>
        <button class="send" id="sendBtn" onclick="send()" title="Send">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M5 12h13M12 5l7 7-7 7"/></svg>
        </button>
      </div>
      <div class="row2">
        <div class="chips">
          <button class="chip" onclick="ask('I am at a crossroads on my next role and I cannot tell if I am coasting.')">Careers at a crossroads</button>
          <button class="chip" onclick="ask('I lead the China arm of a foreign group and the real decisions happen without me in the room.')">Cross-border role</button>
          <button class="chip" onclick="ask('I am at the top and I have no one left to think out loud with.')">Executive isolation</button>
          <button class="chip" onclick="ask('I have a board meeting in two weeks and the board is split on strategy.')">Boardroom prep</button>
          <button class="chip" onclick="ask('My company is running an AI transformation and I am not sure I am the one to lead it.')">AI transformation</button>
        </div>
      </div>
    </div>
    <div class="foot" id="foot"><b>Invitation only</b> · your file is seen only by you</div>
  </div>
</div>

<div class="scrim" id="scrim" onclick="closeDrawer()"></div>

<aside class="drawer" id="drawer" aria-hidden="true">
  <div class="dh">
    <div class="t">Panels</div>
    <button class="x" onclick="closeDrawer()" aria-label="Close">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
  </div>
  <div class="tabs" id="tabs">
    <button class="tab on" data-p="progress" onclick="openDrawer('progress')">Progress</button>
    <button class="tab" data-p="plan" onclick="openDrawer('plan')">Plan</button>
    <button class="tab" data-p="reports" onclick="openDrawer('reports')">Reports</button>
    <button class="tab" data-p="library" onclick="openDrawer('library')">Library</button>
    <button class="tab" data-p="profile" onclick="openDrawer('profile')">Profile</button>
    <button class="tab" data-p="connect" onclick="openDrawer('connect')">Connect</button>
  </div>

  <div class="dbody">
    <!-- progress -->
    <div class="pane on" id="p-progress">
      <div class="card mag">
        <div class="ch"><h3>Where you are</h3><span class="sp">week 6</span></div>
        <div class="stat"><div><div class="n">3 <em>/ 8</em></div><div class="l">sessions held</div></div></div>
        <div class="bar"><i></i></div>
        <div class="note" style="margin-top:9px">Session 3 is Thursday at 14:00. Prep is already open.</div>
      </div>
      <div class="card">
        <div class="ch"><h3>What moved</h3><span class="sp">since Friday</span></div>
        <div class="row"><span class="dot"></span><div><div class="tt">A new field note landed in the library</div><div class="dd">On China-speed decision rights, written from a November session.</div></div></div>
        <div class="row"><span class="dot"></span><div><div class="tt">Your target statement has a second draft</div><div class="dd">The version that survives a board conversation.</div></div></div>
        <div class="row"><span class="dot"></span><div><div class="tt">Two of your twelve companies answered</div><div class="dd">One wants a conversation in January. One passed, with a reason worth keeping.</div></div></div>
      </div>
      <div class="card">
        <div class="ch"><h3>Open decisions</h3><span class="sp">2</span></div>
        <div class="row"><span class="pill warn">Due this week</span><div><div class="tt">Whether to take the second-market remit seriously</div><div class="dd">Opened 12 March · last touched after session 2</div></div></div>
        <div class="row"><span class="pill">Open</span><div><div class="tt">Board seat: wait for the right chair, or take the adjacent one now</div><div class="dd">Opened 4 November · no date set</div></div></div>
      </div>
    </div>

    <!-- plan -->
    <div class="pane" id="p-plan">
      <div class="card">
        <div class="ch"><h3>Eight sessions · one market</h3><span class="sp">16 weeks</span></div>
        <table>
          <thead><tr><th style="width:26px">#</th><th>What you leave holding</th><th style="width:56px"></th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Where you are, in writing</td><td><span class="pill ok">Held</span></td></tr>
            <tr><td>2</td><td>The target statement, and the first report</td><td><span class="pill ok">Held</span></td></tr>
            <tr><td>3</td><td>Three questions for the room, in order</td><td><span class="pill mag">Next</span></td></tr>
            <tr><td>4</td><td>Twelve companies, ranked and named</td><td><span class="pill">Queued</span></td></tr>
            <tr><td>5</td><td>The conversation, opened</td><td><span class="pill">Queued</span></td></tr>
            <tr><td>6</td><td>Two markets, one written decision</td><td><span class="pill">Queued</span></td></tr>
            <tr><td>7</td><td>Round-by-round prep</td><td><span class="pill">Queued</span></td></tr>
            <tr><td>8</td><td>The decision, and your first ninety days</td><td><span class="pill">Queued</span></td></tr>
          </tbody>
        </table>
      </div>
      <div class="card">
        <div class="ch"><h3>Target statement</h3><span class="pill mag">v2</span></div>
        <p class="big">A China-grown operator who can hold a P&amp;L in two markets, rebuild a team twice without losing the second layer, and say no to a strategy that only works in a spreadsheet.</p>
      </div>
    </div>

    <!-- reports -->
    <div class="pane" id="p-reports">
      <div class="card">
        <div class="ch"><h3>The written record</h3><span class="sp">every 2nd session</span></div>
        <div class="row"><div><div class="tt">Where you are, and what changed</div><div class="dd">Closes session 2 · 12 Nov 2026</div></div><div style="margin-left:auto"><span class="pill ok">Ready</span></div></div>
        <div class="row"><div><div class="tt">The room you are entering</div><div class="dd">Closes session 4 · after Thursday</div></div><div style="margin-left:auto"><span class="pill">Queued</span></div></div>
        <div class="row"><div><div class="tt">Two markets, one decision</div><div class="dd">Closes session 6</div></div><div style="margin-left:auto"><span class="pill">Queued</span></div></div>
        <div class="row"><div><div class="tt">Closing record</div><div class="dd">Decision, reasoning, first ninety days</div></div><div style="margin-left:auto"><span class="pill">Queued</span></div></div>
      </div>
    </div>

    <!-- library -->
    <div class="pane" id="p-library">
      <div class="card">
        <div class="ch"><h3>What the advisor reads</h3><span class="sp">searchable</span></div>
        <input type="text" placeholder="Search — a market, a role, a decision" style="margin-bottom:10px">
        <div class="row"><div><div class="tt">Who decides for China</div><div class="dd">Field note · November 2026 · market table with source lines</div></div></div>
        <div class="row"><div><div class="tt">The second-market remit</div><div class="dd">White paper · six remits, two that failed</div></div></div>
        <div class="row"><div><div class="tt">Interview · a CHRO who rebuilt twice</div><div class="dd">Recorded · 41 minutes</div></div></div>
        <div class="row"><div><div class="tt">Webinar · the team you inherit</div><div class="dd">58 minutes · checklist at the end</div></div></div>
        <div class="row"><div><div class="tt">Your session 2 · transcript</div><div class="dd">Held in your file · seen only by you</div></div></div>
      </div>
    </div>

    <!-- profile -->
    <div class="pane" id="p-profile">
      <div class="card">
        <div class="ch"><h3>The record</h3><span class="pill ok">Current</span></div>
        <div class="row"><div><div class="tt">CV</div><div class="dd">Standardised · updated 8 December</div></div></div>
        <div class="row"><div><div class="tt">Four roles, two markets, fourteen years</div><div class="dd">The spine every answer is built on</div></div></div>
        <div class="row"><div><div class="tt">What you will not do</div><div class="dd">Five refusals you gave in session 1</div></div></div>
      </div>
      <div class="card">
        <div class="ch"><h3>Where you stand</h3><span class="sp">no numbers, by design</span></div>
        <div class="bands">
          <div class="band"><span class="nm">Cross-function reach</span><span class="sh"><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i></i></span><span class="lv">Strong</span></div>
          <div class="band"><span class="nm">Two-market P&amp;L</span><span class="sh"><i class="f"></i><i class="f"></i><i></i><i></i><i></i></span><span class="lv">Developing</span></div>
          <div class="band"><span class="nm">Team rebuild</span><span class="sh"><i class="f"></i><i class="f"></i><i class="f"></i><i></i><i></i></span><span class="lv">Developing</span></div>
          <div class="band"><span class="nm">Board readiness</span><span class="sh"><i class="f"></i><i></i><i></i><i></i><i></i></span><span class="lv">To build</span></div>
        </div>
      </div>
    </div>

    <!-- connect -->
    <div class="pane" id="p-connect">
      <div class="card mag">
        <div class="ch"><h3>Your own model</h3><span class="sp" id="llmState">not connected</span></div>
        <p class="note" style="margin:0 0 10px">NEXUS runs on the model you already pay for. Paste a key once — it stays in this browser, goes only to that provider, and never reaches LYC. The engine, the corpus and the coaching voice travel with it.</p>
        <button class="pillbtn" style="width:100%" onclick="openConnect()">Connect a model</button>
      </div>
      <div class="card">
        <div class="ch"><h3>Use NEXUS elsewhere</h3><span class="sp">portable</span></div>
        <div class="row"><div><div class="tt">Inside ChatGPT, Claude or Gemini</div><div class="dd">Copy the NEXUS system prompt into a custom GPT, a Claude project or a Gemini gem.</div></div></div>
        <div class="row"><div><div class="tt">As an API</div><div class="dd">Point your own tools at the NEXUS endpoint and pass your key.</div></div></div>
        <div class="row"><div><div class="tt">Across the ecosystem</div><div class="dd">The same advisor behind every room and every library you already have access to.</div></div></div>
        <button class="ghost" style="width:100%;justify-content:center;margin-top:10px" onclick="openPortable()">Open the portable kit</button>
      </div>
    </div>
  </div>
</aside>

<!-- connect modal -->
<div class="modal" id="connectModal">
  <div class="sheet">
    <div class="sh-h"><div class="t">Connect your model</div><button class="x" onclick="closeModal('connectModal')">×</button></div>
    <div class="sh-b">
      <div class="pgrid">
        <div class="opt on" data-p="openai" onclick="pickProvider(this,'openai')"><div class="t">OpenAI</div><div class="d">works from the browser</div></div>
        <div class="opt" data-p="deepseek" onclick="pickProvider(this,'deepseek')"><div class="t">DeepSeek</div><div class="d">cheapest, works in browser</div></div>
        <div class="opt" data-p="openrouter" onclick="pickProvider(this,'openrouter')"><div class="t">OpenRouter</div><div class="d">one key, most models</div></div>
        <div class="opt" data-p="ark" onclick="pickProvider(this,'ark')"><div class="t">Doubao · Ark</div><div class="d">OpenAI-compatible</div></div>
        <div class="opt" data-p="custom" onclick="pickProvider(this,'custom')"><div class="t">Custom</div><div class="d">any /chat/completions</div></div>
        <div class="opt" data-p="coze" onclick="pickProvider(this,'coze')"><div class="t">Coze</div><div class="d">needs a relay</div></div>
        <div class="opt" data-p="anthropic" onclick="pickProvider(this,'anthropic')"><div class="t">Claude · Gemini</div><div class="d">needs a relay</div></div>
      </div>

      <div class="field" style="margin-top:6px"><label>API key</label><input type="password" id="cKey" placeholder="paste your key" autocomplete="off"></div>
      <div id="keyFields">
        <div class="field"><label>Model</label><input type="text" id="cModel" value="gpt-4o-mini"></div>
        <div class="field"><label>Base URL</label><input type="text" id="cBase" value="https://api.openai.com/v1"></div>
      </div>
      <p class="note" id="cNote">Stored in this browser only. Nothing is sent anywhere except your chosen provider.</p>
      <p class="note" style="color:var(--dim)">The NEXUS engine travels with your key — the prompt, the voice and the corpus passages are assembled here before the call.</p>
    </div>
    <div class="sh-f">
      <button class="copy" onclick="clearKey()">Clear key</button>
      <button class="pillbtn" style="margin-left:auto" onclick="saveKey()">Save &amp; test</button>
    </div>
  </div>
</div>

<!-- portable modal -->
<div class="modal" id="portableModal">
  <div class="sheet">
    <div class="sh-h"><div class="t">Portable kit</div><button class="x" onclick="closeModal('portableModal')">×</button></div>
    <div class="sh-b">
      <div class="ch"><h3>1 · System prompt</h3><span class="sp">paste into any model</span></div>
      <pre id="sysprompt"></pre>
      <button class="copy" onclick="copySys()">Copy system prompt</button>

      <div class="ch" style="margin-top:18px"><h3>2 · Endpoint</h3><span class="pill warn">Not live yet</span></div>
      <pre>POST https://www.lyc-intelligence.app/api/nexus
Authorization: Bearer &lt;your key&gt;
Content-Type: application/json

{ "messages": [{ "role": "user", "content": "…" }] }</pre>
      <p class="note">The endpoint exists as a design, not as a service. Turning it on means a small server relay in front of the model, so keys never sit in a browser — that is a decision, not a click.</p>

      <div class="ch" style="margin-top:18px"><h3>3 · Inside ChatGPT / Claude / Gemini</h3></div>
      <p class="note">A custom GPT, a Claude project or a Gemini gem takes the system prompt above and behaves like NEXUS. The library it can reach is the limit: until the endpoint is live, it carries what you paste, not what LYC has written.</p>
    </div>
    <div class="sh-f"><button class="copy" style="margin-left:auto" onclick="closeModal('portableModal')">Close</button></div>
  </div>
</div>

<div class="toast" id="toast"></div>

<script>
/* ---------- state ---------- */
var LS_THEME='nx_theme', LS_LLM='nx_llm';
var S={provider:'openai',base:'https://api.openai.com/v1',model:'gpt-4o-mini',key:''};

/* ---------- orb ---------- */
function orbSVG(size){
  var k=size/74;
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 100 100">'
  +'<defs><radialGradient id="og'+size+'"><stop offset="0%" stop-color="var(--mag2)" stop-opacity=".95"/><stop offset="70%" stop-color="var(--mag)" stop-opacity=".25"/><stop offset="100%" stop-color="var(--mag)" stop-opacity="0"/></radialGradient></defs>'
  +'<circle cx="50" cy="50" r="34" fill="url(#og'+size+')" opacity=".55"/>'
  +'<g class="rot"><circle cx="50" cy="50" r="30" fill="none" stroke="var(--mag)" stroke-opacity=".38" stroke-width=".8" stroke-dasharray="2 5"/></g>'
  +'<g class="rot2"><path d="M50 26 L74 50 L50 74 L26 50 Z" fill="none" stroke="currentColor" stroke-opacity=".16" stroke-width=".8"/><circle cx="50" cy="50" r="24" fill="none" stroke="currentColor" stroke-opacity=".22" stroke-width=".7"/>'
  +'<circle cx="50" cy="26" r="2.1" fill="var(--mag)" class="pulse"/><circle cx="74" cy="50" r="1.7" fill="currentColor" class="p2"/>'
  +'<circle cx="50" cy="74" r="1.9" fill="var(--mag)" class="p3"/><circle cx="26" cy="50" r="1.5" fill="currentColor" class="p4"/></g>'
  +'<circle cx="50" cy="50" r="7" fill="var(--mag)" class="core" opacity=".92"/>'
  +'<circle cx="50" cy="50" r="12" fill="none" stroke="var(--mag)" stroke-opacity=".5" stroke-width=".9"/>'
  +'</svg>';
}
function mountOrbs(){
  var a=document.getElementById('orbMain'); if(a) a.innerHTML=orbSVG(88);
}
mountOrbs();

/* ---------- theme ---------- */
var sunSVG='<path d="M12 4v2.2M12 17.8V20M4 12h2.2M17.8 12H20M6.2 6.2l1.6 1.6M16.2 16.2l1.6 1.6M6.2 17.8l1.6-1.6M16.2 7.8l1.6-1.6"/><circle cx="12" cy="12" r="3.4"/>';
var moonSVG='<path d="M20 13.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 9.5z"/>';
function applyTheme(t){
  document.documentElement.setAttribute('data-theme',t);
  var ic=document.getElementById('themeIcon');
  if(ic) ic.innerHTML=(t==='dark'?sunSVG:moonSVG);
  try{localStorage.setItem(LS_THEME,t);}catch(e){}
}
function toggleTheme(){
  var cur=document.documentElement.getAttribute('data-theme');
  applyTheme(cur==='dark'?'light':'dark');
}
window.toggleTheme=toggleTheme;
(function(){
  var t='dark';
  try{ t=localStorage.getItem(LS_THEME)||'dark'; }catch(e){}
  if(!t) t='dark';
  applyTheme(t);
})();

/* ---------- drawer ---------- */
function openDrawer(p){
  document.getElementById('drawer').className='drawer on';
  document.getElementById('scrim').className='scrim on';
  document.getElementById('drawer').setAttribute('aria-hidden','false');
  var panes=document.querySelectorAll('.pane');
  for(var i=0;i<panes.length;i++) panes[i].className='pane'+(panes[i].id==='p-'+p?' on':'');
  var tabs=document.querySelectorAll('.tab');
  for(var j=0;j<tabs.length;j++) tabs[j].className='tab'+(tabs[j].getAttribute('data-p')===p?' on':'');
}
function closeDrawer(){
  document.getElementById('drawer').className='drawer';
  document.getElementById('scrim').className='scrim';
  document.getElementById('drawer').setAttribute('aria-hidden','true');
}
window.openDrawer=openDrawer; window.closeDrawer=closeDrawer;

/* ---------- modals ---------- */
function openModal(id){ document.getElementById(id).className='modal on'; }
function closeModal(id){ document.getElementById(id).className='modal'; }
window.openModal=openModal; window.closeModal=closeModal;
function openConnect(){ syncFields(); openModal('connectModal'); }
window.openConnect=openConnect;
function openPortable(){ document.getElementById('sysprompt').textContent=buildSystem('').sys; openModal('portableModal'); }
window.openPortable=openPortable;

var SYS='You are NEXUS, the career advisor of LYC Partners, for the leaders LYC works with.\nYou work on executive transitions: a decision, a room the person is walking into, a market, or what LYC has seen before.\nRules:\n1. Be direct and specific. No motivational language.\n2. Never invent numbers, client names or outcomes. If you do not know, say so.\n3. When you use a source, name it in one line: the person\'s file, a session, or a written LYC note.\n4. Never show a numeric score or band value. Strengths are described in words.\n5. Anything that turns on a real decision goes to the person\'s human advisor, and you say so before being asked.\n6. Keep answers short enough to think about.\n7. The person does the thinking, not you. Listen for what is not said, summarise before you ask, and ask one open question at a time.\n8. Hold the person\'s own agenda. Do not sell LYC, do not widen the question, do not answer a question they did not ask.\n9. Close every exchange with what they will do and by when — a commitment in their words, not a suggestion in yours.';

/* ---------- toast ---------- */
var toastT=null;
function toast(m){
  var el=document.getElementById('toast');
  el.textContent=m; el.className='toast on';
  clearTimeout(toastT); toastT=setTimeout(function(){el.className='toast';},1900);
}
window.toast=toast;

/* ---------- llm config ---------- */
function loadLLM(){
  try{
    var raw=localStorage.getItem(LS_LLM);
    if(raw){ var o=JSON.parse(raw); if(o&&o.base){ S=o; } }
  }catch(e){}
  syncFields(); paintState();
}
function syncFields(){
  var b=document.getElementById('cBase'), m=document.getElementById('cModel'), k=document.getElementById('cKey');
  if(b) b.value=S.base; if(m) m.value=S.model; if(k&&S.key) k.value=S.key;
  var kf=document.getElementById('keyFields');
  if(kf) kf.style.display=(S.provider==='lyc'?'none':'block');
  var opts=document.querySelectorAll('.opt');
  for(var i=0;i<opts.length;i++) opts[i].className='opt'+(opts[i].getAttribute('data-p')===S.provider?' on':'');
}
function pickProvider(el,p){
  var kf=document.getElementById('keyFields');
  if(kf) kf.style.display=(S.provider==='lyc'?'none':'block');
  var opts=document.querySelectorAll('.opt');
  for(var i=0;i<opts.length;i++) opts[i].className='opt';
  el.className='opt on';
  S.provider=p;
  var b=document.getElementById('cBase');
  if(p==='deepseek'){ b.value='https://api.deepseek.com/v1'; document.getElementById('cModel').value='deepseek-chat';
    document.getElementById('cNote').innerHTML='DeepSeek is OpenAI-compatible and allows browser calls, so this works with no relay. <b>deepseek-chat</b> is the fast one; <b>deepseek-reasoner</b> thinks longer and costs more, which for a coaching conversation usually buys nothing.'; return; }
  if(p==='openai'){ b.value='https://api.openai.com/v1'; }
  if(p==='openrouter'){ b.value='https://openrouter.ai/api/v1'; }
  if(p==='anthropic'){ b.value='https://api.anthropic.com/v1'; }
  if(p==='lyc'){ b.value='(server-side)'; document.getElementById('cModel').value='doubao-seed-1-6'; }
  if(p==='ark'){ b.value='https://ark.cn-beijing.volces.com/api/v3'; document.getElementById('cModel').value='doubao-seed-1-6'; }
  if(p==='coze'){ b.value='https://api.coze.cn/v3'; document.getElementById('cModel').value='bot_id_here'; }
  if(p==='coze'){
    document.getElementById('cNote').innerHTML='Coze bots are not OpenAI-shaped: the call is <b>POST /v3/chat</b> with a bot_id, then polling <b>/v3/chat/retrieve</b> and <b>/v3/conversation/message/list</b> for the reply. That is a 40-line adapter, not a setting. Fields are here so the shape is clear.';
    return;
  }
  if(p==='lyc'){
    document.getElementById('cNote').innerHTML='The LYC model runs on the live site: the stored engine prompt plus retrieval over the corpus, called through our own route. It needs no key, and it only works where the route exists — on <b>www.lyc-intelligence.app/Nexus</b>, not in this preview.';
    return;
  }
  if(p==='ark'){
    document.getElementById('cNote').innerHTML='Ark is OpenAI-compatible, so this works today: key from the Volcengine console, and a model name or endpoint id (ep-…) in the model field.';
    return;
  }
  document.getElementById('cNote').textContent=(p==='anthropic')
    ? 'Anthropic and Google block browser calls. This needs a server relay before it can work — the field is here so the shape is clear, not because it is live.'
    : 'Stored in this browser only. Nothing is sent anywhere except your chosen provider.';
}
window.pickProvider=pickProvider;
function paintState(){
  var st=document.getElementById('llmState');
  var foot=document.getElementById('foot');
  if(!st) return;
  if(S.provider==='lyc'){
    st.textContent='LYC model · server-side';
    st.className='sp';
    if(foot) foot.innerHTML='<b>LYC model</b> · answers read the corpus · no key needed';
    return;
  }
  var ch=document.getElementById('chint');
  if(ch) ch.style.display=(S.key?'none':'flex');
  if(S.key){
    st.textContent='connected · '+S.model;
    st.className='sp';
    if(foot) foot.innerHTML='<b>Your model</b> · '+S.model+' · reading the LYC corpus';
  } else {
    st.textContent='not connected';
    if(foot) foot.innerHTML='<b>Sample answers</b> · connect your model to make it live';
  }
}
function saveKey(){
  var base=document.getElementById('cBase').value.trim();
  var model=document.getElementById('cModel').value.trim();
  var key=document.getElementById('cKey').value.trim();
  if(!key){ toast('Add a key first'); return; }
  S.base=base.replace(/\/$/,''); S.model=model; S.key=key;
  try{ localStorage.setItem(LS_LLM,JSON.stringify(S)); }catch(e){}
  paintState();
  toast('Saved · testing '+model);
  closeModal('connectModal');
  testLLM();
}
window.saveKey=saveKey;
function clearKey(){
  S.key='';
  try{ localStorage.removeItem(LS_LLM); }catch(e){}
  var k=document.getElementById('cKey'); if(k) k.value='';
  paintState(); toast('Key cleared');
}
window.clearKey=clearKey;

/* ---------- chat ---------- */
var msgs=[];

var MODE='advise', LIBONLY=false;
function setMode(m){
  MODE=m;
  var b=document.querySelectorAll('.mode');
  for(var i=0;i<b.length;i++) b[i].className='mode'+(b[i].getAttribute('data-m')===m?' on':'');
}
window.setMode=setMode;
function setLib(v){
  LIBONLY=!!v;
  var w=document.getElementById('libWrap');
  if(w) w.className='libtoggle'+(LIBONLY?' on':'');
  var cb=document.getElementById('libOnly'); if(cb) cb.checked=LIBONLY;
  toast(LIBONLY?'Answers will use the library only':'Library restriction off');
}
window.setLib=setLib;

/* the sample library this build ships with — in production this is an index, not ten strings */
var KB=[
 {s:'Field note · Who decides for China',t:'In the sessions behind this note, the companies that moved fastest had a single decision owner for China sitting outside the region. Where the owner sat inside the region, approval cycles ran three to four weeks longer. Four lessons, each with what was heard, why it matters, and the action to take before the next board cycle.'},
 {s:'White paper · The second-market remit',t:'Six second-market remits were studied and two failed. Both failures shared one shape: the remit reported into the market it was meant to open, and the first-year targets were set by that market. The four that worked had their own P&L line and a chair-level sponsor.'},
 {s:'Interview · a CHRO who rebuilt twice',t:'Rebuilding a team after two reorganisations in eighteen months: keep the second layer, change the first; name the losses out loud in the first week; do not re-run the old operating rhythm for the first ninety days.'},
 {s:'Field note · board composition',t:'Boards read an adjacent seat as a preference. Taking the adjacent chair usually closes the path to the chair itself for two to three years. Visibility while waiting — one paper, one panel, one introduction a quarter — is what keeps the chair conversation alive.'},
 {s:'Your file · session 2',t:'Target statement v2: a China-grown operator who can hold a P&L in two markets, rebuild a team twice without losing the second layer, and say no to a strategy that only works in a spreadsheet. Twelve companies named, three to approach first.'},
 {s:'Field note · interviews, 14 first rounds',t:'Across fourteen first rounds, the question that separated operators from candidates was: if the role were re-scoped tomorrow, which three outcomes would you keep. Candidates who answered with outcomes were advanced twice as often as those who answered with scope.'},
 {s:'Your session 1 · transcript',t:'Five refusals recorded: no pure advisory roles, no turnaround without a mandate, no reporting into a market owner, no relocation before the second-market decision, no board seat without a chair conversation.'},
 {s:'Webinar · the team you inherit',t:'An inherited team needs three things in the first ninety days: a written account of what changed, one visible decision made in public, and a reason for the second layer to stay.'}
];

function kbHits(q){
  var stop='the a an and or of to in for on at by with is are was were be been being this that these those i you your my we our it its as from not no do does did what which who whom how why when where there their they he she them us can could should would will about into than then once'.split(' ');
  var terms=String(q).toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(function(w){return w.length>3 && stop.indexOf(w)<0;});
  var out=[];
  for(var i=0;i<KB.length;i++){
    var t=KB[i].t.toLowerCase(), sc=0;
    for(var j=0;j<terms.length;j++){ if(t.indexOf(terms[j])>=0) sc++; }
    if(sc>0) out.push({s:KB[i].s,t:KB[i].t,sc:sc});
  }
  out.sort(function(a,b){return b.sc-a.sc;});
  return out.slice(0,3).filter(function(x){return x.sc>=2;});
}

function buildSystem(q){
  var base=SYS;
  if(MODE==='plan'){ base+='\n\nMODE — PLAN: work on the engagement plan. Use GROW as the rail: where the person wants to end up, where they actually are, what the options are, what they will do first. Close with the single next action and the date it has to happen by.'; }
  else if(MODE==='reflect'){ base+='\n\nMODE — REFLECT: do not advise. Reflect back what you heard in their words, name the pattern you notice, then ask one clean open question. Maximum 120 words. No lists, no recommendations.'; }
  else { base+='\n\nMODE — ADVISE: you may recommend, but name the trade-off in the same breath and say when this belongs with the human advisor.'; }
  if(LIBONLY){
    var h=kbHits(q);
    if(!h.length){ return {sys:base,hits:[],grounded:true}; }
    var ctx='\n\nLIBRARY — the only material you may use:\n';
    for(var i=0;i<h.length;i++){ ctx+='['+(i+1)+'] '+h[i].s+' — '+h[i].t+'\n'; }
    ctx+='\nAnswer only from the material above, citing it by its bracketed number and name. If it does not answer the question, say plainly that the library does not cover it, and stop.';
    return {sys:base+ctx,hits:h,grounded:true};
  }
  var r=kbHits(q);
  if(r.length){
    var rc='\n\nMATERIAL FROM THE LYC CORPUS — use it where it applies, and say when you are reasoning beyond it:\n';
    for(var j=0;j<r.length;j++){ rc+='['+(j+1)+'] '+r[j].s+' — '+r[j].t+'\n'; }
    return {sys:base+rc,hits:r,grounded:false};
  }
  return {sys:base,hits:[],grounded:false};
}
var orbSpeaking=false;

function setSpeaking(on){
  var o=document.getElementById('orbMain');
  if(o) o.className='orb'+(on?' speaking':'');
}

function addMsg(who,text,srcs){
  var thread=document.getElementById('thread');
  var wrap=document.createElement('div');
  wrap.className='msg'+(who==='me'?' mine':'');
  if(who==='me'){
    wrap.innerHTML='<div class="body"><p></p></div>';
    wrap.querySelector('p').textContent=text;
  } else {
    wrap.innerHTML='<div class="mini">'+orbSVG(20)+'</div><div class="body"><p></p></div>';
    var ps=String(text).split('\n\n');
    var body=wrap.querySelector('.body');
    body.innerHTML='';
    for(var i=0;i<ps.length;i++){
      var p=document.createElement('p'); p.textContent=ps[i]; body.appendChild(p);
    }
    if(srcs&&srcs.length){
      var s=document.createElement('div'); s.className='src';
      for(var j=0;j<srcs.length;j++){
        var t=document.createElement('span'); t.className='srct';
        t.innerHTML='<i></i>'+srcs[j];
        s.appendChild(t);
      }
      body.appendChild(s);
    }
  }
  thread.appendChild(wrap);
  window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'});
  return wrap;
}

function typing(){
  var thread=document.getElementById('thread');
  var w=document.createElement('div');
  w.className='msg'; w.id='typing';
  w.innerHTML='<div class="mini">'+orbSVG(20)+'</div><div class="body"><div class="typing"><i></i><i></i><i></i></div></div>';
  thread.appendChild(w);
  window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'});
}
function clearTyping(){ var t=document.getElementById('typing'); if(t) t.remove(); }

var SCRIPT=[
  {k:/crossroads|coasting|obsolescence|stuck|bored|plateau/i,t:'That is the Skill Obsolescence Curve. People reach director level, master the scope, and the learning curve flattens. The job gets easier and the resume gets weaker, and most people notice at year seven, not year three.\n\nThe question is not whether to leave. It is whether the role still changes you, or you stopped changing inside it.',s:['Engine · S1 career crossroads','Pattern · Skill Obsolescence Curve']},
  {k:/china arm|subsidiary|headquarter|foreign group|expat|decisions happen without me/i,t:'This is the Headquarter-Subsidiary Trust Gap, sitting on top of a difference in how agreement works. In London, agreement is explicit: you say yes in the room and that means you are on board. In many East Asian institutional settings, agreement in the room means you will not cause the group to lose face — and the decision happens in the corridors after.\n\nYou are not failing at this. You are running a decision protocol that does not match the environment.',s:['Engine · S3 cross-border role','Pattern · HQ-Subsidiary Trust Gap']},
  {k:/at the top|no one.*talk|isolat|lonely|alone at/i,t:'This is structural, not personal, and every person in your seat has it. Each layer you move up costs you one layer of direct contact with the work. By the time you are running the thing, you are three or four layers from what actually happens: the information is filtered, the feedback is filtered, and people behave differently around you.\n\nIt is not that you have become distant. It is that the position creates distance.\n\nWho was the last person you could say something unfinished to?',s:['Engine · S5 executive isolation','Pattern · Executive Loneliness Structure']},
  {k:/board meeting|boardroom|board is split|present.*strategy/i,t:'Two weeks out, and the problem is not the deck. It is that the board is not aligned going into the room, and you are not sure where you want to land either. Present one view and half the room pushes back; present options and you get indecision.\n\nThis is Stakeholder Map Drift. Original investors want the core protected, newer investors need growth because they bought at a higher price, independents are thinking about how it looks, and your executive team is positioning for scope. Everyone is talking strategy; nobody is naming the incentive underneath it.\n\nStart with the board, not the deck. Who sits in which camp, and what does each of them actually get if they win?',s:['Engine · S7 boardroom prep','Pattern · Stakeholder Map Drift']},
  {k:/ai transformation|ai programme|automation.*lead/i,t:'The trap in an AI transformation is treating it as a technology programme with a change-management annex. The leaders who get through it treat it as a decision-rights question first: who is allowed to stop doing something, and who has to admit that the old process was scaffolding.\n\nWhat have you personally stopped doing in the last twelve months?',s:['Engine · S9 AI transformation']},
  {k:/thursday|three questions|room/i,t:'They will ask three things, in this order.\n\nFirst: what the team looked like before the second reorganisation. They are not testing your memory, they are testing whether you understand what they lost.\n\nSecond: which decision here is deferred because it is political, not unclear. Answer with a question about who owns it.\n\nThird: if the role were re-scoped tomorrow, which three outcomes would you keep. That one separates operators from candidates.',s:['Field note · decision rights, Nov 2026','Your file · session 2']},
  {k:/reporting line|raise it|reorg/i,t:'Raise it, but not first.\n\nAsk what the team looked like before the second reorganisation, and let them describe the gap. If they describe it as a gap, say plainly that you have inherited teams twice and what you did in the first ninety days.\n\nIf they describe it as settled, do not argue. Note it, and price it into the decision — a team reorganised twice has usually not finished reorganising.',s:['Interview record · 14 first rounds','Your file · target statement v2']},
  {k:/second.market|remit|abroad|two markets/i,t:'Two things are true at once.\n\nA second-market remit buys you a P&L that is genuinely yours and a story only a few people can tell. It also buys you a year where half your time is travel and the market you left runs on memory.\n\nThe written decision in session 6 exists for exactly this: what it costs, what it buys, and which of the two you are willing to pay for.',s:['White paper · the second-market remit','Your file · session 2']},
  {k:/plan|where am i|progress|session/i,t:'You are on session 3 of 8, week six. Two reports are written and closed.\n\nSession 3 is the room on Thursday — prep is already open. Session 4 turns that room into twelve named companies, and session 5 is where the first conversation actually happens.',s:['Your file · engagement record']},
  {k:/board|seat|chair/i,t:'The board seat is the one decision in your file with no date attached, and that is the tell.\n\nAn adjacent seat taken now costs you the chair conversation for two years, because boards read adjacency as preference. Waiting keeps it open, but only if you are visible in the meantime — one paper, one panel, one introduction a quarter.\n\nIf you want the chair, wait. If you want the room, take the seat and say why.',s:['Field note · board composition','Your file · open decision, 4 Nov']}
];
function scripted(q){
  for(var i=0;i<SCRIPT.length;i++){ if(SCRIPT[i].k.test(q)) return SCRIPT[i]; }
  return {t:'Short answer: it depends on who owns the decision, and that is the part most people skip.\n\nFrom what is in your file, the honest move is to name the decision out loud in the room, then let them tell you who owns it. Everything after that is cheaper.',s:['Your file · session 2']};
}

function send(){
  var el=document.getElementById('input');
  var q=(el.value||'').trim();
  if(!q) return;
  el.value=''; el.style.height='auto';
  addMsg('me',q);
  var intro=document.getElementById('intro');
  if(intro) intro.style.display='none';
  if(S.provider==='lyc'){ callLYC(q); }
  else if(S.key){ callLLM(q); }
  else {
    localAnswer(q);
    setTimeout(function(){ toast('NEXUS is running on a sample answer · connect your model'); openConnect(); },420);
  }
}
window.send=send;

function localAnswer(q){
  var p=buildSystem(q);
  if(LIBONLY && !p.hits.length){
    setTimeout(function(){
      addMsg('nexus','The library does not cover that. Nothing in the notes, the papers or your sessions answers it, and I am not going to fill the gap from memory.\n\nAsk me something the material does speak to, or switch Library only off and I will reason from what I know — flagged as mine, not LYC\'s.',['No source · nothing matched']);
    },500);
    return;
  }
  if(LIBONLY && p.hits.length){
    setTimeout(function(){
      var text='With the library restriction on, this is what the notes return for that question. I am not answering it yet, because there is no model attached to reason over them — but this is exactly the material a model would be given, and nothing else.\n\n';
      for(var i=0;i<p.hits.length;i++){
        var t=p.hits[i].t;
        if(t.length>240) t=t.slice(0,240)+'…';
        text+='['+(i+1)+'] '+p.hits[i].s+'\n\n'+t+'\n\n';
      }
      addMsg('nexus',text,p.hits.map(function(x){return x.s;}));
    },600);
    return;
  }
  typing(); setSpeaking(true);
  setTimeout(function(){
    clearTyping(); setSpeaking(false);
    var r=scripted(q);
    addMsg('nexus',r.t,r.s.concat(['Sample answer · connect a model to make this live']));
  },900);
}

function endpointURL(){
  if(/\/Nexus\/?$/.test(location.pathname)) return location.pathname.replace(/\/$/,'');
  return 'https://www.lyc-intelligence.app/Nexus';
}

function fallbackEngine(q,reason){
  var p=buildSystem(q);
  var r=scripted(q);
  addMsg('nexus',r.t,r.s.concat([reason]));
}

function lycReachable(){
  return /(^|\.)lyc-intelligence\.app$/.test(location.hostname);
}

function callLYC(q){
  if(!lycReachable()){
    addMsg('me',q);
    fallbackEngine(q,'Engine script · no server route in this preview');
    return;
  }
  typing(); setSpeaking(true);
  var ctrl=new AbortController();
  var to=setTimeout(function(){ctrl.abort();},9000);
  fetch(endpointURL(),{method:'POST',signal:ctrl.signal,headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({messages:[{role:'user',content:q}],mode:MODE,ground:LIBONLY})})
  .then(function(r){ return r.text().then(function(t){ return {ok:r.ok,status:r.status,t:t}; }); })
  .then(function(res){
    clearTimeout(to); clearTyping(); setSpeaking(false);
    var data={}; try{ data=JSON.parse(res.t); }catch(e){}
    if(!res.ok||data.error){
      fallbackEngine(q,'Engine script · LYC route unreachable');
      return;
    }
    var srcs=(data.sources&&data.sources.length)?data.sources.map(function(x){return x.title;}):['LYC model · '+((data.model)||'')];
    addMsg('nexus',data.reply,srcs);
  })
  .catch(function(err){
    clearTimeout(to); clearTyping(); setSpeaking(false);
    fallbackEngine(q,'Engine script · LYC route unreachable');
  });
}
window.callLYC=callLYC;

function callLLM(q){
  typing(); setSpeaking(true);
  var url=S.base.replace(/\/$/,'')+'/chat/completions';
  var p=buildSystem(q);
  if(LIBONLY && !p.hits.length){
    addMsg('nexus','The library does not cover that. I have not called the model, because with the restriction on there is nothing I am allowed to reason from.\n\nTurn Library only off if you want my own read — it will be mine, not LYC\'s.',['No source · nothing matched']);
    return;
  }
  var body={model:S.model,messages:[{role:'system',content:p.sys},{role:'user',content:q}],temperature:0.4};
  var ctrl=new AbortController();
  var to=setTimeout(function(){ctrl.abort();},30000);
  fetch(url,{method:'POST',signal:ctrl.signal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+S.key},body:JSON.stringify(body)})
  .then(function(r){ return r.text().then(function(t){ return {ok:r.ok,status:r.status,t:t}; }); })
  .then(function(res){
    clearTimeout(to); clearTyping(); setSpeaking(false);
    if(!res.ok){ addMsg('nexus','The model refused the call ('+res.status+'). Check the key, the base URL and the model name in Connect.\n\n'+res.t.slice(0,220),[]); return; }
    var data={}; try{ data=JSON.parse(res.t); }catch(e){}
    var text=(data.choices&&data.choices[0]&&data.choices[0].message&&data.choices[0].message.content)||'';
    if(!text){ addMsg('nexus','The model answered with nothing usable. Try a different model name.',[]); return; }
    var srcs=p.hits.length?p.hits.map(function(x){return x.s;}):['Your model · '+S.model];
    addMsg('nexus',text,srcs);
  })
  .catch(function(err){
    clearTimeout(to); clearTyping(); setSpeaking(false);
    addMsg('nexus','The call did not go through: '+err.message+'\n\nMost often it is the base URL or a key that has no access to that model. The demo answer still works in the meantime.',[]);
  });
}

function testLLM(){
  var url=S.base.replace(/\/$/,'')+'/chat/completions';
  fetch(url,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+S.key},
    body:JSON.stringify({model:S.model,messages:[{role:'user',content:'Say NEXUS is connected, in five words.'}],max_tokens:24})})
  .then(function(r){ return r.text().then(function(t){ return {ok:r.ok,status:r.status,t:t}; }); })
  .then(function(res){
    if(res.ok){ toast('Connected · '+S.model); }
    else { toast('Refused '+res.status+' · check key, base URL, model'); }
  })
  .catch(function(e){ toast('No connection · '+e.message); });
}

function ask(t){
  document.getElementById('input').value=t;
  send();
}
window.ask=ask;

(function(){
  var ta=document.getElementById('input');
  ta.addEventListener('input',function(){
    ta.style.height='auto';
    ta.style.height=Math.min(ta.scrollHeight,140)+'px';
  });
  ta.addEventListener('keydown',function(e){
    if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); send(); }
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){ closeDrawer(); closeModal('connectModal'); closeModal('portableModal'); }
    if(e.key==='/'&&document.activeElement!==ta){ e.preventDefault(); ta.focus(); }
  });
  var g=document.getElementById('greet');
  var hr=new Date().getHours();
  if(g) g.textContent=(hr<12?'Good morning':(hr<18?'Good afternoon':'Good evening'));
  loadLLM();
})();
</script>
</body>
</html>
`;
const LOGIN = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NEXUS 2.0 — LYC Partners</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600&family=Inter:wght@400;500;600&display=swap">
<style>
*{box-sizing:border-box}

body{margin:0;color:#F7F5F2;font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;
min-height:100vh;display:flex;align-items:center;justify-content:center;padding:26px;
background:radial-gradient(900px 900px at -10% -18%, rgba(230,0,126,.30), rgba(230,0,126,.05) 48%, transparent 68%),
radial-gradient(760px 760px at 108% 116%, rgba(110,60,255,.18), transparent 66%), #070707}
.card{position:relative;width:100%;max-width:376px}
.mark{display:flex;align-items:center;gap:10px;margin-bottom:34px}
.sq{width:9px;height:9px;background:#E6007E;flex:none}
.wm{font-size:11.5px;letter-spacing:.20em;text-transform:uppercase;font-weight:600;color:#F7F5F2}
.wm i{font-style:normal;color:#8B8580}
.eyebrow{font-size:9.5px;letter-spacing:.22em;text-transform:uppercase;color:#8B8580}
h1{font-family:'Playfair Display',Georgia,serif;font-weight:500;font-size:clamp(40px,11vw,52px);line-height:.98;letter-spacing:-.025em;margin:12px 0 0;color:#fff}
h1 em{font-style:normal;color:#FF2E9A}
.lede{margin:16px 0 26px;font-size:13.2px;line-height:1.66;color:#C4BEB6}
.lede b{color:#fff;font-weight:500}
label{display:block;font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:#8B8580;margin-bottom:9px}
input{width:100%;height:48px;padding:0 14px;font-size:15px;font-family:Inter,sans-serif;color:#fff;background:#101010;
border:1px solid #2A2A2A;border-radius:8px;outline:none;letter-spacing:.06em}
input:focus{border-color:#E6007E;box-shadow:0 0 0 3px rgba(230,0,126,.16)}
button{width:100%;height:46px;margin-top:11px;background:#E6007E;color:#fff;border:0;border-radius:999px;
font-family:Inter,sans-serif;font-size:11px;letter-spacing:.18em;text-transform:uppercase;font-weight:600;cursor:pointer}
button:hover{background:#FF2E9A}
.err{margin-top:12px;font-size:12.5px;color:#FF87C2}
.fn{margin-top:26px;font-size:10.5px;letter-spacing:.04em;line-height:1.8;color:#7C7671;border-top:1px solid #1E1E1E;padding-top:15px}
.fn a{color:#7C7671}
.fn span{color:#C4BEB6}
</style></head><body>
<form class="card" method="POST" action="/Nexus">
  <div class="mark"><span class="sq"></span><span class="wm">LYC <i>Partners</i></span></div>
  <div class="eyebrow">Career advisory · invitation only</div>
  <h1>NEXUS <em>2.0</em></h1>
  <p class="lede">Your <b>AI career advisor</b>, from LYC Partners — for the leaders we work with. One code opens it, and it stays open on this device.</p>
  <label for="c">Access code</label>
  <input id="c" name="code" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" required placeholder="· · · · · · · ·">
  <button type="submit">Enter</button>
  __ERR__
  <div class="fn">No code yet? <span>Ask your advisor</span> and we send one.<br>This is the advisory app. The house is at <a href="/">lyc-intelligence.app</a></div>
</form></body></html>

`;

function loginPage(err) {
  return LOGIN.replace('__ERR__', err ? '<div class="err">' + err + '</div>' : '');
}


// ---------- NEXUS chat: retrieval over the engine corpus, then one model call ----------
const STOPW = new Set('the a an and or of to in for on at by with is are was were be been being this that these those i you your my we our it its as from not no do does did what which who whom how why when where there their they he she them us can could should would will about into than then once if but so because just also more most other some such only own same very s t don now'.split(' '));
const TALKS = Number(process.env.NEXUS_K || 6);

function tokenise(text) {
  const out = [];
  const seen = new Set();
  for (const w of String(text).toLowerCase().replace(/[^a-z0-9\s']/g, ' ').split(/\s+/)) {
    if (w.length > 3 && !STOPW.has(w) && !seen.has(w)) { seen.add(w); out.push(w); }
  }
  return out;
}

function retrieve(query, k) {
  const terms = tokenise(query);
  if (!terms.length || !INDEX.docs.length) return [];
  const idf = {};
  const n = INDEX.n || INDEX.docs.length;
  for (const t of terms) idf[t] = Math.log((n + 1) / ((INDEX.df[t] || 0) + 1));
  const scored = [];
  for (const d of INDEX.docs) {
    let sc = 0;
    for (const t of terms) if (INDEX.df[t] && d.tokens.indexOf(t) >= 0) sc += idf[t];
    if (sc > 0) scored.push({ d, sc: sc / Math.sqrt(d.tokens.length + 12) });
  }
  scored.sort(function (a, b) { return b.sc - a.sc; });
  return scored.slice(0, k).map(function (x) { return x.d; });
}

const MODES = {
  advise: '\n\nMODE — ADVISE: you may recommend, but name the trade-off in the same breath and say when this belongs with the person\'s human advisor.',
  plan: '\n\nMODE — PLAN: work on the engagement. Use GROW as the rail: where the person wants to end up, where they actually are, what the options are, what they will do first. Close with the single next action and the date it has to happen by.',
  reflect: '\n\nMODE — REFLECT: do not advise. Reflect back what you heard in their words, name the pattern you notice, then ask one clean open question. Maximum 120 words. No lists, no recommendations.'
};

function buildChatSystem(mode, hits, ground) {
  let sys = CORE + (MODES[mode] || MODES.advise);
  sys += '\n\nEvery answer names its source in one line: the person\'s file, a session, or a written LYC note. Never invent numbers, names or outcomes.';
  if (!hits.length) return sys;
  sys += '\n\n' + (ground ? 'LIBRARY — the only material you may use:\n' : 'REFERENCE — material from the LYC corpus that bears on this:\n');
  hits.forEach(function (h, i) {
    const body = h.text.length > 1200 ? h.text.slice(0, 1200) + '…' : h.text;
    sys += '[' + (i + 1) + '] ' + h.title + ' (' + h.src + ')\n' + body + '\n\n';
  });
  sys += ground
    ? 'Answer only from the material above, citing it by its number and title. If it does not answer the question, say plainly that the corpus does not cover it, and stop.'
    : 'Use the material above where it applies, and cite the number and title. If it is silent on the question, say so rather than filling the gap.';
  return sys;
}

async function callModel(body) {
  const base = (process.env.NEXUS_API_BASE || 'https://ark.cn-beijing.volces.com/api/v3').replace(/\/$/, '');
  const key = process.env.NEXUS_API_KEY || '';
  const model = process.env.NEXUS_MODEL || 'doubao-seed-1-6';
  if (!key) return { error: 'not_configured', message: 'NEXUS_API_KEY is not set on this deployment.' };
  const r = await fetch(base + '/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
    body: JSON.stringify({
      model: model,
      messages: body.messages,
      temperature: typeof body.temperature === 'number' ? body.temperature : 0.4,
      max_tokens: body.max_tokens || 900
    })
  });
  const text = await r.text();
  if (!r.ok) return { error: 'upstream', status: r.status, message: text.slice(0, 400) };
  let data = null;
  try { data = JSON.parse(text); } catch (e) { return { error: 'upstream_parse' }; }
  const reply = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
  return { reply: reply || '', model: (data && data.model) || model, usage: (data && data.usage) || null };
}

function readJson(req, limit) {
  return new Promise(function (resolve, reject) {
    let raw = '';
    req.on('data', function (c) { raw += c; if (raw.length > limit) { req.destroy(); reject(new Error('too_large')); } });
    req.on('end', function () { try { resolve(JSON.parse(raw || '{}')); } catch (e) { reject(new Error('bad_json')); } });
    req.on('error', reject);
  });
}

async function handleChat(req, res, authed) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (!authed) { res.statusCode = 401; res.end(JSON.stringify({ error: 'gate', message: 'Sign in first.' })); return; }
  let body;
  try { body = await readJson(req, 40000); }
  catch (e) { res.statusCode = 400; res.end(JSON.stringify({ error: String(e.message) })); return; }

  const messages = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
  const last = messages.length ? String(messages[messages.length - 1].content || '') : '';
  if (!last.trim()) { res.statusCode = 400; res.end(JSON.stringify({ error: 'empty' })); return; }

  const ground = body.ground === true;
  const hits = retrieve(last, ground ? 6 : 3);
  if (ground && !hits.length) {
    res.statusCode = 200;
    res.end(JSON.stringify({ reply: 'The corpus does not cover that. Nothing in the notes, the papers or the sessions answers it, and I will not fill the gap from memory.', sources: [], grounded: true, model: null }));
    return;
  }

  const sys = buildChatSystem(body.mode, hits, ground);
  const out = await callModel({ messages: [{ role: 'system', content: sys }].concat(messages), max_tokens: body.max_tokens });
  if (out.error) {
    res.statusCode = out.error === 'not_configured' ? 503 : 502;
    res.end(JSON.stringify({ error: out.error, message: out.message || 'The model call failed.', sources: hits.map(function (h) { return { title: h.title, src: h.src }; }) }));
    return;
  }
  res.statusCode = 200;
  res.end(JSON.stringify({
    reply: out.reply,
    model: out.model,
    usage: out.usage,
    grounded: ground,
    sources: hits.map(function (h) { return { title: h.title, src: h.src }; })
  }));
}

export default (req, res) => {
  const cookie = req.headers.cookie || '';
  const hit = cookie.split(';').map(function (s) { return s.trim(); }).find(function (s) { return s.indexOf(COOKIE + '=') === 0; });
  const ok = hit && hit.slice(COOKIE.length + 1) === TOKEN;

  // JSON POST = the advisor talking. Form POST = the gate. Same route, same function budget.
  if (req.method === 'POST' && String(req.headers['content-type'] || '').indexOf('application/json') === 0) {
    return handleChat(req, res, ok);
  }

  if (req.method === 'POST') {
    let body = '';
    req.on('data', function (c) { body += c; if (body.length > 2000) { req.destroy(); } });
    req.on('end', function () {
      const m = /(?:^|&)code=([^&]*)/.exec(body || '');
      const code = m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
      const h = crypto.createHash('sha256').update(code).digest('hex');
      if (h === PASS_HASH) {
        res.statusCode = 200;
        res.setHeader('Set-Cookie', COOKIE + '=' + TOKEN + '; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=' + MAX_AGE);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.end(DOC);
        return;
      }
      res.statusCode = 401;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      res.end(loginPage('That code is not on the list.'));
    });
    return;
  }

  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  if (!ok) {
    res.statusCode = 401;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(loginPage(''));
    return;
  }
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(DOC);
};
