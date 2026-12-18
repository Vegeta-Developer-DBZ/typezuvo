const list = "the of and to in is you that it he was for on are as with his they at be this have from or one had by word but not what all were we when your can said there use an each which she do how their if will up other about out many then them these so some her would make like him into time has look two more write go see number no way could people my than first water been call who oil its now find long down day did get come made may part over new sound take only little work know place year live me back give most very after thing our just name good sentence man think say great where help through much before line right too mean old any same tell boy follow came want show also around form small".split(" ");

const $ = id => document.getElementById(id);
const input = $("input"), box = $("words");
const wordEls = box.getElementsByClassName("word");
const pointer = document.createElement("div");
pointer.id = "pointer";
let mode = "time", value = 30;
let words, index, start, timer, keys, goodKeys, score, done;

let samples, errors, lastKeys, lastTime, counts;

const quotes = [
  "Small steps every day will take you much further than one big jump.",
  "Practice slowly at first, and speed will follow when your fingers are ready.",
  "A calm mind types faster than a hurried one, so breathe and keep going.",
  "Every expert was once a beginner who simply refused to stop trying."
];
let punct = false, nums = false, customText = "type your own text here";
const finite = () => ["words", "quote", "custom"].includes(mode);
const pick = a => a[Math.floor(Math.random() * a.length)];

function decorate(w) {
  if (nums && Math.random() < 0.15) return String(Math.floor(Math.random() * 1000));
  if (punct) {
    if (Math.random() < 0.15) w = w[0].toUpperCase() + w.slice(1);
    if (Math.random() < 0.2) w += pick([".", ",", "?", "!", ";"]);
  }
  return w;
}

function addWords(n, same) {
  for (let i = 0; i < n; i++) {
    const w = same ? same[i] : decorate(list[Math.floor(Math.random() * list.length)]);
    words.push(w);
    const el = document.createElement("div");
    el.className = "word";
    box.appendChild(el);
    draw(el, w, "");
  }
}

function draw(el, word, typed) {
  const length = Math.max(word.length, typed.length);
  while (el.children.length < length) el.appendChild(document.createElement("span"));
  while (el.children.length > length) el.lastChild.remove();
  for (let i = 0; i < length; i++) {
    const s = el.children[i];
    const ch = word[i] || typed[i];
    if (s.textContent !== ch) s.textContent = ch;
    const cls = i < typed.length ? (typed[i] === word[i] ? "ok" : "bad") : "";
    if (s.className !== cls) s.className = cls;
  }
}

function caret() {
  const el = wordEls[index];
  const n = input.value.length;
  const inside = n < el.children.length;
  const s = (inside ? el.children[n] : el.lastChild) || el;
  const x = s.offsetLeft + (inside || s === el ? 0 : s.offsetWidth);
  pointer.style.height = s.offsetHeight + "px";
  pointer.style.transform = "translate(" + x + "px," + s.offsetTop + "px)";
  box.scrollTop = Math.max(0, el.offsetTop - el.offsetHeight);
  let idleTimer;
}

function reset(same) {
  clearInterval(timer);
  hideRoast();
  words = []; index = 0; start = null; keys = 0; goodKeys = 0; score = 0; done = false;
  samples = []; errors = 0; lastKeys = 0; lastTime = 0; counts = [0, 0, 0, 0];
  document.querySelector(".bar").classList.remove("hidden");
  $("restart").classList.remove("hidden");
  box.innerHTML = "";
  box.appendChild(pointer);
  input.value = "";
  $("game").classList.remove("hidden");
  $("result").classList.add("hidden");
  let src = Array.isArray(same) ? same : null;
  if (!src && mode === "quote") src = pick(quotes).split(" ");
  if (!src && mode === "custom") src = customText.split(/\s+/);
  if (mode === "zen") src = [""];
  if (src) addWords(src.length, src);
  else addWords(mode === "time" ? 60 : value);
  $("counter").textContent = mode === "time" ? value : mode === "zen" ? "Shift + Enter to finish" : "0/" + words.length;
  $("live").textContent = "0 WPM";
  input.focus();
  caret();
}

function currentWpm(t) {
  const typed = input.value;
  let partial = 0;
  while (partial < typed.length && typed[partial] === words[index]?.[partial]) partial++;
  const minutes = Math.max(t || (Date.now() - start) / 1000, 1) / 60;
  return Math.round((score + partial) / 5 / minutes);
}

function count(word, typed, full) {
  const length = full ? Math.max(word.length, typed.length) : typed.length;
  for (let i = 0; i < length; i++) {
    if (i >= word.length) counts[2]++;
    else if (i >= typed.length) counts[3]++;
    else counts[typed[i] === word[i] ? 0 : 1]++;
  }
}

function sample(t) {
  const span = t - lastTime;
  samples.push({ t, wpm: currentWpm(t), raw: Math.round(keys * 12 / Math.max(t, 1)), burst: Math.round((keys - lastKeys) * 12 / span), errors });
  lastKeys = keys; lastTime = t; errors = 0;
}

function chart() {
  const max = Math.max(30, ...samples.map(p => Math.max(p.wpm, p.raw, p.burst))) * 1.1;
  const end = samples[samples.length - 1].t, first = samples[0].t;
  const x = p => end === first ? 360 : 40 + (p.t - first) / (end - first) * 640;
  const y = v => 190 - v / max * 180;
  let out = "";
  for (let i = 0; i <= 3; i++) {
    const v = Math.round(max / 3.3 * i);
    out += `<line class="grid" x1="40" x2="680" y1="${y(v)}" y2="${y(v)}"/><text x="32" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
  }
  for (const key of ["burst", "raw", "wpm"])
    out += `<polyline class="${key}" points="${samples.map(p => x(p) + "," + y(p[key])).join(" ")}"/>`;
  const step = Math.ceil(samples.length / 15);
  samples.forEach((p, i) => {
    out += `<circle cx="${x(p)}" cy="${y(p.wpm)}" r="3"><title>${p.wpm} wpm, ${p.raw} raw</title></circle>`;
    if (p.errors) out += `<text class="miss" x="${x(p)}" y="12" text-anchor="middle">✕</text>`;
    if (i % step === 0) out += `<text x="${x(p)}" y="212" text-anchor="middle">${Math.round(p.t)}</text>`;
  });
  $("chart").innerHTML = out;
}

function countUp(el, to, suffix = "") {
  const t0 = performance.now(), dur = 700;
  (function step(now) {
    const p = Math.min((now - t0) / dur, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}

function finish() {
  if (done) return;
  done = true;
  clearInterval(timer);
  const t = mode === "time" ? value : Math.max((Date.now() - start) / 1000, 0.1);
  if (!samples.length || t - lastTime >= 0.5) sample(t);
  count(words[index] || "", input.value.trim(), false);
  const wpm = currentWpm(t);
  const accuracy = keys ? Math.round(goodKeys / keys * 100) : 0;
  const bursts = samples.map(p => p.burst);
  const mean = bursts.reduce((a, b) => a + b, 0) / bursts.length;
  const cov = mean ? Math.sqrt(bursts.reduce((a, b) => a + (b - mean) ** 2, 0) / bursts.length) / mean : 1;
  const name = "typezuvo-" + mode + value;
  let best = wpm;
  try {
    best = Math.max(wpm, Number(localStorage.getItem(name)) || 0);
    localStorage.setItem(name, best);
  } catch (e) {}
  countUp($("wpm"), wpm);
  countUp($("acc"), accuracy, "%");
  $("type").textContent = mode === "time" || mode === "words" ? mode + " " + value : mode;
  $("raw").textContent = Math.round(keys * 12 / Math.max(t, 1));
  $("chars").textContent = counts.join("/");
  $("cons").textContent = Math.round(100 * (1 - Math.tanh(cov + cov ** 3 / 3 + cov ** 5 / 5))) + "%";
  $("time").textContent = Math.round(t) + "s";
  $("best").textContent = best;
  $("game").classList.add("hidden");
  $("restart").classList.add("hidden");
  document.querySelector(".bar").classList.add("hidden");
  $("result").classList.remove("hidden");
  chart();
  roast(wpm, t);
}

function tick() {
  const passed = (Date.now() - start) / 1000;
  if (mode === "time") {
    $("counter").textContent = Math.max(0, Math.ceil(value - passed));
    if (passed >= value) return finish();
  }
  if (passed >= samples.length + 1) sample(passed);
  $("live").textContent = currentWpm() + " WPM";
}

input.addEventListener("input", e => {
  if (done) return;
  if (!start && input.value.trim()) {
    start = Date.now();
    timer = setInterval(tick, 200);
  }
  const space = input.value.endsWith(" ");
  const typed = input.value.trim();
  const word = mode === "zen" ? typed : words[index];
  words[index] = word;

  if (typed && e.inputType && e.inputType.startsWith("insert")) {
    keys++;
    if (space ? typed === word : typed[typed.length - 1] === word[typed.length - 1]) goodKeys++;
    else errors++;
  }

  draw(wordEls[index], word, typed);

  const last = finite() && index === words.length - 1;
  if (last && typed === word) {
    score += word.length;
    count(word, typed, true);
    input.value = "";
    return finish();
  }

  if (space) {
    if (!typed) { input.value = ""; return caret(); }
    count(word, typed, true);
    if (typed === word) score += word.length + 1;
    else wordEls[index].style.textDecoration = "underline wavy var(--wrong)";
    input.value = "";
    if (last) return finish();
    index++;
    if (mode === "zen") addWords(1, [""]);
    else if (finite()) $("counter").textContent = index + "/" + words.length;
    else if (words.length - index < 30) addWords(30);
  }
  caret();
});

input.addEventListener("paste", e => e.preventDefault());

const roasts = [
  ["{wpm} WPM? Turtle mode on", "Even a snail just passed you."],
  ["Typing with your elbows?", "Try using your fingers next time."],
  ["{wpm} WPM... bold strategy", "Going slow so the keys don't get tired?"],
  ["Is the keyboard upside down?", "Flip it and try again."],
  ["My cat types faster than that", "And she only walks across the keyboard."],
  ["Still loading your fingers...", "Please wait. 12% complete."],
  ["Plot twist: you're a sloth", "A very determined sloth. Keep going!"]
];
let roastTimer;
function hideRoast() {
  clearTimeout(roastTimer);
  $("roast").classList.add("hidden");
  document.querySelectorAll(".rain").forEach(el => el.remove());
}
function roast(wpm, t) {
  if (wpm >= 40 || keys < 10 || t < 5) return;
  const r = pick(roasts);
  $("roastTitle").textContent = r[0].replace("{wpm}", wpm);
  $("roastText").textContent = r[1];
  $("roast").classList.remove("hidden");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < 14; i++) {
      const s = document.createElement("span");
      s.className = "rain";
      s.textContent = pick(["😂", "🤣", "🐢", "🐌", "💀", "😴"]);
      s.style.left = Math.random() * 95 + "%";
      s.style.fontSize = 24 + Math.random() * 24 + "px";
      s.style.animationDelay = Math.random() * 1.5 + "s";
      document.body.appendChild(s);
    }
  }
  $("roastClose").focus();
  roastTimer = setTimeout(hideRoast, 8000);
}
$("roastClose").onclick = () => reset();
$("roast").onclick = e => { if (e.target === $("roast")) hideRoast(); };

const options = { time: [15, 30, 60, 120], words: [10, 25, 50, 100] };

function showValues() {
  const box2 = $("values");
  box2.innerHTML = "";
  box2.classList.toggle("hidden", !options[mode]);
  if (!options[mode]) return;
  [...options[mode], "⚒"].forEach(v => {
    const b = document.createElement("button");
    b.textContent = v;
    const chosen = v === value || (v === "⚒" && !options[mode].includes(value));
    if (chosen) b.className = "active";
    b.onclick = () => {
      if (v === "⚒") {
        const n = Math.floor(Number(prompt(mode === "time" ? "How many seconds?" : "How many words?")));
        if (!(n > 0 && n <= 3600)) return;
        value = n;
      } else value = v;
      showValues();
      reset();
    };
    box2.appendChild(b);
  });
}

document.querySelectorAll(".mode").forEach(b => b.onclick = () => {
  if (b.dataset.mode === "custom") {
    const text = prompt("Type or paste your text:", customText);
    if (!text || !text.trim()) return;
    customText = text.trim();
  }
  document.querySelector(".mode.active").classList.remove("active");
  b.classList.add("active");
  mode = b.dataset.mode;
  value = mode === "time" ? 30 : 25;
  $("punct").disabled = $("nums").disabled = !options[mode];
  showValues();
  reset();
});

$("punct").onclick = () => { punct = !punct; $("punct").classList.toggle("active", punct); reset(); };
$("nums").onclick = () => { nums = !nums; $("nums").classList.toggle("active", nums); reset(); };

function show(page) {
  for (const name of ["test", "set", "about"]) {
    $(name + "Page").classList.toggle("hidden", name !== page);
    $(name + "Btn").classList.toggle("active", name === page);
  }
  if (page === "test") reset();
  else clearInterval(timer);
}

const themes = {
  Neon: ["#0a0a12", "#ffffff", "#ff2fb3", "#00e5ff"],
  Light: ["#fffaf5", "#14141f", "#e6007e", "#006fe6"],
  Sunset: ["#1f0f0a", "#fff4e6", "#ff6a00", "#ffd000"],
  Matrix: ["#050b07", "#eafff0", "#39ff6a", "#c6ff00"],
  Ocean: ["#06192b", "#eaf6ff", "#2ec5ff", "#4dffd2"],
  Royal: ["#150a2e", "#f5efff", "#b388ff", "#ffcc4d"],
  Classic: ["#323437", "#d1d0c5", "#e2b714", "#d1d0c5"]
};
const colorNames = ["bg", "text", "accent", "accent2"];

function setTheme(colors) {
  const root = document.documentElement.style;
  colorNames.forEach((n, i) => {
    root.setProperty("--" + n, colors[i]);
    $("c-" + n).value = colors[i];
  });
  try { localStorage.setItem("typezuvo-theme", JSON.stringify(colors)); } catch (e) {}
}

for (const [name, colors] of Object.entries(themes)) {
  const b = document.createElement("button");
  b.textContent = name;
  b.style.cssText = `background:${colors[0]};color:${colors[2]};border:2px solid ${colors[2]}`;
  b.onclick = () => setTheme(colors);
  $("themes").appendChild(b);
}
colorNames.forEach(n => $("c-" + n).oninput = () => setTheme(colorNames.map(k => $("c-" + k).value)));

let saved = themes.Neon;
try { saved = JSON.parse(localStorage.getItem("typezuvo-theme")) || saved; } catch (e) {}
setTheme(saved);
showValues();

$("testBtn").onclick = () => show("test");
$("setBtn").onclick = () => show("set");
$("aboutBtn").onclick = () => show("about");
$("restart").onclick = $("next").onclick = () => reset();
$("repeat").onclick = () => reset(words.slice());
box.onclick = () => input.focus();
document.addEventListener("keydown", e => {
  if ($("testPage").classList.contains("hidden")) return;
  if (e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && e.target.tagName !== "INPUT" && !$("game").classList.contains("hidden")) input.focus();
  if (e.key === "Escape") hideRoast();
  if (e.key === "Tab") { e.preventDefault(); reset(); }
  if (e.key === "Enter" && e.shiftKey && mode === "zen" && start) { e.preventDefault(); finish(); }
});

reset();
window.addEventListener("resize", caret);

document.querySelector(".logo").onclick = () => show("test");

// ---------- On-screen keyboard ----------
const keyEls = Object.create(null);
const rows = ["1234567890-=", "qwertyuiop[]", "asdfghjkl;'", "zxcvbnm,./"];
rows.forEach(r => {
  const row = document.createElement("div");
  row.className = "krow";
  for (const ch of r) {
    const k = document.createElement("div");
    k.className = "key";
    k.dataset.key = ch;
    k.textContent = ch;
    keyEls[ch] = k;
    row.appendChild(k);
  }
  $("keyboard").appendChild(row);
});
const spaceRow = document.createElement("div");
spaceRow.className = "krow";
spaceRow.innerHTML = '<div class="key space" data-key=" ">space</div>';
keyEls[" "] = spaceRow.firstChild;
$("keyboard").appendChild(spaceRow);

function keyFor(e) {
  return keyEls[e.key === " " ? " " : (e.key || "").toLowerCase()];
}
document.addEventListener("keydown", e => { const k = keyFor(e); if (k) k.classList.add("press"); });
document.addEventListener("keyup", e => { const k = keyFor(e); if (k) k.classList.remove("press"); });

// clicking a key on the screen types it too
$("keyboard").addEventListener("pointerdown", e => {
  const k = e.target.closest(".key");
  if (!k || done) return;
  e.preventDefault();
  k.classList.add("press");
  setTimeout(() => k.classList.remove("press"), 150);
  input.value += k.dataset.key;
  input.dispatchEvent(new InputEvent("input", { inputType: "insertText" }));
  input.focus();
});


const scareImgs = ["images/scare-face.svg", "images/scare-watcher.svg"];
let scareOn = true, scareSound = true;
try { const s = JSON.parse(localStorage.getItem("typezuvo-scare")); if (s) { scareOn = s.on; scareSound = s.sound; } } catch (e) {}
$("scareToggle").checked = scareOn;
$("scareSoundToggle").checked = scareSound;
function saveScare() {
  scareOn = $("scareToggle").checked;
  scareSound = $("scareSoundToggle").checked;
  try { localStorage.setItem("typezuvo-scare", JSON.stringify({ on: scareOn, sound: scareSound })); } catch (e) {}
}
$("scareToggle").onchange = $("scareSoundToggle").onchange = saveScare;
scareImgs.forEach(src => { new Image().src = src; });

function scareSoundFx() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const now = ctx.currentTime, end = now + 1.3;
    const comp = ctx.createDynamicsCompressor();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.55, now);
    master.gain.setValueAtTime(0.55, now + 0.9);
    master.gain.exponentialRampToValueAtTime(0.001, end);
    comp.connect(master); master.connect(ctx.destination);
    const sub = ctx.createOscillator(), sg = ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(90, now);
    sub.frequency.exponentialRampToValueAtTime(35, now + 0.5);
    sg.gain.setValueAtTime(1, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    sub.connect(sg); sg.connect(comp); sub.start(now); sub.stop(now + 0.6);
    [1800, 1850, 2530].forEach((f, i) => {
      const o = ctx.createOscillator(), og = ctx.createGain();
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      o.type = i === 2 ? "square" : "sawtooth";
      o.frequency.setValueAtTime(f, now);
      o.frequency.linearRampToValueAtTime(f * 1.35, now + 1.1);
      lfo.frequency.value = 38; lg.gain.value = 140;
      lfo.connect(lg); lg.connect(o.frequency);
      og.gain.value = 0.16;
      o.connect(og); og.connect(comp);
      o.start(now); lfo.start(now); o.stop(end); lfo.stop(end);
    });
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.5), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource(), ng = ctx.createGain();
    ng.gain.setValueAtTime(0.5, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    noise.buffer = buf; noise.connect(ng); ng.connect(comp); noise.start(now);
    setTimeout(() => ctx.close(), 1600);
  } catch (e) {}
}

function scare(callback) {
  const box = $("scare"), img = $("scareImg");
  img.src = pick(scareImgs);
  box.classList.remove("hidden");
  [box, img].forEach(el => { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; });
  if (scareSound) scareSoundFx();
  setTimeout(() => { box.classList.add("hidden"); callback(); }, 1300);
}

const baseRoast = roast;
roast = function (wpm, t) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (scareOn && !reduce && wpm < 40 && keys >= 10 && t >= 5) {
    const w = words;
    setTimeout(() => {
      if (words === w) scare(() => { if (words === w) baseRoast(wpm, t); });
    }, 700);
  } else baseRoast(wpm, t);
};
