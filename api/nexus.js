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
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>NEXUS 2.0 — LYC Partners</title>
<link rel="preconnect" href="https://miaoda.feishu.cn">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@400;500&display=swap">
<style>
:root{
  --paper:#F3EFE6; --card:#FBF8F1; --ink:#14110F; --ink2:#2A2521; --muted:#6E675C;
  --gold:#A98A50; --gold-soft:#C9AE79; --line:#DBD2C0; --line-soft:#E7DFCD;
  --serif:'Cormorant Garamond',Georgia,'Times New Roman',serif;
  --sans:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;
}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;padding:0}
body{background:var(--paper);color:var(--ink);font-family:var(--sans);font-weight:400;
  -webkit-font-smoothing:antialiased;padding-bottom:78px;overflow-x:hidden}
img{display:block;max-width:100%}
button{font-family:inherit;cursor:pointer;border:0;background:none;color:inherit;padding:0}
p{margin:0}
.wrap{max-width:520px;margin:0 auto;padding:0 20px}
.micro{font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);line-height:1.6}
.eyebrow{font-size:8px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.eyebrow.g{color:var(--gold)}
h1,h2,h3,h4{margin:0;font-weight:500}
.disp{font-family:var(--serif);letter-spacing:-.012em;line-height:.98}
.hr{height:1px;background:var(--line);border:0;margin:0}

/* ---------- masthead ---------- */
.masthead{position:relative;z-index:20;display:flex;align-items:center;justify-content:space-between;
  padding:15px 20px 13px;border-bottom:1px solid var(--line);background:var(--paper)}
.wm{font-family:var(--serif);font-size:15px;letter-spacing:.3em;text-transform:uppercase}
.wm b{font-weight:500}
.wm i{font-family:var(--sans);font-style:normal;font-size:8px;letter-spacing:.16em;color:var(--gold);margin-left:6px}
.mright{display:flex;align-items:center;gap:8px}
.tbtn{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--line);
  padding:7px 9px;font-size:8px;letter-spacing:.16em;text-transform:uppercase;color:var(--ink);background:transparent}
.mono{width:30px;height:30px;border-radius:50%;border:1px solid var(--line);display:flex;align-items:center;
  justify-content:center;font-family:var(--serif);font-size:12px;letter-spacing:.04em;color:var(--gold);background:#EDE6D6}

/* ---------- hero ---------- */
.hero{position:relative;height:272px;overflow:hidden}
.hero img{width:100%;height:100%;object-fit:cover;filter:saturate(.92)}
.hero:after{content:"";position:absolute;inset:0;
  background:linear-gradient(to bottom,rgba(20,17,15,.30) 0%,rgba(20,17,15,.16) 30%,rgba(20,17,15,.66) 62%,rgba(20,17,15,.92) 100%)}
.hero .ov{position:absolute;left:20px;right:20px;bottom:14px;z-index:2;max-width:520px;margin:0 auto}
.hero .ov .eyebrow{color:#E8D9BD;margin-bottom:9px}
.hero h1{font-family:var(--serif);font-size:40px;line-height:.94;letter-spacing:-.015em;color:#FCF9F2}
.hero .sub{margin-top:8px;font-size:11.5px;line-height:1.5;color:#EDE3CE;max-width:28ch}

/* ---------- sections ---------- */
.section{padding-top:22px;padding-bottom:4px}
.shead{display:flex;align-items:baseline;gap:10px;margin-bottom:12px}
.shead .n{font-family:var(--serif);font-size:9px;letter-spacing:.1em;color:var(--gold);padding-top:1px}
.shead h2{font-family:var(--serif);font-size:19px;letter-spacing:-.005em}
.shead .fill{flex:1;height:1px;background:var(--line);margin-bottom:5px}
.link{font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);display:inline-flex;align-items:center;gap:4px}

/* ---------- what moved ---------- */
.moved{border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:13px 0 11px}
.moved .mh{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:8px}
.mrow{display:flex;align-items:center;gap:9px;padding:6px 0}
.mrow .mi{flex:none;color:var(--gold);display:flex;align-items:center}
.mrow b{font-size:11.5px;font-weight:500;letter-spacing:.01em}
.mrow .md{font-size:10px;color:var(--muted);margin-left:auto;text-align:right}

/* ---------- correction ---------- */
.src{display:flex;align-items:center;gap:8px;margin-top:9px;font-size:7.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.fix{border-bottom:1px solid var(--gold-soft);color:var(--gold);font-size:7.5px;letter-spacing:.12em;text-transform:uppercase;padding-bottom:1px}

/* ---------- privacy ---------- */
.privacy{border:1px solid var(--line);background:var(--card);padding:14px 15px}
.privacy .pr{display:flex;gap:10px;padding:7px 0;border-top:1px solid var(--line-soft)}
.privacy .pr:first-of-type{border-top:0}
.privacy .pr em{flex:none;width:56px;font-style:normal;font-size:7.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);padding-top:2px}
.privacy .pr span{font-size:10px;line-height:1.55;color:var(--ink2)}

/* ---------- band ---------- */
.band{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:14px 0}
.band .b{border-right:1px solid var(--line-soft);padding-left:14px}
.band .b:first-child{padding-left:0}
.band .b:last-child{border-right:0}
.band .v{font-family:var(--serif);font-size:27px;line-height:1}
.band .k{font-size:7.5px;letter-spacing:.15em;text-transform:uppercase;color:var(--muted);margin-top:6px}

/* ---------- buttons ---------- */
.btn{display:inline-flex;align-items:center;gap:6px;padding:9px 11px;font-size:8.5px;letter-spacing:.14em;
  text-transform:uppercase;background:var(--ink);color:var(--paper);border:1px solid var(--ink);transition:transform .18s,background .2s}
.btn:active{transform:scale(.97)}
.btn.g{background:var(--gold);border-color:var(--gold);color:#fff}
.btn.gh{background:transparent;color:var(--ink);border-color:var(--line)}
.btn.w{display:flex;width:100%;justify-content:center}
.btn svg{flex:none}

/* ---------- cards ---------- */
.card{background:var(--card);border:1px solid var(--line);padding:15px}
.ctop{display:flex;align-items:center;gap:7px;margin-bottom:11px}
.ctop .k{font-size:7.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}
.ctop .sep{width:3px;height:3px;background:var(--gold);border-radius:50%;opacity:.6}
.ctop .sch{margin-left:auto;font-size:7.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.date{display:flex;gap:12px;align-items:flex-start}
.dblock{flex:none;width:46px;border-right:1px solid var(--line-soft);padding-right:10px;text-align:left}
.dblock .m{font-size:7px;letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}
.dblock .dd{font-family:var(--serif);font-size:24px;line-height:1.05}
.dblock .w{font-size:7px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.date h3{font-family:var(--serif);font-size:19px;line-height:1.15}
.date .sub{font-size:10px;line-height:1.55;color:var(--muted);margin-top:5px}
.acts{display:flex;gap:7px;margin-top:14px}

/* ---------- rows ---------- */
.rows{border-top:1px solid var(--line)}
.row{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:13px 0;border-bottom:1px solid var(--line-soft)}
.row .ava{flex:none;width:38px;height:38px;border-radius:50%;overflow:hidden;background:#E7DFCD;
  display:flex;align-items:center;justify-content:center;color:var(--gold)}
.row .ava img{width:100%;height:100%;object-fit:cover}
.row h4{font-family:var(--serif);font-size:16px;line-height:1.2}
.row .s{font-size:9px;color:var(--muted);margin-top:3px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.row .dot{width:2px;height:2px;border-radius:50%;background:var(--muted);opacity:.6}
.row .r{margin-left:auto;display:flex;flex-direction:column;align-items:flex-end;gap:5px}
.badge{font-size:7px;letter-spacing:.14em;text-transform:uppercase;padding:3px 5px;border:1px solid var(--line);color:var(--muted)}
.badge.br{color:var(--gold);border-color:var(--gold-soft)}
.badge.lk{display:inline-flex;align-items:center;gap:3px}

/* ---------- chips ---------- */
.chips{display:flex;gap:7px;overflow-x:auto;padding:0 20px;margin:0 -20px;scrollbar-width:none}
.chips::-webkit-scrollbar{display:none}
.chip{flex:none;display:inline-flex;align-items:center;gap:5px;border:1px solid var(--line);
  padding:7px 10px;font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);background:transparent;transition:.2s}
.chip.on{background:var(--ink);border-color:var(--ink);color:var(--paper)}

/* ---------- ring / lens ---------- */
.ringrow{display:flex;align-items:center;gap:18px}
.ring{position:relative;flex:none}
.ring .num{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.ring .num b{font-family:var(--serif);font-size:26px;font-weight:500;line-height:1}
.ring .num span{font-size:6.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-top:2px}
.lens{flex:1}
.lens .l{margin-bottom:9px}
.lens .l:last-child{margin-bottom:0}
.lens .lt{display:flex;justify-content:space-between;font-size:8px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:4px}
.lens .lt b{font-weight:500;color:var(--ink);font-variant-numeric:tabular-nums}
.bar{height:3px;background:#E5DCC9;overflow:hidden}
.bar i{display:block;height:100%;background:var(--gold);width:0;transition:width 1s cubic-bezier(.2,.75,.2,1)}

/* ---------- coach ---------- */
.ctx{display:flex;background:var(--card);border:1px solid var(--line);padding:12px 0}
.ctx .c{flex:1;padding:0 13px;border-right:1px solid var(--line-soft);text-align:center}
.ctx .c:last-child{border-right:0}
.ctx .v{font-family:var(--serif);font-size:21px;line-height:1}
.ctx .k{font-size:6.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-top:5px}
.msg{max-width:92%}
.msg .who{display:block;font-size:7px;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin-bottom:6px}
.msg.bot p{font-size:12.5px;line-height:1.62;color:var(--ink2)}
.msg.bot .caret{display:inline-block;width:1px;height:12px;background:var(--gold);vertical-align:-2px;margin-left:1px;animation:blink .9s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.msg.me{max-width:88%;margin-left:auto;background:#EDE6D6;border:1px solid var(--line);padding:11px 13px;margin-top:14px}
.msg.me p{font-size:12px;line-height:1.55;color:var(--ink)}
.prompts{display:flex;gap:7px;flex-wrap:wrap;margin-top:16px}
.prompt{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--card);
  padding:8px 10px;font-size:8px;letter-spacing:.12em;text-transform:uppercase;color:var(--ink2)}
.composer{display:flex;gap:8px;align-items:center;border-top:1px solid var(--line);margin-top:20px;padding-top:14px}
.composer input{flex:1;border:1px solid var(--line);background:var(--card);padding:11px 12px;font-family:inherit;
  font-size:11px;color:var(--ink);outline:none}
.composer input::placeholder{color:#A79E8E}
.send{width:38px;height:38px;background:var(--ink);color:var(--paper);display:flex;align-items:center;justify-content:center;flex:none}

/* ---------- invite ---------- */
.invite{position:relative;overflow:hidden;background:#14110F}
.invite img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover;opacity:.42}
.invite .shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(14,12,10,.94),rgba(14,12,10,.34))}
.invite .in{position:relative;z-index:2;padding:22px 18px 18px;color:#F6F1E7}
.invite .eyebrow{color:var(--gold-soft)}
.invite h3{font-family:var(--serif);font-size:27px;line-height:1.02;margin:9px 0 0;color:#FCF8F0}
.invite .by{font-size:9.5px;line-height:1.6;color:#D9D0BF;margin-top:9px}
.invite .rt{height:1px;background:rgba(246,241,231,.22);margin:15px 0 12px}
.invite .mt{font-size:9px;line-height:1.7;color:#D9D0BF;letter-spacing:.02em}
.invite .act{display:flex;gap:8px;margin-top:16px}
.invite .btn.gh{color:#F6F1E7;border-color:rgba(246,241,231,.32)}

/* ---------- paper ---------- */
.paper{background:var(--card);border:1px solid var(--line);padding:15px}
.paper .head{display:flex;gap:10px;align-items:flex-start}
.paper .lk{flex:none;width:26px;height:26px;border:1px solid var(--gold-soft);display:flex;align-items:center;justify-content:center}
.paper h3{font-family:var(--serif);font-size:17px;line-height:1.2}
.paper .pf{font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-top:5px}
.paper .veil{margin-top:12px;padding-top:12px;border-top:1px solid var(--line-soft)}
.paper .veil p{font-size:10.5px;line-height:1.65;color:var(--ink2)}
.paper .foot{display:flex;align-items:center;gap:10px;margin-top:14px}
.paper .miles{font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}

/* ---------- dark card ---------- */
.dark{background:#14110F;color:#F4EFE4;padding:18px}
.dark .k{font-size:7px;letter-spacing:.18em;text-transform:uppercase;color:var(--gold-soft)}
.dark .v{font-family:var(--serif);font-size:34px;line-height:1;margin:8px 0 2px}
.dark .s{font-size:9.5px;color:#C9C0AE;line-height:1.7}
.dark .btn{background:var(--gold);border-color:var(--gold);color:#fff;margin-top:14px}

/* ---------- tabs ---------- */
.tabbar{position:fixed;left:0;right:0;bottom:0;z-index:50;display:grid;grid-template-columns:repeat(5,1fr);
  background:rgba(243,239,230,.97);backdrop-filter:blur(10px);border-top:1px solid var(--line);
  padding:9px 0 calc(11px + env(safe-area-inset-bottom))}
.tab{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:7px;letter-spacing:.14em;
  text-transform:uppercase;color:var(--muted);transition:color .25s}
.tab .dt{width:3px;height:3px;border-radius:50%;background:var(--gold);opacity:0;transform:scale(.3);transition:.28s}
.tab.on{color:var(--ink)}
.tab.on .dt{opacity:1;transform:scale(1)}

/* ---------- rail (tablet) ---------- */
.rail{display:none}

/* ---------- views ---------- */
.view{display:none}
.view.on{display:block}
.anim{opacity:0}
.view.on .anim{animation:rise .62s cubic-bezier(.22,.8,.2,1) both;animation-delay:calc(var(--i,0) * 55ms + 40ms)}
@keyframes rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}

/* ---------- sheets ---------- */
.scrim{position:fixed;inset:0;background:rgba(20,17,15,.42);opacity:0;pointer-events:none;transition:.3s;z-index:59}
.scrim.on{opacity:1;pointer-events:auto}
.sheet{position:fixed;left:0;right:0;bottom:0;z-index:60;max-height:90vh;overflow-y:auto;
  background:var(--paper);border-top:1px solid var(--gold);transform:translateY(102%);
  transition:transform .44s cubic-bezier(.2,.8,.2,1);padding:0 0 calc(24px + env(safe-area-inset-bottom))}
.sheet.on{transform:translateY(0)}
.sheet .grab{width:34px;height:2px;background:var(--line);margin:10px auto 0}
.sheet .x{position:absolute;right:14px;top:14px;width:28px;height:28px;border:1px solid var(--line);
  display:flex;align-items:center;justify-content:center;color:var(--muted);background:var(--paper)}
.sheet .pad{padding:20px}
.sheet h2{font-family:var(--serif);font-size:26px;line-height:1.1;margin:9px 0 6px}
.sheet .by{font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.sheet .body p{font-size:11.5px;line-height:1.75;color:var(--ink2);margin-top:12px}
.sheet .body p.lead{font-size:13px;line-height:1.7;color:var(--ink)}
.mstrip{display:flex;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-top:16px;padding:11px 0}
.mstrip .i{flex:1;padding-left:12px;border-right:1px solid var(--line-soft)}
.mstrip .i:first-child{padding-left:0}
.mstrip .i:last-child{border-right:0}
.mstrip .k{font-size:6.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.mstrip .v{font-family:var(--serif);font-size:15px;margin-top:4px}
.lockpane{border:1px solid var(--gold-soft);background:var(--card);text-align:center;padding:24px 18px;margin-top:16px}
.lockpane .ic{width:34px;height:34px;border:1px solid var(--gold-soft);display:flex;align-items:center;justify-content:center;margin:0 auto 12px}
.lockpane h3{font-family:var(--serif);font-size:19px}
.lockpane p{font-size:10.5px;line-height:1.65;color:var(--muted);margin-top:8px}
.lockpane .act{display:flex;gap:8px;justify-content:center;margin-top:16px}
.hid{display:none}

/* ---------- tour ---------- */
.tour{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 20px 6px;margin:0 -20px;scrollbar-width:none}
.tour::-webkit-scrollbar{display:none}
.tcard{flex:none;width:78%;scroll-snap-align:center;border:1px solid var(--line);background:var(--card);padding:18px}
.tcard .no{font-family:var(--serif);font-size:10px;letter-spacing:.2em;color:var(--gold)}
.tcard h3{font-family:var(--serif);font-size:23px;line-height:1.05;margin:12px 0 8px}
.tcard p{font-size:10.5px;line-height:1.7;color:var(--ink2)}
.tcard .ic{margin-bottom:14px;color:var(--gold)}

/* ---------- tablet ---------- */
@media(min-width:820px){
  body{padding-bottom:30px;padding-left:248px}
  .masthead,.tabbar{display:none}
  .sheet{left:50%;right:auto;width:620px;transform:translate(-50%,102%);border-left:1px solid var(--line);border-right:1px solid var(--line)}
  .sheet.on{transform:translate(-50%,0)}
  .sheet .grab{display:none}
  .sheet .pad{padding-top:34px}
  .rail{display:flex;flex-direction:column;position:fixed;left:0;top:0;bottom:0;width:248px;
    border-right:1px solid var(--line);padding:28px 24px 24px;background:var(--paper);z-index:40}
  .rail .rwm{font-family:var(--serif);font-size:18px;letter-spacing:.3em;text-transform:uppercase}
  .rail .rsub{font-size:7px;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);margin-top:7px}
  .rail .rhr{height:1px;background:var(--line);margin:20px 0}
  .rnav{display:flex;flex-direction:column;gap:2px}
  .rnav button{display:flex;align-items:center;gap:10px;padding:10px 0;font-size:8.5px;letter-spacing:.15em;
    text-transform:uppercase;color:var(--muted);text-align:left;transition:.2s}
  .rnav button.on{color:var(--ink)}
  .rnav button.on .rd{background:var(--gold);transform:scale(1)}
  .rd{width:3px;height:3px;border-radius:50%;background:var(--line);transform:scale(.6);transition:.25s;margin-left:auto}
  .rail .quote{font-family:var(--serif);font-style:italic;font-size:13px;line-height:1.5;color:var(--ink2);margin-top:auto}
  .rail .foot{font-size:7px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-top:16px;line-height:1.9}
  .wrap{max-width:700px}
  .view > .wrap:first-child{padding-top:44px}
  .hero{height:340px;max-width:700px;margin:0 auto}
  .hero .ov{left:0;right:0;bottom:22px;max-width:640px}
  .band .v{font-size:32px}
}
/* ---------- legibility pass · phone-first ---------- */
html{-webkit-text-size-adjust:100%}
.micro{font-size:9.5px;letter-spacing:.1em}
.eyebrow{font-size:9.5px;letter-spacing:.16em}
.hero h1{font-size:clamp(34px,9.4vw,46px)}
.hero .sub{font-size:13.5px;line-height:1.5}
.shead h2{font-size:21px}
.shead .n{font-size:10px}
.link{font-size:9.5px}
.band .v{font-size:30px}
.band .k{font-size:9px}
.btn{font-size:10.5px;padding:11px 14px;min-height:42px}
.row h4{font-size:18px}
.row .s{font-size:11px}
.row{padding:15px 0}
.row .ava{width:44px;height:44px}
.card{padding:17px}
.date h3{font-size:21px}
.date .sub{font-size:12px}
.ctop .k,.ctop .sch{font-size:9px}
.msg.bot p{font-size:14.5px;line-height:1.65}
.msg.me p{font-size:13.5px}
.prompt{font-size:10px;padding:10px 12px;min-height:40px}
.composer input{font-size:14px;padding:13px 14px}
.send{width:46px;height:46px}
.chip{font-size:10px;padding:9px 12px;min-height:38px}
.mstrip .k{font-size:8.5px}
.mstrip .v{font-size:17px}
.sheet h2{font-size:28px}
.sheet .body p{font-size:13.5px;line-height:1.75}
.sheet .by{font-size:10px}
.lockpane p{font-size:12px}
.tcard h3{font-size:25px}
.tcard p{font-size:12.5px;line-height:1.7}
.tcard .no{font-size:11px}
.tab{font-size:8.5px;gap:6px}
.tabbar{padding:10px 0 calc(12px + env(safe-area-inset-bottom))}
.moved .mrow b{font-size:12.5px}
.mrow .md{font-size:11px}
.privacy .pr span{font-size:11.5px;line-height:1.6}
.privacy .pr em{font-size:8.5px;width:64px}
.src{font-size:8.5px}
.fix{font-size:8.5px}
.badge{font-size:8px}
.dblock .m,.dblock .w{font-size:8px}
.dblock .dd{font-size:26px}
.dblock{width:52px}
.paper h3{font-size:19px}
.paper .veil p{font-size:12.5px}
.paper .pf{font-size:9px}
.paper .miles{font-size:9px}
.invite .by,.invite .mt{font-size:11px}
.invite h3{font-size:30px}
.tbtn{font-size:9.5px;padding:9px 11px}
.wm{font-size:16px}
.ctx .v{font-size:23px}
.ctx .k{font-size:8px}
.dark .s{font-size:11px}
.dark .k{font-size:8.5px}
.ring .num span{font-size:8px}
.lens .lt{font-size:9px}
.ring .num b{font-size:28px}

/* ---------- what this is ---------- */
.info{border:1px solid var(--line);background:var(--card);padding:2px 16px}
.info .ir{display:flex;gap:12px;padding:13px 0;border-top:1px solid var(--line-soft)}
.info .ir:first-child{border-top:0}
.info .ir em{flex:none;width:52px;font-style:normal;font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);padding-top:3px}
.info .ir span{font-size:12.5px;line-height:1.5;color:var(--ink2)}
.info .lead{font-family:var(--serif);font-size:19px;line-height:1.28;padding:15px 0 13px;border-bottom:1px solid var(--line-soft)}

/* ---------- first open ---------- */
.first{position:fixed;inset:0;z-index:70;background:var(--paper);display:none;flex-direction:column;padding:calc(24px + env(safe-area-inset-top)) 22px calc(20px + env(safe-area-inset-bottom));overflow-y:auto}
.first.on{display:flex}
.first .fw{margin:auto 0;width:100%;max-width:430px;align-self:center}
.first h1{font-family:var(--serif);font-size:clamp(36px,9.6vw,48px);line-height:1.02;margin:12px 0 10px;letter-spacing:-.01em}
.first .ld{font-size:14px;line-height:1.6;color:var(--ink2);margin-bottom:18px}
.first .fr{display:flex;gap:11px;padding:12px 0;border-top:1px solid var(--line)}
.first .fr .ic{flex:none;color:var(--gold);margin-top:1px}
.first .fr b{display:block;font-family:var(--serif);font-weight:400;font-size:16.5px;margin-bottom:2px}
.first .fr span{font-size:12.5px;line-height:1.5;color:var(--muted)}
.first .fb{margin-top:20px}
.first .fn{font-size:10px;color:var(--muted);text-align:center;margin-top:11px;letter-spacing:.05em}
.first .gate{display:flex;align-items:center;justify-content:center;gap:7px;margin-top:9px;font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);background:none;border:0;width:100%;padding:8px 0;font-family:inherit;cursor:pointer}

/* ---------- invitation ---------- */
.frms label{display:block;margin-bottom:13px}
.frms label em{display:block;font-style:normal;font-size:8.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);margin-bottom:6px}
.frms input{width:100%;border:1px solid var(--line);background:var(--card);padding:12px 13px;font-family:inherit;font-size:14px;color:var(--ink);border-radius:0;-webkit-appearance:none}
.frms input:focus{outline:none;border-color:var(--gold)}
.gatenote{display:flex;gap:9px;align-items:flex-start;font-size:11.5px;line-height:1.55;color:var(--muted);margin:2px 0 18px}
.gatenote svg{flex:none;margin-top:2px;color:var(--gold)}
.gline{display:flex;align-items:center;gap:9px;width:100%;margin-top:12px;padding:11px 0;border-top:1px solid var(--line-soft);background:none;border-left:0;border-right:0;border-bottom:0;font-family:inherit;font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);cursor:pointer}
.gline svg{color:var(--gold)}
.gline b{color:var(--ink);font-weight:500}

/* ---------- house ---------- */
.door{display:flex;gap:13px;align-items:flex-start;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--line);padding:15px 0;font-family:inherit;cursor:pointer}
.door:last-of-type{border-bottom:1px solid var(--line)}
.door .ico{flex:none;width:38px;height:38px;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;color:var(--gold)}
.door .dt{flex:1;display:block}
.door .dh{display:block;font-family:var(--serif);font-size:18px;line-height:1.2;color:var(--ink)}
.door .s{display:block;font-size:11.5px;line-height:1.5;color:var(--muted);margin-top:4px}
.door .r{flex:none;color:var(--muted);margin-top:11px}
.tag{display:inline-block;font-size:8px;letter-spacing:.1em;text-transform:uppercase;border:1px solid var(--line);padding:3px 5px;color:var(--muted);margin-top:7px}
.tag.live{border-color:var(--gold);color:var(--gold)}
.doorhero{margin-bottom:6px}


/* ================= ADAPTIVE: tablet ================= */
@media(min-width:820px) and (max-width:1119px){
  body{padding-left:212px}
  .rail{width:212px;padding:24px 18px 20px}
  .rnav button{font-size:8px;letter-spacing:.12em;padding:9px 0;gap:8px}
  .rail .quote{font-size:12px}
  .wrap{max-width:620px}
  .hero{height:330px;max-width:620px}
  .hero h1{font-size:44px}
  .sheet{width:560px;max-height:88vh;overflow-y:auto}
  .doors{display:grid;grid-template-columns:1fr 1fr;column-gap:24px}
  .door:nth-of-type(1),.door:nth-of-type(2){border-top:1px solid var(--line)}
}

/* ================= ADAPTIVE: desktop ================= */
@media(min-width:1120px){
  body{padding-left:264px;padding-bottom:0}
  .rail{width:264px;padding:34px 28px 28px}
  .rail .rwm{font-size:21px;letter-spacing:.34em}
  .rail .rsub{font-size:8px;letter-spacing:.22em;margin-top:9px}
  .rail .rhr{margin:24px 0}
  .rnav button{font-size:9px;letter-spacing:.16em;padding:11px 0;gap:11px}
  .rail .quote{font-size:14.5px;line-height:1.55}
  .rail .foot{font-size:8px}

  /* Today becomes two columns */
  #v-today.on{display:grid;
    grid-template-columns:minmax(0,1.55fr) minmax(0,.95fr);
    column-gap:52px;align-items:start;
    max-width:1260px;margin:0 auto;padding:0 44px 64px}
  #v-today .hero{grid-column:1/-1;height:410px;max-width:none;margin:0 0 38px}
  #v-today .hero .ov{left:0;right:0;bottom:30px;max-width:100%}
  #v-today .hero h1{font-size:62px}
  #v-today .hero .sub{font-size:14px;max-width:34ch}
  #v-today .wrap,#v-today .wrap.section{max-width:none;width:auto;padding-left:0;padding-right:0}
  #v-today [data-col="main"]{grid-column:1}
  #v-today [data-col="side"]{grid-column:2}
  #v-today [data-col="side"] .band{margin-top:4px}

  /* other views */
  .view>.wrap{max-width:1000px}
  #v-coach .wrap{max-width:780px}
  #v-sessions>.wrap{max-width:1080px}
  #v-library>.wrap{max-width:860px}
  #v-you>.wrap{max-width:860px}
  .doors{display:grid;grid-template-columns:1fr 1fr;column-gap:40px;row-gap:0}
  .door{padding:17px 0}
  .door:nth-of-type(1),.door:nth-of-type(2){border-top:1px solid var(--line)}
  .sheet{width:660px;max-height:86vh;overflow-y:auto}
  .sheet h2{font-size:32px}
  #v-sessions .invite{max-width:780px}
  #v-sessions .invite h3{font-size:46px}
  #v-library .paper{padding:22px}
  .msg.bot p{font-size:15px;line-height:1.7}
  .prompt{font-size:10.5px}
  .invite{max-height:420px}
}

/* wide desk */
@media(min-width:1500px){
  #v-today.on{grid-template-columns:minmax(0,1.65fr) minmax(0,.9fr);max-width:1360px;column-gap:64px}
  .view>.wrap{max-width:1080px}
}

@media(prefers-reduced-motion:reduce){
  .view.on .anim{animation:none;opacity:1}
  .bar i,.sheet,.scrim{transition:none}
}
</style>
</head>
<body>

<!-- ============ FIRST OPEN ============ -->
<div class="first on" id="first">
  <div class="fw">
    <div class="eyebrow">NEXUS 2.0 · the companion for the LYC community</div>
    <h1>NEXUS 2.0</h1>
    <div class="ld">The companion for the community of leaders around LYC. It holds your file, knows what we have published and taught, and helps you decide what comes next — then opens the door. Not an internal search tool, not a job board, not a course.</div>
    <div class="fr">
      <div class="ic"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/></svg></div>
      <div><b>Who it's for</b><span>GEA clients, Council and Academy members, Next Step users, Leaders in Motion listeners and newsletter subscribers — and senior leaders deciding their next move.</span></div>
    </div>
    <div class="fr">
      <div class="ic"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/></svg></div>
      <div><b>What it is</b><span>An agent that holds your own file, and has read the whole library.</span></div>
    </div>
    <div class="fr">
      <div class="ic"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></div>
      <div><b>How it works</b><span>It opens with what moved. You ask. It answers from your file and names the source.</span></div>
    </div>
    <div class="fr">
      <div class="ic"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 19l5-6 4 3 7-9"/><path d="M15 7h5v5"/></svg></div>
      <div><b>What you get</b><span>One answer, then the door: the session, the paper, the advisor.</span></div>
    </div>
    <div class="fr">
      <div class="ic"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="4" y="10" width="16" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div>
      <div><b>What it isn’t</b><span>An internal search tool, a client portal, a job board, a course.</span></div>
    </div>
    <div class="fb">
      <button class="btn w" onclick="closeFirst()"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16M14 6l6 6-6 6"/></svg>Start</button>
      <div class="fn">Community only · no public sign-up</div>
      <button class="gate" onclick="openApply()"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="10" width="16" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>Request invitation</button>
    </div>
  </div>
</div>

<!-- ============ RAIL · TABLET ============ -->
<aside class="rail">
  <div class="rwm">Nexus</div>
  <div class="rsub">LYC Partners · 2.0</div>
  <div class="rhr"></div>
  <nav class="rnav">
    <button data-nav="today" class="on"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 11l8-7 8 7v9H4z"/></svg>Today<span class="rd"></span></button>
    <button data-nav="coach"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/></svg>Coach<span class="rd"></span></button>
    <button data-nav="sessions"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 19V8l8-4 8 4v11"/><path d="M9 19v-5h6v5"/></svg>House<span class="rd"></span></button>
    <button data-nav="library"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 4.5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4z"/><path d="M20 4.5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/></svg>Library<span class="rd"></span></button>
    <button data-nav="you"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/></svg>You<span class="rd"></span></button>
  </nav>
  <div class="quote">“You build relationships<br>when you least need them.”</div>
  <div class="foot">Aseem Goyal<br>Episode 36</div>
</aside>

<!-- ============ MASTHEAD ============ -->
<header class="masthead">
  <div class="wm"><b>Nexus</b><i>2.0</i></div>
  <div class="mright">
    <button class="tbtn" onclick="openTour()"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 8h.01"/></svg>About</button>
    <button class="mono" onclick="go('you')">KH</button>
  </div>
</header>

<!-- ============ TODAY ============ -->
<section class="view on" id="v-today">
  <div class="hero">
    <img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/YtG0bnChgoTbm4xykQ8c5N69nEd" alt="">
    <div class="ov">
      <div class="eyebrow">NEXUS 2.0 · the companion for the LYC community</div>
      <h1 class="disp">Your companion</h1>
      <div class="sub">For GEA clients, Council and Academy members, Next Step users, listeners and subscribers. Senior leaders deciding what comes next. It remembers.</div>
    </div>
  </div>

  <div class="wrap section" data-col="main">
    <div class="shead anim" style="--i:1"><span class="n">I</span><h2>What this is</h2><span class="fill"></span></div>
    <div class="info anim" style="--i:2">
      <div class="lead">The LYC companion — an agent that holds your own file, knows everything we have published and taught, and helps you decide what comes next.</div>
      <div class="ir"><em>Who</em><span>GEA clients, Council and Academy members, Next Step users, Leaders in Motion listeners and newsletter subscribers. If you are not on that list, ask for an invitation.</span></div>
      <div class="ir"><em>What</em><span>An agent that holds your own file, reads the library — field notes, white papers, the podcast, webinars, sessions — and opens the six doors.</span></div>
      <div class="ir"><em>How</em><span>It opens with what moved. You ask. It answers from your file and names the source.</span></div>
      <div class="ir"><em>Gain</em><span>One answer, then the door. You walk into the conversation prepared, not surprised.</span></div>
    </div>
    <button class="gline anim" style="--i:3" onclick="openApply()"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="10" width="16" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><span>Community only · <b>Request invitation</b></span></button>
  </div>

  <div class="wrap" data-col="side">
    <div class="moved anim" style="--i:1">
      <div class="mh"><span class="eyebrow g">What moved</span><span class="micro">Since Friday</span></div>
      <div class="mrow"><span class="mi"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9l6 6 6-6"/></svg></span><b>Cross-border</b><span class="md">58, down six</span></div>
      <div class="mrow"><span class="mi"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 15l6-6 6 6"/></svg></span><b>Council</b><span class="md">Opens 12 January</span></div>
      <div class="mrow"><span class="mi"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 14a8 8 0 0 1 16 0"/><rect x="3" y="14" width="4" height="5"/><rect x="17" y="14" width="4" height="5"/></svg></span><b>Episode 38</b><span class="md">Answers your October question</span></div>
    </div>
    <div class="band anim" style="--i:1">
      <div class="b"><div class="v" data-to="78">0</div><div class="k">Readiness</div></div>
      <div class="b"><div class="v" data-to="58">0</div><div class="k">Cross-border</div></div>
      <div class="b"><div class="v" data-to="45">0</div><div class="k">Visibility</div></div>
    </div>
  </div>

  <div class="wrap section" data-col="main">
    <div class="shead anim" style="--i:2"><span class="n">II</span><h2>Next</h2><span class="fill"></span>
      <button class="link" onclick="go('sessions')">All<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 5l7 7-7 7"/></svg></button></div>
    <div class="card anim" style="--i:3">
      <div class="ctop"><span class="k">The Council</span><span class="sep"></span><span class="sch">Reminded</span></div>
      <div class="date">
        <div class="dblock"><div class="m">Jan</div><div class="dd">12</div><div class="w">Tue</div></div>
        <div>
          <h3>Opening night</h3>
          <div class="sub">Fifty Tuesdays. One guest, one hour, no slides.</div>
        </div>
      </div>
      <div class="acts">
        <button class="btn g" onclick="confirmIt(this)"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12.5l5 5L20 6.5"/></svg>Confirm</button>
        <button class="btn gh" onclick="go('coach')"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v18M3 12h18"/></svg>Prepare</button>
      </div>
    </div>
  </div>

  <div class="wrap section" data-col="side">
    <div class="shead anim" style="--i:4"><span class="n">III</span><h2>Latest</h2><span class="fill"></span>
      <button class="link" onclick="go('library')">Open<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 5l7 7-7 7"/></svg></button></div>
    <div class="rows anim" style="--i:5">
      <button class="row" onclick="openEp(38)">
        <div class="ava"><img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/T05cbg3p2oqMZgxaZtxcvs3Ln2e" alt=""></div>
        <div>
          <h4>From Portugal</h4>
          <div class="s"><span>Catarina Reis Rivotti</span><span class="dot"></span><span>42:36</span></div>
        </div>
        <div class="r"><span class="badge br">New</span></div>
      </button>
      <button class="row" onclick="openNote()">
        <div class="ava"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 4h11l3 3v13H5z"/><path d="M8 11h8M8 15h5"/></svg></div>
        <div>
          <h4>Guanxi, priced</h4>
          <div class="s"><span>Field note</span><span class="dot"></span><span>4 min</span></div>
        </div>
        <div class="r"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#6E675C" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></div>
      </button>
    </div>
  </div>

  <div class="wrap section" data-col="main" style="padding-bottom:26px">
    <div class="shead anim" style="--i:6"><span class="n">IV</span><h2>Your library</h2><span class="fill"></span></div>
    <div class="paper anim" style="--i:7">
      <div class="head">
        <div class="lk"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#A98A50" stroke-width="1.4"><rect x="4" y="10" width="16" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div>
        <div>
          <h3>Europe–China boards</h3>
          <div class="pf">Board Brief · gated</div>
        </div>
      </div>
      <div class="veil"><p>Two governance systems, one balance sheet. Written for the decisions that cannot be delegated.</p></div>
      <div class="foot">
        <span class="miles">250 miles</span>
        <button class="btn gh" style="margin-left:auto" onclick="openPaper()"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="10" width="16" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>Unlock</button>
      </div>
    </div>
    <div class="micro anim" style="--i:8;margin-top:14px;line-height:1.9">Everything here reads from lyc-partners.ai and the podcast feed when the app opens.<br>Programme names and dates are never hardcoded.</div>
  </div>

  <div class="wrap section" data-col="side" style="padding-bottom:26px">
    <div class="shead anim" style="--i:9"><span class="n">V</span><h2>Your file</h2><span class="fill"></span></div>
    <div class="privacy anim" style="--i:10">
      <div class="pr"><em>Stored</em><span>Your standing, decisions, sessions attended, and the notes you add.</span></div>
      <div class="pr"><em>Kept</em><span>Twelve months. Archived after that unless you keep it.</span></div>
      <div class="pr"><em>Seen by</em><span>You. Your advisor, only when you share it.</span></div>
      <div class="pr"><em>Delete</em><span>One tap, any time. Your membership stays.</span></div>
    </div>
  </div>
</section>

<!-- ============ COACH ============ -->
<section class="view" id="v-coach">
  <div class="wrap" style="padding-top:24px">
    <div class="eyebrow g anim" style="--i:1">NEXUS</div>
    <h1 class="disp anim" style="--i:2;font-size:34px;margin:9px 0 7px">Your coach</h1>
    <p class="anim" style="--i:3;font-size:11px;line-height:1.6;color:var(--muted);max-width:34ch;margin-bottom:20px">It already knows what you decided in March.</p>

    <div class="ctx anim" style="--i:4">
      <div class="c"><div class="v">78</div><div class="k">Readiness</div></div>
      <div class="c"><div class="v">58</div><div class="k">Cross-border</div></div>
      <div class="c"><div class="v">45</div><div class="k">Visibility</div></div>
    </div>
  </div>

  <div class="wrap" style="padding-top:20px">
    <div class="msg bot anim" style="--i:5">
      <span class="who">Nexus</span>
      <p><span id="typed"></span><span class="caret" id="caret"></span></p>
      <div class="src">
        <span>From your file · decision of 12 March</span>
        <button class="fix" onclick="correct(this)">Correct</button>
      </div>
    </div>

    <div class="prompts anim" style="--i:6">
      <button class="prompt" onclick="ask('weak',this)"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>Weak spot</button>
      <button class="prompt" onclick="ask('move',this)"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 16l5-5 4 4 7-8"/></svg>Next move</button>
      <button class="prompt" onclick="ask('pay',this)"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v18M8 7h7a2.5 2.5 0 0 1 0 5H9a2.5 2.5 0 0 0 0 5h7"/></svg>My number</button>
    </div>

    <div id="thread"></div>

    <div class="composer anim" style="--i:7">
      <input id="askbox" placeholder="Ask anything" aria-label="Ask Nexus">
      <button class="send" onclick="sendAsk()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
    </div>
    <div class="micro" style="margin-top:12px;line-height:1.9">General career guidance. Assessments and papers unlock with miles.</div>
  </div>

  <div class="wrap section" style="padding-bottom:26px">
    <div class="shead anim" style="--i:8"><span class="n">◇</span><h2>Rehearse</h2><span class="fill"></span><button class="link" onclick="go('sessions')">Date<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 5l7 7-7 7"/></svg></button></div>
    <div class="card anim" style="--i:9">
      <div class="eyebrow g" style="margin-bottom:12px">Council · 12 Jan</div>
      <div style="display:flex;gap:11px;padding:9px 0;border-top:1px solid var(--line-soft)">
        <span style="font-family:var(--serif);color:var(--gold);font-size:11px">i</span>
        <span style="font-size:11.5px;line-height:1.55;color:var(--ink2)">Who holds the pen on what your board thinks it approves?</span>
      </div>
      <div style="display:flex;gap:11px;padding:9px 0;border-top:1px solid var(--line-soft)">
        <span style="font-family:var(--serif);color:var(--gold);font-size:11px">ii</span>
        <span style="font-size:11.5px;line-height:1.55;color:var(--ink2)">Which decision is deferred because it is political, not unclear?</span>
      </div>
      <div style="display:flex;gap:11px;padding:9px 0;border-top:1px solid var(--line-soft)">
        <span style="font-family:var(--serif);color:var(--gold);font-size:11px">iii</span>
        <span style="font-size:11.5px;line-height:1.55;color:var(--ink2)">If your role were re-scoped tomorrow, which three outcomes would you keep?</span>
      </div>
    </div>
  </div>
</section>

<!-- ============ HOUSE ============ -->
<section class="view" id="v-sessions">
  <div class="wrap" style="padding-top:24px">
    <div class="eyebrow g anim" style="--i:1">Everything you already belong to</div>
    <h1 class="disp anim" style="--i:2;font-size:34px;margin:9px 0 7px">Your house</h1>
    <p class="anim" style="--i:3;font-size:12px;line-height:1.6;color:var(--muted);max-width:36ch">Six doors. One file. Nothing here is a separate login.</p>
  </div>

  <div class="wrap" style="padding-top:20px">
    <div class="invite anim doorhero" style="--i:4">
      <img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/QaVTbTl7ooIKw2xIXRJcE7cPncS" alt="">
      <div class="shade"></div>
      <div class="in">
        <div class="eyebrow">The Council · invitation</div>
        <h3>Fifty<br>Tuesdays</h3>
        <div class="by">One guest. One hour. Nothing recorded.</div>
        <div class="rt"></div>
        <div class="mt">Opens Tue 12 January 2027<br>Weekly to 21 December · five modules</div>
        <div class="act">
          <button class="btn g" onclick="confirmIt(this)"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12.5l5 5L20 6.5"/></svg>Confirm</button>
          <button class="btn gh" onclick="go('coach')"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v18M3 12h18"/></svg>Prepare</button>
        </div>
      </div>
    </div>
  </div>

  <div class="wrap section">
    <div class="shead anim" style="--i:5"><span class="n">II</span><h2>Doors</h2><span class="fill"></span></div>

    <div class="doors">
    <button class="door anim" style="--i:6" onclick="openDoor('council')">
      <span class="ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 19V8l8-4 8 4v11"/><path d="M9 19v-5h6v5"/></svg></span>
      <span class="dt"><span class="dh">The Council</span><span class="s">Fifty Tuesdays, one guest an hour, never recorded.</span><span class="tag live">Member</span></span>
      <span class="r"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></span>
    </button>

    <button class="door anim" style="--i:7" onclick="openDoor('academy')">
      <span class="ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 8l9-4 9 4-9 4z"/><path d="M7 11v5c0 1.7 2.2 3 5 3s5-1.3 5-3v-5"/></svg></span>
      <span class="dt"><span class="dh">The Academy</span><span class="s">Twenty masterclasses, fortnightly, taught not paneled.</span><span class="tag">Reserve</span></span>
      <span class="r"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></span>
    </button>

    <button class="door anim" style="--i:8" onclick="openDoor('next')">
      <span class="ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 18l6-7 4 3 6-8"/><path d="M15 6h5v5"/></svg></span>
      <span class="dt"><span class="dh">The Next Step</span><span class="s">For the move you are considering but have not said out loud.</span><span class="tag">By review</span></span>
      <span class="r"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></span>
    </button>

    <button class="door anim" style="--i:9" onclick="openDoor('gea')">
      <span class="ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="9" cy="9" r="3"/><circle cx="16" cy="10" r="2.4"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M17 20c0-2.4-1-3.9-2.6-4.7"/></svg></span>
      <span class="dt"><span class="dh">GEA</span><span class="s">One question in, one written answer in 48 hours, from someone who ran it.</span><span class="tag">Annual</span></span>
      <span class="r"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></span>
    </button>

    <button class="door anim" style="--i:10" onclick="openDoor('podcast')">
      <span class="ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></span>
      <span class="dt"><span class="dh">Leaders in Motion</span><span class="s">Thirty-eight conversations, each with its transcript.</span><span class="tag live">Latest 19 Dec</span></span>
      <span class="r"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></span>
    </button>

    <button class="door anim" style="--i:11" onclick="openDoor('dex')">
      <span class="ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3.5" y="7" width="17" height="13"/><path d="M8.5 7V5h7v2M3.5 12h17"/></svg></span>
      <span class="dt"><span class="dh">Opportunities</span><span class="s">Roles read against your file. You see the fit, never a score.</span><span class="tag">By invite</span></span>
      <span class="r"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></span>
    </button>

    </div>
    <div class="micro anim" style="--i:12;margin-top:14px;line-height:1.9">Dates and programme names are read from lyc-partners.ai when the app opens. The library reads from the podcast feed.</div>
  </div>

  <div class="wrap section" style="padding-bottom:30px">
    <div class="shead anim" style="--i:13"><span class="n">III</span><h2>Next three</h2><span class="fill"></span></div>

    <div class="prow row anim" style="--i:14;align-items:flex-start">
      <div class="dblock" style="width:46px"><div class="m">Jan</div><div class="dd">12</div><div class="w">Tue</div></div>
      <div style="flex:1">
        <div class="eyebrow g">Council · 01</div>
        <h4 style="font-family:var(--serif);font-size:17px;margin-top:4px">The year ahead</h4>
        <div class="s" style="margin-top:5px">Session 1 of 50 · members only</div>
        <button class="btn gh" style="margin-top:11px" onclick="reserve(this)"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="5.5" width="17" height="15"/><path d="M3.5 10.5h17"/></svg>Reserve</button>
      </div>
    </div>

    <div class="prow row anim" style="--i:15;align-items:flex-start">
      <div class="dblock" style="width:46px"><div class="m">Jan</div><div class="dd">19</div><div class="w">Tue</div></div>
      <div style="flex:1">
        <div class="eyebrow g">Academy · 01</div>
        <h4 style="font-family:var(--serif);font-size:17px;margin-top:4px">The mandate</h4>
        <div class="s" style="margin-top:5px">Fortnightly Tuesdays · 19 Jan → 12 Oct 2027</div>
        <button class="btn gh" style="margin-top:11px" onclick="reserve(this)"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="5.5" width="17" height="15"/><path d="M3.5 10.5h17"/></svg>Reserve</button>
      </div>
    </div>

    <div class="prow row anim" style="--i:16;align-items:flex-start;border-bottom:0">
      <div class="dblock" style="width:46px"><div class="m">Jan</div><div class="dd">26</div><div class="w">Tue</div></div>
      <div style="flex:1">
        <div class="eyebrow g">Council · 03</div>
        <h4 style="font-family:var(--serif);font-size:17px;margin-top:4px">The market</h4>
        <div class="s" style="margin-top:5px">Weekly · session 3 of 50 · members</div>
        <button class="btn gh" style="margin-top:11px" onclick="reserve(this)"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="5.5" width="17" height="15"/><path d="M3.5 10.5h17"/></svg>Reserve</button>
      </div>
    </div>
  </div>
</section>

<!-- ============ LIBRARY ============ -->
<section class="view" id="v-library">
  <div class="wrap" style="padding-top:24px">
    <div class="eyebrow g anim" style="--i:1">Conversations · notes</div>
    <h1 class="disp anim" style="--i:2;font-size:34px;margin:9px 0 7px">Library</h1>
    <p class="anim" style="--i:3;font-size:11px;line-height:1.6;color:var(--muted);max-width:34ch">Podcast, transcript, field notes. Research sits behind the gate.</p>
    <div class="chips anim" style="--i:4;margin-top:16px">
      <button class="chip on"><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M4 12h16M4 18h16"/></svg>All</button>
      <button class="chip" onclick="go('library')"><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 14a8 8 0 0 1 16 0"/><rect x="3" y="14" width="4" height="6"/><rect x="17" y="14" width="4" height="6"/></svg>Podcast</button>
      <button class="chip" onclick="openNote()"><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h11l3 3v13H5z"/></svg>Notes</button>
      <button class="chip" onclick="openPaper()"><svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>Research</button>
    </div>
  </div>

  <div class="wrap section">
    <div class="shead anim" style="--i:5"><span class="n">I</span><h2>Research</h2><span class="fill"></span></div>
    <div class="card anim" style="--i:6">
      <div class="eyebrow g">Cross-Border Index</div>
      <h3 style="font-family:var(--serif);font-size:19px;line-height:1.2;margin:8px 0 0">The talent map</h3>
      <div class="band" style="margin-top:12px;padding:12px 0">
        <div class="b"><div class="v" data-to="67">0</div><div class="k">Fail by 18 mo</div></div>
        <div class="b"><div class="v">3.4×</div><div class="k">Retention</div></div>
        <div class="b"><div class="v" data-to="23">0</div><div class="k">AI-ready</div></div>
      </div>
      <div class="micro" style="margin-top:10px;line-height:1.8">Source · LYC Cross-Border Leadership Index, 2025<br>217 CHROs · 523 placements · 34 interviews · 15 markets · ±5.2pp</div>
      <button class="btn g w" style="margin-top:14px" onclick="openPaper()"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="10" width="16" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>Unlock · 250</button>
    </div>
  </div>

  <div class="wrap section" style="padding-bottom:26px">
    <div class="shead anim" style="--i:7"><span class="n">II</span><h2>Recent</h2><span class="fill"></span></div>
    <div class="rows anim" style="--i:8">
      <button class="row" onclick="openEp(38)">
        <div class="ava"><img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/T05cbg3p2oqMZgxaZtxcvs3Ln2e" alt=""></div>
        <div><h4>From Portugal</h4><div class="s"><span>Catarina Reis Rivotti</span><span class="dot"></span><span>42:36</span></div></div>
        <div class="r"><span class="badge br">New</span></div>
      </button>
      <button class="row" onclick="openEp(37)">
        <div class="ava"><img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/HpSQbeKtOowrMkxuZX4calHnnrI" alt=""></div>
        <div><h4>Be curious</h4><div class="s"><span>Alexis Lago</span><span class="dot"></span><span>42:09</span></div></div>
        <div class="r"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#6E675C" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></div>
      </button>
      <button class="row" onclick="openEp(36)">
        <div class="ava"><img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/CzXSbc6nnoFwoxxaghvcOffPnpg" alt=""></div>
        <div><h4>Least need them</h4><div class="s"><span>Aseem Goyal</span><span class="dot"></span><span>34:36</span></div></div>
        <div class="r"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#6E675C" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></div>
      </button>
      <button class="row" onclick="openNote()">
        <div class="ava"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 4h11l3 3v13H5z"/><path d="M8 11h8M8 15h5"/></svg></div>
        <div><h4>Guanxi, priced</h4><div class="s"><span>Field note</span><span class="dot"></span><span>4 min</span></div></div>
        <div class="r"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#6E675C" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></div>
      </button>
      <button class="row" onclick="openPaper()" style="border-bottom:0">
        <div class="ava"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A98A50" stroke-width="1.4"><rect x="4" y="10" width="16" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div>
        <div><h4>Europe–China boards</h4><div class="s"><span>Board Brief</span><span class="dot"></span><span>Quarterly</span></div></div>
        <div class="r"><span class="badge lk"><svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#6E675C" stroke-width="2"><rect x="4" y="10" width="16" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>Gated</span></div>
      </button>
    </div>
  </div>
</section>

<!-- ============ YOU ============ -->
<section class="view" id="v-you">
  <div class="wrap" style="padding-top:24px">
    <div style="display:flex;align-items:center;gap:14px" class="anim">
      <div class="mono" style="width:52px;height:52px;font-size:18px">KH</div>
      <div>
        <div class="eyebrow">Executive member</div>
        <h1 class="disp" style="font-size:26px;margin:5px 0 2px">Kevin Hong</h1>
        <div style="font-size:9px;letter-spacing:.1em;color:var(--muted)">HONG KONG · TECHNOLOGY</div>
      </div>
    </div>
  </div>

  <div class="wrap section">
    <div class="shead anim" style="--i:1"><span class="n">I</span><h2>Standing</h2><span class="fill"></span></div>
    <div class="card anim" style="--i:2">
      <div class="ringrow">
        <div class="ring">
          <svg width="94" height="94" viewBox="0 0 94 94">
            <circle cx="47" cy="47" r="42" stroke="#E5DCC9" stroke-width="1.5" fill="none"/>
            <circle id="ringArc" cx="47" cy="47" r="42" stroke="#A98A50" stroke-width="2.4" fill="none"
              stroke-dasharray="264" stroke-dashoffset="264" stroke-linecap="round"
              transform="rotate(-90 47 47)"/>
          </svg>
          <div class="num"><b>78</b><span>Readiness</span></div>
        </div>
        <div class="lens">
          <div class="l"><div class="lt"><span>Cross-border</span><b>58</b></div><div class="bar"><i data-w="58"></i></div></div>
          <div class="l"><div class="lt"><span>Visibility</span><b>45</b></div><div class="bar"><i data-w="45"></i></div></div>
          <div class="l"><div class="lt"><span>Mandate</span><b>72</b></div><div class="bar"><i data-w="72"></i></div></div>
          <div class="l"><div class="lt"><span>Bench</span><b>64</b></div><div class="bar"><i data-w="64"></i></div></div>
        </div>
      </div>
    </div>
  </div>

  <div class="wrap section">
    <div class="dark anim" style="--i:3">
      <div class="k">Miles balance</div>
      <div class="v">480</div>
      <div class="s">Earned by showing up: sessions attended, notes submitted, introductions made.</div>
      <button class="btn" onclick="openPaper()"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>Use</button>
    </div>
  </div>

  <div class="wrap section" style="padding-bottom:26px">
    <div class="shead anim" style="--i:4"><span class="n">II</span><h2>Path</h2><span class="fill"></span></div>
    <div class="rows anim" style="--i:5">
      <div class="row" style="cursor:default">
        <div class="ava"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#A98A50" stroke-width="2.2"><path d="M4 12.5l5 5L20 6.5"/></svg></div>
        <div><h4>Assessment</h4><div class="s"><span>Complete · Nov 2026</span></div></div>
      </div>
      <div class="row" style="cursor:default">
        <div class="ava"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#A98A50" stroke-width="2.2"><path d="M4 12.5l5 5L20 6.5"/></svg></div>
        <div><h4>First Council</h4><div class="s"><span>Booked · 12 Jan 2027</span></div></div>
      </div>
      <div class="row" style="cursor:default;border-bottom:0">
        <div class="ava" style="background:transparent;border:1px solid var(--line)"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6E675C" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg></div>
        <div><h4>Bench review</h4><div class="s"><span>Opens · Feb 2027</span></div></div>
      </div>
    </div>
    <div class="micro" style="margin-top:14px;line-height:1.9">Membership renews annually. Nothing here is sold, and nothing is recorded.</div>
  </div>
</section>

<!-- ============ TABBAR ============ -->
<nav class="tabbar">
  <button class="tab on" data-nav="today"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 11l8-7 8 7v9H4z"/></svg><span class="dt"></span>Today</button>
  <button class="tab" data-nav="coach"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/></svg><span class="dt"></span>Coach</button>
  <button class="tab" data-nav="sessions"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 19V8l8-4 8 4v11"/><path d="M9 19v-5h6v5"/></svg><span class="dt"></span>House</button>
  <button class="tab" data-nav="library"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 4.5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4z"/><path d="M20 4.5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/></svg><span class="dt"></span>Library</button>
  <button class="tab" data-nav="you"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/></svg><span class="dt"></span>You</button>
</nav>

<!-- ============ SHEETS ============ -->
<div class="scrim" id="scrim" onclick="closeAll()"></div>

<div class="sheet" id="s-ep">
  <div class="grab"></div>
  <button class="x" onclick="closeAll()"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="pad">
    <div class="eyebrow g" id="epKick">Episode 38 · 19 Dec 2026</div>
    <h2 id="epTitle">From Portugal</h2>
    <div class="by" id="epBy">Catarina Reis Rivotti · 42:36</div>
    <div class="mstrip">
      <div class="i"><span class="k">Length</span><span class="v" id="epLen">42:36</span></div>
      <div class="i"><span class="k">Transcript</span><span class="v">Included</span></div>
      <div class="i"><span class="k">Access</span><span class="v">Members</span></div>
    </div>
    <div class="body" id="epBody">
      <p class="lead">“You can integrate spreadsheets, but you cannot integrate people.”</p>
      <p>A finance leader who moved from Lisbon to Shanghai on what the first year really costs, and why the integration plan was the easy part.</p>
    </div>
    <div style="display:flex;gap:8px;margin-top:18px">
      <button class="btn g" onclick="playIt(this)"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>Play</button>
      <button class="btn gh" onclick="openNote()"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 4h11l3 3v13H5z"/></svg>Notes</button>
    </div>
  </div>
</div>

<div class="sheet" id="s-note">
  <div class="grab"></div>
  <button class="x" onclick="closeAll()"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="pad">
    <div class="eyebrow g">Field note · Carnet de vol</div>
    <h2>Guanxi, priced</h2>
    <div class="by">Hong Kong · 4 min read</div>
    <div class="body">
      <p class="lead">Relationship capital in China is not a soft skill. It is a balance sheet item, and it depreciates faster than most executives assume.</p>
      <p>The mistake is treating the first year as networking and the second as delivery. By the time a mandate is visible, the introductions that would have made it possible are already two years old. What travels across the border is not the plan; it is the willingness of three specific people to take your call on a Sunday.</p>
    </div>
  </div>
</div>

<div class="sheet" id="s-paper">
  <div class="grab"></div>
  <button class="x" onclick="closeAll()"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="pad">
    <div class="eyebrow g">Board Brief · gated</div>
    <h2>Europe–China boards</h2>
    <div class="by">Quarterly · LYC Partners</div>

    <div class="lockpane" id="lockPane">
      <div class="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A98A50" stroke-width="1.3"><rect x="4" y="10" width="16" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div>
      <h3>Members only</h3>
      <p>Unlock with miles, or ask your advisor. Balance: <span id="bal1">480</span> miles.</p>
      <div class="act">
        <button class="btn g" onclick="unlock()"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="10" width="16" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>Unlock · 250</button>
        <button class="btn gh" onclick="closeAll()"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>Later</button>
      </div>
    </div>

    <div class="hid" id="paperOpen">
      <div class="mstrip">
        <div class="i"><span class="k">Unlocked</span><span class="v">Now</span></div>
        <div class="i"><span class="k">Balance</span><span class="v">230</span></div>
        <div class="i"><span class="k">Format</span><span class="v">PDF</span></div>
      </div>
      <div class="body">
        <p class="lead">Two governance systems, one balance sheet. Boards that treat the Chinese entity as a subsidiary spend three years correcting decisions neither side remembers making.</p>
        <p>Inside: who holds the pen · board composition across two jurisdictions · the escalation map · what the audit committee must see, and when.</p>
      </div>
      <button class="btn g w" style="margin-top:16px"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 4v12M6 12l6 6 6-6M5 20h14"/></svg>Download</button>
    </div>
  </div>
</div>

<div class="sheet" id="s-tour">
  <div class="grab"></div>
  <button class="x" onclick="closeAll()"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="pad" style="padding-bottom:6px">
    <div class="eyebrow g">For the LYC community · two minutes</div>
    <h2>What this is</h2>
    <p style="font-size:13.5px;line-height:1.7;color:var(--ink2);margin-top:12px">NEXUS 2.0 is the companion for the community of leaders around LYC: GEA clients, Council and Academy members, Next Step users, Leaders in Motion listeners and newsletter subscribers. It holds your own file, knows what we have published and taught, and helps you decide what comes next — then opens the door. Not an internal search tool, not a client portal, not a job board, not a course. It never shows another person’s file, or a client’s mandate.</p>
  </div>
  <div class="tour">
    <div class="tcard">
      <div class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/></svg></div>
      <div class="no">01</div>
      <h3>It opens</h3>
      <p>“Good evening. Three things moved since Friday.” It speaks first because it holds your file. No other assistant does that.</p>
    </div>
    <div class="tcard">
      <div class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/></svg></div>
      <div class="no">02</div>
      <h3>It rehearses</h3>
      <p>Its job is not to answer. It is to put you in the room first: three questions you will be asked on Thursday, in the order they will come.</p>
    </div>
    <div class="tcard">
      <div class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="12" cy="12" r="8"/><path d="M12 12V6"/></svg></div>
      <div class="no">03</div>
      <h3>It remembers</h3>
      <p>The first time it says “you said the opposite in March” — and is right — it stops being software. Ring, four lenses, miles travelled: standing, not gamification.</p>
    </div>
    <div class="tcard">
      <div class="ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="4" y="10" width="16" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div>
      <div class="no">04</div>
      <h3>It keeps</h3>
      <p>Your file, held twelve months, seen only by you, deletable in one tap. Every answer carries its source line and a correction you can press.</p>
    </div>
  </div>
  <div class="pad" style="padding-top:18px">
    <button class="btn w" onclick="closeAll()"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>Close</button>
    <div class="micro" style="margin-top:12px;text-align:center">Swipe the cards</div>
  </div>
</div>

<!-- ============ SHEET · APPLY ============ -->
<div class="sheet" id="s-apply">
  <div class="grab"></div>
  <button class="x" onclick="closeAll()"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="pad">
    <div class="eyebrow g">Invitation only</div>
    <h2>Request invitation</h2>
    <div class="gatenote">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="10" width="16" height="11"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
      <span>NEXUS is for the LYC community: GEA clients, Council and Academy members, Next Step users, Leaders in Motion listeners and newsletter subscribers. If you are not on that list, ask — we read every request and answer within five working days, by hand.</span>
    </div>
    <div class="frms">
      <label><em>Name</em><input id="ap-name" placeholder="Your full name"></label>
      <label><em>Work email</em><input id="ap-mail" placeholder="name@company.com" inputmode="email"></label>
      <label><em>Current role</em><input id="ap-role" placeholder="Title, company"></label>
      <label><em>Invited by</em><input id="ap-by" placeholder="Member or partner, if any"></label>
    </div>
    <button class="btn w" id="ap-btn" onclick="sendApply()"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16M14 6l6 6-6 6"/></svg><span>Send request</span></button>
    <div class="micro" id="ap-msg" style="margin-top:12px;text-align:center;line-height:1.7"></div>
  </div>
</div>

<!-- ============ SHEET · DOOR ============ -->
<div class="sheet" id="s-door">
  <div class="grab"></div>
  <button class="x" onclick="closeAll()"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="pad">
    <div class="eyebrow g" id="dr-eb"></div>
    <h2 id="dr-title"></h2>
    <div class="body" style="margin-top:12px">
      <p id="dr-lead" style="font-family:var(--serif);font-size:17.5px;line-height:1.45;color:var(--ink)"></p>
      <p id="dr-body"></p>
    </div>
    <div class="privacy" id="dr-facts" style="margin-top:16px"></div>
    <button class="btn w" id="dr-btn" style="margin-top:18px" onclick="doorAct(this)"></button>
    <div class="micro" id="dr-msg" style="margin-top:12px;text-align:center;line-height:1.7"></div>
  </div>
</div>

<script>
(function(){
  var EPs={
    38:{kick:'Episode 38 · 19 Dec 2026',title:'From Portugal',by:'Catarina Reis Rivotti · VP Finance, Bosch Rexroth China',len:'42:36',
        lead:'“You can integrate spreadsheets, but you cannot integrate people.”',
        body:'A finance leader who moved from Lisbon to Shanghai on what the first year really costs, and why the integration plan was the easy part.'},
    37:{kick:'Episode 37 · 12 Dec 2026',title:'Be curious',by:'Alexis Lago · Automotive executive, Spain',len:'42:09',
        lead:'“Be curious before you are certain.”',
        body:'An engineer’s route through three owners, two markets and one rule: ask before you defend.'},
    36:{kick:'Episode 36 · 5 Dec 2026',title:'Least need them',by:'Aseem Goyal · Banking, 30 years',len:'34:36',
        lead:'“You build relationships when you least need them.”',
        body:'Thirty years of banking, and what survives a career is the phone calls nobody could have forecast.'}
  };

  function $(id){return document.getElementById(id)}
  var NAVS=document.querySelectorAll('[data-nav]');
  var current='today';

  function go(v){
    current=v;
    document.querySelectorAll('.view').forEach(function(s){s.classList.remove('on')});
    var el=$('v-'+v);
    if(el){void el.offsetWidth;el.classList.add('on')}
    NAVS.forEach(function(b){b.classList.toggle('on',b.getAttribute('data-nav')===v)});
    window.scrollTo({top:0,behavior:'smooth'});
    runAnims(v);
  }
  window.go=go;
  NAVS.forEach(function(b){b.addEventListener('click',function(){go(b.getAttribute('data-nav'))})});

  /* count-up */
  function countUp(el){
    var to=parseInt(el.getAttribute('data-to'),10),t0=null,dur=900;
    function step(ts){
      if(!t0)t0=ts;
      var p=Math.min((ts-t0)/dur,1);
      var e=1-Math.pow(1-p,3);
      el.textContent=Math.round(to*e);
      if(p<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function runAnims(v){
    var root=$('v-'+v);
    if(!root)return;
    root.querySelectorAll('[data-to]').forEach(function(el){
      el.textContent='0'; setTimeout(function(){countUp(el)},120);
    });
    if(v==='you'){
      var arc=$('ringArc');
      arc.style.transition='none';arc.style.strokeDashoffset='264';
      void arc.getBoundingClientRect();
      requestAnimationFrame(function(){
        arc.style.transition='stroke-dashoffset 1.25s cubic-bezier(.2,.75,.2,1)';
        arc.style.strokeDashoffset=String(264*(1-0.78));
      });
      root.querySelectorAll('.bar i').forEach(function(b,i){
        b.style.width='0';setTimeout(function(){b.style.width=b.getAttribute('data-w')+'%'},160+i*90);
      });
    }
    if(v==='coach')typeOnce();
  }

  /* typewriter */
  var typedOnce=false;
  function typeOnce(){
    if(typedOnce)return; typedOnce=true;
    var txt='Good evening. Three things moved since Friday. Cross-border is down six, and in March you said you would not take a regional mandate before the bench review. Do you still mean that?';
    var out=$('typed'),caret=$('caret'),i=0;
    (function tick(){
      if(i<=txt.length){out.textContent=txt.slice(0,i);i++;setTimeout(tick,17)}
      else{caret.style.display='none'}
    })();
  }

  var REPLIES={
    weak:'Visibility is your weakest lens at 45. You are doing the work and not being seen doing it — which in a China-to-Europe mandate reads as a governance risk, not modesty.',
    move:'Sit closer to the mandate. Two of your last four decisions were advisory; the next one should carry your name on the memo, not in the acknowledgements.',
    pay:'Your number is not a salary question yet. At 78 readiness you are priced for a regional role; the gap is mandate evidence, not market data.'
  };
  var SRCS={
    weak:'lens record, 4 reviews',
    move:'decision log, 12 March and 4 November',
    pay:'standing, November assessment'
  };
  function ask(k,btn){
    var t=$('thread');
    var q={weak:'Where am I weak?',move:'What is my next move?',pay:'What is my number?'}[k];
    var me=document.createElement('div');me.className='msg me';
    me.innerHTML='<p>'+q+'</p>';t.appendChild(me);
    setTimeout(function(){
      var bot=document.createElement('div');bot.className='msg';
      bot.style.maxWidth='92%';bot.style.marginTop='14px';
      bot.innerHTML='<span class="who">Nexus</span><p style="font-size:12.5px;line-height:1.62;color:#2A2521">'+REPLIES[k]+'</p>'
        +'<div class="src"><span>From your file · '+SRCS[k]+'</span><button class="fix" onclick="correct(this)">Correct</button></div>';
      t.appendChild(bot);
      window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'});
    },520);
  }
  window.ask=ask;
  window.correct=function(btn){
    if(btn.dataset.done)return;
    btn.dataset.done='1';
    btn.style.borderBottom='0';
    btn.textContent='Noted';
    var n=document.createElement('div');
    n.className='src';
    n.innerHTML='<span>Correction held · the file now says so</span>';
    btn.parentElement.parentElement.appendChild(n);
  };

  function sendAsk(){
    var i=$('askbox'),v=i.value.trim();
    if(!v)return;
    var t=$('thread');
    var me=document.createElement('div');me.className='msg me';me.innerHTML='<p></p>';me.querySelector('p').textContent=v;
    t.appendChild(me);i.value='';
    setTimeout(function(){
      var bot=document.createElement('div');bot.className='msg';bot.style.maxWidth='92%';bot.style.marginTop='14px';
      bot.innerHTML='<span class="who">Nexus</span><p style="font-size:12.5px;line-height:1.62;color:#2A2521">Noted. Give me the constraint you cannot move — the market, the title, or the timing — and I will work from there.</p>';
      t.appendChild(bot);window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'});
    },600);
  }
  window.sendAsk=sendAsk;

  /* buttons */
  function confirmIt(b){
    if(b.dataset.done)return;
    b.dataset.done='1';
    b.innerHTML='<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12.5l5 5L20 6.5"/></svg>Confirmed';
  }
  window.confirmIt=confirmIt;
  function reserve(b){
    if(b.dataset.done)return;b.dataset.done='1';
    b.innerHTML='<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12.5l5 5L20 6.5"/></svg>Reserved';
  }
  window.reserve=reserve;
  function playIt(b){
    b.innerHTML='<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>Pause';
  }
  window.playIt=playIt;

  /* sheets */
  function show(id){
    $('scrim').classList.add('on');
    $(id).classList.add('on');
    document.body.style.overflow='hidden';
  }
  function closeAll(){
    $('scrim').classList.remove('on');
    document.querySelectorAll('.sheet').forEach(function(s){s.classList.remove('on')});
    document.body.style.overflow='';
  }
  window.closeAll=closeAll;

  function openEp(n){
    var d=EPs[n]||EPs[38];
    $('epKick').textContent=d.kick;
    $('epTitle').textContent=d.title;
    $('epBy').textContent=d.by;
    $('epLen').textContent=d.len;
    $('epBody').innerHTML='<p class="lead">'+d.lead+'</p><p>'+d.body+'</p>';
    show('s-ep');
  }
  window.openEp=openEp;
  function openNote(){show('s-note')}
  window.openNote=openNote;
  function openPaper(){
    $('lockPane').classList.remove('hid');
    $('paperOpen').classList.add('hid');
    $('bal1').textContent='480';
    show('s-paper');
  }
  window.openPaper=openPaper;
  function unlock(){
    $('lockPane').classList.add('hid');
    var p=$('paperOpen');p.classList.remove('hid');
    p.style.opacity='0';p.style.transform='translateY(10px)';
    requestAnimationFrame(function(){p.style.transition='.45s cubic-bezier(.2,.8,.2,1)';p.style.opacity='1';p.style.transform='none'});
  }
  window.unlock=unlock;
  function openTour(){show('s-tour')}
  window.openTour=openTour;
  function closeFirst(){
    var f=document.getElementById('first');
    if(!f) return;
    try{localStorage.setItem('nx.seen','1')}catch(e){}
    f.style.transition='opacity .28s ease';
    f.style.opacity='0';
    setTimeout(function(){f.classList.remove('on');f.style.opacity='';},280);
  }
  window.closeFirst=closeFirst;

  function openApply(){closeFirst();show('s-apply')}
  var DOORS={
    council:{eb:'The Council',title:'Fifty Tuesdays',
      lead:'One guest, one hour, fifty Tuesdays in 2027.',
      body:'The guest is not selling anything and the session is not recorded, so people say the part they would not say on a stage. Five modules across the year: the market, the operating system, the bench, the mandate, the leader.',
      facts:[['Who','Members, by invitation or member recommendation.'],['When','Tuesdays · 12 January → 21 December 2027.'],['Cost','Included with membership.'],['Recorded','No. Nothing here is recorded or sold.']],
      btn:'Confirm next',href:'https://lyc-partners.ai/network/council'},
    academy:{eb:'The Academy',title:'Taught, not paneled',
      lead:'Twenty masterclasses, fortnightly, one subject each.',
      body:'Four sessions per module, five modules: the mandate, the market, the approach, the decision, the machine. Written for HR directors, talent leads, independent search partners, and executives standing at an inflection.',
      facts:[['When','Fortnightly Tuesdays · 19 January → 12 October 2027.'],['Size','Small enough that the room has to speak.'],['Cost','Per seat, invoiced per module.'],['Recorded','Transcript kept. Recording not.']],
      btn:'Reserve seat',href:'https://lyc-partners.ai/network/academy'},
    next:{eb:'The Next Step',title:'Measured',
      lead:'For the move you are considering but have not said out loud.',
      body:'We measure the move before you take it: what the role is really for, what it costs you to leave, who else is being considered, and what you would be giving up that no offer letter mentions. Nobody here cheers you on.',
      facts:[['Who','Senior operators in transition.'],['Form','One to one, by review.'],['Length','Six sessions, then a written read.'],['Tone','Measured. No encouragement.']],
      btn:'Ask for review'},
    gea:{eb:'GEA',title:'The advisory room',
      lead:'One question in. One written answer in forty-eight hours.',
      body:'A closed room of operators who have run a country, a business unit or their own company in Hong Kong, China and South East Asia. You describe a real decision; someone who has faced it writes back what they actually did. No names on either side.',
      facts:[['Who','Founders and country leaders, by application.'],['Form','Written. Anonymous both ways.'],['Answer','Within 48 hours.'],['Cost','Annual subscription.']],
      btn:'See the room',href:'https://gea-advisory.vercel.app'},
    podcast:{eb:'Leaders in Motion',title:'Thirty-eight conversations',
      lead:'Every episode has its transcript. Nothing is clipped for a feed.',
      body:'Guests talk about the year that decided the rest of the career, not the framework they built afterwards. Latest is Catarina Reis Rivotti, finance and M&A in China, on why you can integrate a spreadsheet but not a person.',
      facts:[['Latest','Episode 38 · 19 December 2026 · 42:36'],['Range','30 to 44 minutes.'],['Transcript','Every episode, downloadable.'],['Cost','None. Never gated.']],
      btn:'Play latest'},
    dex:{eb:'Opportunities',title:'Roles against your file',
      lead:'Work read against what you have actually done, not a keyword match.',
      body:'Candidates and members see roles where the fit is described in a word, never a number: to build, developing, or strong. The shape around that word shows where the gap sits. Recruiters never see your file unless you hand it over.',
      facts:[['Who','Members, and candidates already in process.'],['You see','Fit in three words, plus where the gap is.'],['You never see','A score, a ranking, or a percentile.'],['Entry','Invitation code or magic link. No password.']],
      btn:'Open roles'}
  };
  function openDoor(k){
    var d=DOORS[k]||DOORS.council;
    $('dr-eb').textContent=d.eb;
    $('dr-title').textContent=d.title;
    $('dr-lead').textContent=d.lead;
    $('dr-body').textContent=d.body;
    var f='';
    d.facts.forEach(function(x){f+='<div class="pr"><em>'+x[0]+'</em><span>'+x[1]+'</span></div>'});
    $('dr-facts').innerHTML=f;
    var b=$('dr-btn');
    b.innerHTML='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16M14 6l6 6-6 6"/></svg><span>'+d.btn+'</span>';
    b.style.opacity='1';b.onclick=function(){doorAct(b,k)};
    $('dr-msg').textContent='';
    show('s-door');
  }
  window.openDoor=openDoor;
  function doorAct(b,k){
    var d=DOORS[k]||DOORS.council;
    if(k==='podcast'){closeAll();openEp(38);return}
    if(d.href){
      b.innerHTML='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16M14 6l6 6-6 6"/></svg><span>Opening</span>';
      $('dr-msg').textContent='Leaves NEXUS for the house. Opens in a new tab.';
      window.open(d.href,'_blank','noopener');
      return;
    }
    b.innerHTML='<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14"/></svg><span>Not open yet</span>';
    b.style.opacity='.6';
    $('dr-msg').textContent='This door opens shortly. Ask your advisor and we send the link.';
  }
  window.doorAct=doorAct;  window.openApply=openApply;
  function sendApply(){
    var n=$('ap-name').value.trim(), m=$('ap-mail').value.trim();
    var msg=$('ap-msg'), b=$('ap-btn');
    if(!n||!m||m.indexOf('@')<0){
      msg.innerHTML='Add your name and work email.';
      msg.style.color='#8A3B2E';
      return;
    }
    b.innerHTML='<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12.5l5 5L20 6.5"/></svg>Sent';
    b.style.opacity='.55';
    b.onclick=null;
    msg.style.color='';
    msg.innerHTML='Received today · we answer within five working days.<br>Your request is filed under '+n.replace(/</g,'')+'.';
  }
  window.sendApply=sendApply;

  /* init */
  try{
    if(localStorage.getItem('nx.seen')==='1'){
      var f=document.getElementById('first');
      if(f) f.classList.remove('on');
    }
  }catch(e){}
  runAnims('today');
})();
</script>
</body>
</html>
`;
const LOGIN = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NEXUS 2.0 — the LYC companion</title>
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
  <div class="eyebrow">NEXUS 2.0 · LYC Partners</div>
  <h1>Community entrance</h1>
  <p class="lede">NEXUS is the companion for the LYC community: GEA clients, Council and Academy members, Next Step users, Leaders in Motion listeners and newsletter subscribers. One code opens it. There is no public sign-up.</p>
  <label for="c">Access code</label>
  <input id="c" name="code" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" required>
  <button type="submit">Enter</button>
  __ERR__
  <div class="fn">Lost the code, or not sure you are on the list? Ask, and we send it.<br>Wrong door? <a href="/">The house is at lyc-intelligence.app</a></div>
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
