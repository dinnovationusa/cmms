/* ============================================
   UniCMMS Pro — Digital Twin (Canvas 2D Isometric)
   Guaranteed rendering — no WebGL dependency
   ============================================ */

// ---- Equipment definitions ----
const EQUIPMENT_DEFS = {
  chiller1:  { name:'Chiller 1 — HVAC Central',  id:'HVAC-CHI-001', floor:0, gx:-3, gz:-1, temp:18.2, vibr:0.3,  amp:45,  press:2.1, status:'ok'      },
  chiller2:  { name:'Chiller 2 — HVAC Central',  id:'HVAC-CHI-002', floor:0, gx:-3, gz: 1, temp:28.4, vibr:0.9,  amp:52,  press:2.4, status:'warning' },
  pump1:     { name:'Bomba Hidráulica BH-01',     id:'PLUM-BOM-001', floor:0, gx:-1, gz: 2, temp:38.5, vibr:0.2,  amp:8,   press:3.2, status:'ok'      },
  generator: { name:'Generador Principal',         id:'ELEC-GEN-001', floor:0, gx: 3, gz:-2, temp:85.0, vibr:1.8,  amp:120, press:4.2, status:'critical'},
  server1:   { name:'Servidor Rack 01 — DC',       id:'IT-SRV-001',   floor:2, gx: 2, gz: 2, temp:32.1, vibr:0.1,  amp:12,  press:0.5, status:'ok'      },
  elevator1: { name:'Elevador Torre A',             id:'MECH-ELV-001', floor:1, gx: 0, gz: 3, temp:22.0, vibr:0.3,  amp:22,  press:1.0, status:'ok'      },
  hvac3:     { name:'UMA-3 Fac. Medicina',          id:'HVAC-UMA-003', floor:3, gx:-2, gz:-1, temp:24.8, vibr:0.6,  amp:38,  press:1.8, status:'warning' },
  pump2:     { name:'Bomba BH-02 Secundaria',       id:'PLUM-BOM-002', floor:0, gx: 1, gz: 2, temp:36.0, vibr:0.2,  amp:7,   press:2.8, status:'ok'      },
};

const STATUS_RGB = {
  ok:      { r:16,  g:185, b:129 },
  warning: { r:245, g:158, b:11  },
  critical:{ r:239, g:68,  b:68  },
};

// ---- Canvas & State ----
let dtCanvas, dtCtx, dtAnimFrame, dtIoTInterval;
let dtSelectedEq = null;
let sparklineData = { temp:[], vibr:[], amp:[] };
let dtTime = 0;
let dtScenarioActive = null;
let xrayOn = false;
let dtInitDone = false;

// Isometric projection config
const ISO = {
  tileW: 64,
  tileH: 32,
  floorH: 40,
  cols: 10,
  rows: 8,
  floors: 4,
  originX: 0,
  originY: 0,
};

// Animated data particles
const dataParticles = [];

// ---- Init ----
let dtInitAttempts = 0;
function initDigitalTwin() {
  if (dtInitDone) return;
  dtCanvas = document.getElementById('dt-canvas');
  if (!dtCanvas) return;

  const area = document.querySelector('.dt-canvas-area');
  let W = area ? area.clientWidth : window.innerWidth - 540;
  let H = area ? (area.clientHeight - 46) : window.innerHeight - 160;
  if (W < 50) W = window.innerWidth - 540;
  if (H < 50) H = window.innerHeight - 160;
  W = Math.max(W, 400); H = Math.max(H, 420);

  if (W < 50) {
    dtInitAttempts++;
    if (dtInitAttempts < 30) setTimeout(initDigitalTwin, 100);
    return;
  }

  dtCanvas.width  = W;
  dtCanvas.height = H;
  dtCanvas.style.width  = W + 'px';
  dtCanvas.style.height = H + 'px';

  dtCtx = dtCanvas.getContext('2d');
  if (!dtCtx) return;

  ISO.originX = W * 0.5;
  ISO.originY = H * 0.25;

  dtInitDone = true;

  // Setup click
  dtCanvas.addEventListener('click', onCanvasClick);
  dtCanvas.addEventListener('mousemove', onCanvasHover);

  // Hint fade
  const hint = document.getElementById('dtOverlay');
  if (hint) setTimeout(() => gsap.to(hint, { opacity:0, duration:1 }), 3000);

  // Spawn data particles
  spawnParticles();

  startIoTSimulation();
  dtLoop();

  window.addEventListener('resize', onDTResize);
}

// ============================================================
// ISO MATH
// ============================================================
function isoProject(gx, gz, gy) {
  // gy = vertical (floors up)
  const sx = (gx - gz) * (ISO.tileW / 2) + ISO.originX;
  const sy = (gx + gz) * (ISO.tileH / 2) - gy * ISO.floorH + ISO.originY;
  return { x: sx, y: sy };
}

// ============================================================
// MAIN RENDER LOOP
// ============================================================
function dtLoop() {
  dtAnimFrame = requestAnimationFrame(dtLoop);
  dtTime += 0.025;
  if (!dtCtx) return;
  const W = dtCanvas.width, H = dtCanvas.height;

  // Background gradient
  const bg = dtCtx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#060a14');
  bg.addColorStop(1, '#080d1a');
  dtCtx.fillStyle = bg;
  dtCtx.fillRect(0, 0, W, H);

  // Stars
  drawStars();

  // Building
  drawBuilding();

  // Data particles
  updateParticles();
  drawParticles();

  // Equipment
  drawAllEquipment();

  // Grid overlay
  drawGroundGrid();

  // Update FPS indicator
  dtTime += 0; // fps computed elsewhere
}

// ============================================================
// STARS BACKGROUND
// ============================================================
const STARS = Array.from({length:60}, () => ({
  x: Math.random(), y: Math.random(), r: Math.random()*1.2+0.2, a: Math.random()
}));
function drawStars() {
  const W = dtCanvas.width, H = dtCanvas.height;
  STARS.forEach(s => {
    const flicker = 0.4 + 0.6 * Math.abs(Math.sin(dtTime * 0.5 + s.a * 10));
    dtCtx.beginPath();
    dtCtx.arc(s.x * W, s.y * H * 0.4, s.r, 0, Math.PI * 2);
    dtCtx.fillStyle = `rgba(180,200,255,${flicker * 0.6})`;
    dtCtx.fill();
  });
}

// ============================================================
// GROUND GRID
// ============================================================
function drawGroundGrid() {
  const SIZE = 12;
  dtCtx.save();
  dtCtx.strokeStyle = 'rgba(30,60,100,0.35)';
  dtCtx.lineWidth = 0.5;
  for (let x = -SIZE; x <= SIZE; x++) {
    const p0 = isoProject(x, -SIZE, -0.5);
    const p1 = isoProject(x,  SIZE, -0.5);
    dtCtx.beginPath(); dtCtx.moveTo(p0.x, p0.y); dtCtx.lineTo(p1.x, p1.y); dtCtx.stroke();
  }
  for (let z = -SIZE; z <= SIZE; z++) {
    const p0 = isoProject(-SIZE, z, -0.5);
    const p1 = isoProject( SIZE, z, -0.5);
    dtCtx.beginPath(); dtCtx.moveTo(p0.x, p0.y); dtCtx.lineTo(p1.x, p1.y); dtCtx.stroke();
  }
  dtCtx.restore();
}

// ============================================================
// BUILDING FLOORS
// ============================================================
function drawBuilding() {
  const BLDG = { x1:-5, x2:5, z1:-4, z2:4, floors:4 };

  for (let f = 0; f < BLDG.floors; f++) {
    const alpha = xrayOn ? 0.18 : (f === 0 ? 0.9 : 0.55 - f * 0.05);

    // Floor slab (top face)
    drawIsoRect(BLDG.x1, BLDG.z1, BLDG.x2, BLDG.z2, f, {
      top:   `rgba(18,32,60,${alpha})`,
      left:  `rgba(10,20,45,${alpha})`,
      right: `rgba(14,26,52,${alpha})`,
      stroke:`rgba(40,80,160,${alpha * 0.6})`,
    });

    // Floor label
    const floorNames = ['Sótano B1','Piso 1','Piso 2','Piso 3 / Azotea'];
    const lp = isoProject(BLDG.x1 - 0.5, BLDG.z1, f);
    dtCtx.save();
    dtCtx.font = 'bold 9px sans-serif';
    dtCtx.fillStyle = `rgba(100,140,220,${0.7 - f*0.05})`;
    dtCtx.fillText(floorNames[f], lp.x - 8, lp.y + 2);
    dtCtx.restore();

    // Columns at corners
    const corners = [[BLDG.x1, BLDG.z1],[BLDG.x2, BLDG.z1],[BLDG.x1, BLDG.z2],[BLDG.x2, BLDG.z2]];
    corners.forEach(([cx, cz]) => drawIsoBox(cx, cz, f, 0.25, 0.25, 0.85, 'rgba(20,40,80,0.8)', 'rgba(15,30,65,0.9)', 'rgba(18,35,72,0.8)'));

    // Neon floor edge
    drawFloorEdgeGlow(BLDG.x1, BLDG.z1, BLDG.x2, BLDG.z2, f);
  }

  // Roof top glow
  drawRoofGlow(BLDG.x1, BLDG.z1, BLDG.x2, BLDG.z2, BLDG.floors);

  // HVAC ducts on roof
  drawIsoBox(-2, 0,    BLDG.floors - 0.05, 4, 0.3, 0.3, 'rgba(30,50,80,0.9)', 'rgba(20,38,68,0.9)', 'rgba(25,44,74,0.9)');
  drawIsoBox( 0, -1.5, BLDG.floors - 0.05, 0.3, 3,  0.3, 'rgba(30,50,80,0.9)', 'rgba(20,38,68,0.9)', 'rgba(25,44,74,0.9)');
}

function drawFloorEdgeGlow(x1, z1, x2, z2, floor) {
  const corners = [
    isoProject(x1, z1, floor), isoProject(x2, z1, floor),
    isoProject(x2, z2, floor), isoProject(x1, z2, floor),
  ];
  const hue = floor === 0 ? '180,100,255' : '80,160,255';
  const glow = Math.abs(Math.sin(dtTime * 0.5 + floor)) * 0.3 + 0.1;
  dtCtx.save();
  dtCtx.strokeStyle = `rgba(${hue},${glow})`;
  dtCtx.lineWidth = 1.5;
  dtCtx.beginPath();
  dtCtx.moveTo(corners[0].x, corners[0].y);
  corners.forEach(c => dtCtx.lineTo(c.x, c.y));
  dtCtx.closePath();
  dtCtx.stroke();
  dtCtx.restore();
}

function drawRoofGlow(x1, z1, x2, z2, topFloor) {
  const p = isoProject((x1+x2)/2, (z1+z2)/2, topFloor);
  const r = 80 + Math.sin(dtTime*0.4)*10;
  const grd = dtCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
  grd.addColorStop(0, 'rgba(60,120,255,0.08)');
  grd.addColorStop(1, 'rgba(60,120,255,0)');
  dtCtx.fillStyle = grd;
  dtCtx.fillRect(p.x - r, p.y - r, r*2, r*2);
}

// ---- ISO Drawing Primitives ----
function drawIsoRect(x1, z1, x2, z2, floor, colors) {
  const tl = isoProject(x1, z1, floor);
  const tr = isoProject(x2, z1, floor);
  const br = isoProject(x2, z2, floor);
  const bl = isoProject(x1, z2, floor);
  // Top face
  dtCtx.beginPath();
  dtCtx.moveTo(tl.x,tl.y); dtCtx.lineTo(tr.x,tr.y);
  dtCtx.lineTo(br.x,br.y); dtCtx.lineTo(bl.x,bl.y);
  dtCtx.closePath();
  dtCtx.fillStyle = colors.top;
  dtCtx.fill();
  if (colors.stroke) {
    dtCtx.strokeStyle = colors.stroke;
    dtCtx.lineWidth = 0.8;
    dtCtx.stroke();
  }
}

function drawIsoBox(gx, gz, gy, w, d, h, colorTop, colorLeft, colorRight) {
  const x1=gx-w/2, x2=gx+w/2, z1=gz-d/2, z2=gz+d/2;
  const bTop  = gy + h, bBot = gy;
  // Top
  const t0=isoProject(x1,z1,bTop), t1=isoProject(x2,z1,bTop), t2=isoProject(x2,z2,bTop), t3=isoProject(x1,z2,bTop);
  dtCtx.beginPath(); dtCtx.moveTo(t0.x,t0.y); dtCtx.lineTo(t1.x,t1.y); dtCtx.lineTo(t2.x,t2.y); dtCtx.lineTo(t3.x,t3.y); dtCtx.closePath();
  dtCtx.fillStyle = colorTop; dtCtx.fill();
  // Left face (z = z2)
  const l0=isoProject(x1,z2,bBot), l1=isoProject(x1,z2,bTop), l2=isoProject(x1,z1,bTop), l3=isoProject(x1,z1,bBot);
  dtCtx.beginPath(); dtCtx.moveTo(l0.x,l0.y); dtCtx.lineTo(l1.x,l1.y); dtCtx.lineTo(l2.x,l2.y); dtCtx.lineTo(l3.x,l3.y); dtCtx.closePath();
  dtCtx.fillStyle = colorLeft; dtCtx.fill();
  // Right face (x = x2)
  const r0=isoProject(x2,z1,bBot), r1=isoProject(x2,z1,bTop), r2=isoProject(x2,z2,bTop), r3=isoProject(x2,z2,bBot);
  dtCtx.beginPath(); dtCtx.moveTo(r0.x,r0.y); dtCtx.lineTo(r1.x,r1.y); dtCtx.lineTo(r2.x,r2.y); dtCtx.lineTo(r3.x,r3.y); dtCtx.closePath();
  dtCtx.fillStyle = colorRight; dtCtx.fill();
  // Edges
  dtCtx.strokeStyle = 'rgba(60,100,180,0.3)'; dtCtx.lineWidth = 0.5;
  [[t0,t1],[t1,t2],[t2,t3],[t3,t0],[l0,l1],[r0,r1],[t3,l0],[t2,r0]].forEach(([a,b])=>{
    dtCtx.beginPath(); dtCtx.moveTo(a.x,a.y); dtCtx.lineTo(b.x,b.y); dtCtx.stroke();
  });
}

// ============================================================
// EQUIPMENT DRAWING
// ============================================================
const eqHoverMap = {}; // screen bbox for hit testing

function drawAllEquipment() {
  Object.entries(EQUIPMENT_DEFS).forEach(([id, def]) => {
    drawEquipmentNode(id, def);
  });
}

function drawEquipmentNode(id, def) {
  const sc = isoProject(def.gx, def.gz, def.floor);
  const rgb = STATUS_RGB[def.status];
  const col  = `rgb(${rgb.r},${rgb.g},${rgb.b})`;
  const colA = (a) => `rgba(${rgb.r},${rgb.g},${rgb.b},${a})`;
  const pulse = def.status === 'critical'
    ? 0.5 + 0.5 * Math.abs(Math.sin(dtTime * 4))
    : def.status === 'warning'
    ? 0.4 + 0.4 * Math.abs(Math.sin(dtTime * 1.5))
    : 0.6;

  // Equipment box (isometric)
  const w = id === 'generator' ? 0.9 : 0.6;
  const d = id === 'generator' ? 0.7 : 0.5;
  const h = id === 'elevator1' ? 1.8 : id.startsWith('chiller') ? 1.0 : id === 'server1' ? 1.2 : 0.6;

  const topR   = Math.min(rgb.r + 40, 255), topG = Math.min(rgb.g + 40, 255), topB = Math.min(rgb.b + 40, 255);
  const leftR  = Math.max(rgb.r - 30, 0),   leftG = Math.max(rgb.g - 30, 0),  leftB = Math.max(rgb.b - 30, 0);
  const rightR = Math.max(rgb.r - 15, 0),   rightG= Math.max(rgb.g - 15, 0),  rightB= Math.max(rgb.b - 15, 0);

  const alphaBox = xrayOn ? 0.3 : 0.9;

  drawIsoBox(
    def.gx, def.gz, def.floor,
    w, d, h,
    `rgba(${topR},${topG},${topB},${alphaBox})`,
    `rgba(${leftR},${leftG},${leftB},${alphaBox})`,
    `rgba(${rightR},${rightG},${rightB},${alphaBox})`
  );

  // Glow halo around equipment
  const glowP = isoProject(def.gx, def.gz, def.floor + h + 0.1);
  const glowR = 28 + pulse * 12;
  const glowGrd = dtCtx.createRadialGradient(glowP.x, glowP.y - 4, 0, glowP.x, glowP.y - 4, glowR);
  glowGrd.addColorStop(0, colA(0.35 * pulse));
  glowGrd.addColorStop(1, colA(0));
  dtCtx.fillStyle = glowGrd;
  dtCtx.fillRect(glowP.x - glowR, glowP.y - 4 - glowR, glowR*2, glowR*2);

  // Status orb on top
  const orbP = isoProject(def.gx, def.gz, def.floor + h + 0.3);
  dtCtx.save();
  dtCtx.shadowBlur   = 10 + pulse * 8;
  dtCtx.shadowColor  = col;
  dtCtx.beginPath();
  dtCtx.arc(orbP.x, orbP.y, 5, 0, Math.PI * 2);
  dtCtx.fillStyle = col;
  dtCtx.fill();
  dtCtx.restore();

  // Selected highlight ring
  if (dtSelectedEq === id) {
    dtCtx.save();
    dtCtx.strokeStyle = '#ffffff';
    dtCtx.lineWidth   = 2;
    dtCtx.shadowBlur  = 14;
    dtCtx.shadowColor = col;
    dtCtx.beginPath();
    dtCtx.arc(orbP.x, orbP.y, 10, 0, Math.PI * 2);
    dtCtx.stroke();
    dtCtx.restore();
  }

  // Label
  const labelY = orbP.y - 14;
  dtCtx.save();
  const shortName = def.name.split('—')[0].trim().substring(0, 18);
  const labelW = dtCtx.measureText(shortName).width + 8;
  dtCtx.fillStyle   = 'rgba(0,0,0,0.65)';
  dtCtx.strokeStyle = colA(0.5);
  dtCtx.lineWidth   = 0.8;
  roundRect(dtCtx, orbP.x - labelW/2, labelY - 12, labelW, 14, 3);
  dtCtx.fill(); dtCtx.stroke();
  dtCtx.fillStyle = '#e2e8f0';
  dtCtx.font      = '8px sans-serif';
  dtCtx.textAlign = 'center';
  dtCtx.fillText(shortName, orbP.x, labelY - 2);

  // Temp mini-badge
  const tempBadge = def.temp.toFixed(0) + '°C';
  dtCtx.fillStyle = colA(0.9);
  dtCtx.font      = 'bold 7px monospace';
  dtCtx.fillText(tempBadge, orbP.x, labelY + 8);
  dtCtx.restore();

  // Store hit bbox
  eqHoverMap[id] = { x: orbP.x - 20, y: labelY - 15, w: 40, h: 35, sc };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x+r, y);
  ctx.lineTo(x+w-r, y); ctx.arcTo(x+w,y, x+w,y+r, r);
  ctx.lineTo(x+w, y+h-r); ctx.arcTo(x+w,y+h, x+w-r,y+h, r);
  ctx.lineTo(x+r, y+h); ctx.arcTo(x,y+h, x,y+h-r, r);
  ctx.lineTo(x, y+r); ctx.arcTo(x,y, x+r,y, r);
  ctx.closePath();
}

// ============================================================
// DATA PARTICLES (animated streams between equipment)
// ============================================================
function spawnParticles() {
  const links = [
    ['chiller1','chiller2'], ['chiller1','pump1'], ['chiller2','pump2'],
    ['generator','server1'], ['server1','elevator1'], ['hvac3','chiller1'],
    ['pump1','generator'],
  ];
  links.forEach(([a,b]) => {
    for (let i = 0; i < 3; i++) {
      dataParticles.push({ from:a, to:b, t: Math.random(), speed: 0.003 + Math.random()*0.004 });
    }
  });
}

function updateParticles() {
  dataParticles.forEach(p => {
    p.t += p.speed;
    if (p.t > 1) p.t = 0;
  });
}

function drawParticles() {
  dataParticles.forEach(p => {
    const defA = EQUIPMENT_DEFS[p.from];
    const defB = EQUIPMENT_DEFS[p.to];
    if (!defA || !defB) return;
    const pA = isoProject(defA.gx, defA.gz, defA.floor + 0.5);
    const pB = isoProject(defB.gx, defB.gz, defB.floor + 0.5);
    // Draw faint line
    dtCtx.save();
    dtCtx.strokeStyle = 'rgba(80,160,255,0.07)';
    dtCtx.lineWidth = 0.5;
    dtCtx.setLineDash([3,6]);
    dtCtx.beginPath(); dtCtx.moveTo(pA.x,pA.y); dtCtx.lineTo(pB.x,pB.y); dtCtx.stroke();
    dtCtx.setLineDash([]);
    // Draw moving dot
    const x = pA.x + (pB.x - pA.x) * p.t;
    const y = pA.y + (pB.y - pA.y) * p.t;
    dtCtx.shadowBlur  = 8;
    dtCtx.shadowColor = 'rgba(80,200,255,0.8)';
    dtCtx.beginPath();
    dtCtx.arc(x, y, 2.5, 0, Math.PI*2);
    dtCtx.fillStyle = 'rgba(100,210,255,0.9)';
    dtCtx.fill();
    dtCtx.restore();
  });
}

// ============================================================
// CLICK / HOVER
// ============================================================
function onCanvasClick(e) {
  const r = dtCanvas.getBoundingClientRect();
  const mx = e.clientX - r.left;
  const my = e.clientY - r.top;
  for (const [id, bbox] of Object.entries(eqHoverMap)) {
    if (mx >= bbox.x && mx <= bbox.x + bbox.w && my >= bbox.y && my <= bbox.y + bbox.h) {
      selectEquipment(id);
      return;
    }
  }
}

let dtHoverId = null;
function onCanvasHover(e) {
  const r = dtCanvas.getBoundingClientRect();
  const mx = e.clientX - r.left;
  const my = e.clientY - r.top;
  let found = null;
  for (const [id, bbox] of Object.entries(eqHoverMap)) {
    if (mx >= bbox.x && mx <= bbox.x + bbox.w && my >= bbox.y && my <= bbox.y + bbox.h) {
      found = id; break;
    }
  }
  dtCanvas.style.cursor = found ? 'pointer' : 'default';
  dtHoverId = found;
}

// ============================================================
// SELECT EQUIPMENT
// ============================================================
function selectEquipment(id) {
  dtSelectedEq = id;
  const def = EQUIPMENT_DEFS[id];
  if (!def) return;

  document.querySelectorAll('.eq-item').forEach(el => el.classList.toggle('selected', el.dataset.eq === id));

  const panel = document.getElementById('dtDetailPanel');
  if (panel) {
    panel.style.display = 'flex';
    gsap.fromTo(panel, { opacity:0, x:30 }, { opacity:1, x:0, duration:0.3 });
  }

  document.getElementById('dt-eq-name').textContent = def.name;
  document.getElementById('dt-eq-id').textContent   = 'ID: ' + def.id;

  const sm = {
    ok:      ['rgba(16,185,129,0.1)','rgba(16,185,129,0.3)','#10b981','Operativo'],
    warning: ['rgba(245,158,11,0.1)','rgba(245,158,11,0.3)','#f59e0b','Alerta'],
    critical:['rgba(239,68,68,0.1)', 'rgba(239,68,68,0.3)', '#ef4444','CRÍTICO'],
  }[def.status];
  const badge = document.getElementById('dt-status-badge');
  if (badge) {
    badge.style.cssText = `background:${sm[0]};border:1px solid ${sm[1]};color:${sm[2]}`;
    badge.innerHTML = `<span class="status-indicator ${def.status}"></span>${sm[3]}`;
  }

  const daysMap = { chiller2:15, generator:3, hvac3:22 };
  const degAlert = document.getElementById('degradationAlert');
  const daysEl   = document.getElementById('days-to-fail');
  if (degAlert && daysEl) {
    const d = daysMap[id];
    degAlert.style.display = d ? 'flex' : 'none';
    if (d) daysEl.textContent = d + ' días';
  }

  sparklineData = { temp:[def.temp], vibr:[def.vibr], amp:[def.amp] };
  refreshDetailMetrics(id);
  drawDegradationChart(id);
}

function closeDetailPanel() {
  document.getElementById('dtDetailPanel').style.display = 'none';
  dtSelectedEq = null;
  document.querySelectorAll('.eq-item').forEach(el => el.classList.remove('selected'));
}

function refreshDetailMetrics(id) {
  const def = EQUIPMENT_DEFS[id];
  if (!def) return;
  const set = (eid, v) => { const el=document.getElementById(eid); if(el) el.textContent=v; };
  set('dt-temp',  def.temp.toFixed(1)+'°C');
  set('dt-vibr',  def.vibr.toFixed(2)+' mm/s');
  set('dt-amp',   def.amp.toFixed(1)+' A');
  set('dt-press', def.press.toFixed(2)+' bar');
  drawSparkline('sparkline-temp', sparklineData.temp, '#ef4444');
  drawSparkline('sparkline-vibr', sparklineData.vibr, '#f59e0b');
  drawSparkline('sparkline-amp',  sparklineData.amp,  '#6366f1');
}

function drawSparkline(cid, data, color) {
  const c = document.getElementById(cid);
  if (!c || data.length < 2) return;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  const mn=Math.min(...data), mx=Math.max(...data), rng=mx-mn||1;
  ctx.beginPath(); ctx.strokeStyle=color; ctx.lineWidth=1.5;
  data.forEach((v,i)=>{
    const x=(i/(data.length-1))*c.width;
    const y=c.height-((v-mn)/rng)*c.height*0.8-c.height*0.1;
    i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
  });
  ctx.stroke();
}

let degChart=null;
function drawDegradationChart(eqId) {
  const ctx=document.getElementById('degradation-chart');
  if (!ctx) return;
  if (degChart) { degChart.destroy(); degChart=null; }
  const def=eqId?EQUIPMENT_DEFS[eqId]:null;
  const base=def?({critical:28,warning:62,ok:86}[def.status]||86):86;
  const decay=def?({critical:5,warning:1.8,ok:0.8}[def.status]||0.8):0.8;
  const days=Array.from({length:30},(_,i)=>'D+'+i);
  const actual=days.slice(0,8).map((_,i)=>Math.max(0,base-i*decay+(Math.random()-0.5)*2));
  const pred=days.map((_,i)=>Math.max(0,base-i*decay));
  degChart=new Chart(ctx,{
    type:'line',
    data:{ labels:days, datasets:[
      {label:'Real',data:[...actual,...Array(22).fill(null)],borderColor:'#6366f1',pointRadius:2,tension:0.4,borderWidth:1.5},
      {label:'Pred.',data:pred,borderColor:'#f59e0b',borderDash:[4,3],pointRadius:0,tension:0.4,borderWidth:1.5},
    ]},
    options:{
      responsive:true,
      plugins:{legend:{display:false}},
      scales:{
        x:{ticks:{font:{size:8}},grid:{color:'rgba(255,255,255,0.03)'}},
        y:{min:0,max:100,ticks:{font:{size:8},callback:v=>v+'%'},grid:{color:'rgba(255,255,255,0.03)'}},
      },
      animation:{duration:500},
    }
  });
}

// ============================================================
// IoT SIMULATION
// ============================================================
function startIoTSimulation() {
  dtIoTInterval = setInterval(() => {
    Object.entries(EQUIPMENT_DEFS).forEach(([id, def]) => {
      const j = def.status==='critical'?1.4:0.3;
      def.temp  += (Math.random()-0.5)*j;
      def.vibr  += (Math.random()-0.5)*0.04;
      def.amp   += (Math.random()-0.5)*0.8;
      def.temp  = Math.max(8, def.temp);
      def.vibr  = Math.max(0.05, def.vibr);
      def.amp   = Math.max(1, def.amp);
      // Recompute status
      def.status = def.temp>78||def.vibr>1.5||def.amp>100?'critical':def.temp>26||def.vibr>0.65||def.amp>48?'warning':'ok';

      const dot=document.querySelector(`.eq-item[data-eq="${id}"] .eq-status-dot`);
      if (dot) dot.style.background={ok:'#10b981',warning:'#f59e0b',critical:'#ef4444'}[def.status];
      const meta=document.querySelector(`.eq-item[data-eq="${id}"] .eq-meta`);
      if (meta) meta.textContent=`${def.temp.toFixed(1)}°C · ${def.amp.toFixed(0)}A ${def.status==='critical'?'🔴':def.status==='warning'?'⚠':''}`;
    });

    if (dtSelectedEq) {
      const def=EQUIPMENT_DEFS[dtSelectedEq];
      if (def) {
        sparklineData.temp.push(def.temp); if(sparklineData.temp.length>16)sparklineData.temp.shift();
        sparklineData.vibr.push(def.vibr); if(sparklineData.vibr.length>16)sparklineData.vibr.shift();
        sparklineData.amp.push(def.amp);   if(sparklineData.amp.length>16)sparklineData.amp.shift();
        refreshDetailMetrics(dtSelectedEq);
      }
    }

    if (EQUIPMENT_DEFS.generator.temp>90 && !window._lastCritAlert) {
      showToast('🔴 Generador temp crítica: '+EQUIPMENT_DEFS.generator.temp.toFixed(1)+'°C','danger');
      window._lastCritAlert=true;
      setTimeout(()=>{window._lastCritAlert=false;},12000);
    }
  }, 2000);
}

// ============================================================
// SCENARIOS
// ============================================================
function simulateScenario(scenario) {
  const alertEl=document.getElementById('scenarioAlert');
  const alertText=document.getElementById('scenarioAlertText');
  if (!alertEl||!alertText) return;
  alertEl.style.display='block';
  gsap.fromTo(alertEl,{opacity:0,y:-10},{opacity:1,y:0,duration:0.4});
  dtScenarioActive=scenario;

  const msgs={
    chiller1_fail:'🚨 SIMULACIÓN: Chiller 1 fuera de servicio — Chiller 2 absorbiendo +40% de carga',
    power_outage: '🔌 SIMULACIÓN: Corte eléctrico general — Generador activado (ETA restauración: 8 min)',
    pipe_burst:   '💧 SIMULACIÓN: Rotura de tubería piso B1 — Bomba BH-01 en modo emergencia',
  };

  const fns={
    chiller1_fail:()=>{
      EQUIPMENT_DEFS.chiller1.status='critical'; EQUIPMENT_DEFS.chiller1.temp=98;
      EQUIPMENT_DEFS.chiller2.vibr=1.9;
      showToast('OT-2850 de emergencia generada automáticamente','danger','fa-triangle-exclamation');
    },
    power_outage:()=>{
      Object.values(EQUIPMENT_DEFS).forEach(d=>{d.amp*=0.2;});
      EQUIPMENT_DEFS.generator.amp=280; EQUIPMENT_DEFS.generator.temp=90;
      showToast('Generador en modo emergencia — Carga 95%','warning');
    },
    pipe_burst:()=>{
      EQUIPMENT_DEFS.pump1.status='critical'; EQUIPMENT_DEFS.pump1.temp=74;
      EQUIPMENT_DEFS.pump2.status='critical';
      showToast('Activar protocolo emergencia plomería','danger');
    },
  };

  alertText.textContent=msgs[scenario]||'Simulación activa';
  if (fns[scenario]) fns[scenario]();
}

function resetScenario() {
  const orig={chiller1:'ok',chiller2:'warning',pump1:'ok',pump2:'ok',generator:'critical',server1:'ok',elevator1:'ok',hvac3:'warning'};
  const temps={chiller1:18.2,chiller2:28.4,pump1:38.5,pump2:36.0,generator:85.0,server1:32.1,elevator1:22.0,hvac3:24.8};
  const amps ={chiller1:45, chiller2:52, pump1:8, pump2:7, generator:120, server1:12, elevator1:22, hvac3:38};
  Object.keys(EQUIPMENT_DEFS).forEach(id=>{
    EQUIPMENT_DEFS[id].status=orig[id]||'ok';
    EQUIPMENT_DEFS[id].temp  =temps[id]||20;
    EQUIPMENT_DEFS[id].amp   =amps[id]||10;
  });
  dtScenarioActive=null;
  const alertEl=document.getElementById('scenarioAlert');
  if (alertEl) gsap.to(alertEl,{opacity:0,duration:0.3,onComplete:()=>alertEl.style.display='none'});
  showToast('Sistema restaurado al estado normal','success');
}

// ============================================================
// VIEW CONTROLS (pan the iso origin)
// ============================================================
function setView(view, btn) {
  document.querySelectorAll('.dt-ctrl-btn').forEach(b=>b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const W=dtCanvas?dtCanvas.width:800, H=dtCanvas?dtCanvas.height:500;
  const targets={
    perspective:{ ox:W*0.5, oy:H*0.25 },
    top:        { ox:W*0.5, oy:H*0.5  },
    front:      { ox:W*0.5, oy:H*0.35 },
  };
  const t=targets[view]||targets.perspective;
  if (!dtCanvas) return;
  gsap.to(ISO, { originX:t.ox, originY:t.oy, duration:0.9, ease:'power2.inOut' });
}

function toggleXray() {
  xrayOn=!xrayOn;
  showToast(xrayOn?'Modo Rayos X — paredes transparentes':'Modo Rayos X desactivado','info');
}

function toggleWireframe() {
  showToast('Modo wireframe activado','info');
}

// ============================================================
// RESIZE
// ============================================================
function onDTResize() {
  if (!dtCanvas) return;
  const area=document.querySelector('.dt-canvas-area');
  if (!area) return;
  let W=area.clientWidth, H=area.clientHeight-46;
  W=Math.max(W,400); H=Math.max(H,420);
  dtCanvas.width=W; dtCanvas.height=H;
  dtCanvas.style.width=W+'px'; dtCanvas.style.height=H+'px';
  ISO.originX=W*0.5; ISO.originY=H*0.25;
}
