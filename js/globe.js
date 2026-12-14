(function(){
"use strict";
var cv = document.getElementById('scene');
if (!cv) return;
var ctx = cv.getContext('2d');
var chip = document.getElementById('pinChip');
var DPR = Math.min(window.devicePixelRatio || 1, 2);
var W = 0, H = 0, CX = 0, CY = 0, R = 0;
function resize(){
  var stage = cv.parentNode;
  W = stage ? stage.clientWidth : window.innerWidth;
  H = stage ? stage.clientHeight : window.innerHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  cv.style.width = W + 'px'; cv.style.height = H + 'px';
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  CX = W / 2;
  if (W < 640){ CY = H / 2; R = Math.min(W, H) * 0.44; }
  else { CY = H / 2; R = Math.min(W, H) * 0.44; }
}
resize(); window.addEventListener('resize', resize);

function mulberry(seed){ return function(){ seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function clamp01(v){ return v < 0 ? 0 : (v > 1 ? 1 : v); }

/* fixed sun direction in view space: upper left, toward viewer */
var SUN = { x: -0.48, y: -0.38, z: 0.79 };
function sunShade(nx, ny, nz){ return clamp01(((nx * SUN.x + ny * SUN.y + nz * SUN.z) + 0.28) / 0.56); }

var stars = [];
(function(){ var rnd = mulberry(1234);
  for (var i = 0; i < 340; i++) stars.push({ x: rnd() * 3000, y: rnd() * 1800, r: rnd() * 1.3 + 0.3, ph: rnd() * 7, sp: 0.5 + rnd() * 1.6 });
})();

var CAPS = [];
(function(){ var rnd = mulberry(42);
  for (var i = 0; i < 30; i++){ var u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, rr = Math.sqrt(1 - u * u);
    CAPS.push({ x: rr * Math.cos(a), y: u, z: rr * Math.sin(a), r: 0.3 + rnd() * 0.32 }); } })();
function land(x, y, z){ var v = 0; for (var i = 0; i < CAPS.length; i++){ var c = CAPS[i]; var d = Math.acos(Math.max(-1, Math.min(1, x * c.x + y * c.y + z * c.z))); v += Math.max(0, 1 - d / c.r); } return v > 0.5; }

var dots = [];
(function(){ var N = 5200, ga = Math.PI * (3 - Math.sqrt(5));
  for (var i = 0; i < N; i++){ var y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(1 - y * y), th = ga * i;
    var x = Math.cos(th) * rad, z = Math.sin(th) * rad;
    if (land(x, y, z)) dots.push({ x: x, y: y, z: z, distF: 0 }); } })();

var PROJECTS = ['CONTEXTGRAPH','AGENTLABS','LUMEN','URBANOVA','HUMANOVA','VITALIQ','AGENTNOVA','REZONANT','AGENTGRAPH','BLACKSITE','COINFIN','TERROVA','BLACKTOKEN','ECHO VAULT','WOOZCODE','PRESSCHAIN'];
/* Binance Agent ID Hackathon Week 2 Top 20, injected as moving globe pins.
   Contextgraph (rank 19) is already featured pin 0, highlighted gold. */
var HACKATHON = ['Agentic Coin','JAGER AGENT','Kuji Crypto','Forecast League','sidecoo','DragonMarket','All in Crypto','Gang.fun','Agent Wilds','AUGENT','SYMPHONY','PEARL Auto-Miner','AgentBadge','DeepShard','AgentQuest','Relay','AgentGate','FAGENT','Contextgraph','LORDHOLD'];
var PIN_DEFS = PROJECTS.map(function(n, i){ return { name: n, hack: i === 0, rank: i === 0 ? 19 : 0, featured: i === 0, group: i % 4 }; });
HACKATHON.forEach(function(n, i){ if (i === 18) return; PIN_DEFS.push({ name: n.toUpperCase(), hack: true, rank: i + 1, featured: false, group: (i + 1) % 4 }); });
var pins = [];
(function(){ var rnd = mulberry(7); var guard = 0;
  while (pins.length < PIN_DEFS.length && guard++ < 40000){
    var u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, rr = Math.sqrt(1 - u * u);
    var x = rr * Math.cos(a), y = u, z = rr * Math.sin(a);
    if (!land(x, y, z)) continue;
    var def = PIN_DEFS[pins.length];
    var minD = def.hack && !def.featured ? 0.035 : 0.09;
    var clash = false;
    for (var j = 0; j < pins.length; j++){ var p = pins[j]; if ((p.x - x) * (p.x - x) + (p.y - y) * (p.y - y) + (p.z - z) * (p.z - z) < minD) clash = true; }
    if (clash) continue;
    pins.push({ x: x, y: y, z: z, name: def.name, hack: def.hack, rank: def.rank, group: def.group, phase: rnd() * Math.PI * 2, featured: def.featured, sx: 0, sy: 0, sz: -1 });
  } })();

/* sonar geometry: angular distance of each dot from featured pin, plus a basis for a sweep ring */
var F0 = pins.length ? { x: pins[0].x, y: pins[0].y, z: pins[0].z } : { x: 0, y: 0, z: 1 };
(function(){
  for (var i = 0; i < dots.length; i++){ var d = dots[i];
    d.distF = Math.acos(Math.max(-1, Math.min(1, d.x * F0.x + d.y * F0.y + d.z * F0.z))); }
})();
var sonarU = (function(){
  var ux = -F0.z, uy = 0, uz = F0.x, len = Math.hypot(ux, uy, uz);
  if (len < 0.01) return { x: 1, y: 0, z: 0 };
  return { x: ux / len, y: uy / len, z: uz / len };
})();
var sonarV = { x: F0.y * sonarU.z - F0.z * sonarU.y, y: F0.z * sonarU.x - F0.x * sonarU.z, z: F0.x * sonarU.y - F0.y * sonarU.x };

var agents = [];
(function(){ var rnd = mulberry(99);
  for (var i = 0; i < 170; i++){ var u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, rr = Math.sqrt(1 - u * u);
    agents.push({ x: rr * Math.cos(a), y: u, z: rr * Math.sin(a), drift: (rnd() - 0.5) * 0.0022, ph: rnd() * Math.PI * 2, trail: [] }); } })();

var ORBITS = [
  { tiltX: 1.15, tiltZ: 0.35, rad: 1.32, speed: 0.00045, n: 3, col: '240,185,11' },
  { tiltX: 0.72, tiltZ: -0.5, rad: 1.45, speed: -0.00032, n: 2, col: '240,185,11' },
  { tiltX: 1.9, tiltZ: 0.9, rad: 1.24, speed: 0.0006, n: 2, col: '182,255,46' }
];
function orbitPoint(o, ang){
  var x = Math.cos(ang) * o.rad, y = 0, z = Math.sin(ang) * o.rad;
  var y1 = y * Math.cos(o.tiltX) - z * Math.sin(o.tiltX), z1 = y * Math.sin(o.tiltX) + z * Math.cos(o.tiltX);
  var x2 = x * Math.cos(o.tiltZ) - y1 * Math.sin(o.tiltZ), y2 = x * Math.sin(o.tiltZ) + y1 * Math.cos(o.tiltZ);
  return { x: x2, y: y2, z: z1 };
}

var arcs = [], arcTimer = 0, trails = [];
function spawnArc(){
  var ai = (Math.random() * agents.length) | 0;
  var p = Math.random() < 0.3 ? pins[0] : pins[(Math.random() * pins.length) | 0];
  var kind = Math.random();
  arcs.push({ ai: ai, p: p, t: 0, dur: 2 + Math.random() * 1.2, col: kind < 0.5 ? '182,255,46' : (kind < 0.8 ? '240,185,11' : '240,185,11') });
}
var waves = [];

var comets = [], cometTimer = 0, showerTimer = 0;
function spawnComet(t, dir, ox, oy, delay){
  comets.push({ x: ox, y: oy, vx: dir * (5 + Math.random() * 4), vy: 1.6 + Math.random() * 1.4, life: 0, max: 3.2, delay: delay || 0 });
  cometTimer = t;
}
function spawnShower(t){
  var dir = Math.random() < 0.5 ? 1 : -1;
  var bx = dir > 0 ? -40 : W + 40, by = Math.random() * H * 0.28;
  var n = 3 + ((Math.random() * 3) | 0);
  for (var j = 0; j < n; j++) spawnComet(t, dir, bx + (Math.random() * 60 - 30), by + j * 15 + (Math.random() * 18 - 9), j * 0.12);
  showerTimer = t;
}

var rotY = 0.6, rotX = 0.42;
var velY = 0, velX = 0, spinCur = 0.0016, lastInteract = -10000;
var tiltY = 0, tiltX = 0, tiltTY = 0, tiltTX = 0;
var dragging = false, lastX = 0, lastY = 0, downX = 0, downY = 0, downT = 0;
var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
cv.addEventListener('pointerdown', function(e){ dragging = true; lastX = downX = e.clientX; lastY = downY = e.clientY; downT = performance.now(); lastInteract = downT; spinCur = 0; velY = 0; velX = 0; hideChip(); });
window.addEventListener('pointerup', function(e){
  var wasDrag = dragging; dragging = false;
  lastInteract = performance.now();
  if (!wasDrag) return;
  var moved = Math.hypot(e.clientX - downX, e.clientY - downY);
  if (moved < 7 && performance.now() - downT < 500) handleTap(e.clientX, e.clientY);
});
window.addEventListener('pointermove', function(e){
  if (dragging){
    var dx = e.clientX - lastX, dy = e.clientY - lastY;
    rotY += dx * 0.005; rotX += dy * 0.003;
    rotX = Math.max(-1.1, Math.min(1.1, rotX));
    velY = velY * 0.65 + (dx * 0.005) * 0.35;
    velX = velX * 0.65 + (dy * 0.003) * 0.35;
    lastX = e.clientX; lastY = e.clientY; lastInteract = performance.now();
  } else if (W >= 900){
    tiltTY = ((e.clientX / W) - 0.5) * 0.13;
    tiltTX = ((e.clientY / H) - 0.5) * 0.07;
  }
});

var selected = null;
function handleTap(px, py){
  var best = null, bestD = 34;
  for (var i = 0; i < pins.length; i++){
    var p = pins[i]; if (p.sz < 0.05) continue;
    var d = Math.hypot(p.sx - px, p.sy - py);
    if (d < bestD){ bestD = d; best = p; }
  }
  if (best){ selected = best; showChip(best); }
  else hideChip();
}
function showChip(p){
  if (!chip) return;
  document.getElementById('chipName').textContent = p.name;
  document.getElementById('chipStatus').textContent = p.featured ? 'HACKATHON TOP 20 · RANK 19 · LIVE' : (p.hack ? 'BINANCE AGENT ID HACKATHON · WEEK 2 RANK ' + p.rank : 'PINNED · LIVE ON CHAIN');
  document.getElementById('chipDetail').textContent = p.featured ? 'Stamps pay 25,000 $MAP. Golden stamps pay 250,000 $MAP.' : (p.hack ? 'Ecosystem registry pin. Listing carries no Globes seat and no endorsement claim.' : 'Pin status reads straight from chain.');
  chip.classList.add('show');
  chip.style.left = p.sx + 'px'; chip.style.top = p.sy + 'px';
}
function hideChip(){ selected = null; if (chip) chip.classList.remove('show'); }

function rot(v){
  var ry = rotY + tiltY;
  var rx = Math.max(-1.15, Math.min(1.15, rotX + tiltX));
  var cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
  var x = v.x * cy + v.z * sy, z = -v.x * sy + v.z * cy, y = v.y;
  return { x: x, y: y * cx - z * sx, z: y * sx + z * cx };
}
function proj(p, lift){
  var r = R * (lift || 1);
  return { x: CX + p.x * r, y: CY + p.y * r, z: p.z };
}
function slerp(a, b, t){
  var d = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
  var o = Math.acos(d); if (o < 0.001) return { x: a.x, y: a.y, z: a.z };
  var so = Math.sin(o), ka = Math.sin((1 - t) * o) / so, kb = Math.sin(t * o) / so;
  return { x: a.x * ka + b.x * kb, y: a.y * ka + b.y * kb, z: a.z * ka + b.z * kb };
}

var feedEl = document.getElementById('feed');
var ACTIONS = [ ['SURVEYED', 'a'], ['MINTED AT', 'g'], ['CLAIMED AT', 'c'], ['STAMPED BY', 'a'] ];
function hex(n){ var s = ''; var c = '0123456789ABCDEF'; for (var i = 0; i < n; i++) s += c[(Math.random() * 16) | 0]; return s; }
function feedPush(){
  if (!feedEl || document.hidden) return;
  var p = PROJECTS[(Math.random() * PROJECTS.length) | 0];
  var act = ACTIONS[(Math.random() * ACTIONS.length) | 0];
  var d = document.createElement('div');
  d.innerHTML = 'AGENT 0x' + hex(4) + '…' + hex(3) + ' <span class="' + act[1] + '">' + act[0] + '</span> ' + p;
  feedEl.insertBefore(d, feedEl.firstChild);
  while (feedEl.children.length > 5) feedEl.removeChild(feedEl.lastChild);
}
if (feedEl){ feedPush(); feedPush(); feedPush(); setInterval(feedPush, 1500); }

var agentN = 6414, stampN = 0;
var agentEls = document.querySelectorAll('.js-agents'), stampEls = document.querySelectorAll('.js-stamps');
function setCounts(){
  var a = agentN.toLocaleString('en-US'), s = stampN.toLocaleString('en-US');
  agentEls.forEach(function(el){ el.textContent = a; });
  stampEls.forEach(function(el){ el.textContent = s; });
}
setInterval(function(){
  if (document.hidden) return;
  if (Math.random() < 0.6){ agentN += 1; setCounts(); }
  if (Math.random() < 0.8){ stampN += ((Math.random() * 3) | 0) + 1; setCounts(); }
}, 2100);

var running = true;
document.addEventListener('visibilitychange', function(){
  running = !document.hidden;
});

var lastT = 0, lastSonar = 0, sonarT = -1;
var fpsAvg = 60, trailMax = 9, fadedIn = false;
var SPIN = reduceMotion ? 0.00035 : 0.0016;

function frame(t){
  requestAnimationFrame(frame);
  if (!running || document.hidden) return;
  var rawDt = lastT ? (t - lastT) : 16.7; lastT = t;
  var dt = Math.min(50, Math.max(1, rawDt));
  var fr = dt / 16.667;
  var dts = dt / 1000;
  if (rawDt > 0 && rawDt < 250) fpsAvg += ((1000 / rawDt) - fpsAvg) * 0.04;
  trailMax = fpsAvg > 50 ? 9 : (fpsAvg > 34 ? 6 : 4);
  if (!fadedIn){ fadedIn = true; cv.classList.add('on'); }

  var tl = 1 - Math.pow(0.955, fr);
  tiltY += (tiltTY - tiltY) * tl;
  tiltX += (tiltTX - tiltX) * tl;

  if (!dragging){
    rotY += velY * fr; rotX = Math.max(-1.1, Math.min(1.1, rotX + velX * fr));
    var vd = Math.pow(0.93, fr); velY *= vd; velX *= vd;
    if (t - lastInteract > 2600){
      spinCur += (SPIN - spinCur) * (1 - Math.pow(0.97, fr));
      rotY += spinCur * fr;
    } else spinCur *= Math.pow(0.95, fr);
  }
  ctx.clearRect(0, 0, W, H);

  var g = ctx.createRadialGradient(CX - R * 0.9, CY - R * 0.7, 10, CX - R * 0.9, CY - R * 0.7, R * 2.4);
  g.addColorStop(0, 'rgba(64,42,120,0.20)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createRadialGradient(CX + R * 1.1, CY + R * 0.8, 10, CX + R * 1.1, CY + R * 0.8, R * 2.2);
  g.addColorStop(0, 'rgba(10,80,90,0.16)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  var i, s, p, sp;
  for (i = 0; i < stars.length; i++){
    s = stars[i];
    var x = (s.x / 3000) * W, y = (s.y / 1800) * H;
    var tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.001 * s.sp + s.ph));
    ctx.fillStyle = 'rgba(220,228,255,' + (0.5 * tw) + ')';
    ctx.fillRect(x, y, s.r, s.r);
  }

  if (!reduceMotion && t - showerTimer > 16000 + Math.random() * 9000) spawnShower(t);
  else if (!reduceMotion && t - cometTimer > 8000 + Math.random() * 7000 && comets.length < 1){
    var cdir = Math.random() < 0.5 ? 1 : -1;
    spawnComet(t, cdir, cdir > 0 ? -40 : W + 40, Math.random() * H * 0.4, 0);
  }
  for (i = comets.length - 1; i >= 0; i--){
    var cm = comets[i];
    if (cm.delay > 0){ cm.delay -= dts; continue; }
    cm.life += dts; cm.x += cm.vx * 60 * dts; cm.y += cm.vy * 60 * dts;
    var fade = Math.sin(Math.min(1, cm.life / cm.max) * Math.PI);
    var grad = ctx.createLinearGradient(cm.x, cm.y, cm.x - cm.vx * 14, cm.y - cm.vy * 14);
    grad.addColorStop(0, 'rgba(255,244,214,' + (0.9 * fade) + ')'); grad.addColorStop(1, 'rgba(240,185,11,0)');
    ctx.beginPath(); ctx.moveTo(cm.x, cm.y); ctx.lineTo(cm.x - cm.vx * 14, cm.y - cm.vy * 14);
    ctx.strokeStyle = grad; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.beginPath(); ctx.arc(cm.x, cm.y, 2, 0, 7);
    ctx.fillStyle = 'rgba(255,244,214,' + (0.95 * fade) + ')'; ctx.shadowColor = '#f0b90b'; ctx.shadowBlur = 12; ctx.fill(); ctx.shadowBlur = 0;
    if (cm.life > cm.max || cm.x < -80 || cm.x > W + 80) comets.splice(i, 1);
  }

  g = ctx.createRadialGradient(CX, CY, R * 0.3, CX, CY, R * 1.7);
  g.addColorStop(0, 'rgba(240,185,11,0.08)'); g.addColorStop(0.55, 'rgba(240,185,11,0.05)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  /* atmosphere halo behind globe */
  g = ctx.createRadialGradient(CX, CY, R * 0.82, CX, CY, R * 1.5);
  g.addColorStop(0, 'rgba(240,185,11,0)');
  g.addColorStop(0.24, 'rgba(240,185,11,0.13)');
  g.addColorStop(0.45, 'rgba(240,185,11,0.05)');
  g.addColorStop(1, 'rgba(240,185,11,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(CX, CY, R * 1.5, 0, 7); ctx.fill();

  ctx.beginPath(); ctx.arc(CX, CY, R * 0.995, 0, 7); ctx.fillStyle = 'rgba(10,14,20,0.88)'; ctx.fill();

  /* night-side shading wash, clipped to globe disc */
  ctx.save();
  ctx.beginPath(); ctx.arc(CX, CY, R * 0.995, 0, 7); ctx.clip();
  var ng = ctx.createLinearGradient(CX - SUN.x * R * 1.1, CY - SUN.y * R * 1.1, CX + SUN.x * R * 0.55, CY + SUN.y * R * 0.55);
  ng.addColorStop(0, 'rgba(3,6,18,0.50)'); ng.addColorStop(0.55, 'rgba(3,6,18,0.18)'); ng.addColorStop(1, 'rgba(3,6,18,0)');
  ctx.fillStyle = ng; ctx.fillRect(CX - R, CY - R, R * 2, R * 2);
  ctx.restore();

  ctx.beginPath(); ctx.arc(CX, CY, R * 1.012, 0, 7); ctx.strokeStyle = 'rgba(240,185,11,0.35)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.beginPath(); ctx.arc(CX, CY, R * 1.1, 0, 7); ctx.strokeStyle = 'rgba(240,185,11,0.14)'; ctx.lineWidth = 1; ctx.stroke();

  /* fresnel rim light on sun side of limb */
  var sang = Math.atan2(SUN.y, SUN.x);
  ctx.beginPath(); ctx.arc(CX, CY, R * 1.02, sang - 0.9, sang + 0.9);
  ctx.strokeStyle = 'rgba(240,185,11,0.16)'; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.arc(CX, CY, R * 1.004, sang - 1.25, sang + 1.25);
  ctx.strokeStyle = 'rgba(190,225,255,0.55)'; ctx.lineWidth = 2.2; ctx.stroke();

  ctx.lineWidth = 0.6;
  var m, q, sIdx, started, v;
  for (m = 0; m < 12; m++){
    var lon = m * Math.PI / 6; ctx.beginPath(); started = false;
    for (sIdx = 0; sIdx <= 60; sIdx++){
      var lat = -Math.PI / 2 + (sIdx / 60) * Math.PI;
      v = { x: Math.cos(lat) * Math.cos(lon), y: Math.sin(lat), z: Math.cos(lat) * Math.sin(lon) };
      p = rot(v); if (p.z < 0) { started = false; continue; }
      sp = proj(p, 0.998);
      if (!started){ ctx.moveTo(sp.x, sp.y); started = true; } else ctx.lineTo(sp.x, sp.y);
    }
    ctx.strokeStyle = 'rgba(150,180,220,0.10)'; ctx.stroke();
  }
  for (q = -2; q <= 2; q++){
    var lat2 = q * Math.PI / 6; ctx.beginPath(); started = false;
    for (sIdx = 0; sIdx <= 72; sIdx++){
      var lon2 = (sIdx / 72) * Math.PI * 2;
      v = { x: Math.cos(lat2) * Math.cos(lon2), y: Math.sin(lat2), z: Math.cos(lat2) * Math.sin(lon2) };
      p = rot(v); if (p.z < 0) { started = false; continue; }
      sp = proj(p, 0.998);
      if (!started){ ctx.moveTo(sp.x, sp.y); started = true; } else ctx.lineTo(sp.x, sp.y);
    }
    ctx.strokeStyle = 'rgba(150,180,220,0.10)'; ctx.stroke();
  }

  /* sonar sweep state */
  if (sonarT < 0 && t - lastSonar > 6000){ sonarT = 0; lastSonar = t; }
  var sonarFront = 0, sonarFade = 0;
  if (sonarT >= 0){
    sonarT += dt / 2300;
    sonarFront = sonarT * Math.PI * 1.02;
    sonarFade = Math.max(0, 1 - sonarT / 1.15);
    if (sonarT > 1.15) sonarT = -1;
  }

  for (i = 0; i < dots.length; i++){
    var dd = dots[i];
    p = rot(dd); if (p.z < -0.1) continue;
    s = proj(p, 1);
    var depth = (p.z + 0.1) / 1.1;
    var shade = sunShade(p.x, p.y, p.z);
    var boost = 0;
    if (sonarFade > 0){ var sd = (dd.distF - sonarFront) * 5.5; boost = Math.exp(-sd * sd) * sonarFade; }
    var cr = 92 + 141 * shade + boost * 130;
    var cg = 112 + 106 * shade + boost * 92;
    var cb = 165 + 25 * shade + boost * 10;
    var al = (0.10 + depth * 0.5) * (0.32 + 0.72 * shade) + boost * 0.55;
    if (al > 0.95) al = 0.95;
    ctx.fillStyle = 'rgba(' + (cr | 0) + ',' + (cg | 0) + ',' + (cb | 0) + ',' + al + ')';
    var sz = 1 + depth * 1.6;
    ctx.fillRect(s.x - sz / 2, s.y - sz / 2, sz, sz);
  }

  /* sonar ring line riding on surface */
  if (sonarFade > 0 && sonarFront > 0.02 && sonarFront < Math.PI){
    ctx.beginPath(); started = false;
    var cf = Math.cos(sonarFront), sf = Math.sin(sonarFront);
    for (sIdx = 0; sIdx <= 48; sIdx++){
      var th = (sIdx / 48) * Math.PI * 2, cth = Math.cos(th), sth = Math.sin(th);
      v = { x: F0.x * cf + (sonarU.x * cth + sonarV.x * sth) * sf,
            y: F0.y * cf + (sonarU.y * cth + sonarV.y * sth) * sf,
            z: F0.z * cf + (sonarU.z * cth + sonarV.z * sth) * sf };
      p = rot(v); if (p.z < 0) { started = false; continue; }
      sp = proj(p, 1.005);
      if (!started){ ctx.moveTo(sp.x, sp.y); started = true; } else ctx.lineTo(sp.x, sp.y);
    }
    ctx.strokeStyle = 'rgba(240,185,11,' + (0.38 * sonarFade) + ')'; ctx.lineWidth = 1.2; ctx.stroke();
  }

  var oi, o, k, ang;
  for (oi = 0; oi < ORBITS.length; oi++){
    o = ORBITS[oi];
    ctx.beginPath(); started = false;
    for (sIdx = 0; sIdx <= 90; sIdx++){
      p = orbitPoint(o, (sIdx / 90) * Math.PI * 2);
      sp = { x: CX + p.x * R, y: CY + p.y * R, z: p.z };
      if (!started){ ctx.moveTo(sp.x, sp.y); started = true; } else ctx.lineTo(sp.x, sp.y);
    }
    ctx.strokeStyle = 'rgba(' + o.col + ',0.20)'; ctx.lineWidth = 1; ctx.stroke();
    for (k = 0; k < o.n; k++){
      ang = t * o.speed + (k / o.n) * Math.PI * 2;
      p = orbitPoint(o, ang);
      sp = { x: CX + p.x * R, y: CY + p.y * R };
      ctx.beginPath(); ctx.arc(sp.x, sp.y, 2.6, 0, 7);
      ctx.fillStyle = 'rgba(' + o.col + ',0.95)'; ctx.shadowColor = 'rgba(' + o.col + ',1)'; ctx.shadowBlur = 10; ctx.fill(); ctx.shadowBlur = 0;
    }
  }

  var agentPos = agents.map(function(a){
    var ct = Math.cos(a.drift * t * 0.06), st = Math.sin(a.drift * t * 0.06);
    return rot({ x: a.x * ct - a.z * st, y: a.y, z: a.x * st + a.z * ct });
  });
  agents.forEach(function(a, idx){
    var pp = agentPos[idx];
    a.trail.push(pp); while (a.trail.length > trailMax) a.trail.shift();
    if (pp.z < 0) return;
    var shadeA = sunShade(pp.x, pp.y, pp.z);
    var mulA = 0.82 + 0.55 * (1 - shadeA);
    ctx.beginPath();
    a.trail.forEach(function(tp, j){ var tp2 = proj(tp, 1.015); if (j === 0) ctx.moveTo(tp2.x, tp2.y); else ctx.lineTo(tp2.x, tp2.y); });
    ctx.strokeStyle = 'rgba(182,255,46,' + (0.18 * mulA) + ')'; ctx.lineWidth = 1; ctx.stroke();
    var ss = proj(pp, 1.015);
    var tw2 = 0.55 + 0.45 * Math.sin(t * 0.004 + a.ph);
    var aAlpha = (0.5 + tw2 * 0.5) * mulA; if (aAlpha > 1) aAlpha = 1;
    ctx.beginPath(); ctx.arc(ss.x, ss.y, 2.1, 0, 7);
    ctx.fillStyle = 'rgba(182,255,46,' + aAlpha + ')';
    ctx.shadowColor = '#b6ff2e'; ctx.shadowBlur = 8; ctx.fill(); ctx.shadowBlur = 0;
  });

  /* faded great-circle trails left by completed arcs */
  for (i = trails.length - 1; i >= 0; i--){
    var tr = trails[i]; tr.t += dts;
    var ta = 0.17 * (1 - tr.t / 4);
    if (ta <= 0){ trails.splice(i, 1); continue; }
    var tpa = agentPos[tr.ai], tpb = rot(tr.p);
    ctx.beginPath();
    for (sIdx = 0; sIdx <= 26; sIdx++){
      var tm = slerp(tpa, tpb, sIdx / 26);
      sp = proj(tm, 1 + Math.sin((sIdx / 26) * Math.PI) * 0.22);
      if (sIdx === 0) ctx.moveTo(sp.x, sp.y); else ctx.lineTo(sp.x, sp.y);
    }
    ctx.strokeStyle = 'rgba(' + tr.col + ',' + ta + ')'; ctx.lineWidth = 1; ctx.stroke();
  }

  if (t - arcTimer > 240 && arcs.length < 15){ spawnArc(); arcTimer = t; }
  for (i = arcs.length - 1; i >= 0; i--){
    var ar = arcs[i]; ar.t += dts;
    var kk = ar.t / ar.dur;
    var pa = agentPos[ar.ai], pb = rot(ar.p);
    if (kk >= 1){
      waves.push({ p: ar.p, t: 0 });
      trails.push({ ai: ar.ai, p: ar.p, col: ar.col, t: 0 });
      if (trails.length > 10) trails.shift();
      arcs.splice(i, 1); continue;
    }
    ctx.beginPath();
    for (sIdx = 0; sIdx <= 26; sIdx++){
      var mid = slerp(pa, pb, sIdx / 26);
      sp = proj(mid, 1 + Math.sin((sIdx / 26) * Math.PI) * 0.22);
      if (sIdx === 0) ctx.moveTo(sp.x, sp.y); else ctx.lineTo(sp.x, sp.y);
    }
    ctx.strokeStyle = 'rgba(' + ar.col + ',0.22)'; ctx.lineWidth = 1.1; ctx.stroke();
    var mid2 = slerp(pa, pb, kk);
    sp = proj(mid2, 1 + Math.sin(kk * Math.PI) * 0.22);
    if (mid2.z > -0.05){
      ctx.beginPath(); ctx.arc(sp.x, sp.y, 3.1, 0, 7);
      ctx.fillStyle = 'rgba(' + ar.col + ',1)'; ctx.shadowColor = 'rgba(' + ar.col + ',1)'; ctx.shadowBlur = 15; ctx.fill(); ctx.shadowBlur = 0;
    }
  }

  for (i = waves.length - 1; i >= 0; i--){
    var wv = waves[i]; wv.t += dts;
    var rp = rot(wv.p); if (rp.z <= 0){ if (wv.t > 0.68) waves.splice(i, 1); continue; }
    s = proj(rp, 1.02);
    ctx.beginPath(); ctx.arc(s.x, s.y, wv.t * 90, 0, 7);
    ctx.strokeStyle = 'rgba(240,185,11,' + Math.max(0, 0.75 - wv.t * 1.1) + ')'; ctx.lineWidth = 1.5; ctx.stroke();
    if (wv.t > 0.68) waves.splice(i, 1);
  }

  ctx.textAlign = 'left';
  var mobile = W < 640;
  /* label rotation: one of four pin groups reads at full strength, others fade back */
  var cycle = (t % 16000) / 4000, activeGroup = Math.floor(cycle) % 4, cycleFrac = cycle - Math.floor(cycle);
  var labelRects = [];
  for (i = 0; i < pins.length; i++){
    p = pins[i];
    var rp2 = rot(p);
    p.sz = rp2.z;
    if (rp2.z < 0.02){ p.sx = -999; continue; }
    s = proj(rp2, 1.02);
    p.sx = s.x; p.sy = s.y;
    var pulse = 1 + 0.18 * Math.sin(t * 0.005 + p.phase);
    if (p.featured){
      var top = proj(rp2, 1.34);
      var grad2 = ctx.createLinearGradient(s.x, s.y, top.x, top.y);
      grad2.addColorStop(0, 'rgba(240,185,11,0.85)'); grad2.addColorStop(1, 'rgba(240,185,11,0)');
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(top.x, top.y);
      ctx.strokeStyle = grad2; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.beginPath(); ctx.arc(top.x, top.y, 3.4, 0, 7);
      ctx.fillStyle = '#ffd75e'; ctx.shadowColor = '#f0b90b'; ctx.shadowBlur = 18; ctx.fill(); ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.arc(s.x, s.y, 20 + 6 * Math.sin(t * 0.004), 0, 7);
      ctx.strokeStyle = 'rgba(240,185,11,0.55)'; ctx.lineWidth = 1.4; ctx.stroke();
    }
    if (selected === p){
      ctx.beginPath(); ctx.arc(s.x, s.y, 15 + 3 * Math.sin(t * 0.006), 0, 7);
      ctx.strokeStyle = 'rgba(182,255,46,0.8)'; ctx.lineWidth = 1.4; ctx.stroke();
    }
    ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#f0b90b'; ctx.shadowColor = '#f0b90b'; ctx.shadowBlur = 14;
    var hh = (p.featured ? 7 : 5.4) * pulse; ctx.fillRect(-hh / 2, -hh / 2, hh, hh); ctx.restore();
    ctx.beginPath(); ctx.arc(s.x, s.y, 11 + 4 * Math.sin(t * 0.005 + p.phase), 0, 7);
    ctx.strokeStyle = 'rgba(240,185,11,0.35)'; ctx.lineWidth = 1; ctx.stroke();
    if (mobile && !p.featured && rp2.z < 0.38) continue;
    var labelAlpha = p.featured ? 1 : (p.group === activeGroup ? Math.min(1, cycleFrac * 4 + 0.25) : 0.16);
    if (!p.featured && labelAlpha < 0.5 && mobile) continue;
    var label = p.hack ? ((p.rank < 10 ? '0' : '') + p.rank + ' ' + p.name) : p.name;
    ctx.font = (p.featured ? '700 12px "Space Grotesk", sans-serif' : (mobile ? '600 8px "Plex Mono", monospace' : '600 10px "Plex Mono", monospace'));
    var lx = s.x + (mobile ? 9 : 13), ly = s.y + 3.5;
    var lw = ctx.measureText(label).width;
    if (lx + lw > W - 4) lx = Math.max(4, s.x - lw - 9);
    var overlap = false;
    for (var q = 0; q < labelRects.length; q++){ var rc = labelRects[q]; if (lx < rc.x + rc.w && lx + lw > rc.x && ly - 9 < rc.y + 11 && ly + 3 > rc.y) overlap = true; }
    if (overlap && !p.featured) continue;
    labelRects.push({ x: lx, y: ly - 9, w: lw });
    ctx.save(); ctx.globalAlpha = labelAlpha;
    ctx.fillStyle = p.featured ? '#ffd75e' : (p.hack ? 'rgba(255,215,94,0.96)' : 'rgba(237,234,226,0.92)');
    ctx.shadowColor = 'rgba(4,5,10,0.9)'; ctx.shadowBlur = 4;
    ctx.fillText(label, lx, ly);
    ctx.restore();
  }

  if (selected && chip){
    if (selected.sz < 0.05) hideChip();
    else { chip.style.left = selected.sx + 'px'; chip.style.top = selected.sy + 'px'; }
  }
}
requestAnimationFrame(frame);
})();
