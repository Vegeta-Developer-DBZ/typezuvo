:root { --bg:#0a0a12; --card:#181826; --text:#ffffff; --muted:#8d8da8; --accent:#ff2fb3; --accent2:#00e5ff; --wrong:#ff2d2d; }
* { margin:0; padding:0; box-sizing:border-box; }
body { background:var(--bg); color:var(--text); font-family:system-ui,sans-serif; min-height:100vh; display:flex; flex-direction:column; }
header, main, footer { width:min(1200px,92%); margin:0 auto; }
header { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding:22px 0; }
.logo { font-size:28px; font-weight:800; }
.logo span { color:var(--accent); }
button { background:none; border:0; color:var(--muted); font:inherit; cursor:pointer; padding:6px 12px; border-radius:8px; }
button:hover { color:var(--text); }
button.active { color:var(--accent); font-weight:700; }
main { flex:1; display:flex; flex-direction:column; justify-content:center; gap:24px; }
.bar { background:var(--card); border-radius:12px; padding:8px; display:flex; justify-content:center; flex-wrap:wrap; gap:4px; }
.stats { display:flex; gap:28px; color:var(--accent); font-size:22px; font-weight:700; }
#words { position:relative; height:180px; overflow:hidden; display:flex; flex-wrap:wrap; align-content:flex-start; font:36px/60px Consolas,monospace; color:var(--muted); cursor:text; }
.word { margin:0 14px; min-height:60px; }
.ok { color:var(--text); }
.bad { color:var(--wrong); }
#input { position:fixed; top:0; left:0; width:1px; height:1px; opacity:0; font-size:16px; pointer-events:none; }
.center { text-align:center; }
.hidden { display:none !important; }
.big { font-size:72px; font-weight:800; color:var(--accent); }
.card { background:var(--card); border-radius:16px; padding:28px; line-height:1.8; }
footer { padding:20px 0; text-align:center; color:var(--muted); font-size:14px; }
.logo span, .big { background:linear-gradient(90deg,var(--accent),var(--accent2)); -webkit-background-clip:text; background-clip:text; color:transparent; }
.stats { color:var(--accent2); }
#words { scroll-behavior:smooth; }
#pointer { position:absolute; top:0; left:0; width:2px; background:var(--accent2); transition:transform .1s ease-out; }
.word span { transition:color .1s; }
body, .bar, button { transition:background-color .3s, color .2s; }
.top { display:flex; flex-wrap:wrap; gap:20px; align-items:center; }
.top b { display:block; font-size:60px; line-height:1.1; color:var(--accent); }
small { display:block; color:var(--muted); font-size:18px; }
#chart { flex:1; min-width:280px; }
#chart text { fill:var(--muted); font-size:12px; }
#chart .miss { fill:var(--wrong); }
#chart polyline { fill:none; stroke-width:2.5; }
#chart .wpm { stroke:var(--accent); }
#chart .raw { stroke:var(--accent); stroke-dasharray:6 5; opacity:.6; }
#chart .burst { stroke:var(--muted); }
#chart circle { fill:var(--accent); }
#chart .grid { stroke:var(--card); }
.info { display:flex; flex-wrap:wrap; justify-content:space-between; gap:18px; margin:18px 0; }
.info em { font-style:normal; font-size:30px; color:var(--accent); }
.legend { color:var(--muted); font-size:13px; margin-bottom:14px; }
:root { --card:color-mix(in srgb, var(--bg) 91%, var(--text)); --muted:color-mix(in srgb, var(--bg) 45%, var(--text)); }
.bar { background:none; padding:0; gap:14px; }
.group { background:var(--card); border-radius:10px; padding:6px; display:flex; flex-wrap:wrap; justify-content:center; font-size:14px; }
button:disabled { opacity:.35; cursor:default; }
#themes { display:flex; flex-wrap:wrap; gap:10px; margin:12px 0 20px; }
label { display:flex; justify-content:space-between; align-items:center; max-width:280px; margin-top:8px; }
.logo { cursor: pointer; }

/* ---------- On-screen keyboard ---------- */
#keyboard { margin:40px auto 0; display:flex; flex-direction:column; align-items:center; gap:8px; user-select:none; }
.krow { display:flex; gap:8px; }
.krow:nth-child(3) { margin-left:30px; }
.krow:nth-child(4) { margin-left:80px; }
.key { width:46px; height:46px; border-radius:8px; background:var(--card); color:var(--muted); display:flex; align-items:center; justify-content:center; font-size:16px; cursor:pointer; transition:transform .12s ease, background .12s, color .12s, box-shadow .12s; }
.key.space { width:340px; font-size:11px; }
.key.press { transform:translateY(-8px) scale(1.18); background:var(--accent); color:var(--bg); box-shadow:0 10px 24px color-mix(in srgb, var(--accent) 55%, transparent); }

/* ---------- Accessibility, text spacing, mobile ---------- */
button:focus-visible { outline:2px solid var(--accent2); outline-offset:2px; }
.card h3 { margin-top:22px; }
.card p { margin-top:8px; }
@media (max-width:760px) {
  #keyboard { display:none; }
  #words { font-size:24px; line-height:44px; height:132px; }
  .word { margin:0 8px; min-height:44px; }
  .stats { font-size:18px; gap:18px; }
  .top b { font-size:44px; }
  .info em { font-size:22px; }
}

/* ---------- Slow-typing popup ---------- */
#roast { position:fixed; inset:0; z-index:50; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,.65); padding:16px; }
.roast-card { background:var(--card); border:2px solid var(--accent); border-radius:16px; padding:22px 24px; max-width:360px; text-align:center; animation:pop .35s cubic-bezier(.34,1.56,.64,1); }
.roast-card img { width:180px; height:180px; object-fit:contain; animation:shake .6s ease-in-out infinite alternate; }
.roast-card h3 { font-size:20px; margin:8px 0 6px; }
.roast-card p { color:var(--muted); font-size:15px; line-height:1.5; margin-bottom:16px; }
#roastClose { background:var(--accent); color:var(--bg); font-weight:700; padding:8px 18px; }
#roastClose:hover { color:var(--bg); filter:brightness(1.1); }
.rain { position:fixed; top:-60px; z-index:60; pointer-events:none; animation:fall 3.2s linear forwards; }
@keyframes pop { from { transform:scale(.6); opacity:0; } to { transform:scale(1); opacity:1; } }
@keyframes shake { from { transform:rotate(-6deg) scale(1); } to { transform:rotate(6deg) scale(1.06); } }
@keyframes fall { to { transform:translateY(115vh) rotate(360deg); } }
@media (prefers-reduced-motion:reduce) { .roast-card, .roast-card img { animation:none; } }
