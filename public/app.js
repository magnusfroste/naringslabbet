/* app.js – Näringslabbet. Kolhydrater, proteiner och fetter i mat och kropp,
   kemi åk 7–9 (Lgr22 KE.7-9.1.6). Allt ritas i kod, ingen bildfil och ingen
   talsyntes – bara förinspelade mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, ratt: false };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const typ = D.nivaer[S.niva].scen;
  if (typ === 'talrik') ritaTalrik(w, h);
  else if (typ === 'kropp') ritaKropp(w, h);
  else ritaEnergi(w, h);
}

function text(t, x, y, storlek, farg, justering) {
  ctx.fillStyle = farg || '#2C2A26';
  ctx.font = '700 ' + Math.round(storlek) + 'px system-ui, sans-serif';
  ctx.textAlign = justering || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}

/* Nivå 1: en tallrik med mat från tre grupper – bröd, ägg, smör. */
function ritaTalrik(w, h) {
  const cx = w * 0.50, cy = h * 0.56, rad = Math.min(w * 0.26, h * 0.36);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#DCD3C4'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#F6F1E7';
  ctx.beginPath(); ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2); ctx.fill();

  /* brödskiva – kolhydrater */
  ctx.save();
  ctx.translate(cx - rad * 0.38, cy - rad * 0.22);
  ctx.rotate(-0.12);
  ctx.fillStyle = '#E0B072';
  ctx.beginPath(); ctx.roundRect(-rad * 0.20, -rad * 0.22, rad * 0.40, rad * 0.44, [rad * 0.16, rad * 0.16, 6, 6]); ctx.fill();
  ctx.fillStyle = '#F3D9AE';
  ctx.beginPath(); ctx.roundRect(-rad * 0.16, -rad * 0.18, rad * 0.32, rad * 0.36, [rad * 0.12, rad * 0.12, 4, 4]); ctx.fill();
  ctx.restore();

  /* ägg – protein */
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.ellipse(cx + rad * 0.30, cy - rad * 0.20, rad * 0.22, rad * 0.17, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#E4DCCB'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#F2B33D';
  ctx.beginPath(); ctx.arc(cx + rad * 0.30, cy - rad * 0.20, rad * 0.085, 0, Math.PI * 2); ctx.fill();

  /* smörklick – fett */
  ctx.fillStyle = '#F7DE7A';
  ctx.beginPath(); ctx.roundRect(cx - rad * 0.16, cy + rad * 0.24, rad * 0.32, rad * 0.20, 5); ctx.fill();
  ctx.fillStyle = '#EBC94E';
  ctx.beginPath(); ctx.roundRect(cx - rad * 0.16, cy + rad * 0.38, rad * 0.32, rad * 0.06, 3); ctx.fill();

  /* tre etiketter runt tallriken */
  const et = [['kolhydrater', cx - rad * 0.78, cy + rad * 0.02],
              ['protein', cx + rad * 0.80, cy + rad * 0.02],
              ['fett', cx, cy + rad * 1.06]];
  et.forEach(function (e) { text(e[0], e[1], e[2], Math.min(w * 0.021, 17), '#5C5346'); });
  text('Var finns näringsämnena?', w / 2, h * 0.10, Math.min(w * 0.030, 23), '#2C2A26');
}

/* Nivå 2: kroppen – muskler av protein, bränsle till hjärnan, fettlager. */
function ritaKropp(w, h) {
  const cx = w * 0.34, top = h * 0.16, hh = Math.min(h * 0.64, 310);
  /* kropp */
  ctx.fillStyle = '#F3D9C6';
  ctx.beginPath(); ctx.arc(cx, top + hh * 0.10, hh * 0.10, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx - hh * 0.15, top + hh * 0.22);
  ctx.quadraticCurveTo(cx - hh * 0.24, top + hh * 0.55, cx - hh * 0.17, top + hh * 0.94);
  ctx.lineTo(cx + hh * 0.17, top + hh * 0.94);
  ctx.quadraticCurveTo(cx + hh * 0.24, top + hh * 0.55, cx + hh * 0.15, top + hh * 0.22);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#D8B49B'; ctx.lineWidth = 2; ctx.stroke();
  /* muskler i armen och benet – protein */
  ctx.fillStyle = '#D98B7E';
  [[-1, 0.42, 0.055], [-1, 0.66, 0.05], [1, 0.42, 0.055], [1, 0.66, 0.05]].forEach(function (m) {
    ctx.beginPath();
    ctx.ellipse(cx + m[0] * hh * 0.15, top + hh * m[1], hh * 0.038, hh * m[2], 0, 0, Math.PI * 2);
    ctx.fill();
  });
  /* fettlager runt midjan */
  ctx.fillStyle = 'rgba(240,196,90,.75)';
  ctx.beginPath();
  ctx.ellipse(cx, top + hh * 0.56, hh * 0.20, hh * 0.055, 0, 0, Math.PI * 2);
  ctx.fill();
  /* hjärnan – kolhydrater som bränsle */
  ctx.fillStyle = '#E7A9B8';
  ctx.beginPath(); ctx.arc(cx, top + hh * 0.075, hh * 0.045, 0, Math.PI * 2); ctx.fill();
  text('hjärnan får socker', cx + hh * 0.30, top + hh * 0.07, Math.min(w * 0.019, 15), '#7A4A55');
  text('muskler', cx + hh * 0.34, top + hh * 0.46, Math.min(w * 0.019, 15), '#8C4A40');
  text('fettlager', cx + hh * 0.36, top + hh * 0.60, Math.min(w * 0.019, 15), '#8A6A20');

  /* höger: tre små rutor med vad näringsämnet gör */
  const bx = w * 0.74, bw2 = Math.min(w * 0.20, 180), bh2 = Math.min(h * 0.16, 76);
  const rader = [['kolhydrater ger energi'], ['protein bygger celler'], ['fett lagrar energi']];
  rader.forEach(function (r, k) {
    const y = h * 0.30 + k * (bh2 + 14);
    ctx.fillStyle = 'rgba(255,255,255,.72)';
    ctx.beginPath(); ctx.roundRect(bx - bw2 / 2, y, bw2, bh2, 12); ctx.fill();
    ctx.strokeStyle = '#E2D8C8'; ctx.lineWidth = 2; ctx.stroke();
    text(r[1], bx, y + bh2 * 0.55, Math.min(w * 0.018, 15), '#3B3227');
  });
  text('Vad gör näringsämnena?', w / 2, h * 0.075, Math.min(w * 0.028, 22), '#2C2A26');
}

/* Nivå 3: energistäplar – kolhydrat 17, protein 17, fett 37 kJ per gram. */
function ritaEnergi(w, h) {
  const bas = h * 0.76, maxH = h * 0.44, bx0 = w * 0.20, bw = Math.min(w * 0.13, 110), gap = Math.min(w * 0.055, 46);
  const data = [['kolhydrat', 17, '#E0B072'], ['protein', 17, '#D98B7E'], ['fett', 37, '#F0C45A']];
  data.forEach(function (d, k) {
    const x = bx0 + k * (bw + gap), hh2 = (d[1] / 37) * maxH;
    ctx.fillStyle = d[2];
    ctx.beginPath(); ctx.roundRect(x, bas - hh2, bw, hh2, [8, 8, 0, 0]); ctx.fill();
    text(String(d[1]), x + bw / 2, bas - hh2 - 16, Math.min(w * 0.020, 17), '#3B3227');
    text(d[0], x + bw / 2, bas + 22, Math.min(w * 0.019, 16), '#3B3227');
  });
  ctx.strokeStyle = '#8C7B63'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(bx0 - 16, bas); ctx.lineTo(bx0 + 3 * (bw + gap), bas); ctx.stroke();
  text('kilojoule per gram', bx0 + (3 * (bw + gap)) / 2 - 8, bas + 52, Math.min(w * 0.019, 16), '#6B6558');

  /* höger: en tallrik modell – grönsaker, protein, kolhydrater */
  const px = w * 0.80, py = h * 0.44, pr = Math.min(w * 0.11, 88);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#DCD3C4'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#7FB069';
  ctx.beginPath(); ctx.arc(px - pr * 0.34, py + pr * 0.22, pr * 0.40, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#D98B7E';
  ctx.beginPath(); ctx.arc(px + pr * 0.34, py + pr * 0.20, pr * 0.34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#E0B072';
  ctx.beginPath(); ctx.arc(px, py - pr * 0.36, pr * 0.32, 0, Math.PI * 2); ctx.fill();
  text('tallriksmodellen', px, py + pr + 24, Math.min(w * 0.019, 16), '#3B3227');
  text('Jämför näringsämnena', w / 2, h * 0.075, Math.min(w * 0.028, 22), '#2C2A26');
}

/* ---------- spel ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.ratt = false;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#nastarad').hidden = true;
  $('#svarText').className = '';
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = '';
  const rad = $('#svar');
  rad.innerHTML = '';
  u.svar.forEach(function (text, k) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svar';
    b.dataset.k = String(k);
    b.textContent = text;
    b.addEventListener('click', function () { tryck(k, b); });
    rad.appendChild(b);
  });
  visaPrickar();
  layout();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryck(k, b) {
  if (S.klar) return;
  const u = uppgift();
  if (k === u.ratt) {
    S.klar = true; S.ratt = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    b.classList.add('ratt');
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(u.bra);
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
    visaPrickar();
    layout();
    visaNasta();
    return;
  }
  S.fel += 1;
  b.classList.add('felval');
  setTimeout(function () { b.classList.remove('felval'); }, 600);
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = true;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  Array.prototype.forEach.call(document.querySelectorAll('.svar'), function (x) { x.disabled = true; });
  const ratt = document.querySelector('.svar[data-k="' + u.ratt + '"]');
  if (ratt) ratt.classList.add('pulse');
  visaPrickar();
  layout();
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  layout();
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#nasta').addEventListener('click', function () { if (S.klar) stegaVidare(); });
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = { S: S, startaNiva: startaNiva, tryck: tryck, niva: niva, uppgift: uppgift, layout: layout };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();
