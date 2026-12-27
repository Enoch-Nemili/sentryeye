const ROWS = [{"v":"T1","y":1,"ns":2,"ms":3,"fl":0.429,"iso":0,"dec":39.41,"fr":809,"fs":228},{"v":"T10","y":1,"ns":9,"ms":3,"fl":0.185,"iso":0,"dec":82.78,"fr":551,"fs":165},{"v":"T11","y":1,"ns":1,"ms":1,"fl":0.0,"iso":0,"dec":82.35,"fr":549,"fs":295},{"v":"T12","y":1,"ns":18,"ms":4,"fl":0.333,"iso":0,"dec":108.47,"fr":549,"fs":73},{"v":"T13","y":1,"ns":0,"ms":0,"fl":0.0,"iso":0,"dec":189.13,"fr":489,"fs":-1},{"v":"T14","y":1,"ns":14,"ms":8,"fl":0.182,"iso":0,"dec":52.78,"fr":549,"fs":24},{"v":"T15","y":1,"ns":4,"ms":3,"fl":0.667,"iso":1,"dec":140.05,"fr":499,"fs":39},{"v":"T16","y":1,"ns":3,"ms":2,"fl":0.0,"iso":0,"dec":79.32,"fr":251,"fs":83},{"v":"T2","y":1,"ns":0,"ms":2,"fl":0.0,"iso":0,"dec":73.51,"fr":499,"fs":-1},{"v":"T3","y":1,"ns":3,"ms":3,"fl":0.5,"iso":1,"dec":140.39,"fr":599,"fs":39},{"v":"T4","y":1,"ns":2,"ms":2,"fl":0.0,"iso":0,"dec":11.55,"fr":298,"fs":125},{"v":"T5","y":1,"ns":0,"ms":1,"fl":0.0,"iso":0,"dec":28.94,"fr":207,"fs":-1},{"v":"T6","y":1,"ns":1,"ms":1,"fl":0.333,"iso":0,"dec":59.76,"fr":249,"fs":101},{"v":"T7","y":1,"ns":8,"ms":8,"fl":0.167,"iso":0,"dec":54.23,"fr":276,"fs":31},{"v":"T8","y":1,"ns":4,"ms":7,"fl":0.5,"iso":1,"dec":33.97,"fr":784,"fs":315},{"v":"T9","y":1,"ns":4,"ms":5,"fl":0.4,"iso":0,"dec":36.07,"fr":499,"fs":137},{"v":"F1","y":0,"ns":0,"ms":0,"fl":0.0,"iso":0,"dec":126.22,"fr":1314,"fs":-1},{"v":"F10","y":0,"ns":0,"ms":0,"fl":0.0,"iso":0,"dec":36.34,"fr":249,"fs":-1},{"v":"F11","y":0,"ns":0,"ms":0,"fl":0.0,"iso":0,"dec":11.05,"fr":275,"fs":-1},{"v":"F12","y":0,"ns":0,"ms":1,"fl":0.0,"iso":0,"dec":24.93,"fr":599,"fs":-1},{"v":"F13","y":0,"ns":2,"ms":1,"fl":0.316,"iso":0,"dec":323.89,"fr":549,"fs":123},{"v":"F14","y":0,"ns":0,"ms":0,"fl":0.0,"iso":0,"dec":81.51,"fr":899,"fs":-1},{"v":"F15","y":0,"ns":1,"ms":1,"fl":0.5,"iso":1,"dec":166.56,"fr":494,"fs":87},{"v":"F16","y":0,"ns":3,"ms":2,"fl":0.095,"iso":0,"dec":71.38,"fr":299,"fs":232},{"v":"F2","y":0,"ns":0,"ms":1,"fl":0.0,"iso":0,"dec":23.79,"fr":744,"fs":-1},{"v":"F3","y":0,"ns":2,"ms":6,"fl":0.143,"iso":0,"dec":96.54,"fr":249,"fs":96},{"v":"F4","y":0,"ns":0,"ms":3,"fl":0.0,"iso":0,"dec":178.76,"fr":299,"fs":-1},{"v":"F5","y":0,"ns":0,"ms":1,"fl":0.0,"iso":0,"dec":68.87,"fr":549,"fs":-1},{"v":"F6","y":0,"ns":2,"ms":1,"fl":0.222,"iso":0,"dec":31.59,"fr":699,"fs":633},{"v":"F7","y":0,"ns":0,"ms":0,"fl":0.0,"iso":0,"dec":153.11,"fr":499,"fs":-1},{"v":"F8","y":0,"ns":0,"ms":1,"fl":0.0,"iso":0,"dec":309.63,"fr":494,"fs":-1},{"v":"F9","y":0,"ns":0,"ms":1,"fl":0.0,"iso":0,"dec":0.32,"fr":527,"fs":-1}];
const TOTAL = 809, ESC = 228;
const RAW = [80, 161, 242, 323, 404, 485, 566, 647, 728].map(n => ({ n, src: `img/f${String(n).padStart(5, '0')}.jpg` }));
RAW.splice(2, 0, { n: 228, src: 'img/frame00228.jpg', esc: true });
const SIG = [444, 566, 687, 784].map(n => ({ n, src: `img/s${String(n).padStart(5, '0')}.jpg` }));
const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
[...RAW, ...SIG].forEach(f => { const i = new Image(); i.src = f.src; });

// thumbs
RAW.forEach(f => {
  const b = document.createElement('button'); b.dataset.n = f.n; b.title = `Frame ${f.n}`;
  b.innerHTML = `<img src="${f.src}" alt="Frame ${f.n}" loading="lazy">`;
  b.onclick = () => setFrame(f.n);
  $('thumbs').appendChild(b);
});

let showing = '', front = 'A';
function swap(src) {
  if (src === showing) return; showing = src;
  const a = $('frame' + front), b = $('frame' + (front === 'A' ? 'B' : 'A'));
  b.src = src; b.onload = () => { b.style.opacity = 1; a.style.opacity = 0; front = front === 'A' ? 'B' : 'A'; };
  if (b.complete && b.naturalWidth) b.onload();
}
function nearest(list, n) { return list.reduce((a, f) => Math.abs(f.n - n) < Math.abs(a.n - n) ? f : a); }

function setFrame(n) {
  n = Math.max(0, Math.min(TOTAL, Math.round(n)));
  $('scrub').value = n;
  const useSig = $('overlay').checked && n >= 420;
  const f = useSig ? nearest(SIG, n) : (Math.abs(n - ESC) <= 6 ? RAW.find(r => r.esc) : nearest(RAW.filter(r => !r.esc), n));
  swap(f.src);
  document.querySelectorAll('#thumbs button').forEach(b => b.classList.toggle('on', +b.dataset.n === f.n && !useSig));
  $('hudFrame').textContent = `FRAME ${String(n).padStart(4, '0')} / 0809`;
  $('hudMode').textContent = useSig ? 'tracking overlay · IDs + confidence' : 'YOLOv11 + ByteTrack · every frame';
  const pct = (100 * n / TOTAL) + '%';
  $('fillA').style.width = pct; $('fillB').style.width = pct;
  const fired = n >= ESC;
  $('alarm').classList.toggle('on', Math.abs(n - ESC) <= 6);
  $('vlmMk').style.opacity = fired ? 1 : 0.25;
  $('s3').className = 'stage' + (Math.abs(n - ESC) <= 6 ? ' fire' : '');
  $('s3st').textContent = Math.abs(n - ESC) <= 6 ? 'VERIFYING' : fired ? 'IDLE · 1 CALL' : 'IDLE';
  $('s2st').textContent = Math.abs(n - ESC) <= 6 ? 'STALL → ESCALATE' : 'WATCHING';
  $('mFrames').textContent = (n + (n ? 1 : 0)).toLocaleString();
  $('mCalls').textContent = fired ? 1 : 0;
  $('naiveN').textContent = (n + (n ? 1 : 0)).toLocaleString(); $('cascN').textContent = fired ? 1 : 0;
  $('naiveB').style.width = pct; $('cascB').style.width = fired ? Math.max(0.6, 100 / TOTAL) + '%' : '0';
  $('report').classList.toggle('hot', fired);
  $('report').innerHTML = fired
    ? `<span class="c">// IncidentReport</span><br>{<br>&nbsp; <span class="k">"incident_type"</span>: <span class="s">"collision"</span>,<br>&nbsp; <span class="k">"severity"</span>: <span class="s">"high"</span>,<br>&nbsp; <span class="k">"lane_blocked"</span>: <span class="v">true</span>,<br>&nbsp; <span class="k">"confidence"</span>: <span class="v">0.98</span><br>}`
    : '<span class="c">// waiting for an escalation…</span>';
  $('repNote').textContent = fired
    ? 'Fields from the verifier result the project reports on a real crash frame. The full contract also carries vehicles_involved, description and recommended_action.'
    : 'The report is a typed Pydantic contract, not free text.';
}

let playing = null;
function play() {
  if (playing) { cancelAnimationFrame(playing); playing = null; $('play').textContent = '▶ Play'; return; }
  let n = +$('scrub').value; if (n >= TOTAL) n = 0;
  $('play').textContent = '❚❚ Pause';
  let last = performance.now(), hold = 0;
  const step = t => {
    const dt = t - last; last = t;
    if (hold > 0) { hold -= dt; } else {
      const prev = n; n += dt * (reduce ? 1 : 0.16) * 1.5;
      if (prev < ESC && n >= ESC) { n = ESC; hold = 1800; }
    }
    setFrame(n);
    if (n >= TOTAL) { playing = null; $('play').textContent = '▶ Replay'; return; }
    playing = requestAnimationFrame(step);
  };
  playing = requestAnimationFrame(step);
}
$('play').onclick = play;
$('jump').onclick = () => { if (playing) play(); setFrame(ESC); };
$('scrub').oninput = e => { if (playing) play(); setFrame(+e.target.value); };
$('overlay').onchange = () => setFrame(+$('scrub').value);
setFrame(0);

// ---- gate lab
const A = ROWS.filter(r => r.y === 1), N = ROWS.filter(r => r.y === 0);
function rule(r) {
  const ns = +$('ns').value, useFl = $('useFl').checked, fl = +$('fl').value, useDec = $('useDec').checked, dec = +$('dec').value;
  let stall = ns === 0 ? true : r.ns >= ns;
  if (useFl) stall = stall && r.ns > 0 && r.fl >= fl;
  return stall || (useDec && r.dec >= dec);
}
function cell(r, flagged) {
  const d = document.createElement('div');
  d.className = 'vid ' + (r.y ? (flagged ? 'tp' : 'fn') : (flagged ? 'fp' : 'tn'));
  d.textContent = r.v;
  d.title = `${r.v}: ${r.ns} stalled · flow at stall ${r.fl} · sharpest drop ${r.dec} px/frame`;
  return d;
}
function lab() {
  $('nsv').textContent = $('ns').value === '0' ? 'any' : $('ns').value;
  $('flv').textContent = (+$('fl').value).toFixed(2); $('decv').textContent = $('dec').value;
  $('flWrap').querySelectorAll('.row, input[type=range]').forEach(e => e.classList.toggle('off', !$('useFl').checked));
  $('decWrap').querySelectorAll('.row, input[type=range]').forEach(e => e.classList.toggle('off', !$('useDec').checked));
  const ga = $('gridA'), gn = $('gridN'); ga.replaceChildren(); gn.replaceChildren();
  let tp = 0, fp = 0;
  A.sort((a, b) => +a.v.slice(1) - +b.v.slice(1)).forEach(r => { const f = rule(r); tp += f; ga.appendChild(cell(r, f)); });
  N.sort((a, b) => +a.v.slice(1) - +b.v.slice(1)).forEach(r => { const f = rule(r); fp += f; gn.appendChild(cell(r, f)); });
  $('rec').textContent = Math.round(100 * tp / A.length) + '%'; $('fa').textContent = Math.round(100 * fp / N.length) + '%';
  $('tpN').textContent = `${tp} / ${A.length} caught`; $('fpN').textContent = `${fp} / ${N.length} flagged`;
  drawScatter();
}
function drawScatter() {
  const W = 520, H = 220, L = 58, R = 12, T = 12, B = 34;
  const x = v => L + Math.min(v, 18) / 18 * (W - L - R), y = v => T + (1 - v / 0.7) * (H - T - B);
  let s = `<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="var(--line2)"/><line x1="${L}" x2="${L}" y1="${T}" y2="${H - B}" stroke="var(--line2)"/>`;
  [0, 3, 6, 9, 12, 15, 18].forEach(v => s += `<text x="${x(v)}" y="${H - B + 14}" text-anchor="middle">${v}</text>`);
  [0, 0.35, 0.7].forEach(v => s += `<text x="${L - 6}" y="${y(v) + 3}" text-anchor="end">${v}</text>`);
  s += `<text x="${(L + W - R) / 2}" y="${H - 4}" text-anchor="middle">vehicles that stalled</text>`;
  s += `<text x="10" y="${(T + H - B) / 2}" text-anchor="middle" transform="rotate(-90 10 ${(T + H - B) / 2})">flowing at stall</text>`;
  const ns = +$('ns').value;
  if (ns > 0) s += `<rect x="${x(ns) - 6}" y="${T}" width="${W - R - x(ns) + 6}" height="${H - T - B}" fill="var(--amber)" fill-opacity="0.06"/><line x1="${x(ns) - 6}" x2="${x(ns) - 6}" y1="${T}" y2="${H - B}" stroke="var(--amber)" stroke-dasharray="4 4"/>`;
  if ($('useFl').checked) s += `<line x1="${L}" x2="${W - R}" y1="${y(+$('fl').value)}" y2="${y(+$('fl').value)}" stroke="var(--amber)" stroke-dasharray="4 4"/>`;
  ROWS.forEach((r, i) => {
    const j = ((i * 37) % 11 - 5) * 0.9;
    const cx = x(r.ns) + j, cy = y(r.fl) - ((i * 53) % 7 - 3) * 0.8, f = rule(r);
    s += r.y ? `<path d="M${cx} ${cy - 6} L${cx + 6} ${cy + 5} L${cx - 6} ${cy + 5} Z" fill="${f ? 'var(--green)' : 'none'}" stroke="${f ? 'var(--green)' : 'var(--red)'}" stroke-width="1.5"><title>${r.v} crash</title></path>`
      : `<circle cx="${cx}" cy="${cy}" r="5" fill="${f ? 'var(--amber)' : 'none'}" stroke="${f ? 'var(--amber)' : 'var(--muted)'}" stroke-width="1.5"><title>${r.v} normal</title></circle>`;
  });
  s += `<text x="${W - R}" y="${T + 10}" text-anchor="end">▲ crash  ● normal</text>`;
  $('sc').innerHTML = s;
}
['ns', 'fl', 'dec'].forEach(id => $(id).oninput = lab);
['useFl', 'useDec'].forEach(id => $(id).onchange = lab);
document.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
  const p = b.dataset.p;
  $('useDec').checked = false;
  if (p === 'base') { $('ns').value = 1; $('useFl').checked = false; }
  if (p === 'strict') { $('ns').value = 3; $('useFl').checked = false; }
  if (p === 'flow') { $('ns').value = 1; $('useFl').checked = true; $('fl').value = 0.3; }
  lab();
});
lab();
