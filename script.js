{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia("(prefers-reduced-motion:reduce)");
const colours = ["#ff6f59", "#ffcf3f", "#ff8fa3", "#fff", "#8fdbe8", "#47183a"];
const ink = "#47183a";

document.querySelectorAll("[data-papa]").forEach(e => e.textContent = CONFIG.papa);
document.querySelectorAll("[data-from]").forEach(e => e.textContent = CONFIG.from);
document.title = `Happy birthday ${CONFIG.papa}`;
$("lines").innerHTML = CONFIG.letter.map(t => `<p>${esc(t)}</p>`).join("");

// ---------- drawings ----------
// A bear sitting on the point (x, y)
function bear({ x, y, s = 1, papa, hat, asleep, wave }) {
  const [fur, shade, pale] = papa ? ["#a8623a", "#8c4d2b", "#f3cfa2"] : ["#dc9a5b", "#c17f43", "#ffe6c4"];
  const eye = i => asleep
    ? `<path d="M${i * 30 - 10} -210q10 9 20 0" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`
    : `<circle cx="${i * 30}" cy="-212" r="8" fill="${ink}"/><circle cx="${i * 30 + 3}" cy="-215" r="3" fill="#fff"/>`;
  const both = f => f(-1) + f(1);
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${both(i => `<circle cx="${i * 58}" cy="-262" r="27" fill="${fur}"/><circle cx="${i * 58}" cy="-260" r="15" fill="${pale}"/>`)}
    <ellipse cy="-82" rx="88" ry="92" fill="${fur}"/><path d="M40 -164A88 92 0 0 1 30 4Q76 -80 40 -164z" fill="${shade}"/>
    <ellipse cy="-70" rx="56" ry="62" fill="${pale}"/>
    <ellipse cy="-208" rx="84" ry="72" fill="${fur}"/>
    <ellipse cy="-183" rx="42" ry="30" fill="${pale}"/>
    ${both(i => `<ellipse cx="${i * 58}" cy="-186" rx="13" ry="9" fill="#ff8fa3"/>`)}
    ${both(eye)}
    ${papa ? both(i => `<circle cx="${i * 30}" cy="-212" r="21" fill="#fff" fill-opacity=".18" stroke="${ink}" stroke-width="5"/>`) + `<path d="M-9 -214q9 -7 18 0" fill="none" stroke="${ink}" stroke-width="5"/>` : ""}
    <ellipse cy="-196" rx="12" ry="8" fill="${ink}"/>
    ${papa ? `<path d="M0 -184C-14 -192 -32 -184 -42 -172C-26 -166 -10 -168 0 -178C10 -168 26 -166 42 -172C32 -184 14 -192 0 -184z" fill="${ink}"/><path d="M-10 -166q10 10 20 0" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`
           : `<path d="M-14 -180q14 14 28 0" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>`}
    ${papa ? `<path d="M0 -136L-34 -150V-120z M0 -136L34 -150V-120z" fill="#ff6f59"/><circle cy="-136" r="8" fill="#c93d29"/>`
           : hat ? "" : `<path d="M44 -276L16 -294V-258z M44 -276L72 -294V-258z" fill="#ff6f59"/><circle cx="44" cy="-276" r="8" fill="#c93d29"/>`}
    <ellipse cx="-82" cy="-88" rx="22" ry="46" fill="${fur}" transform="rotate(24 -82 -88)"/>
    ${wave ? `<ellipse cx="88" cy="-134" rx="22" ry="50" fill="${fur}" transform="rotate(34 88 -134)"/>`
           : `<ellipse cx="82" cy="-88" rx="22" ry="46" fill="${shade}" transform="rotate(-24 82 -88)"/>`}
    ${both(i => `<ellipse cx="${i * 56}" cy="-14" rx="34" ry="27" fill="${fur}"/><ellipse cx="${i * 56}" cy="-12" rx="19" ry="15" fill="${pale}"/>`)}
    ${hat ? `<path d="M-38 -268Q0 -254 38 -268L4 -352z" fill="#8fdbe8"/><path d="M-25 -296Q0 -286 26 -298L18 -317Q0 -308 -16 -316z" fill="#fff"/><circle cx="4" cy="-352" r="13" fill="#ff6f59"/>` : ""}
  </g>`;
}

const candle = (x, i) => `<g class="flame"><rect x="${x - 16}" y="-226" width="32" height="76" fill="transparent"/>
  <rect x="${x - 5}" y="-184" width="10" height="38" rx="3" fill="${i % 2 ? "#8fdbe8" : "#fff"}"/><path d="M${x - 5} -168l10 -8M${x - 5} -156l10 -8" stroke="#ff6f59" stroke-width="3"/>
  <path d="M${x} -184v-7" stroke="${ink}" stroke-width="2.5"/>
  <g class="f"><path d="M${x} -222C${x + 15} -204 ${x + 10} -190 ${x} -190S${x - 15} -204 ${x} -222z" fill="#ff6f59"/><path d="M${x} -209C${x + 7} -200 ${x + 5} -192 ${x} -192S${x - 7} -200 ${x} -209z" fill="#fff3c4"/></g>
  <path class="smoke" d="M${x} -194q-7 -9 0 -16t0 -16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;

const cake = `<g transform="translate(330 366)">
  <ellipse cy="4" rx="128" ry="16" fill="${ink}" opacity=".18"/>
  <ellipse rx="118" ry="14" fill="#fff"/><path d="M-118 0A118 14 0 0 0 118 0V5A118 14 0 0 1 -118 5z" fill="#dff3f7"/>
  <path d="M-94 -76H94V-6Q0 10 -94 -6z" fill="#ff8fa3"/><path d="M54 -76H94V-6Q76 0 54 1z" fill="#ef7389"/>
  <path d="M-94 -76H94V-52q-12 16 -24 0q-11 24 -23 2q-12 14 -23 0q-12 26 -24 2q-12 14 -24 0q-11 22 -23 0q-12 16 -24 0q-12 18 -23 -2z" fill="#fff"/>
  <g fill="#ffcf3f"><circle cx="-70" cy="-22" r="6"/><circle cx="-35" cy="-16" r="6"/><circle cy="-14" r="6"/><circle cx="35" cy="-16" r="6"/><circle cx="70" cy="-22" r="6"/></g>
  <path d="M-62 -146H62V-76H-62z" fill="#ffcf3f"/><path d="M34 -146H62V-76H34z" fill="#f2b81f"/>
  <path d="M-62 -146H62V-124q-10 14 -21 0q-10 20 -20 0q-11 12 -21 0q-10 20 -21 0q-10 12 -20 0q-11 16 -21 0z" fill="#fff"/>
  <path d="M0 -84C-20 -98 -10 -110 0 -101C10 -110 20 -98 0 -84z" fill="#ff6f59"/>
  <g>${[-44, -22, 0, 22, 44].map(candle).join("")}</g></g>`;

$("party").innerHTML = `
  <path d="M70 330H570L630 392H10z" fill="#fff"/>
  <g fill="#8fdbe8"><path d="M145 330h75l-14 31h-88z"/><path d="M295 330h75l8 31h-85z"/><path d="M445 330h72l40 31h-90z"/><path d="M30 361h88l-28 31h-80z"/><path d="M206 361h87l-4 31h-97z"/><path d="M378 361h89l18 31h-98z"/><path d="M557 361h43l30 31h-58z"/></g>
  <ellipse cx="150" cy="368" rx="110" ry="14" fill="${ink}" opacity=".18"/><ellipse cx="510" cy="370" rx="80" ry="11" fill="${ink}" opacity=".18"/>
  ${bear({ x: 146, y: 366, papa: 1, hat: 1 })}${bear({ x: 508, y: 368, s: .7, wave: 1 })}${cake}`;

$("bye").innerHTML = bear({ x: 116, y: 188, s: .62, papa: 1, asleep: 1 }) + bear({ x: 216, y: 188, s: .46, asleep: 1 });

const W = 1200, flags = 15;
$("bunting").innerHTML = `<svg viewBox="0 0 ${W} 100"><path d="M0 6Q${W / 2} 70 ${W} 6" fill="none" stroke="${ink}" stroke-width="3"/>${
  Array.from({ length: flags }, (_, i) => {
    const t = (i + .5) / flags, x = t * W, y = 6 + 128 * t * (1 - t);
    return `<path d="M${x - 27} ${y - 2}H${x + 27}L${x} ${y + 46}z" fill="${["#ff6f59", "#fff", "#8fdbe8", "#ff8fa3"][i % 4]}"/>`;
  }).join("")}</svg>`;

const cup = x => `<path d="M${x - 15} 184h30l-4 28h-22z" fill="#fff"/><path d="M${x + 14} 189q13 1 9 10t-12 6" fill="none" stroke="#fff" stroke-width="4"/><path d="M${x - 12} 188h24l-1 6h-22z" fill="#c17f43"/><path d="M${x} 178q-6 -7 0 -13t0 -13" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`;
const scenes = {
  shoulders: `<rect width="320" height="270" fill="#8fdbe8"/><circle cx="268" cy="54" r="28" fill="#ffcf3f"/><path d="M22 84a16 16 0 0 1 30-9 20 20 0 0 1 36 7 12 12 0 0 1 0 22H28a11 11 0 0 1-6-20z" fill="#fff"/><path d="M0 218Q90 176 190 212T320 200V270H0z" fill="#ff8fa3"/><path d="M0 244Q160 214 320 240V270H0z" fill="#ff6f59"/>${bear({ x: 160, y: 254, s: .54, papa: 1 })}${bear({ x: 160, y: 118, s: .34, wave: 1 })}`,
  chai: `<rect width="320" height="270" fill="#ffcf3f"/><rect x="112" y="22" width="96" height="84" rx="8" fill="#fff"/><path d="M120 30h36v32h-36zM164 30h36v32h-36zM120 70h36v28h-36zM164 70h36v28h-36z" fill="#8fdbe8"/>${bear({ x: 92, y: 252, s: .6, papa: 1 })}${bear({ x: 236, y: 246, s: .46 })}<rect y="212" width="320" height="58" fill="#c93d29"/><rect y="212" width="320" height="10" fill="#ff6f59"/>${cup(148)}${cup(186)}`,
  stars: `<rect width="320" height="270" fill="#2f3b7c"/><circle cx="252" cy="58" r="30" fill="#ffec9f"/><circle cx="240" cy="50" r="26" fill="#2f3b7c"/><g fill="#fff">${[[36,40,3],[78,86,2],[120,30,3],[168,64,2],[196,24,2],[290,120,3],[24,130,2],[286,20,2],[60,18,2],[212,104,3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g><path d="M0 226Q160 176 320 226V270H0z" fill="#5a62b0"/>${bear({ x: 126, y: 244, s: .54, papa: 1, asleep: 1 })}${bear({ x: 210, y: 244, s: .4, asleep: 1 })}`
};
$("scenes").innerHTML = CONFIG.story.map(s => `<figure>${s.photo
  ? `<img src="${esc(s.photo)}" alt="">`
  : `<svg viewBox="0 0 320 270" aria-hidden="true">${scenes[s.scene] || scenes.stars}</svg>`}<figcaption>${esc(s.text)}</figcaption></figure>`).join("");

// ---------- confetti ----------
const cv = $("confetti"), cx = cv.getContext("2d");
let bits = [], running = false;
function confetti(x = innerWidth / 2, y = innerHeight * .45, n = 140) {
  if (calm.matches) return;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, v = 3 + Math.random() * 11;
    bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, r: Math.random() * 6, w: 6 + Math.random() * 7, c: colours[i % colours.length], life: 170 });
  }
  if (!running) { running = true; cv.width = innerWidth; cv.height = innerHeight; requestAnimationFrame(tick); }
}
function tick() {
  cx.clearRect(0, 0, cv.width, cv.height);
  bits = bits.filter(b => b.life-- > 0 && b.y < cv.height + 20);
  for (const b of bits) {
    b.vx *= .98; b.vy = b.vy * .98 + .2; b.x += b.vx; b.y += b.vy; b.r += .12;
    cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.fillStyle = b.c;
    cx.fillRect(-b.w / 2, -b.w / 4, b.w, b.w / 2 * Math.abs(Math.cos(b.r)) + 1); cx.restore();
  }
  running = bits.length > 0;
  if (running) requestAnimationFrame(tick);
}
$("again").onclick = () => confetti();

// ---------- candles ----------
const flames = [...document.querySelectorAll(".flame")];
function candles() {
  const lit = flames.filter(f => !f.classList.contains("out")).length;
  $("blow").textContent = lit ? "Blow out the candles" : "Light them again";
  $("wish").textContent = lit === flames.length ? "Make a wish, then tap the candles."
    : lit ? `${lit} more to go!` : "Yay! May your wish come true.";
  if (!lit) confetti();
}
flames.forEach(f => f.onclick = () => { if (!f.classList.contains("out")) { f.classList.add("out"); candles(); } });
$("blow").onclick = () => {
  const out = flames.some(f => !f.classList.contains("out"));
  flames.forEach(f => f.classList.toggle("out", out));
  candles();
};

// ---------- birthday tune ----------
let audio, ending;
const tune = [[392,.75],[392,.25],[440,1],[392,1],[523.25,1],[493.88,2],[392,.75],[392,.25],[440,1],[392,1],[587.33,1],[523.25,2],
  [392,.75],[392,.25],[783.99,1],[659.25,1],[523.25,1],[493.88,1],[440,2],[698.46,.75],[698.46,.25],[659.25,1],[523.25,1],[587.33,1],[523.25,2]];
function stop() {
  clearTimeout(ending); audio?.close(); audio = null;
  $("tune").textContent = "Play the birthday tune"; $("tune").setAttribute("aria-pressed", "false");
}
$("tune").onclick = () => {
  if (audio) return stop();
  try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  audio.resume?.().catch(() => {});
  let t = audio.currentTime + .1;
  for (const [hz, beats] of tune) {
    const len = beats * .5;
    for (const [mult, vol] of [[1, .22], [2, .07]]) {   // music-box sound
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = "triangle"; o.frequency.value = hz * mult;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + len + .25);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len + .3);
    }
    t += len;
  }
  $("tune").textContent = "Stop the tune"; $("tune").setAttribute("aria-pressed", "true");
  ending = setTimeout(stop, (t - audio.currentTime + .5) * 1000);
};

// ---------- balloons ----------
const skins = [["#ff6f59", "#e2523c"], ["#ffcf3f", "#eeb51c"], ["#ff8fa3", "#ee6f87"]];
$("pop").innerHTML = CONFIG.balloons.map((_, i) => {
  const [a, b] = skins[i % 3];
  return `<button class="bal" data-i="${i}" aria-label="Pop balloon ${i + 1}"><svg viewBox="0 0 120 210" aria-hidden="true"><path d="M60 138q-14 24 0 40t-4 32" fill="none" stroke="${ink}" stroke-width="2.5"/><path d="M60 128l-10 14h20z" fill="${b}"/><path d="M60 4C94 4 112 32 112 62C112 98 82 132 60 132S8 98 8 62C8 32 26 4 60 4z" fill="${a}"/><path d="M84 11C104 22 112 42 112 62C112 98 82 132 60 132C92 104 104 58 84 11z" fill="${b}"/><ellipse cx="36" cy="42" rx="9" ry="17" fill="#fff" opacity=".7" transform="rotate(24 36 42)"/></svg></button>`;
}).join("");
function count() {
  const n = document.querySelectorAll(".bal").length;
  $("left").textContent = n ? `${n} balloon${n > 1 ? "s" : ""} left to pop` : "That's all of them, and I could think of many more.";
}
count();
$("pop").onclick = e => {
  const b = e.target.closest(".bal"); if (!b) return;
  const r = b.getBoundingClientRect(), d = document.createElement("div");
  d.className = "note"; d.tabIndex = -1; d.textContent = CONFIG.balloons[b.dataset.i];
  b.replaceWith(d); d.focus({ preventScroll: true });
  confetti(r.left + r.width / 2, r.top + r.height / 3, 36); count();
};

// ---------- coupons (remembered in this browser) ----------
let used = [];
try { used = JSON.parse(localStorage.getItem("papa-coupons")) || []; } catch {}
$("tickets").innerHTML = CONFIG.coupons.map((c, i) => `<button class="tick" data-i="${i}"><span><b>${esc(c.title)}</b>${esc(c.note)}</span><i></i></button>`).join("");
const paint = b => {
  const on = used.includes(+b.dataset.i);
  b.setAttribute("aria-pressed", on); b.querySelector("i").textContent = on ? "Used!" : "Use it";
};
document.querySelectorAll(".tick").forEach(b => {
  paint(b);
  b.onclick = () => {
    const i = +b.dataset.i;
    used = used.includes(i) ? used.filter(x => x !== i) : [...used, i];
    try { localStorage.setItem("papa-coupons", JSON.stringify(used)); } catch {}
    paint(b);
  };
});
}
