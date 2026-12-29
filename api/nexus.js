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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@400;500;600&display=swap">
<style>
:root{
  --paper:#F7F4EC; --card:#FFFDF9; --ink:#151210; --ink2:#4A443C; --muted:#8B8375;
  --line:#E7E0D2; --line2:#F0EADD; --gold:#A98A50; --gold-soft:#EFE4CC;
  --green:#3F6B4F; --green-soft:#E4EDE6; --clay:#8A3B2E; --clay-soft:#F3E3DE;
  --r:10px; --rail:236px;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;height:100%}
body{background:var(--paper);color:var(--ink);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;font-size:14px}
a{color:inherit}
button{font-family:inherit}

/* ---------- shell ---------- */
.shell{display:grid;grid-template-columns:var(--rail) 1fr;min-height:100vh}
.rail{background:#FBF8F1;border-right:1px solid var(--line);padding:16px 12px;display:flex;flex-direction:column;gap:18px;position:sticky;top:0;height:100vh}
.brand{display:flex;align-items:center;gap:9px;padding:2px 6px 6px}
.mark{width:26px;height:26px;border:1px solid var(--ink);display:grid;place-items:center;font-family:'Cormorant Garamond',Georgia,serif;font-size:13px;letter-spacing:.02em}
.bname{font-size:12.5px;font-weight:600;letter-spacing:.01em}
.bsub{font-size:10.5px;color:var(--muted);margin-top:1px}
.nav{display:flex;flex-direction:column;gap:1px}
.navlab{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);padding:0 8px;margin-bottom:5px}
.nav a{display:flex;align-items:center;gap:9px;padding:7px 8px;border-radius:7px;text-decoration:none;color:var(--ink2);font-size:13px;line-height:1}
.nav a:hover{background:#F3EEE2}
.nav a.on{background:#EFE9DA;color:var(--ink);font-weight:500}
.nav a svg{width:14px;height:14px;flex:none;opacity:.75}
.badge{margin-left:auto;font-size:10px;padding:2px 5px;border-radius:20px;background:var(--gold-soft);color:#7A5F2B}
.railspacer{flex:1}
.railfoot{border-top:1px solid var(--line);padding-top:11px;display:flex;flex-direction:column;gap:8px}
.meter{font-size:10.5px;color:var(--muted);display:flex;justify-content:space-between}
.bar{height:3px;background:#EDE6D6;border-radius:3px;overflow:hidden}
.bar i{display:block;height:100%;width:62%;background:var(--gold)}
.who{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink2)}
.av{width:24px;height:24px;border-radius:50%;background:#E3D9C4;color:#5B4A2C;display:grid;place-items:center;font-size:10.5px;font-weight:600}

.main{min-width:0}
.top{display:flex;align-items:center;gap:12px;padding:0 26px;height:52px;border-bottom:1px solid var(--line);background:rgba(247,244,236,.9);backdrop-filter:blur(6px);position:sticky;top:0;z-index:20}
.crumb{font-size:12px;color:var(--muted)}
.crumb b{color:var(--ink);font-weight:500}
.topr{margin-left:auto;display:flex;align-items:center;gap:8px}
.search{display:flex;align-items:center;gap:7px;border:1px solid var(--line);background:var(--card);border-radius:7px;padding:6px 9px;color:var(--muted);font-size:12px;min-width:190px}
.search kbd{margin-left:auto;font-size:10px;border:1px solid var(--line);border-radius:4px;padding:1px 4px;color:var(--muted);font-family:inherit}
.ghost{border:1px solid var(--line);background:var(--card);border-radius:7px;padding:6px 10px;font-size:12px;color:var(--ink2);cursor:pointer}
.ghost:hover{border-color:#D8CFBB}
.solid{border:1px solid #1B1712;background:#1B1712;color:#FBF8F1;border-radius:7px;padding:7px 12px;font-size:12px;cursor:pointer}
.solid:hover{background:#2A241C}

.wrap{padding:26px;max-width:1080px}
.view{display:none}
.view.on{display:block}
h1.page{font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;font-size:30px;letter-spacing:-.01em;margin:2px 0 4px}
.lede{color:var(--muted);font-size:13px;line-height:1.5;margin:0 0 22px;max-width:62ch}

/* ---------- generic blocks ---------- */
.grid{display:grid;gap:14px}
.g2{grid-template-columns:1.35fr 1fr}
.g3{grid-template-columns:repeat(3,1fr)}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:16px 17px}
.card.pad0{padding:0;overflow:hidden}
.ch{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.ch h3{margin:0;font-size:12.5px;font-weight:600;letter-spacing:.01em}
.ch .k{font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:var(--muted)}
.ch .sp{margin-left:auto;font-size:11px;color:var(--muted)}
.pill{white-space:nowrap;font-size:10.5px;padding:2.5px 7px;border-radius:20px;border:1px solid var(--line);color:var(--ink2);background:#FCFAF4}
.pill.gold{background:var(--gold-soft);border-color:#E2D3B2;color:#6F5624}
.pill.green{background:var(--green-soft);border-color:#CFDECf;color:#325A41}
.pill.clay{background:var(--clay-soft);border-color:#E4CEC7;color:#7B3327}

.rows{display:flex;flex-direction:column}
.row{display:flex;gap:11px;align-items:flex-start;padding:11px 0;border-top:1px solid var(--line2)}
.row:first-child{border-top:0;padding-top:2px}
.row .dot{width:5px;height:5px;border-radius:50%;background:var(--gold);margin-top:6px;flex:none}
.row .t{font-size:13px;line-height:1.45}
.row .d{font-size:11.5px;color:var(--muted);margin-top:2px;line-height:1.45}
.row .r{margin-left:auto;flex:none}

.stat{display:flex;flex-direction:column;gap:3px}
.stat .n{font-family:'Cormorant Garamond',Georgia,serif;font-size:26px;line-height:1}
.stat .l{font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}

/* ---------- advisor ---------- */
.thread{display:flex;flex-direction:column;gap:16px;padding:2px 0 8px}
.msg{display:flex;gap:11px;align-items:flex-start}
.msg .who2{width:22px;height:22px;border-radius:50%;background:#E3D9C4;flex:none;display:grid;place-items:center;font-size:9.5px;color:#5B4A2C;font-weight:600}
.msg .body{max-width:64ch}
.msg .body p{margin:0 0 7px;font-size:13.2px;line-height:1.62;color:var(--ink)}
.msg .body p:last-child{margin-bottom:0}
.src{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.srct{font-size:10.5px;padding:3px 7px;border:1px solid var(--line);border-radius:20px;color:var(--ink2);background:#FCFAF4;display:inline-flex;gap:5px;align-items:center}
.srct i{width:4px;height:4px;border-radius:50%;background:var(--gold)}
.mine{justify-content:flex-end}
.mine .body{background:#EFE9DA;border:1px solid #E4DBC8;border-radius:var(--r) var(--r) 3px var(--r);padding:9px 12px;max-width:52ch}
.askbox{border:1px solid var(--line);background:var(--card);border-radius:var(--r);padding:10px 11px;margin-top:4px}
.askbox input{width:100%;border:0;outline:0;background:transparent;font-size:13px;font-family:inherit;color:var(--ink);padding:4px 2px}
.askbox .foot{display:flex;align-items:center;gap:7px;margin-top:8px;border-top:1px solid var(--line2);padding-top:8px}
.sugg{display:flex;flex-wrap:wrap;gap:6px}
.sugg button{font-size:11.5px;border:1px solid var(--line);background:#FCFAF4;border-radius:20px;padding:4px 9px;color:var(--ink2);cursor:pointer}
.sugg button:hover{border-color:#D8CFBB;background:#FFFDF8}
.send{margin-left:auto;border:1px solid #1B1712;background:#1B1712;color:#FBF8F1;border-radius:6px;padding:5px 11px;font-size:11.5px;cursor:pointer}

/* ---------- table ---------- */
table{width:100%;border-collapse:collapse}
th{text-align:left;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);font-weight:500;padding:9px 12px;border-bottom:1px solid var(--line);background:#FBF8F1}
td{padding:11px 12px;border-bottom:1px solid var(--line2);font-size:12.8px;vertical-align:top}
tr:last-child td{border-bottom:0}
td .s{font-size:11px;color:var(--muted);margin-top:2px;line-height:1.45}
.num{font-variant-numeric:tabular-nums;color:var(--muted);font-size:11.5px}
.seg{display:inline-flex;border:1px solid var(--line);border-radius:7px;overflow:hidden;background:var(--card)}
.seg button{border:0;background:transparent;padding:6px 11px;font-size:11.5px;color:var(--muted);cursor:pointer}
.seg button.on{background:#EFE9DA;color:var(--ink);font-weight:500}

/* ---------- library ---------- */
.filters{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px}
.chip{font-size:11.5px;padding:5px 10px;border-radius:20px;border:1px solid var(--line);background:var(--card);color:var(--ink2);cursor:pointer}
.chip.on{background:#1B1712;color:#FBF8F1;border-color:#1B1712}
.item{display:flex;gap:12px;align-items:flex-start;padding:13px 0;border-top:1px solid var(--line2)}
.item:first-child{border-top:0}
.item .ico2{width:32px;height:32px;border:1px solid var(--line);border-radius:7px;display:grid;place-items:center;flex:none;color:var(--gold)}
.item .tt{font-size:13px;line-height:1.4}
.item .mm{font-size:11px;color:var(--muted);margin-top:3px}
.item .go{margin-left:auto;flex:none;font-size:11.5px;color:var(--muted)}

/* ---------- bands ---------- */
.bands{display:flex;flex-direction:column;gap:9px}
.band{display:flex;align-items:center;gap:10px}
.band .nm{font-size:12px;color:var(--ink2);width:132px;flex:none}
.band .sh{display:flex;gap:3px}
.band .sh i{width:16px;height:6px;background:#E7E0D2;border-radius:2px}
.band .sh i.f{background:var(--gold)}
.band .lv{font-size:11px;color:var(--muted)}

/* ---------- settings ---------- */
.set{display:flex;gap:12px;padding:13px 0;border-top:1px solid var(--line2)}
.set:first-child{border-top:0;padding-top:2px}
.set .t{font-size:12.8px}
.set .d{font-size:11.5px;color:var(--muted);margin-top:3px;line-height:1.5;max-width:56ch}
.set .ctl{margin-left:auto;flex:none}

/* ---------- mobile ---------- */
.mob{display:none}
@media (max-width:900px){
  .shell{grid-template-columns:1fr}
  .rail{display:none}
  .mob{display:flex;align-items:center;gap:10px;position:sticky;top:0;z-index:30;background:#FBF8F1;border-bottom:1px solid var(--line);padding:11px 15px}
  .mob .navsel{margin-left:auto;border:1px solid var(--line);border-radius:7px;padding:6px 9px;font-size:12px;background:var(--card)}
  .top{display:none}
  .wrap{padding:16px}
  .g2{grid-template-columns:1fr}
  .g3{grid-template-columns:repeat(3,1fr)}
  .g3 .card{padding:12px}
  .g3 .stat .n{font-size:21px}
  .g3 .stat .l{font-size:9px;letter-spacing:.06em}
  h1.page{font-size:26px}
}
</style>
</head>
<body>

<div class="shell">
  <!-- ============ RAIL ============ -->
  <aside class="rail">
    <div class="brand">
      <div class="mark">N</div>
      <div>
        <div class="bname">NEXUS 2.0</div>
        <div class="bsub">Career advisory · LYC Partners</div>
      </div>
    </div>

    <div class="nav">
      <div class="navlab">Advisory</div>
      <a href="#today" data-v="today" class="on"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3.5" y="4.5" width="17" height="16" rx="2"/><path d="M8 3v3M16 3v3M3.5 9.5h17"/></svg>Today</a>
      <a href="#advisor" data-v="advisor"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/></svg>Advisor<span class="badge">2</span></a>
      <a href="#plan" data-v="plan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="8.2"/><path d="M12 7.5V12l3 2"/></svg>Your plan</a>
      <a href="#prep" data-v="prep"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 20l4-1 9-9-3-3-9 9z"/><path d="M14 5l3 3"/></svg>Room prep</a>
      <a href="#reports" data-v="reports"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4"/></svg>Reports</a>
      <div class="navlab" style="margin-top:12px">Knowledge</div>
      <a href="#library" data-v="library"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 5.5h6v14H4zM14 5.5h6v14h-6z"/></svg>Library</a>
      <a href="#profile" data-v="profile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8.5" r="3.4"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/></svg>Your profile</a>
      <a href="#settings" data-v="settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M4.9 7.9l1.6 1.5M17.5 15.6l1.6 1.5M3.5 12h2.2M18.3 12h2.2M4.9 16.1l1.6-1.5M17.5 8.4l1.6-1.5"/></svg>Settings</a>
    </div>

    <div class="railspacer"></div>

    <div class="railfoot">
      <div class="meter"><span>Engagement</span><span>session 3 of 8</span></div>
      <div class="bar"><i></i></div>
      <div class="who"><span class="av">KH</span><span>Kevin Hong</span></div>
    </div>
  </aside>

  <!-- ============ MAIN ============ -->
  <div class="main">
    <div class="mob">
      <div class="mark" style="width:24px;height:24px">N</div>
      <div class="bname">NEXUS 2.0</div>
      <select class="navsel" id="mobnav">
        <option value="today">Today</option>
        <option value="advisor">Advisor</option>
        <option value="plan">Your plan</option>
        <option value="prep">Room prep</option>
        <option value="reports">Reports</option>
        <option value="library">Library</option>
        <option value="profile">Your profile</option>
        <option value="settings">Settings</option>
      </select>
    </div>

    <div class="top">
      <div class="crumb">NEXUS 2.0 &nbsp;/&nbsp; <b id="crumb">Today</b></div>
      <div class="topr">
        <div class="search"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>Search library<kbd>⌘K</kbd></div>
        <button class="ghost" onclick="go('prep')">Room prep</button>
        <button class="solid" onclick="go('advisor')">Ask the advisor</button>
      </div>
    </div>

    <div class="wrap">

      <!-- ================= TODAY ================= -->
      <section class="view on" id="v-today">
        <h1 class="page">Good evening, Kevin.</h1>
        <p class="lede">Three things changed since your last session. One decision is due this week. Your file is yours — nothing here leaves it without you.</p>

        <div class="grid g3" style="margin-bottom:14px">
          <div class="card"><div class="ch"><span class="k">Engagement</span><span class="sp">week 6</span></div><div class="stat"><span class="n">3 / 8</span><span class="l">sessions held</span></div></div>
          <div class="card"><div class="ch"><span class="k">Written record</span></div><div class="stat"><span class="n">2</span><span class="l">reports in your file</span></div></div>
          <div class="card"><div class="ch"><span class="k">Open decisions</span></div><div class="stat"><span class="n">2</span><span class="l">one due this week</span></div></div>
        </div>

        <div class="grid g2">
          <div class="card">
            <div class="ch"><h3>What moved</h3><span class="sp">since Friday</span></div>
            <div class="rows">
              <div class="row"><span class="dot"></span><div><div class="t">A field note on China-speed decision rights landed in the library</div><div class="d">Written from a session in November · three lessons, one checklist</div></div><div class="r"><button class="ghost" onclick="go('library')">Open</button></div></div>
              <div class="row"><span class="dot"></span><div><div class="t">Your target statement has a second draft</div><div class="d">You asked for a version that survives a board conversation. It is in your plan.</div></div><div class="r"><button class="ghost" onclick="go('plan')">Read</button></div></div>
              <div class="row"><span class="dot"></span><div><div class="t">Two of your twelve companies answered</div><div class="d">One wants a conversation in January, one passed with a reason worth keeping</div></div><div class="r"><button class="ghost" onclick="go('plan')">See</button></div></div>
            </div>
          </div>

          <div class="card">
            <div class="ch"><h3>Next</h3><span class="sp">Thursday · 14:00</span></div>
            <p style="margin:0 0 9px;font-size:12.8px;line-height:1.55;color:var(--ink2)">Session 3 — <b>the room you are entering</b>. You bring the company; you leave with the three questions they will ask, in the order they will come.</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
              <span class="pill gold">Prep ready</span><span class="pill">45 min</span><span class="pill">Video</span>
            </div>
            <button class="solid" style="width:100%" onclick="go('prep')">Open room prep</button>
            <div class="askbox" style="margin-top:12px">
              <input id="ask1" placeholder="Ask anything about Thursday…">
              <div class="foot"><span style="font-size:10.5px;color:var(--muted)">Answers carry a source line</span><button class="send" onclick="askNow('ask1','advisor')">Ask</button></div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top:14px">
          <div class="ch"><h3>Open decisions</h3><span class="sp">kept in your file</span></div>
          <div class="rows">
            <div class="row"><span class="pill clay">Due this week</span><div><div class="t">Whether to take the second-market remit seriously</div><div class="d">Opened 12 March · last touched after session 2</div></div><div class="r"><button class="ghost" onclick="go('advisor')">Think it through</button></div></div>
            <div class="row"><span class="pill">Open</span><div><div class="t">Board seat: wait for the right chair, or take the adjacent one now</div><div class="d">Opened 4 November · no date set</div></div><div class="r"><button class="ghost" onclick="go('advisor')">Think it through</button></div></div>
          </div>
        </div>
      </section>

      <!-- ================= ADVISOR ================= -->
      <section class="view" id="v-advisor">
        <h1 class="page">Advisor</h1>
        <p class="lede">An AI career advisor from LYC Partners. It answers from your file, from what LYC has written, and from the sessions you have held — and it names the source every time.</p>

        <div class="card">
          <div class="thread">
            <div class="msg">
              <span class="who2">N</span>
              <div class="body">
                <p>Good evening. Three things moved. The one that matters for Thursday: the company you are meeting has reorganised twice since the role was opened, and the second reorganisation moved the reporting line you would inherit.</p>
                <p>That changes the first question they will ask you — it will not be about China, it will be about how you hold a team you did not hire.</p>
                <div class="src"><span class="srct"><i></i>Field note · decision rights, Nov 2026</span><span class="srct"><i></i>Your file · session 2</span></div>
              </div>
            </div>

            <div class="msg mine">
              <div class="body"><p>Should I raise the reporting line myself, or let them bring it up?</p></div>
            </div>

            <div class="msg">
              <span class="who2">N</span>
              <div class="body">
                <p>Raise it, but not first. Ask what the team looked like before the second reorganisation, and let them describe the gap. If they describe it as a gap, say plainly that you have inherited teams twice and what you did in the first ninety days.</p>
                <p>If they describe it as settled, do not argue. Note it, and price it in the decision — a settled team that was reorganised twice is usually a team that has not finished reorganising.</p>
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

        <p style="font-size:11px;color:var(--muted);margin-top:12px;line-height:1.6;max-width:70ch">It is an advisor, not an oracle. Anything that turns on a real decision goes to your human advisor — and it will say so before you have to ask.</p>
      </section>

      <!-- ================= PLAN ================= -->
      <section class="view" id="v-plan">
        <h1 class="page">Your plan</h1>
        <p class="lede">Eight sessions across sixteen weeks, one market. Every second session closes with a written report, and the closing record is the fifth.</p>

        <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
          <div class="seg"><button class="on" onclick="setForm(8,this)">One market</button><button onclick="setForm(12,this)">Two markets</button></div>
          <span style="font-size:11.5px;color:var(--muted)" id="formnote">8 sessions · 16 weeks</span>
        </div>

        <div class="card pad0">
          <table>
            <thead><tr><th style="width:52px">#</th><th>Session</th><th>What you leave holding</th><th style="width:118px">Status</th></tr></thead>
            <tbody id="planRows"></tbody>
          </table>
        </div>

        <div class="grid g2" style="margin-top:14px">
          <div class="card">
            <div class="ch"><h3>Target statement</h3><span class="pill gold">v2</span></div>
            <p style="margin:0;font-family:'Cormorant Garamond',Georgia,serif;font-size:16.5px;line-height:1.5">A China-grown operator who can hold a P&amp;L in two markets, rebuild a team twice without losing the second layer, and say no to a strategy that only works in a spreadsheet.</p>
            <p style="font-size:11.5px;color:var(--muted);margin:10px 0 0">Drafted in session 2, revised after your feedback. It is the sentence every other piece of work is measured against.</p>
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

      <!-- ================= PREP ================= -->
      <section class="view" id="v-prep">
        <h1 class="page">Room prep</h1>
        <p class="lede">Thursday, 14:00. One room, one hour. The point is not to answer well — it is to be the person they remember when the room empties.</p>

        <div class="grid g2">
          <div class="card">
            <div class="ch"><h3>The room</h3><span class="pill">1 hour</span></div>
            <div class="rows">
              <div class="row"><span class="pill" style="min-width:26px;text-align:center">i</span><div><div class="t">What did the team look like before the second reorganisation?</div><div class="d">They will ask this to see whether you understand what they lost.</div></div></div>
              <div class="row"><span class="pill" style="min-width:26px;text-align:center">ii</span><div><div class="t">Which decision here is deferred because it is political, not unclear?</div><div class="d">Answer with a question about who owns it, not with a plan.</div></div></div>
              <div class="row"><span class="pill" style="min-width:26px;text-align:center">iii</span><div><div class="t">If the role were re-scoped tomorrow, which three outcomes would you keep?</div><div class="d">This is the one that separates operators from candidates.</div></div></div>
            </div>
          </div>
          <div class="card">
            <div class="ch"><h3>Your gaps</h3><span class="sp">from your file</span></div>
            <div class="rows">
              <div class="row"><span class="pill clay">Hold</span><div><div class="t">Two-market P&amp;L depth</div><div class="d">You have run one market at size. Say so before they find it.</div></div></div>
              <div class="row"><span class="pill clay">Hold</span><div><div class="t">Team rebuild after a reorg</div><div class="d">Your example is nine years old. Bring the more recent one.</div></div></div>
              <div class="row"><span class="pill green">Strong</span><div><div class="t">Cross-function negotiation</div><div class="d">Three examples, all verifiable.</div></div></div>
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

      <!-- ================= REPORTS ================= -->
      <section class="view" id="v-reports">
        <h1 class="page">Reports</h1>
        <p class="lede">A written report closes every second session, and one closes the engagement. Yours are held in your file and shared with nobody unless you send them.</p>

        <div class="card pad0">
          <table>
            <thead><tr><th>Document</th><th style="width:120px">Closes</th><th style="width:110px">Date</th><th style="width:90px"></th></tr></thead>
            <tbody>
              <tr><td><b>Where you are, and what changed</b><div class="s">Target statement, market read, the first decision you named</div></td><td><span class="pill green">Session 2</span></td><td class="num">12 Nov 2026</td><td><button class="ghost" onclick="go('reports')">Open</button></td></tr>
              <tr><td><b>The room you are entering</b><div class="s">Three questions in order, your gaps, what to say about each</div></td><td><span class="pill gold">Session 4</span></td><td class="num">due after Thursday</td><td><span class="pill">Queued</span></td></tr>
              <tr><td><b>Two markets, one decision</b><div class="s">What the second market costs, and what it buys</div></td><td><span class="pill">Session 6</span></td><td class="num">—</td><td><span class="pill">Queued</span></td></tr>
              <tr><td><b>Closing record</b><div class="s">The decision, the reasoning, and what you will do in the first ninety days</div></td><td><span class="pill">Closing</span></td><td class="num">—</td><td><span class="pill">Queued</span></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ================= LIBRARY ================= -->
      <section class="view" id="v-library">
        <h1 class="page">Library</h1>
        <p class="lede">What LYC has written and recorded — field notes cut from real sessions, white papers, interviews, and the sessions you have held. Every figure carries its source line.</p>

        <div class="askbox" style="margin-bottom:14px">
          <input id="libq" placeholder="Search the library — a market, a role, a decision, a person">
          <div class="foot"><div class="sugg"><button onclick="fillLib('decision rights')">decision rights</button><button onclick="fillLib('second market')">second market</button><button onclick="fillLib('board seat')">board seat</button><button onclick="fillLib('team rebuild')">team rebuild</button></div></div>
        </div>

        <div class="filters">
          <button class="chip on">All</button><button class="chip">Field notes</button><button class="chip">White papers</button><button class="chip">Interviews</button><button class="chip">Webinars</button><button class="chip">Your sessions</button>
        </div>

        <div class="card">
          <div class="item"><div class="ico2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 4h14v16H5z"/><path d="M8.5 9h7M8.5 13h7M8.5 17h4"/></svg></div><div><div class="tt">Who decides for China</div><div class="mm">Field note · November 2026 · cut from one session · 7 pages · market table with source lines</div></div><div class="go">Open</div></div>
          <div class="item"><div class="ico2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 3.5h9l3 3v14H6z"/><path d="M15 3.5v3h3"/></svg></div><div><div class="tt">The second-market remit</div><div class="mm">White paper · six remits, what they had in common, the two that failed</div></div><div class="go">Open</div></div>
          <div class="item"><div class="ico2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="8"/><path d="M10 9l5 3-5 3z"/></svg></div><div><div class="tt">Interview · a CHRO who rebuilt twice</div><div class="mm">Recorded · 41 minutes · with field note, quotes and data snapshot</div></div><div class="go">Open</div></div>
          <div class="item"><div class="ico2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M8 12h8"/></svg></div><div><div class="tt">Webinar · the team you inherit</div><div class="mm">Recorded session · 58 minutes · checklist at the end</div></div><div class="go">Open</div></div>
          <div class="item"><div class="ico2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 4v16M4 12h16"/></svg></div><div><div class="tt">Your session 2 · transcript and notes</div><div class="mm">Held in your file · seen only by you</div></div><div class="go">Open</div></div>
        </div>
      </section>

      <!-- ================= PROFILE ================= -->
      <section class="view" id="v-profile">
        <h1 class="page">Your profile</h1>
        <p class="lede">Written once, kept current, and shared only where you say. This is the record the advisor answers from.</p>

        <div class="grid g2">
          <div class="card">
            <div class="ch"><h3>The record</h3><span class="pill green">Current</span></div>
            <div class="rows">
              <div class="row"><div><div class="t">CV</div><div class="d">Standardised into the LYC format · last updated 8 December</div></div><div class="r"><span class="pill green">Verified</span></div></div>
              <div class="row"><div><div class="t">Role history</div><div class="d">Four roles, two markets, 14 years</div></div><div class="r"><button class="ghost">Edit</button></div></div>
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
            <p style="font-size:11px;color:var(--muted);line-height:1.6;margin:12px 0 0">Shapes, not scores. If you want the reasoning behind one, ask in the advisor and it will show what it read.</p>
          </div>
        </div>
      </section>

      <!-- ================= SETTINGS ================= -->
      <section class="view" id="v-settings">
        <h1 class="page">Settings</h1>
        <p class="lede">What is kept, who can see it, and how to end it. Nothing here is buried.</p>

        <div class="card">
          <div class="set"><div><div class="t">Your file is held for 12 months</div><div class="d">After the engagement closes, the file stays readable to you for twelve months, then it is deleted unless you renew.</div></div><div class="ctl"><span class="pill">12 months</span></div></div>
          <div class="set"><div><div class="t">Seen only by you</div><div class="d">Your advisor and the person advising you can read it. Nobody else at LYC, and no client, ever.</div></div><div class="ctl"><span class="pill green">Private</span></div></div>
          <div class="set"><div><div class="t">Delete in one tap</div><div class="d">Removes the file, the transcripts and the reports. No export, no copy held.</div></div><div class="ctl"><button class="ghost" style="color:var(--clay);border-color:#E4CEC7">Delete</button></div></div>
          <div class="set"><div><div class="t">No score, ever</div><div class="d">You will never see a number attached to your fit. Shapes and plain language only.</div></div><div class="ctl"><span class="pill">By design</span></div></div>
          <div class="set"><div><div class="t">Sign out</div><div class="d">Ends this session on this device. The code stays valid until you ask us to change it.</div></div><div class="ctl"><button class="ghost">Sign out</button></div></div>
        </div>
      </section>

    </div>
  </div>
</div>

<script>
var VIEWS=['today','advisor','plan','reports','prep','library','profile','settings'];
var NAMES={today:'Today',advisor:'Advisor',plan:'Your plan',prep:'Room prep',reports:'Reports',library:'Library',profile:'Your profile',settings:'Settings'};

function go(v){
  if(VIEWS.indexOf(v)<0) v='today';
  for(var i=0;i<VIEWS.length;i++){
    var el=document.getElementById('v-'+VIEWS[i]);
    if(el) el.className='view'+(VIEWS[i]===v?' on':'');
  }
  var links=document.querySelectorAll('.nav a');
  for(var j=0;j<links.length;j++){
    links[j].className=(links[j].getAttribute('data-v')===v?'on':'');
  }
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
var mob=document.getElementById('mobnav');
if(mob) mob.addEventListener('change',function(){ go(this.value); });

/* plan table */
var SESSIONS=[
 ['1','Where you are','A written read of your position: what you have, what it is worth, what it no longer buys','done'],
 ['2','The target statement','One sentence every later decision is measured against — and the first written report','done'],
 ['3','The room you are entering','Three questions in the order they will come, and what to say to each','next'],
 ['4','Twelve companies','Named, ranked, and the first three approached with your blessing','queued'],
 ['5','The conversation','What to ask, what not to answer, and how to leave it open','queued'],
 ['6','Two markets, one decision','What the second market costs, and what it buys — in writing','queued'],
 ['7','Round-by-round prep','Process, panel and the questions you will get twice','queued'],
 ['8','The decision','Signed, recorded, and the first ninety days planned','queued'],
 ['9','Second market · position','Repeat of session 3, priced for the second market','extra'],
 ['10','Second market · companies','The list rebuilt for the second market','extra'],
 ['11','Second market · the room','The panel, the politics, the order of questions','extra'],
 ['12','Second market · the decision','One decision, two markets, one record','extra']
];
function setForm(n,btn){
  var seg=btn.parentNode.getElementsByTagName('button');
  for(var i=0;i<seg.length;i++) seg[i].className='';
  btn.className='on';
  var body=document.getElementById('planRows'); body.innerHTML='';
  var limit=(n===8?8:12);
  for(var k=0;k<limit;k++){
    var s=SESSIONS[k];
    var tr=document.createElement('tr');
    var st='queued';
    if(k<2) st='done'; else if(k===2) st='next';
    var pill=st==='done'?'<span class="pill green">Held</span>':(st==='next'?'<span class="pill gold">Next</span>':'<span class="pill">Queued</span>');
    tr.innerHTML='<td class="num">'+s[0]+'</td><td><b>'+s[1]+'</b></td><td><span style="color:var(--ink2)">'+s[2]+'</span></td><td>'+pill+'</td>';
    body.appendChild(tr);
  }
  var note=document.getElementById('formnote');
  if(note) note.textContent=(n===8?'8 sessions · 16 weeks':'12 sessions · 24 weeks · second market repeats four sessions');
}
window.setForm=setForm;

/* ask */
function setAsk(id,t){ var el=document.getElementById(id); if(el){ el.value=t; el.focus(); } }
window.setAsk=setAsk;
function askNow(id,dest){ var el=document.getElementById(id); if(el&&el.value.trim()){ pending=el.value.trim(); } go(dest||'advisor'); }
window.askNow=askNow;
var pending='';
function reply(id){
  var el=document.getElementById(id); var q=el?el.value.trim():'';
  if(!q) return;
  var box=el.closest('.askbox');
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
window.reply=reply;

function fillLib(q){ var el=document.getElementById('libq'); if(el){ el.value=q; el.focus(); } }
window.fillLib=fillLib;

/* boot */
(function(){
  var h=(location.hash||'').replace('#','');
  setForm(8,document.querySelector('.seg button'));
  go(h||'today');
  var first=document.getElementById('ask1');
  if(first) first.addEventListener('keydown',function(e){ if(e.key==='Enter'){ askNow('ask1','advisor'); } });
  var second=document.getElementById('ask2');
  if(second) second.addEventListener('keydown',function(e){ if(e.key==='Enter'){ reply('ask2'); } });
})();
</script>
</body>
</html>
`;
const LOGIN = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NEXUS 2.0 — LYC Partners</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@400;500&display=swap">
<style>
*{box-sizing:border-box}
body{margin:0;background:#F3EFE6;color:#14110F;font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;
display:flex;min-height:100vh;align-items:center;justify-content:center;padding:28px}
.card{width:100%;max-width:360px}
.eyebrow{font-size:9.5px;letter-spacing:.22em;text-transform:uppercase;color:#6E675C}
h1{font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;font-size:clamp(40px,12vw,56px);line-height:.94;letter-spacing:-.02em;margin:16px 0 0}
.lede{margin:14px 0 26px;font-size:13.5px;line-height:1.62;color:#2A2521}
label{display:block;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;color:#6E675C;margin-bottom:8px}
input{width:100%;height:48px;padding:0 14px;font-size:15px;font-family:Inter,sans-serif;color:#14110F;background:#FBF8F1;
border:1px solid #DBD2C0;border-radius:2px;outline:none}
input:focus{border-color:#A98A50;box-shadow:0 0 0 3px rgba(169,138,80,.16)}
button{width:100%;height:48px;margin-top:12px;background:#14110F;color:#F3EFE6;border:0;border-radius:2px;
font-family:Inter,sans-serif;font-size:11px;letter-spacing:.2em;text-transform:uppercase;cursor:pointer}
.err{margin-top:12px;font-size:12.5px;color:#8A2B1F}
.fn{margin-top:22px;font-size:10.5px;letter-spacing:.06em;line-height:1.7;color:#6E675C;border-top:1px solid #DBD2C0;padding-top:14px}
.fn a{color:#6E675C}
</style></head><body>
<form class="card" method="POST" action="/Nexus">
  <div class="eyebrow">NEXUS 2.0 · Career advisory</div>
  <h1>Sign in</h1>
  <p class="lede">The career advisor from LYC Partners, for the leaders we work with. Invitation only — one code opens it.</p>
  <label for="c">Access code</label>
  <input id="c" name="code" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" required>
  <button type="submit">Enter</button>
  __ERR__
  <div class="fn">No code? Ask your advisor and we send it.<br>Wrong door? <a href="/">The house is at lyc-intelligence.app</a></div>
</form></body></html>`;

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
