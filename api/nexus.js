import crypto from 'crypto';

// NEXUS 2.0 members page. One shared code, server-side check, 30-day cookie.
const PASS_HASH = '2b3576320ead277aa5f13d452ef55e30f1d448748fdc30447c50a2f69b371b1f';
const TOKEN = '126b21a0ed10f356ece4692fb4652d9357898a6d8f4adb75781a1dd26f98c828';
const COOKIE = 'nx_gate';
const MAX_AGE = 60 * 60 * 24 * 30;

const DOC = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NEXUS 2.0 — Career Advisory · LYC Partners</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&display=swap">
<style>
:root{
  --bg:#070707; --panel:#0D0D0D; --panel2:#131313; --line:#242424; --line2:#191919;
  --ink:#F7F5F2; --ink2:#C4BEB6; --muted:#8B8580;
  --mag:#E6007E; --mag2:#FF2E9A; --magsoft:rgba(230,0,126,.14);
  --ok:#66C08A; --warn:#E2A54E; --r:12px; --rail:238px;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{background:var(--bg);color:var(--ink);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;font-size:14px;-webkit-font-smoothing:antialiased}
::selection{background:var(--mag);color:#fff}
a{color:inherit;text-decoration:none}
button{font-family:inherit}
.serif{font-family:'Playfair Display',Georgia,serif;font-weight:500;letter-spacing:-.015em}
.lab{font-size:10px;letter-spacing:.20em;text-transform:uppercase;color:var(--muted);font-weight:500}

/* shell */
.shell{display:grid;grid-template-columns:var(--rail) 1fr;min-height:100vh}
.rail{background:#0A0A0A;border-right:1px solid var(--line2);padding:16px 12px;display:flex;flex-direction:column;gap:16px;position:sticky;top:0;height:100vh}
.brand{display:flex;align-items:center;gap:10px;padding:2px 6px 8px}
.sq{width:9px;height:9px;background:var(--mag);flex:none}
.bname{font-size:12px;letter-spacing:.18em;text-transform:uppercase;font-weight:600}
.bsub{font-size:10.5px;color:var(--muted);margin-top:2px;letter-spacing:.02em}
.nav{display:flex;flex-direction:column;gap:2px}
.nav a{display:flex;align-items:center;gap:10px;padding:8px 9px;border-radius:8px;color:var(--ink2);font-size:13px}
.nav a:hover{background:#141414;color:var(--ink)}
.nav a.on{background:var(--magsoft);color:#fff;box-shadow:inset 2px 0 0 var(--mag)}
.nav a svg{width:15px;height:15px;flex:none;opacity:.85}
.nav a.on svg{color:var(--mag2);opacity:1}
.navlab{font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:#5E5A55;padding:0 9px;margin:12px 0 5px}
.railspacer{flex:1}
.railfoot{border-top:1px solid var(--line2);padding-top:12px;display:flex;flex-direction:column;gap:9px}
.meter{font-size:10.5px;color:var(--muted);display:flex;justify-content:space-between}
.bar{height:3px;background:#1E1E1E;border-radius:3px;overflow:hidden}
.bar i{display:block;height:100%;width:37%;background:var(--mag)}
.who{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink2)}
.av{width:26px;height:26px;border-radius:50%;background:#1E1E1E;border:1px solid #2C2C2C;color:#EDE7DF;display:grid;place-items:center;font-size:10px;font-weight:600}
.howto{margin-top:2px;border:1px solid var(--line);border-radius:8px;background:#101010;padding:8px 9px;font-size:11.5px;color:var(--ink2);cursor:pointer;text-align:left;width:100%}
.howto:hover{border-color:#3A3A3A;color:#fff}

.main{min-width:0}
.top{display:flex;align-items:center;gap:12px;padding:0 26px;height:56px;border-bottom:1px solid var(--line2);background:rgba(7,7,7,.85);backdrop-filter:blur(8px);position:sticky;top:0;z-index:20}
.crumb{font-size:11.5px;letter-spacing:.06em;color:var(--muted)}
.crumb b{color:var(--ink);font-weight:500}
.topr{margin-left:auto;display:flex;align-items:center;gap:8px}
.ghost{border:1px solid var(--line);background:#0F0F0F;border-radius:8px;padding:7px 11px;font-size:12px;color:var(--ink2);cursor:pointer}
.ghost:hover{border-color:#3A3A3A;color:#fff}
.pillbtn{border:0;background:var(--mag);color:#fff;border-radius:999px;padding:8px 15px;font-size:11.5px;letter-spacing:.10em;text-transform:uppercase;font-weight:600;cursor:pointer}
.pillbtn:hover{background:var(--mag2)}

.wrap{padding:28px;max-width:1120px}
.view{display:none}
.view.on{display:block}
h1.page{font-family:'Playfair Display',Georgia,serif;font-weight:500;font-size:34px;line-height:1.1;letter-spacing:-.02em;margin:6px 0 8px}
.lede{color:var(--ink2);font-size:13.2px;line-height:1.65;margin:0 0 22px;max-width:66ch}
.lede b{color:#fff;font-weight:500}

/* blocks */
.grid{display:grid;gap:14px}
.g2{grid-template-columns:1.3fr 1fr}
.g3{grid-template-columns:repeat(3,1fr)}
.card{background:var(--panel);border:1px solid var(--line2);border-radius:var(--r);padding:17px}
.card.pad0{padding:0;overflow:hidden}
.card.mag{border-color:#3A0C24;background:linear-gradient(180deg,rgba(230,0,126,.10),rgba(230,0,126,.02))}
.ch{display:flex;align-items:center;gap:9px;margin-bottom:12px}
.ch h3{margin:0;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#EDE7DF;font-weight:600}
.ch .sp{margin-left:auto;font-size:11px;color:var(--muted)}
.rows{display:flex;flex-direction:column}
.row{display:flex;gap:11px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--line2)}
.row:first-child{border-top:0;padding-top:2px}
.row .dot{width:6px;height:6px;background:var(--mag);margin-top:6px;flex:none}
.row .t{font-size:13.2px;line-height:1.45;color:#F2EEE9}
.row .d{font-size:11.5px;color:var(--muted);margin-top:3px;line-height:1.5}
.row .r{margin-left:auto;flex:none}
.stat{display:flex;flex-direction:column;gap:4px}
.stat .n{font-family:'Playfair Display',Georgia,serif;font-size:30px;line-height:1}
.stat .n em{color:var(--mag2);font-style:normal}
.stat .l{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}

/* steps */
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px}
.step{background:var(--panel);border:1px solid var(--line2);border-radius:var(--r);padding:14px;display:flex;flex-direction:column;gap:8px;cursor:pointer}
.step:hover{border-color:#3A3A3A}
.step .no{font-family:'Playfair Display',Georgia,serif;font-size:17px;color:var(--mag2)}
.step .t{font-size:13px;line-height:1.35;color:#F4F0EA}
.step .s{font-size:11px;color:var(--muted);line-height:1.5}
.step .go2{margin-top:auto;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2)}

/* advisor */
.thread{display:flex;flex-direction:column;gap:18px;padding:2px 0 10px}
.msg{display:flex;gap:11px;align-items:flex-start}
.msg .who2{width:24px;height:24px;border-radius:50%;background:var(--magsoft);border:1px solid #45112C;flex:none;display:grid;place-items:center;font-size:9px;color:#FF7FBF;font-weight:700}
.msg .body{max-width:66ch}
.msg .body p{margin:0 0 8px;font-size:13.4px;line-height:1.65;color:#F1EDE7}
.msg .body p:last-child{margin-bottom:0}
.src{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}
.srct{font-size:10.5px;padding:3px 8px;border:1px solid #2A2A2A;border-radius:999px;color:var(--ink2);background:#111;display:inline-flex;gap:6px;align-items:center}
.srct i{width:4px;height:4px;background:var(--mag);border-radius:50%}
.mine{justify-content:flex-end}
.mine .body{background:#171717;border:1px solid #2A2A2A;border-radius:var(--r) var(--r) 4px var(--r);padding:10px 13px;max-width:52ch}
.askbox{border:1px solid #2A2A2A;background:#0F0F0F;border-radius:var(--r);padding:11px 12px;margin-top:4px}
.askbox input{width:100%;border:0;outline:0;background:transparent;font-size:13px;font-family:inherit;color:#fff;padding:4px 2px}
.askbox input::placeholder{color:#6E6963}
.askbox .foot{display:flex;align-items:center;gap:7px;margin-top:9px;border-top:1px solid var(--line2);padding-top:9px}
.sugg{display:flex;flex-wrap:wrap;gap:6px}
.sugg button{font-size:11.5px;border:1px solid #2A2A2A;background:#121212;border-radius:999px;padding:5px 10px;color:var(--ink2);cursor:pointer}
.sugg button:hover{border-color:var(--mag);color:#fff}
.send{margin-left:auto;border:0;background:var(--mag);color:#fff;border-radius:999px;padding:6px 13px;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;font-weight:600;cursor:pointer}
.send:hover{background:var(--mag2)}

/* table */
table{width:100%;border-collapse:collapse}
th{text-align:left;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;color:#7C7671;font-weight:500;padding:11px 14px;border-bottom:1px solid var(--line);background:#0B0B0B}
td{padding:12px 14px;border-bottom:1px solid var(--line2);font-size:12.8px;vertical-align:top;color:#E9E4DE}
tr:last-child td{border-bottom:0}
td .s{font-size:11px;color:var(--muted);margin-top:3px;line-height:1.5}
.num{font-variant-numeric:tabular-nums;color:#7C7671;font-size:11.5px}
.seg{display:inline-flex;border:1px solid #2A2A2A;border-radius:999px;overflow:hidden;background:#0F0F0F}
.seg button{border:0;background:transparent;padding:7px 13px;font-size:11.5px;color:var(--muted);cursor:pointer}
.seg button.on{background:var(--mag);color:#fff;font-weight:600}

.tags{display:flex;gap:6px;flex-wrap:wrap}
.pill{font-size:10.5px;padding:3px 8px;border-radius:999px;border:1px solid #2A2A2A;color:var(--ink2);background:#111;white-space:nowrap}
.pill.mag{background:var(--magsoft);border-color:#4A1130;color:#FF87C2}
.pill.ok{background:rgba(102,192,138,.10);border-color:#234C34;color:#8FD9A9}
.pill.warn{background:rgba(226,165,78,.10);border-color:#4A3A1E;color:#EDBE7C}

/* library */
.filters{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px}
.chip{font-size:11.5px;padding:6px 11px;border-radius:999px;border:1px solid #2A2A2A;background:#0F0F0F;color:var(--ink2);cursor:pointer}
.chip.on{background:#F7F5F2;color:#0A0A0A;border-color:#F7F5F2;font-weight:600}
.item{display:flex;gap:12px;align-items:flex-start;padding:14px 0;border-top:1px solid var(--line2)}
.item:first-child{border-top:0}
.item .ico2{width:34px;height:34px;border:1px solid #2A2A2A;border-radius:8px;display:grid;place-items:center;flex:none;color:var(--mag2);background:#101010}
.item .tt{font-size:13px;line-height:1.4;color:#F4F0EA}
.item .mm{font-size:11px;color:var(--muted);margin-top:3px}
.item .go{margin-left:auto;flex:none;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#7C7671}

/* bands */
.bands{display:flex;flex-direction:column;gap:10px}
.band{display:flex;align-items:center;gap:10px}
.band .nm{font-size:12px;color:var(--ink2);width:140px;flex:none}
.band .sh{display:flex;gap:3px}
.band .sh i{width:18px;height:6px;background:#242424;border-radius:2px}
.band .sh i.f{background:var(--mag)}
.band .lv{font-size:11px;color:var(--muted)}

/* settings */
.set{display:flex;gap:12px;padding:14px 0;border-top:1px solid var(--line2)}
.set:first-child{border-top:0;padding-top:2px}
.set .t{font-size:12.8px;color:#F2EEE9}
.set .d{font-size:11.5px;color:var(--muted);margin-top:3px;line-height:1.55;max-width:58ch}
.set .ctl{margin-left:auto;flex:none}

/* onboarding */
.modal{position:fixed;inset:0;background:rgba(0,0,0,.72);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;z-index:80;padding:20px;overflow-y:auto}
.modal.on{display:flex}
.sheet{width:100%;max-width:520px;background:#0C0C0C;border:1px solid #2A2A2A;border-radius:16px;padding:26px 26px 22px;position:relative;overflow:hidden}
.sheet:before{content:"";position:absolute;left:0;top:0;width:100%;height:2px;background:linear-gradient(90deg,var(--mag),rgba(230,0,126,0))}
.dots{display:flex;gap:6px;margin-bottom:16px}
.dots i{width:22px;height:3px;background:#282828;border-radius:2px}
.dots i.on{background:var(--mag)}
.sheet h2{font-family:'Playfair Display',Georgia,serif;font-weight:500;font-size:27px;line-height:1.15;margin:0 0 10px;color:#fff}
.sheet p{margin:0;font-size:13.2px;line-height:1.65;color:var(--ink2)}
.sheet p b{color:#fff;font-weight:500}
.sheet .nav2{display:flex;align-items:center;gap:10px;margin-top:22px;border-top:1px solid #1E1E1E;padding-top:16px}
.sheet .skiplink{font-size:11.5px;color:var(--muted);background:none;border:0;cursor:pointer}
.sheet .next{margin-left:auto}

/* mobile */
.mob{display:none}
@media (max-width:900px){
  .shell{grid-template-columns:1fr}
  .rail{display:none}
  .mob{display:flex;align-items:center;gap:10px;position:sticky;top:0;z-index:30;background:#0A0A0A;border-bottom:1px solid var(--line2);padding:11px 15px}
  .mob .navsel{margin-left:auto;border:1px solid #2A2A2A;border-radius:8px;padding:7px 9px;font-size:12px;background:#111;color:#fff}
  .top{display:none}
  .wrap{padding:16px}
  .g2{grid-template-columns:1fr}
  .g3{grid-template-columns:repeat(3,1fr)}
  .g3 .card{padding:12px}
  .g3 .stat .n{font-size:22px}
  .g3 .stat .l{font-size:8.5px;letter-spacing:.06em}
  .steps{grid-template-columns:1fr}
  h1.page{font-size:27px}
}
</style>
</head>
<body>

<div class="shell">
  <!-- ===== rail ===== -->
  <aside class="rail">
    <div class="brand">
      <span class="sq"></span>
      <div>
        <div class="bname">NEXUS 2.0</div>
        <div class="bsub">Career advisory · LYC Partners</div>
      </div>
    </div>

    <div class="nav">
      <div class="navlab">Your advisory</div>
      <a href="#home" data-v="home" class="on"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 10.5 12 4l8 6.5V20H4z"/></svg>Home</a>
      <a href="#advisor" data-v="advisor"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/></svg>Ask your advisor</a>
      <a href="#plan" data-v="plan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8.2"/><path d="M12 7.5V12l3 2"/></svg>My plan</a>
      <a href="#prep" data-v="prep"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20l4-1 9-9-3-3-9 9z"/><path d="M14 5l3 3"/></svg>Interview prep</a>
      <a href="#reports" data-v="reports"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4"/></svg>Written reports</a>
      <div class="navlab">What it reads</div>
      <a href="#library" data-v="library"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 5.5h6v14H4zM14 5.5h6v14h-6z"/></svg>The library</a>
      <a href="#profile" data-v="profile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8.5" r="3.4"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/></svg>My profile</a>
      <a href="#settings" data-v="settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M4.9 7.9l1.6 1.5M17.5 15.6l1.6 1.5M3.5 12h2.2M18.3 12h2.2M4.9 16.1l1.6-1.5M17.5 8.4l1.6-1.5"/></svg>Privacy &amp; settings</a>
    </div>

    <div class="railspacer"></div>

    <div class="railfoot">
      <div class="meter"><span>Your engagement</span><span>3 of 8</span></div>
      <div class="bar"><i></i></div>
      <button class="howto" onclick="openTour(0)">How to use NEXUS &nbsp;→</button>
      <div class="who"><span class="av">KH</span><span>Kevin Hong</span></div>
    </div>
  </aside>

  <!-- ===== main ===== -->
  <div class="main">
    <div class="mob">
      <span class="sq" style="width:8px;height:8px"></span>
      <div class="bname" style="font-size:11px">NEXUS 2.0</div>
      <button class="navsel" style="padding:7px 9px;font-size:12px;background:#111;color:#fff;border:1px solid #2A2A2A;border-radius:8px" onclick="openTour(0)">?</button>
      <select class="navsel" id="mobnav">
        <option value="home">Home</option>
        <option value="advisor">Ask your advisor</option>
        <option value="plan">My plan</option>
        <option value="prep">Interview prep</option>
        <option value="reports">Written reports</option>
        <option value="library">The library</option>
        <option value="profile">My profile</option>
        <option value="settings">Privacy &amp; settings</option>
      </select>
    </div>

    <div class="top">
      <div class="crumb">NEXUS 2.0 &nbsp;/&nbsp; <b id="crumb">Home</b></div>
      <div class="topr">
        <button class="ghost" onclick="openTour(0)">What is this?</button>
        <button class="pillbtn" onclick="go('advisor')">Ask your advisor</button>
      </div>
    </div>

    <div class="wrap">

      <!-- ============ HOME ============ -->
      <section class="view on" id="v-home">
        <div class="lab">Your career advisory</div>
        <h1 class="page"><span id="greet">Good evening</span>, Kevin.</h1>
        <p class="lede">This is <b>your career advisor from LYC Partners</b>. It holds one file — yours — and it works to a plan. It is not a job board, a course, or a search tool. Three things you can do right now:</p>

        <div class="steps">
          <div class="step" onclick="go('advisor')"><div class="no">01</div><div class="t">Ask it a question</div><div class="s">About a decision, a room, a market, or what LYC has seen. Every answer shows where it came from.</div><div class="go2">Open the advisor →</div></div>
          <div class="step" onclick="go('plan')"><div class="no">02</div><div class="t">See where you are</div><div class="s">Eight sessions, one market. You are on session 3. Each one ends with something in your hands.</div><div class="go2">Open my plan →</div></div>
          <div class="step" onclick="go('prep')"><div class="no">03</div><div class="t">Prep the next room</div><div class="s">Thursday 14:00. The three questions in the order they will come, and what to say to each.</div><div class="go2">Open interview prep →</div></div>
        </div>

        <div class="grid g3" style="margin-bottom:14px">
          <div class="card"><div class="ch"><span class="lab">Engagement</span><span class="sp">week 6</span></div><div class="stat"><span class="n">3 <em>/ 8</em></span><span class="l">sessions held</span></div></div>
          <div class="card"><div class="ch"><span class="lab">Written record</span></div><div class="stat"><span class="n">2</span><span class="l">reports in your file</span></div></div>
          <div class="card mag"><div class="ch"><span class="lab">Needs you</span></div><div class="stat"><span class="n">1</span><span class="l">decision due this week</span></div></div>
        </div>

        <div class="grid g2">
          <div class="card">
            <div class="ch"><h3>What moved</h3><span class="sp">since Friday</span></div>
            <div class="rows">
              <div class="row"><span class="dot"></span><div><div class="t">A new field note landed in the library</div><div class="d">On China-speed decision rights, written from a November session. Three lessons, one checklist.</div></div><div class="r"><button class="ghost" onclick="go('library')">Open</button></div></div>
              <div class="row"><span class="dot"></span><div><div class="t">Your target statement has a second draft</div><div class="d">The version that survives a board conversation. It is in your plan.</div></div><div class="r"><button class="ghost" onclick="go('plan')">Read</button></div></div>
              <div class="row"><span class="dot"></span><div><div class="t">Two of your twelve companies answered</div><div class="d">One wants a conversation in January. One passed, with a reason worth keeping.</div></div><div class="r"><button class="ghost" onclick="go('plan')">See</button></div></div>
            </div>
          </div>

          <div class="card">
            <div class="ch"><h3>Next</h3><span class="sp">Thursday · 14:00</span></div>
            <p style="margin:0 0 10px;font-size:13px;line-height:1.6;color:var(--ink2)"><b style="color:#fff;font-weight:500">Session 3 — the room you are entering.</b> You bring the company; you leave with the three questions they will ask, in the order they will come.</p>
            <div class="tags" style="margin-bottom:12px"><span class="pill mag">Prep ready</span><span class="pill">45 min</span><span class="pill">Video</span></div>
            <button class="pillbtn" style="width:100%;border-radius:10px" onclick="go('prep')">Open interview prep</button>
            <div class="askbox" style="margin-top:12px">
              <input id="ask1" placeholder="Ask anything about Thursday…">
              <div class="foot"><span style="font-size:10.5px;color:#6E6963">Answers carry a source line</span><button class="send" onclick="askNow('ask1')">Ask</button></div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top:14px">
          <div class="ch"><h3>Open decisions</h3><span class="sp">kept in your file</span></div>
          <div class="rows">
            <div class="row"><span class="pill warn">Due this week</span><div><div class="t">Whether to take the second-market remit seriously</div><div class="d">Opened 12 March · last touched after session 2</div></div><div class="r"><button class="ghost" onclick="go('advisor')">Think it through</button></div></div>
            <div class="row"><span class="pill">Open</span><div><div class="t">Board seat: wait for the right chair, or take the adjacent one now</div><div class="d">Opened 4 November · no date set</div></div><div class="r"><button class="ghost" onclick="go('advisor')">Think it through</button></div></div>
          </div>
        </div>
      </section>

      <!-- ============ ADVISOR ============ -->
      <section class="view" id="v-advisor">
        <div class="lab">Step two</div>
        <h1 class="page">Ask your advisor</h1>
        <p class="lede">Type a question the way you would ask a person. It answers from <b>your file</b>, from <b>the sessions you have held</b>, and from <b>what LYC has written</b> — and every answer names its source. Ask it to show its reasoning and it will.</p>

        <div class="card">
          <div class="thread">
            <div class="msg">
              <span class="who2">N</span>
              <div class="body">
                <p>Good evening. Three things moved. The one that matters for Thursday: the company you are meeting has reorganised twice since the role opened, and the second reorganisation moved the reporting line you would inherit.</p>
                <p>That changes the first question they will ask you — it will not be about China, it will be about how you hold a team you did not hire.</p>
                <div class="src"><span class="srct"><i></i>Field note · decision rights, Nov 2026</span><span class="srct"><i></i>Your file · session 2</span></div>
              </div>
            </div>

            <div class="msg mine"><div class="body"><p>Should I raise the reporting line myself, or let them bring it up?</p></div></div>

            <div class="msg">
              <span class="who2">N</span>
              <div class="body">
                <p>Raise it, but not first. Ask what the team looked like before the second reorganisation, and let them describe the gap. If they describe it as a gap, say plainly that you have inherited teams twice and what you did in the first ninety days.</p>
                <p>If they describe it as settled, do not argue. Note it, and price it into the decision — a settled team that was reorganised twice is usually a team that has not finished reorganising.</p>
                <div class="src"><span class="srct"><i></i>Interview record · 14 first rounds</span><span class="srct"><i></i>Your file · target statement v2</span></div>
              </div>
            </div>
          </div>

          <div class="askbox">
            <input id="ask2" placeholder="Ask about a decision, a room, or what LYC has seen…">
            <div class="foot">
              <div class="sugg"><button onclick="setAsk('ask2','What are the three questions they will ask on Thursday?')">Thursday's three questions</button><button onclick="setAsk('ask2','What does LYC have on second-market remits?')">Second-market remits</button><button onclick="setAsk('ask2','Is the board seat worth waiting for?')">The board seat</button></div>
              <button class="send" onclick="reply('ask2')">Ask</button>
            </div>
          </div>
        </div>

        <p style="font-size:11.5px;color:#7C7671;margin-top:14px;line-height:1.6;max-width:70ch">It is an advisor, not an oracle. Anything that turns on a real decision goes to your human advisor — and it says so before you have to ask.</p>
      </section>

      <!-- ============ PLAN ============ -->
      <section class="view" id="v-plan">
        <div class="lab">Step three</div>
        <h1 class="page">My plan</h1>
        <p class="lede">Eight sessions over sixteen weeks, one market. <b>Every second session closes with a written report</b>, and the closing record is the last one. Nothing is open-ended: each row is something you leave holding.</p>

        <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
          <div class="seg"><button class="on" onclick="setForm(8,this)">One market</button><button onclick="setForm(12,this)">Two markets</button></div>
          <span style="font-size:11.5px;color:var(--muted)" id="formnote">8 sessions · 16 weeks</span>
        </div>

        <div class="card pad0">
          <table>
            <thead><tr><th style="width:54px">#</th><th>Session</th><th>What you leave holding</th><th style="width:112px">Status</th></tr></thead>
            <tbody id="planRows"></tbody>
          </table>
        </div>

        <div class="grid g2" style="margin-top:14px">
          <div class="card">
            <div class="ch"><h3>Target statement</h3><span class="pill mag">v2</span></div>
            <p style="margin:0;font-family:'Playfair Display',Georgia,serif;font-size:18px;line-height:1.5;color:#FBF7F1">A China-grown operator who can hold a P&amp;L in two markets, rebuild a team twice without losing the second layer, and say no to a strategy that only works in a spreadsheet.</p>
            <p style="font-size:11.5px;color:var(--muted);margin:12px 0 0">Drafted in session 2, revised after your feedback. Every other piece of work is measured against this sentence.</p>
          </div>
          <div class="card">
            <div class="ch"><h3>Twelve companies</h3><span class="sp">2 answered</span></div>
            <div class="rows">
              <div class="row"><span class="dot"></span><div><div class="t">One wants a conversation in January</div><div class="d">Named in your file · introduced in session 3</div></div></div>
              <div class="row"><span class="dot"></span><div><div class="t">One passed, with a reason worth keeping</div><div class="d">Recorded in the decision log</div></div></div>
              <div class="row"><span class="dot"></span><div><div class="t">Ten named, not yet approached</div><div class="d">The list is yours; nothing goes out without you</div></div></div>
            </div>
          </div>
        </div>
      </section>

      <!-- ============ PREP ============ -->
      <section class="view" id="v-prep">
        <div class="lab">Before the meeting</div>
        <h1 class="page">Interview prep</h1>
        <p class="lede">Thursday, 14:00. The point is not to answer well — it is to be the person they remember when the room empties. Three questions, in order, then your gaps.</p>

        <div class="grid g2">
          <div class="card">
            <div class="ch"><h3>The room</h3><span class="pill">1 hour</span></div>
            <div class="rows">
              <div class="row"><span class="pill">i</span><div><div class="t">What did the team look like before the second reorganisation?</div><div class="d">They ask this to see whether you understand what they lost.</div></div></div>
              <div class="row"><span class="pill">ii</span><div><div class="t">Which decision here is deferred because it is political, not unclear?</div><div class="d">Answer with a question about who owns it, not with a plan.</div></div></div>
              <div class="row"><span class="pill">iii</span><div><div class="t">If the role were re-scoped tomorrow, which three outcomes would you keep?</div><div class="d">This is the one that separates operators from candidates.</div></div></div>
            </div>
          </div>
          <div class="card">
            <div class="ch"><h3>Your gaps</h3><span class="sp">from your file</span></div>
            <div class="rows">
              <div class="row"><span class="pill warn">Hold</span><div><div class="t">Two-market P&amp;L depth</div><div class="d">You have run one market at size. Say so before they find it.</div></div></div>
              <div class="row"><span class="pill warn">Hold</span><div><div class="t">Team rebuild after a reorg</div><div class="d">Your example is nine years old. Bring the more recent one.</div></div></div>
              <div class="row"><span class="pill ok">Strong</span><div><div class="t">Cross-function negotiation</div><div class="d">Three examples, all verifiable.</div></div></div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top:14px">
          <div class="ch"><h3>What LYC has on this room</h3><span class="sp">2 sources</span></div>
          <div class="rows">
            <div class="row"><span class="dot"></span><div><div class="t">Field note · who decides for China</div><div class="d">The reorganisation pattern in this group, and what it usually means for a new hire</div></div><div class="r"><button class="ghost" onclick="go('library')">Open</button></div></div>
            <div class="row"><span class="dot"></span><div><div class="t">White paper · the second-market remit</div><div class="d">Six remits, what they had in common, and the two that failed</div></div><div class="r"><button class="ghost" onclick="go('library')">Open</button></div></div>
          </div>
        </div>
      </section>

      <!-- ============ REPORTS ============ -->
      <section class="view" id="v-reports">
        <div class="lab">The written record</div>
        <h1 class="page">Written reports</h1>
        <p class="lede">A report closes <b>every second session</b>, and one closes the engagement. They sit in your file, and are shared with nobody unless you send them.</p>

        <div class="card pad0">
          <table>
            <thead><tr><th>Document</th><th style="width:118px">Closes</th><th style="width:132px">Date</th><th style="width:86px"></th></tr></thead>
            <tbody>
              <tr><td><b>Where you are, and what changed</b><div class="s">Target statement, market read, the first decision you named</div></td><td><span class="pill ok">Session 2</span></td><td class="num">12 Nov 2026</td><td><button class="ghost">Open</button></td></tr>
              <tr><td><b>The room you are entering</b><div class="s">Three questions in order, your gaps, what to say about each</div></td><td><span class="pill mag">Session 4</span></td><td class="num">after Thursday</td><td><span class="pill">Queued</span></td></tr>
              <tr><td><b>Two markets, one decision</b><div class="s">What the second market costs, and what it buys</div></td><td><span class="pill">Session 6</span></td><td class="num">—</td><td><span class="pill">Queued</span></td></tr>
              <tr><td><b>Closing record</b><div class="s">The decision, the reasoning, and your first ninety days</div></td><td><span class="pill">Closing</span></td><td class="num">—</td><td><span class="pill">Queued</span></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ============ LIBRARY ============ -->
      <section class="view" id="v-library">
        <div class="lab">What the advisor reads</div>
        <h1 class="page">The library</h1>
        <p class="lede">Everything LYC has written and recorded: <b>field notes cut from real sessions</b>, white papers, interviews, webinars, and your own session notes. Every figure carries its source line.</p>

        <div class="askbox" style="margin-bottom:14px">
          <input id="libq" placeholder="Search — a market, a role, a decision, a company">
          <div class="foot"><div class="sugg"><button onclick="fillLib('decision rights')">decision rights</button><button onclick="fillLib('second market')">second market</button><button onclick="fillLib('board seat')">board seat</button><button onclick="fillLib('team rebuild')">team rebuild</button></div></div>
        </div>

        <div class="filters">
          <button class="chip on">All</button><button class="chip">Field notes</button><button class="chip">White papers</button><button class="chip">Interviews</button><button class="chip">Webinars</button><button class="chip">Your sessions</button>
        </div>

        <div class="card">
          <div class="item"><div class="ico2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 4h14v16H5z"/><path d="M8.5 9h7M8.5 13h7M8.5 17h4"/></svg></div><div><div class="tt">Who decides for China</div><div class="mm">Field note · November 2026 · cut from one session · market table with source lines</div></div><div class="go">Open</div></div>
          <div class="item"><div class="ico2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3.5h9l3 3v14H6z"/><path d="M15 3.5v3h3"/></svg></div><div><div class="tt">The second-market remit</div><div class="mm">White paper · six remits, what they had in common, the two that failed</div></div><div class="go">Open</div></div>
          <div class="item"><div class="ico2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><path d="M10 9l5 3-5 3z"/></svg></div><div><div class="tt">Interview · a CHRO who rebuilt twice</div><div class="mm">Recorded · 41 minutes · with field note, quotes and data snapshot</div></div><div class="go">Open</div></div>
          <div class="item"><div class="ico2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M8 12h8"/></svg></div><div><div class="tt">Webinar · the team you inherit</div><div class="mm">Recorded session · 58 minutes · checklist at the end</div></div><div class="go">Open</div></div>
          <div class="item"><div class="ico2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 4v16M4 12h16"/></svg></div><div><div class="tt">Your session 2 · transcript and notes</div><div class="mm">Held in your file · seen only by you</div></div><div class="go">Open</div></div>
        </div>
      </section>

      <!-- ============ PROFILE ============ -->
      <section class="view" id="v-profile">
        <div class="lab">What it knows about you</div>
        <h1 class="page">My profile</h1>
        <p class="lede">Written once, kept current, shared only where you say. This is the record every answer is built from.</p>

        <div class="grid g2">
          <div class="card">
            <div class="ch"><h3>The record</h3><span class="pill ok">Current</span></div>
            <div class="rows">
              <div class="row"><div><div class="t">CV</div><div class="d">Standardised into the LYC format · last updated 8 December</div></div><div class="r"><span class="pill ok">Verified</span></div></div>
              <div class="row"><div><div class="t">Role history</div><div class="d">Four roles, two markets, fourteen years</div></div><div class="r"><button class="ghost">Edit</button></div></div>
              <div class="row"><div><div class="t">Board and advisory work</div><div class="d">Two seats, one advisory council</div></div><div class="r"><button class="ghost">Edit</button></div></div>
              <div class="row"><div><div class="t">What you will not do</div><div class="d">The five refusals you gave in session 1 · the advisor holds them</div></div><div class="r"><button class="ghost">Edit</button></div></div>
            </div>
          </div>

          <div class="card">
            <div class="ch"><h3>Where you stand</h3><span class="sp">no numbers, by design</span></div>
            <div class="bands">
              <div class="band"><span class="nm">Cross-function reach</span><span class="sh"><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i></i></span><span class="lv">Strong</span></div>
              <div class="band"><span class="nm">Two-market P&amp;L</span><span class="sh"><i class="f"></i><i class="f"></i><i></i><i></i><i></i></span><span class="lv">Developing</span></div>
              <div class="band"><span class="nm">Team rebuild</span><span class="sh"><i class="f"></i><i class="f"></i><i class="f"></i><i></i><i></i></span><span class="lv">Developing</span></div>
              <div class="band"><span class="nm">Board readiness</span><span class="sh"><i class="f"></i><i></i><i></i><i></i><i></i></span><span class="lv">To build</span></div>
              <div class="band"><span class="nm">China market fluency</span><span class="sh"><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i></i></span><span class="lv">Strong</span></div>
            </div>
            <p style="font-size:11px;color:var(--muted);line-height:1.6;margin:14px 0 0">Shapes, not scores. Ask in the advisor why, and it shows what it read.</p>
          </div>
        </div>
      </section>

      <!-- ============ SETTINGS ============ -->
      <section class="view" id="v-settings">
        <div class="lab">The terms</div>
        <h1 class="page">Privacy &amp; settings</h1>
        <p class="lede">What is kept, who can see it, and how to end it. Nothing here is buried.</p>

        <div class="card">
          <div class="set"><div><div class="t">Your file is held for twelve months</div><div class="d">After the engagement closes the file stays readable to you for twelve months, then it is deleted unless you renew.</div></div><div class="ctl"><span class="pill">12 months</span></div></div>
          <div class="set"><div><div class="t">Seen only by you</div><div class="d">Your advisor and the person advising you can read it. Nobody else at LYC, and no client, ever.</div></div><div class="ctl"><span class="pill ok">Private</span></div></div>
          <div class="set"><div><div class="t">Delete in one tap</div><div class="d">Removes the file, the transcripts and the reports. No export, no copy held.</div></div><div class="ctl"><button class="ghost" style="color:#FF7FBF;border-color:#4A1130">Delete</button></div></div>
          <div class="set"><div><div class="t">No score, ever</div><div class="d">You will never see a number attached to your fit. Shapes and plain language only.</div></div><div class="ctl"><span class="pill">By design</span></div></div>
          <div class="set"><div><div class="t">Sign out</div><div class="d">Ends this session on this device. Your code stays valid until you ask us to change it.</div></div><div class="ctl"><button class="ghost">Sign out</button></div></div>
        </div>
      </section>

    </div>
  </div>
</div>

<!-- ============ ONBOARDING ============ -->
<div class="modal" id="tour">
  <div class="sheet">
    <div class="dots"><i class="on"></i><i></i><i></i><i></i></div>
    <h2 id="tTitle">This is your career advisor.</h2>
    <p id="tBody"></p>
    <div class="nav2">
      <button class="skiplink" onclick="closeTour()">Skip — I'll find my way</button>
      <button class="pillbtn next" id="tNext" onclick="nextTour()">Next</button>
    </div>
  </div>
</div>

<script>
var VIEWS=['home','advisor','plan','prep','reports','library','profile','settings'];
var NAMES={home:'Home',advisor:'Ask your advisor',plan:'My plan',prep:'Interview prep',reports:'Written reports',library:'The library',profile:'My profile',settings:'Privacy & settings'};

function go(v){
  if(VIEWS.indexOf(v)<0) v='home';
  for(var i=0;i<VIEWS.length;i++){
    var el=document.getElementById('v-'+VIEWS[i]);
    if(el) el.className='view'+(VIEWS[i]===v?' on':'');
  }
  var links=document.querySelectorAll('.nav a');
  for(var j=0;j<links.length;j++){ links[j].className=(links[j].getAttribute('data-v')===v?'on':''); }
  var c=document.getElementById('crumb'); if(c) c.textContent=NAMES[v];
  var m=document.getElementById('mobnav'); if(m) m.value=v;
  if(location.hash!=='#'+v) history.replaceState(null,'','#'+v);
  window.scrollTo(0,0);
}
window.go=go;
document.addEventListener('click',function(e){
  var a=e.target.closest?e.target.closest('.nav a'):null;
  if(a){ e.preventDefault(); go(a.getAttribute('data-v')); }
});
var mobnav=document.getElementById('mobnav');
if(mobnav) mobnav.addEventListener('change',function(){ go(this.value); });

/* tour */
var TOUR=[
 ['This is your career advisor.','NEXUS is <b>the AI career advisor from LYC Partners</b>, for the leaders we work with. It is not a job board, not a course, and not an internal search tool. It holds one file — yours — and it answers from it.'],
 ['Start with a question.','Open <b>Ask your advisor</b> and ask what you would ask a person: a decision, a room you are walking into, a market, or what LYC has seen before. Every answer names its source, and you can press it for the reasoning.'],
 ['Then follow the plan.','<b>My plan</b> is the engagement: eight sessions, one market. Each row says what you leave holding. A written report closes every second session, and it appears under <b>Written reports</b>.'],
 ['Before a room, prep it.','Run <b>Interview prep</b> the day before: the three questions in the order they will come, your gaps, and the two things LYC has written that bear on that room. The rest — library, profile, privacy — is in the rail.']
];
var ti=0;
function openTour(i){ ti=i||0; renderTour(); document.getElementById('tour').className='modal on'; }
function closeTour(){ document.getElementById('tour').className='modal'; }
function nextTour(){ if(ti<TOUR.length-1){ ti++; renderTour(); } else { closeTour(); } }
function renderTour(){
  document.getElementById('tTitle').innerHTML=TOUR[ti][0];
  document.getElementById('tBody').innerHTML=TOUR[ti][1];
  var d=document.querySelectorAll('.dots i');
  for(var i=0;i<d.length;i++) d[i].className=(i<=ti?'on':'');
  document.getElementById('tNext').innerHTML=(ti===TOUR.length-1?'Start':'Next');
}
window.openTour=openTour; window.closeTour=closeTour; window.nextTour=nextTour;

/* plan */
var SESSIONS=[
 ['1','Where you are','A written read of your position: what you have, what it is worth, what it no longer buys'],
 ['2','The target statement','One sentence every later decision is measured against — and the first written report'],
 ['3','The room you are entering','Three questions in the order they will come, and what to say to each'],
 ['4','Twelve companies','Named, ranked, and the first three approached with your blessing'],
 ['5','The conversation','What to ask, what not to answer, and how to leave it open'],
 ['6','Two markets, one decision','What the second market costs, and what it buys — in writing'],
 ['7','Round-by-round prep','Process, panel, and the questions you will get twice'],
 ['8','The decision','Signed, recorded, and the first ninety days planned'],
 ['9','Second market · position','Repeat of session 3, priced for the second market'],
 ['10','Second market · companies','The list rebuilt for the second market'],
 ['11','Second market · the room','The panel, the politics, the order of questions'],
 ['12','Second market · the decision','One decision, two markets, one record']
];
function setForm(n,btn){
  var seg=btn.parentNode.getElementsByTagName('button');
  for(var i=0;i<seg.length;i++) seg[i].className='';
  btn.className='on';
  var body=document.getElementById('planRows'); body.innerHTML='';
  var limit=(n===8?8:12);
  for(var k=0;k<limit;k++){
    var s=SESSIONS[k];
    var pill=(k<2)?'<span class="pill ok">Held</span>':((k===2)?'<span class="pill mag">Next</span>':'<span class="pill">Queued</span>');
    var tr=document.createElement('tr');
    tr.innerHTML='<td class="num">'+s[0]+'</td><td><b>'+s[1]+'</b></td><td><span style="color:var(--ink2)">'+s[2]+'</span></td><td>'+pill+'</td>';
    body.appendChild(tr);
  }
  var note=document.getElementById('formnote');
  if(note) note.textContent=(n===8?'8 sessions · 16 weeks':'12 sessions · 24 weeks · four sessions repeat for the second market');
}
window.setForm=setForm;

/* advisor */
function setAsk(id,t){ var el=document.getElementById(id); if(el){ el.value=t; el.focus(); } }
function askNow(id){ var el=document.getElementById(id); if(el&&el.value.trim()){ go('advisor'); var a=document.getElementById('ask2'); if(a){ a.value=el.value; a.focus(); } } }
function reply(id){
  var el=document.getElementById(id); var q=el?el.value.trim():'';
  if(!q) return;
  var thread=document.querySelector('#v-advisor .thread');
  var mine=document.createElement('div'); mine.className='msg mine';
  mine.innerHTML='<div class="body"><p></p></div>';
  mine.querySelector('p').textContent=q;
  thread.appendChild(mine);
  var ans=document.createElement('div'); ans.className='msg';
  ans.innerHTML='<span class="who2">N</span><div class="body"><p>Short answer: it depends on who owns the decision, and that is the part most people skip.</p><p>From what is in your file, the honest move is to name the decision out loud in the room, then let them tell you who owns it. Everything after that is cheaper.</p><div class="src"><span class="srct"><i></i>Your file · session 2</span><span class="srct"><i></i>Field note · decision rights, Nov 2026</span></div></div>';
  thread.appendChild(ans);
  el.value='';
  ans.scrollIntoView({behavior:'smooth',block:'center'});
}
window.setAsk=setAsk; window.askNow=askNow; window.reply=reply;
function fillLib(q){ var el=document.getElementById('libq'); if(el){ el.value=q; el.focus(); } }
window.fillLib=fillLib;

(function(){
  var h=(location.hash||'').replace('#','');
  setForm(8,document.querySelector('.seg button'));
  go(h||'home');
  var g=document.getElementById('greet');
  if(g){ var hr=new Date().getHours(); g.textContent=(hr<12?'Good morning':(hr<18?'Good afternoon':'Good evening')); }
  var a1=document.getElementById('ask1');
  if(a1) a1.addEventListener('keydown',function(e){ if(e.key==='Enter') askNow('ask1'); });
  var a2=document.getElementById('ask2');
  if(a2) a2.addEventListener('keydown',function(e){ if(e.key==='Enter') reply('ask2'); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeTour(); });
  try{ if(!localStorage.getItem('nx_seen') && location.search.indexOf('notour')<0){ setTimeout(function(){ openTour(0); },700); } }catch(err){}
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

export default (req, res) => {
  const cookie = req.headers.cookie || '';
  const hit = cookie.split(';').map(function (s) { return s.trim(); }).find(function (s) { return s.indexOf(COOKIE + '=') === 0; });
  const ok = hit && hit.slice(COOKIE.length + 1) === TOKEN;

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
