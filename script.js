{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
document.querySelectorAll("[data-papa]").forEach(e => e.textContent = CONFIG.papa);
document.querySelectorAll("[data-from]").forEach(e => e.textContent = CONFIG.from);
document.title = `Happy birthday ${CONFIG.papa}`;
$("lines").innerHTML = CONFIG.letter.map(t => `<p>${esc(t)}</p>`).join("");
$("list").innerHTML = CONFIG.reasons.map(t => `<li>${esc(t)}</li>`).join("");

// ---------- watch ----------
const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const stitches = x => `<path d="M${x[0]} -900V-60L${x[1]} 250M${x[1]} 650L${x[0]} 960V1800" stroke="#e3b48f" stroke-width="3" stroke-dasharray="13 9" fill="none"/>`;
$("watch").innerHTML = `<defs>
  <linearGradient id="hide"><stop stop-color="#5a2a17"/><stop offset=".3" stop-color="#a55c36"/><stop offset=".65" stop-color="#8c4a29"/><stop offset="1" stop-color="#421c0e"/></linearGradient>
  <linearGradient id="steel" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".3" stop-color="#b9bdc5"/><stop offset=".5" stop-color="#f3f4f6"/><stop offset=".75" stop-color="#7c8089"/><stop offset="1" stop-color="#c9ccd2"/></linearGradient>
  <linearGradient id="inner" x1="1" y1="1" x2="0" y2="0"><stop stop-color="#fff"/><stop offset=".5" stop-color="#9da1aa"/><stop offset="1" stop-color="#5f636c"/></linearGradient>
  <radialGradient id="dial" cx=".4" cy=".32" r=".8"><stop stop-color="#fff"/><stop offset=".6" stop-color="#f4eeec"/><stop offset="1" stop-color="#cfc2c0"/></radialGradient>
  <linearGradient id="gold" x2="1"><stop stop-color="#c98f66"/><stop offset=".5" stop-color="#8f5433"/><stop offset="1" stop-color="#6d3b22"/></linearGradient>
  </defs>
  <path d="M212 -80V-900H414V-80L436 300H190zM190 600H436L414 990V1800H212V990z" fill="#25050c" opacity=".45" transform="translate(26 22)"/>
  <circle cx="326" cy="474" r="232" fill="#25050c" opacity=".45"/>
  <path d="M206 -80V-900H394V-80L414 290H186zM186 610H414L394 990V1800H206V990z" fill="url(#hide)"/>${stitches([222, 203])}${stitches([378, 397])}
  <path d="M150 300L172 214H212L206 300zM394 300L388 214H428L450 300zM150 600L172 686H212L206 600zM394 600L388 686H428L450 600z" fill="url(#steel)"/>
  <rect x="520" y="424" width="42" height="52" rx="7" fill="url(#steel)"/><path d="M530 432H562M530 441H562M530 450H562M530 459H562M530 468H562" stroke="#5f636c" stroke-width="2"/>
  <circle cx="300" cy="450" r="230" fill="url(#steel)"/><circle cx="300" cy="450" r="211" fill="url(#inner)"/><circle cx="300" cy="450" r="200" fill="url(#dial)"/>
  <g transform="translate(300 450)">
    ${ring(60, i => `<path d="M0 -191V${i % 5 ? -184 : -178}" stroke="#4a2b2b" stroke-width="${i % 5 ? 1.3 : 2.4}" transform="rotate(${i * 6})"/>`)}
    ${ring(12, i => i === 3 ? "" : `<path d="M${i ? -4 : -11} -170h${i ? 8 : 8}V-134h-8z${i ? "" : "M3 -170h8V-134h-8z"}" fill="url(#gold)" transform="rotate(${i * 30})"/>`)}
    <text y="-76" text-anchor="middle" font-family="Bodoni Moda,Didot,serif" font-size="32" fill="#2a1216" id="brand"></text>
    <text y="-54" text-anchor="middle" font-family="Figtree,sans-serif" font-size="13" fill="#5c4143">One of a kind</text>
    <rect x="126" y="-17" width="40" height="34" rx="3" fill="#fff" stroke="#8f5433" stroke-width="2"/><text id="day" x="146" y="8" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="600" font-size="22" fill="#2a1216"></text>
    <g id="hh"><path d="M-7 20L-8 -70L0 -112L8 -70L7 20z" fill="#25050c" opacity=".2" transform="translate(4 5)"/><path d="M-7 20L-8 -70L0 -112L8 -70L7 20z" fill="url(#gold)"/></g>
    <g id="mm"><path d="M-5 26L-6 -120L0 -168L6 -120L5 26z" fill="#25050c" opacity=".2" transform="translate(4 5)"/><path d="M-5 26L-6 -120L0 -168L6 -120L5 26z" fill="url(#gold)"/></g>
    <g id="ss"><path d="M0 46V-178" stroke="#8a1730" stroke-width="2.6"/><circle cy="42" r="7" fill="#8a1730"/></g>
    <circle r="10" fill="url(#steel)"/><circle r="4" fill="#4a0f1d"/>
  </g>
  <path d="M130 350A198 198 0 0 1 392 275Q250 330 158 540A198 198 0 0 1 130 350z" fill="#fff" opacity=".2"/>`;
$("brand").textContent = CONFIG.papa;
const turn = (id, a) => $(id).setAttribute("transform", `rotate(${a})`);
function tick() {
  const d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s / 60;
  turn("ss", s * 6); turn("mm", m * 6); turn("hh", (d.getHours() % 12 + m / 60) * 30);
  $("day").textContent = d.getDate();
}
tick(); setInterval(tick, 1000);

// ---------- moments ----------
const tones = [["#fff", "#2a1216"], ["#b5475a", "#fff"], ["#2c070f", "#fff"]];
$("hours").innerHTML = CONFIG.moments.map((o, i) => {
  const [h, m] = o.time.split(":").map(Number), [face, ink] = tones[i % 3];
  const art = o.photo ? `<img src="${esc(o.photo)}" alt="">` : `<svg viewBox="0 0 300 300" role="img" aria-label="Watch dial showing ${esc(o.time)}"><circle cx="150" cy="150" r="148" fill="${face}"/><g transform="translate(150 150)" stroke="${ink}" fill="none">${ring(12, k => `<path d="M0 -132V${k % 3 ? -122 : -108}" stroke-width="${k % 3 ? 2 : 4}" transform="rotate(${k * 30})"/>`)}<path d="M0 16V-68" stroke-width="7" transform="rotate(${(h % 12 + m / 60) * 30})"/><path d="M0 20V-104" stroke-width="4" transform="rotate(${m * 6})"/><circle r="7" fill="${ink}"/></g></svg>`;
  return `<figure>${art}<figcaption><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p></figcaption></figure>`;
}).join("");

// ---------- promises (remembered in this browser) ----------
let used = [];
try { const v = JSON.parse(localStorage.getItem("papa-coupons")); if (Array.isArray(v)) used = v; } catch {}
$("cards").innerHTML = CONFIG.promises.map((c, i) => `<button class="card" data-i="${i}"><b>${esc(c.title)}</b>${esc(c.note)}<i></i></button>`).join("");
document.querySelectorAll(".card").forEach(b => {
  const i = +b.dataset.i;
  const paint = () => {
    b.setAttribute("aria-pressed", used.includes(i));
    b.querySelector("i").textContent = used.includes(i) ? "Chosen. Just tell me when." : "Choose this";
  };
  paint();
  b.onclick = () => {
    used = used.includes(i) ? used.filter(x => x !== i) : [...used, i];
    try { localStorage.setItem("papa-coupons", JSON.stringify(used)); } catch {}
    paint();
  };
});

// ---------- candle ----------
$("blow").onclick = () => {
  const out = $("wish").classList.toggle("out");
  $("said").textContent = out ? "May it come true" : "Make a wish";
  $("hint").textContent = out ? `Happy birthday, ${CONFIG.papa}. Here is to many more.` : "Take your time, then blow out the candle.";
  $("blow").textContent = out ? "Light it again" : "Blow out the candle";
};

// ---------- music: Happy Birthday, slow and soft ----------
let audio, ending;
const G = 196, A = 220, B = 246.94, C = 261.63, D = 293.66, E = 329.63, F = 349.23, G2 = 392;
const tune = [[G,.75],[G,.25],[A,1],[G,1],[C,1],[B,2],[G,.75],[G,.25],[A,1],[G,1],[D,1],[C,2],
  [G,.75],[G,.25],[G2,1],[E,1],[C,1],[B,1],[A,2],[F,.75],[F,.25],[E,1],[C,1],[D,1],[C,3]];
function stop() {
  clearTimeout(ending); audio?.close(); audio = null;
  $("tune").textContent = "Play the music"; $("tune").setAttribute("aria-pressed", "false");
}
$("tune").onclick = () => {
  if (audio) return stop();
  try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  audio.resume?.().catch(() => {});
  let t = audio.currentTime + .1;
  for (const [hz, beats] of tune) {
    for (const [mult, vol, len] of [[2, .2, 2.4], [4, .05, 1.2], [6, .015, .6], [1, .06, 2.4]]) {
      const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = hz * mult;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len + .05);
    }
    t += beats * .68;
  }
  $("tune").textContent = "Stop the music"; $("tune").setAttribute("aria-pressed", "true");
  ending = setTimeout(stop, (t - audio.currentTime + 1) * 1000);
};
}
