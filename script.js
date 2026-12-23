{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const C = CONFIG, papa = esc(C.papa);
document.querySelectorAll("[data-papa]").forEach(e => e.textContent = C.papa);
document.querySelectorAll("[data-from]").forEach(e => e.textContent = C.from);
document.title = `Happy birthday ${C.papa}`;
$("intro").textContent = C.intro;
$("big").textContent = C.age || C.papa;
if (C.age) $("big").previousElementSibling.textContent = `Happy birthday, ${C.papa}`;
if (!C.age && C.papa.length > 5) document.querySelector("h1").style.fontSize = `${125 / C.papa.length}vw`;

// ---------- drawn pictures, coloured by the tone classes in style.css ----------
const V = k => `fill="var(--${k})"`, L = (k, w) => `fill="none" stroke="var(--${k})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const people = `<g ${V("c")}><circle cx="136" cy="118" r="14"/><path d="M119 140Q136 130 153 140L160 188L153 191L150 168V206L148 262H138L136 214L132 262H122L121 206V168L116 194L109 190z"/><circle cx="188" cy="176" r="11"/><path d="M177 194Q188 187 199 194L205 218L199 220L198 214L203 234H197V262H190V236H186V262H179V234H173L178 208L160 190L156 186L160 181z"/></g>`;
const drawings = [
  `<rect width="300" height="300" ${V("a")}/><path d="M170 0H300V176H170z" ${V("d")}/><path d="M232 0V176M170 84H300" ${L("b", 8)}/><path d="M0 0H70Q92 90 40 190H0z" ${V("b")}/><rect y="204" width="300" height="96" ${V("c")}/><ellipse cx="138" cy="238" rx="92" ry="15" ${V("b")}/><ellipse cx="138" cy="233" rx="92" ry="15" ${V("d")}/><path d="M190 158q40 -6 36 24t-48 28" ${L("d", 11)}/><path d="M78 142H198Q196 214 164 230H112Q80 214 78 142z" ${V("d")}/><path d="M160 142H198Q196 214 164 230H140Q164 200 160 142z" ${V("a")}/><ellipse cx="138" cy="142" rx="60" ry="12" ${V("b")}/><ellipse cx="138" cy="144" rx="51" ry="8" ${V("c")}/><path d="M118 122q-14 -22 0 -40t0 -42M154 122q-14 -22 0 -40t0 -42" ${L("d", 5)} opacity=".75"/>`,
  `<rect width="300" height="300" ${V("a")}/><circle cx="196" cy="112" r="42" ${V("d")}/><path d="M0 176L66 92L112 140L160 74L236 160L270 130L300 160V210H0z" ${V("b")}/><path d="M160 74L236 160L190 176L172 130z" ${V("c")} opacity=".35"/><path d="M0 190Q150 158 300 194V300H0z" ${V("c")}/><path d="M60 300C110 250 190 236 156 206C146 196 160 184 176 180C166 190 172 198 184 206C230 240 224 262 226 300z" ${V("b")}/><path d="M146 292L158 268M168 252L175 238M176 226L172 215" ${L("d", 5)}/>`,
  `<rect width="300" height="300" ${V("b")}/><path d="M212 74L272 300H112z" ${V("a")} opacity=".4"/><rect y="250" width="300" height="50" ${V("c")}/><path d="M232 80V262M206 264H258" ${L("c", 6)}/><path d="M208 40H256L276 88H188z" ${V("d")}/><path d="M62 130Q62 96 96 96H148Q182 96 182 130V206H62z" ${V("a")}/><path d="M122 96H148Q182 96 182 130V206H140z" ${V("c")} opacity=".22"/><path d="M38 168Q38 152 54 152T70 168V198H174V168Q174 152 190 152T206 168V246H38z" ${V("a")}/><path d="M70 188Q122 178 174 188V212H70z" ${V("d")}/><path d="M54 246V268M190 246V268" ${L("c", 9)}/><rect x="24" y="26" width="96" height="50" ${V("d")}/><path d="M30 70L56 44L76 60L92 48L114 70z" ${V("b")}/>`,
  `<rect width="300" height="300" ${V("a")}/><circle cx="160" cy="168" r="54" ${V("d")}/><path d="M0 74Q90 56 170 76T300 66V92Q200 104 120 92T0 104z" ${V("b")} opacity=".45"/><rect y="190" width="300" height="48" ${V("b")}/><path d="M112 200H210M126 211H194M140 222H182" ${L("d", 4)} opacity=".8"/><path d="M0 238Q150 226 300 240V300H0z" ${V("c")} opacity=".55"/>${people}<path d="M122 262L70 300H112L150 262zM178 262L150 300H180L198 262z" ${V("c")} opacity=".5"/>`,
  `<rect width="300" height="300" ${V("b")}/><path d="M0 220L300 130V300H0z" ${V("c")} opacity=".5"/><g transform="rotate(18 150 150)"><path d="M112 -60H188L198 96H102zM102 204H198L188 360H112z" ${V("c")}/><path d="M121 -60L112 90M179 -60L188 90M112 210L121 360M188 210L179 360" ${L("a", 2.5)} stroke-dasharray="8 7"/><circle cx="150" cy="150" r="80" ${V("a")}/><circle cx="150" cy="150" r="67" ${V("d")}/><path d="M150 92V104M150 196V208M92 150H104M196 150H208" ${L("c", 6)}/><path d="M150 152L122 122" ${L("c", 8)}/><path d="M150 152L188 112" ${L("c", 5)}/><circle cx="150" cy="150" r="6" ${V("b")}/><rect x="229" y="140" width="13" height="20" rx="3" ${V("a")}/></g>`,
  `<rect width="300" height="300" ${V("c")}/><circle cx="236" cy="40" r="150" ${V("b")} opacity=".7"/><g transform="rotate(-8 150 180)"><path d="M20 118Q90 98 150 124Q210 98 280 118V244Q210 224 150 250Q90 224 20 244z" ${V("d")}/><path d="M150 124Q210 98 280 118V244Q210 224 150 250z" ${V("a")}/><path d="M42 146Q90 134 132 148M42 168Q90 156 132 170M42 190Q90 178 132 192M170 148Q212 134 258 146M170 170Q212 156 258 168" ${L("b", 4)}/><circle cx="112" cy="204" r="34" ${L("c", 8)}/><circle cx="198" cy="204" r="34" ${L("c", 8)}/><path d="M146 200Q155 190 164 200M78 200L40 176M232 200L268 172" ${L("c", 8)}/></g>`,
  `<rect width="300" height="300" ${V("a")}/><circle cx="66" cy="78" r="30" ${V("d")}/><path d="M0 216Q120 186 300 214V300H0z" ${V("b")}/><path d="M206 240Q214 170 202 110L222 112Q220 180 232 240z" ${V("c")}/><g ${V("c")}><circle cx="212" cy="66" r="52"/><circle cx="164" cy="92" r="36"/><circle cx="258" cy="92" r="42"/><circle cx="176" cy="44" r="34"/></g><g ${V("b")} opacity=".6"><circle cx="196" cy="48" r="24"/><circle cx="160" cy="82" r="18"/></g><path d="M50 184H170M50 200H170M42 222H178" ${L("c", 9)}/><path d="M60 180V262M160 180V262" ${L("c", 7)}/>`,
  `<rect width="300" height="300" ${V("b")}/><circle cx="238" cy="58" r="26" ${V("d")}/><g ${V("d")}><circle cx="40" cy="40" r="2.5"/><circle cx="96" cy="70" r="2"/><circle cx="150" cy="30" r="2.5"/><circle cx="188" cy="86" r="2"/><circle cx="276" cy="120" r="2"/></g><path d="M0 214Q150 176 300 218V300H0z" ${V("c")}/><path d="M78 156H222V252H78z" ${V("a")}/><path d="M60 160L150 86L240 160z" ${V("c")}/><rect x="190" y="92" width="20" height="44" ${V("c")}/><g ${V("d")}><rect x="96" y="176" width="34" height="34"/><rect x="170" y="176" width="34" height="34"/><path d="M136 252V206Q150 192 164 206V252z"/></g><path d="M113 176V210M96 193H130M187 176V210M170 193H204" ${L("a", 3)}/><path d="M136 252H164L196 300H104z" ${V("d")} opacity=".3"/>`
];
$("defs").innerHTML = drawings.map((d, i) => `<symbol id="s${i}" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice">${d}</symbol>`).join("");
const P = C.photos, at0 = C.places, tones = ["t2", "t1", "t2", "t0", "t1", "t2", "t3", "t1"];
const pic = (i, tone) => {
  i %= P.length;
  return P[i].src ? `<img class="pic" src="${esc(P[i].src)}" alt="" draggable="false" data-k="${i}">`
    : `<svg class="pic ${tone || tones[i % 8]}" aria-hidden="true"><use href="#s${i % 8}" width="100%" height="100%"/></svg>`;
};
$("scene").innerHTML = pic(at0.opening, "dusk") + (P[at0.opening].src ? `<div style="position:absolute;inset:0;background:linear-gradient(#0a0f2466 30%,#0a0f24e0)"></div>` : "");
$("art").innerHTML = pic(at0.player); $("dp").innerHTML = pic(at0.phone, "t1"); $("mug").innerHTML = pic(at0.badge); $("under").innerHTML = pic(at0.hidden);

// ---------- music ----------
let audio, ending;
const n = { G: 196, A: 220, B: 246.94, C: 261.63, D: 293.66, E: 329.63, F: 349.23, H: 392 };
const tune = "G.75 G.25 A1 G1 C1 B2 G.75 G.25 A1 G1 D1 C2 G.75 G.25 H1 E1 C1 B1 A2 F.75 F.25 E1 C1 D1 C3".split(" ").map(s => [n[s[0]], +s.slice(1)]);
function button(on) { $("tune").setAttribute("aria-pressed", on); $("tune").setAttribute("aria-label", on ? "Stop the music" : "Play the music"); }
function stop() { clearTimeout(ending); audio?.close(); audio = null; button(false); }
function play(delay = .1) {
  stop();
  try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  audio.resume?.().catch(() => {});
  let t = audio.currentTime + delay;
  for (const [hz, beats] of tune) {
    for (const [mult, vol, len] of [[2, .2, 2.4], [4, .05, 1.2], [6, .015, .6], [1, .06, 2.4]]) {
      const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = hz * mult;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len + .05);
    }
    t += beats * .68;
  }
  button(true); ending = setTimeout(stop, (t - audio.currentTime + 1) * 1000);
}
$("tune").onclick = () => audio ? stop() : play();

// ---------- opening ----------
const stage = $("stage"), wait = ms => new Promise(r => setTimeout(r, ms));
let show = 0, sparks = [], sky = false;
function stars() {
  const c = $("stars"), x = c.getContext("2d"), w = c.width = c.clientWidth, h = c.height = c.clientHeight;
  sparks = Array.from({ length: 150 }, () => { const a = Math.random() * 6.3, v = 1 + Math.random() * 9; return { x: w / 2, y: h / 2, vx: Math.cos(a) * v * w / 900, vy: Math.sin(a) * v, r: .6 + Math.random() * 2, l: 1 }; });
  if (sky) return; sky = true;
  (function step() {
    x.clearRect(0, 0, c.width, c.height);
    for (const s of sparks) { s.x += s.vx; s.y += s.vy; s.vx *= .97; s.vy *= .97; s.l -= .006; x.globalAlpha = Math.max(0, s.l); x.fillStyle = "#ffe3ae"; x.beginPath(); x.arc(s.x, s.y, s.r, 0, 7); x.fill(); }
    sparks = sparks.filter(s => s.l > 0);
    if (sparks.length) requestAnimationFrame(step); else { x.clearRect(0, 0, c.width, c.height); sky = false; }
  })();
}
const skins = [["#a5121f", "#e0545a", "#6d0913"], ["#e09a1a", "#ffd37a", "#a8690a"], ["#e9e2d6", "#ffffff", "#b8ae9d"], ["#24508e", "#6d9ad6", "#12305c"]];
function balloons() {
  $("balloons").innerHTML = [..."HAPPYBIRTHDAY"].map((l, i) => {
    const [m, hi, lo] = skins[i * 3 % 4], top = i < 5, x = top ? 14 + i * 16 : 3 + (i - 5) * 12.2;
    return `<div class="bal" style="left:${x}%;--t:${7 + i * 7 % 3}s;--w:${(top ? 0 : 1.7) + i * 5 % 4 * .22}s"><svg viewBox="0 0 100 210"><defs><radialGradient id="g${i}" cx=".34" cy=".28" r=".8"><stop stop-color="${hi}"/><stop offset=".45" stop-color="${m}"/><stop offset="1" stop-color="${lo}"/></radialGradient></defs><path d="M50 122V166" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/><path d="M50 114L42 126H58z" fill="${lo}"/><path d="M50 2C80 2 97 26 97 53C97 86 70 116 50 116S3 86 3 53C3 26 20 2 50 2z" fill="url(#g${i})"/><ellipse cx="30" cy="30" rx="7" ry="14" fill="#fff" opacity=".55" transform="rotate(28 30 30)"/><text x="50" y="206" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="54" fill="#fff">${l}</text></svg></div>`;
  }).join("");
}
async function start() {
  const id = ++show; stage.className = "open"; $("count").textContent = $("balloons").textContent = "";
  play(calm ? .1 : 5.4);
  if (!calm) {
    await wait(2100);
    for (const k of [3, 2, 1]) { if (id !== show) return; $("count").innerHTML = `<span>${k}</span>`; await wait(950); }
    if (id !== show) return;
    $("count").textContent = ""; stars(); await wait(350);
    balloons(); setTimeout(() => { if (id === show) $("balloons").textContent = ""; }, 14000);
  }
  stage.className = "open done";
}
$("open").onclick = () => { start(); $("tune").focus({ preventScroll: true }); };
$("again").onclick = () => { show++; stop(); stage.className = ""; $("balloons").textContent = ""; stage.scrollIntoView({ behavior: calm ? "auto" : "smooth" }); };

// run fn every frame, only while the element is on screen
function whileSeen(el, fn) {
  let on = false, raf;
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting === on) return; on = e.isIntersecting; if (on) loop(); else cancelAnimationFrame(raf); });
  const loop = () => { fn(); if (on) raf = requestAnimationFrame(loop); };
  io.observe(el);
}

// ---------- picture ribbon ----------
$("strip").innerHTML = `<path id="rail" fill="none" d="M-120 520C120 560 420 540 640 420C800 330 860 90 720 70C570 50 560 330 720 420C900 520 1180 440 1560 180"/>` +
  Array.from({ length: 27 }, (_, i) => { const k = i % P.length; return `<g class="fr"><rect x="-37" y="-41" width="74" height="82" fill="#fff" stroke="#d8d8d8"/>${P[k].src ? `<image href="${esc(P[k].small || P[k].src)}" x="-32" y="-36" width="64" height="72" preserveAspectRatio="xMidYMid slice" ${P[k].small ? "" : 'style="filter:grayscale(1)"'}/>` : `<svg class="bw" x="-32" y="-36" width="64" height="72"><use href="#s${k % 8}" width="64" height="72"/></svg>`}</g>`; }).join("");
const rail = $("rail"), len = rail.getTotalLength(), frames = [...document.querySelectorAll(".fr")];
const spots = Array.from({ length: 601 }, (_, i) => { const a = rail.getPointAtLength(len * i / 600), b = rail.getPointAtLength(Math.min(len, len * i / 600 + 2)), z = rail.getPointAtLength(Math.max(0, len * i / 600 - 2)); return [a.x, a.y, Math.atan2(b.y - z.y, b.x - z.x) * 57.3]; });
const slide = () => { const t = calm ? 0 : performance.now() / 60000; frames.forEach((f, i) => { const [x, y, r] = spots[Math.floor((i / frames.length + t) % 1 * 600)]; f.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})`); }); };
slide(); if (!calm) whileSeen($("strip"), slide);

// ---------- polaroids ----------
const wide = [[0, 6, -5], [20.5, 0, 4], [41, 5, -3], [62, 0, 4], [83, 5, -4], [8, 51, 4], [30.5, 48, -4], [53, 52, 3], [75.5, 48, -3]];
const slim = [[1, 1, -5], [52, 2, 4], [4, 21, 3], [50, 22, -4], [0, 41, -3], [53, 42, 5], [3, 61, 4], [51, 61, -3], [27, 81, 3]];
const places = innerWidth > 700 ? wide : slim;
$("pins").innerHTML = P.slice(0, 9).map((p, i) => `<div class="pol" style="left:${places[i][0]}%;top:${places[i][1]}%;rotate:${places[i][2]}deg"><div>${pic(i)}</div><p>${esc(p.caption)}</p></div>`).join("");
let top = 1;
document.querySelectorAll(".pol").forEach(el => {
  let x = 0, y = 0, from;
  el.onpointerdown = e => { from = [e.clientX - x, e.clientY - y]; el.setPointerCapture(e.pointerId); el.style.zIndex = ++top; };
  el.onpointermove = e => { if (!from) return; x = e.clientX - from[0]; y = e.clientY - from[1]; el.style.translate = `${x}px ${y}px`; };
  el.onpointerup = el.onpointercancel = () => from = null;
});

// ---------- magazine ----------
const sides = [
  pic(at0.cover) + `<div class="in cover"><div class="mast" style="${C.papa.length > 4 ? `font-size:calc(var(--w)*${1.3 / C.papa.length})` : ""}">${papa.toUpperCase()}</div><div class="lo"><b>The birthday<br>issue</b><span>A letter, five reasons<br>and four promises</span></div></div>`,
  pic(at0.page),
  `<div class="in note"><h3>Dear ${papa},</h3>${C.letter.map(t => `<p>${esc(t)}</p>`).join("")}<p class="sign"><small>Your loving daughter,</small>${esc(C.from)}</p></div>`,
  `<div class="in"><h3>Reasons I am grateful for you</h3><ul>${C.reasons.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`,
  `<div class="four">${at0.four.map(i => `<div>${pic(i)}</div>`).join("")}</div>`,
  pic(at0.quote) + `<div class="in quote"><h3>Wherever you are is home</h3></div>`,
  `<div class="in"><h3>My promises to you, ${papa}</h3><ul>${C.promises.map(p => `<li><b>${esc(p.title)}</b><span>${esc(p.note)}</span></li>`).join("")}</ul></div>`,
  `<div class="in fin"><h2>Here is to many more, ${papa}</h2></div>`
];
$("book").innerHTML = [0, 1, 2, 3].map(i => `<div class="leaf"><div class="side">${sides[i * 2]}</div><div class="side b">${sides[i * 2 + 1]}</div></div>`).join("");
const leaves = [...document.querySelectorAll(".leaf")];
let at = 0;
const solo = () => innerWidth < 900;
function turnTo(p) {
  at = Math.max(0, Math.min(7, p)); const one = solo();
  if (!one && at % 2 && at < 7) at++;
  document.body.classList.toggle("solo", one);
  leaves.forEach((l, i) => { const on = at > i * 2; l.classList.toggle("on", on); l.style.zIndex = on ? i + 1 : 9 - i;
    [...l.children].forEach((s, b) => { const k = i * 2 + b; s.inert = !(k === at || !one && at > 0 && at < 7 && k === at - 1); }); });
  $("book").style.transform = `translateX(${one ? at % 2 ? 0 : -50 : at === 0 ? -25 : at === 7 ? 25 : 0}%)`;
  $("page").textContent = at === 0 ? "Cover" : at === 7 ? "Back cover" : one ? `Page ${at} of 6` : `Pages ${at - 1} and ${at}`;
  $("prev").disabled = at === 0; $("next").disabled = at === 7;
}
const go = d => turnTo(solo() ? at + d : d > 0 ? (at === 6 ? 7 : at + 2) : (at === 7 ? 6 : at - 2));
$("next").onclick = () => go(1); $("prev").onclick = () => go(-1);
$("book").onclick = e => { const r = $("shelf").getBoundingClientRect(); go(solo() || e.clientX > r.left + r.width / 2 || at === 0 ? 1 : -1); };
turnTo(0);

// ---------- picture wall ----------
$("grid").innerHTML = at0.wall.map(i => `<div>${pic(i)}</div>`).join("");
if (!calm) whileSeen($("wall"), () => {
  const r = $("wall").getBoundingClientRect(), t = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight) * 1.25));
  $("grid").style.transform = `scale(${(1 + 1.6 * (1 - t) ** 2).toFixed(4)})`;
});

// ---------- rub to reveal ----------
const cov = $("cover"), ink = cov.getContext("2d");
let last, size = "";
function paintCover() {
  const w = cov.clientWidth, h = cov.clientHeight, d = Math.min(2, devicePixelRatio || 1);
  size = w + "x" + h; cov.width = w * d; cov.height = h * d; ink.scale(d, d);
  ink.globalCompositeOperation = "source-over"; ink.fillStyle = "#fff"; ink.fillRect(0, 0, w, h);
  ink.textAlign = "center"; ink.fillStyle = "#a5121f"; ink.font = `600 ${Math.max(26, w * .026)}px Caveat, cursive`; ink.fillText("Wishing you the best day", w / 2, h * .36);
  ink.fillStyle = "#17171c"; ink.font = `400 ${Math.min(120, w * .125)}px "Bodoni Moda", Didot, serif`; ink.fillText("Happy Birthday", w / 2, h * .36 + Math.min(130, w * .15));
  ink.font = "400 17px Archivo, sans-serif"; ink.fillText("Rub the page. There is a picture underneath.", w / 2, h * .36 + Math.min(130, w * .15) + 50);
  ink.globalCompositeOperation = "destination-out"; ink.lineCap = "round"; ink.lineJoin = "round"; ink.lineWidth = Math.max(70, w * .085);
}
paintCover();
Promise.all(["600 30px Caveat", '400 60px "Bodoni Moda"', "400 17px Archivo"].map(f => document.fonts.load(f))).then(paintCover, () => {});
const rubAt = e => {
  const r = cov.getBoundingClientRect(), p = [e.clientX - r.left, e.clientY - r.top];
  ink.beginPath(); ink.moveTo(...(last || p)); ink.lineTo(p[0] + .1, p[1]); ink.stroke(); last = p;
};
cov.onpointermove = rubAt; cov.onpointerdown = e => { last = null; rubAt(e); };
cov.onpointerleave = cov.onpointerup = cov.onpointercancel = () => last = null;
$("reveal").onclick = () => { const gone = cov.classList.toggle("gone"); if (!gone) paintCover(); $("reveal").textContent = gone ? "Cover it again" : "Show the picture"; };

// ---------- swinging badge ----------
$("waves").innerHTML = Array.from({ length: 9 }, (_, i) => `<path d="M0 ${12 + i * 8}C50 ${-22 + i * 13} 90 ${66 + i * 2} 200 ${8 + i * 9}" fill="none" stroke="#c9a24d" stroke-width="1.3"/>`).join("");
const badge = $("badge"), pass = $("pass"), rest = () => pass.clientHeight - 610;
let bx = calm ? 0 : 120, by = rest(), vx = 0, vy = 0, hold, moved;
function hang() {
  if (!hold) { vx = (vx - bx * .012) * .975; vy = (vy - (by - rest()) * .05) * .88; bx += vx; by += vy; }
  const a = -Math.atan2(bx, Math.max(by, 80)) * 57.3, mid = pass.clientWidth / 2;
  badge.style.transform = `translate(${bx}px,${by}px) rotate(${a}deg)`;
  const d = `M${mid - 74} -12L${mid + bx} ${by + 20}L${mid + 74} -12`;
  for (const p of $("cord").children) p.setAttribute("d", d);
}
hang(); whileSeen(pass, hang);
badge.onpointerdown = e => { hold = [e.clientX - bx, e.clientY - by, e.clientX, e.clientY]; moved = false; badge.setPointerCapture(e.pointerId); };
badge.onpointermove = e => {
  if (!hold) return; if (Math.hypot(e.clientX - hold[2], e.clientY - hold[3]) > 6) moved = true;
  const x = e.clientX - hold[0], y = Math.max(60, Math.min(rest() + 90, e.clientY - hold[1])); vx = (x - bx) * .6; vy = (y - by) * .6; bx = x; by = y;
};
badge.onpointerup = badge.onpointercancel = () => hold = null;
badge.onclick = () => { if (!moved) badge.classList.toggle("flip"); moved = false; };

// ---------- phone ----------
$("now").textContent = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const send = t => { const p = document.createElement("p"); p.textContent = t; $("chat").append(p); $("chat").scrollTop = 1e4; };
if (calm) C.chat.forEach(send);
else {
  const seen = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return; seen.disconnect();
    for (const t of C.chat) {
      for (let i = 1; i <= t.length; i++) { $("typed").textContent = t.slice(0, i); await wait(34); }
      await wait(350); $("typed").textContent = ""; send(t); await wait(500);
    }
  }, { threshold: .4 });
  seen.observe(document.querySelector(".case"));
}

// ---------- keep faces in view, whatever shape the frame is ----------
const aim = new ResizeObserver(all => all.forEach(({ target: m }) => frame(m)));
function frame(m) {
  const w = m.clientWidth, h = m.clientHeight, [fx, fy] = P[m.dataset.k].face || [.5, .5];
  if (!m.naturalWidth || !w || !h) return;
  const s = Math.max(w / m.naturalWidth, h / m.naturalHeight), W = m.naturalWidth * s, H = m.naturalHeight * s;
  const off = (box, full, f) => Math.min(0, Math.max(box - full, box / 2 - full * f));
  m.style.objectPosition = `${off(w, W, fx)}px ${off(h, H, fy)}px`;
}
document.querySelectorAll("img.pic").forEach(m => { m.onload = () => frame(m); aim.observe(m); frame(m); });

let was = innerWidth;
addEventListener("resize", () => {
  if (cov.clientWidth + "x" + cov.clientHeight !== size) paintCover();
  if (innerWidth !== was) { was = innerWidth; turnTo(at); }
});
}
