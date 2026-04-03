/* ============================================
   UniCMMS Pro — All Modules
   Assets · PM · Gantt · Inventory · Purchasing
   HR · Contracts · AR · Sustainability · GRC
   ============================================ */

/* =============================================
   ASSET TREE
   ============================================= */
const ASSET_TREE = [
  { id:'campus', label:'Campus Principal', icon:'fa-city', type:'Campus', children:[
    { id:'ing', label:'Fac. Ingeniería', icon:'fa-building', type:'Edificio', status:'warning', children:[
      { id:'ing-b1', label:'Sótano — Sala Técnica', icon:'fa-layer-group', type:'Piso', children:[
        { id:'chi1', label:'Chiller 1 — HVAC', icon:'fa-snowflake', type:'HVAC', status:'ok',
          specs:{ Marca:'Carrier', Modelo:'30XA-402', Serie:'CHI-2019-001', Potencia:'350 kW', Voltaje:'460 V / 3F', 'Año instal.':'2019', 'Garantía':'2026-06-30', 'Horas uso':'18,420 h', 'Costo adquisición':'$2,400,000 MXN' }},
        { id:'chi2', label:'Chiller 2 — HVAC', icon:'fa-snowflake', type:'HVAC', status:'warning',
          specs:{ Marca:'Carrier', Modelo:'30XA-402', Serie:'CHI-2019-002', Potencia:'350 kW', Voltaje:'460 V / 3F', 'Año instal.':'2019', 'Garantía':'2026-06-30', 'Horas uso':'19,100 h', 'Última falla':'2026-03-18' }},
        { id:'pump1', label:'Bomba Hidráulica BH-01', icon:'fa-droplet', type:'Plomería', status:'ok',
          specs:{ Marca:'Grundfos', Modelo:'CM5-6', Serie:'BH-2020-001', Caudal:'5 m³/h', Presión:'4 bar', HP:'2 HP' }},
      ]},
      { id:'ing-1', label:'Piso 1', icon:'fa-layer-group', type:'Piso', children:[
        { id:'aula-101', label:'Proyector Aula 101', icon:'fa-projector', type:'AV', status:'ok',
          specs:{ Marca:'EPSON', Modelo:'EB-X50', Serie:'AV-2022-101', Lúmenes:'3600', 'Hrs lámpara':'1,240 h', 'Máx. lámpara':'5,000 h', 'Garantía':'2025-08-15' }},
        { id:'ext-b1', label:'Extintores PQS (×6)', icon:'fa-fire-extinguisher', type:'Seguridad', status:'ok',
          specs:{ Tipo:'Polvo Químico Seco 6 kg', 'Últ. inspecc.':'2026-01-15', 'Próx. inspecc.':'2026-07-15', Cantidad:'6 uds', Norma:'NFPA 10' }},
        { id:'ac-101', label:'A/C Split — Aula 101', icon:'fa-wind', type:'HVAC', status:'ok',
          specs:{ Marca:'LG', Modelo:'LS-Q18BPXA', BTU:'18,000', SEER:'21', Serie:'HVAC-2021-105' }},
      ]},
      { id:'ing-2', label:'Piso 2', icon:'fa-layer-group', type:'Piso', children:[
        { id:'lab-q1', label:'Lab. Química Q-1', icon:'fa-flask', type:'Laboratorio', children:[
          { id:'ext-q1', label:'Extractor de Gases', icon:'fa-wind', type:'HVAC', status:'ok',
            specs:{ Marca:'Labconco', Modelo:'Protector XL', Serie:'EXT-2021-001', Caudal:'900 CFM', Filtro:'HEPA + Carbón activo' }},
        ]},
        { id:'aula-201', label:'A/C Aula 201', icon:'fa-wind', type:'HVAC', status:'warning',
          specs:{ Marca:'LG', Modelo:'LS-Q18BPXA', Serie:'HVAC-2020-041', BTU:'18,000', 'Estado':'Requiere limpieza de filtros', 'Último MP':'2025-10-10' }},
      ]},
    ]},
    { id:'med', label:'Fac. Medicina', icon:'fa-building-user', type:'Edificio', status:'critical', children:[
      { id:'med-rx', label:'Equipo Rayos X Digital', icon:'fa-x-ray', type:'Biomédico', status:'ok',
        specs:{ Marca:'Siemens', Modelo:'MULTIX Impact E', Serie:'BIO-2020-001', 'Certif. COFEPRIS':'2026-12-31', 'Técnico habilitado':'María López', Voltaje:'220V/1F', 'Último PM':'2026-02-20' }},
      { id:'gen1', label:'Generador GEN-001', icon:'fa-bolt', type:'Eléctrico', status:'critical',
        specs:{ Marca:'Caterpillar', Modelo:'C-175', Serie:'GEN-2018-001', kVA:'500', Combustible:'Diésel', 'Horas uso':'12,840 h', 'Últ. MP':'2026-02-15', 'Próx. MP':'2026-08-15', Temperatura:'85°C (crítico)' }},
      { id:'elev1', label:'Elevador Torre A', icon:'fa-elevator', type:'Elevación', status:'ok',
        specs:{ Marca:'Schindler', Modelo:'3300 AP', Serie:'ELV-2015-001', Capacidad:'8 personas / 630 kg', Pisos:'1–6', 'Certif. IMSS':'2026-08-20', Velocidad:'1.0 m/s', Contrato:'CON-2024-001' }},
      { id:'hvac-med', label:'UMA-3 Clima Medicina', icon:'fa-snowflake', type:'HVAC', status:'warning',
        specs:{ Marca:'York', Modelo:'YCAL0099', Serie:'HVAC-UMA-003', Ton:'8.5', 'Últ. MP':'2026-01-08', 'Próx. MP':'2026-04-08', Temp:'24.8°C (alerta)' }},
    ]},
    { id:'lib', label:'Biblioteca Central', icon:'fa-book', type:'Edificio', status:'ok', children:[
      { id:'lib-ac', label:'HVAC Central Biblioteca', icon:'fa-wind', type:'HVAC', status:'ok',
        specs:{ Marca:'Trane', Modelo:'CGAM-200', Serie:'HVAC-2017-BIB', Ton:'20', 'Horas uso':'28,400 h' }},
      { id:'lib-ups', label:'UPS APC 5000VA', icon:'fa-battery-full', type:'Eléctrico', status:'ok',
        specs:{ Marca:'APC', Modelo:'Smart-UPS 5000', kVA:'5', Baterías:'8 × 9Ah', 'Autonomía':'45 min', Serie:'IT-UPS-2023-001' }},
    ]},
    { id:'labs', label:'Laboratorios Centrales', icon:'fa-microscope', type:'Edificio', status:'warning', children:[
      { id:'lab-bio', label:'Lab. Biología Molecular', icon:'fa-dna', type:'Laboratorio', status:'ok', children:[
        { id:'autoclave', label:'Autoclave AUT-01', icon:'fa-fire', type:'Biomédico', status:'ok',
          specs:{ Marca:'Tuttnauer', Modelo:'3870EAV', Serie:'BIO-AUT-001', Capacidad:'40 L', Ciclos:'4,200', 'Certif. NOM':'2026-09-30' }},
      ]},
      { id:'lab-comp', label:'Centro de Cómputo', icon:'fa-server', type:'TI', status:'ok', children:[
        { id:'srv-01', label:'Servidor Rack 01', icon:'fa-server', type:'TI', status:'ok',
          specs:{ Marca:'Dell', Modelo:'PowerEdge R750', RAM:'256 GB', CPU:'2×Xeon Gold 6338', Almac:'10 TB NVMe', Serie:'IT-SRV-001', 'Últ. PM':'2026-03-01' }},
      ]},
    ]},
    { id:'admin', label:'Administración', icon:'fa-building', type:'Edificio', status:'ok', children:[
      { id:'admin-hvac', label:'HVAC Admón.', icon:'fa-wind', type:'HVAC', status:'ok',
        specs:{ Marca:'Daikin', Modelo:'VRV IV', Ton:'12', Serie:'HVAC-2022-ADM' }},
    ]},
  ]},
];

function initAssets() {
  const treeEl = document.getElementById('assetTree');
  if (!treeEl || treeEl.children.length > 0) return;
  renderTree(ASSET_TREE, treeEl);
  // Auto-expand root and select first leaf to show example
  setTimeout(() => {
    const firstToggle = treeEl.querySelector('.tree-node-header .tree-toggle');
    if (firstToggle) firstToggle.parentElement.click();
    // Auto-select Chiller 1 as demo
    setTimeout(() => {
      const node = findAssetNode(ASSET_TREE, 'chi1');
      if (node) showAssetDetail(node);
    }, 300);
  }, 100);
}

function findAssetNode(nodes, id) {
  for (const n of nodes) {
    if (n.id === id) return n;
    if (n.children) { const f = findAssetNode(n.children, id); if (f) return f; }
  }
  return null;
}

function renderTree(nodes, container) {
  nodes.forEach(node => {
    const hasKids = node.children && node.children.length > 0;
    const statusColor = { ok:'#10b981', warning:'#f59e0b', critical:'#ef4444' }[node.status] || '#475569';
    const div = document.createElement('div');
    div.className = 'tree-node';
    div.innerHTML = `
      <div class="tree-node-header" data-nid="${node.id}">
        ${hasKids ? `<span class="tree-toggle"><i class="fa-solid fa-chevron-right" style="font-size:9px"></i></span>` : '<span style="width:16px;display:inline-block"></span>'}
        <i class="fa-solid ${node.icon} tree-icon" style="color:${statusColor};font-size:12px;width:16px;text-align:center"></i>
        <span class="tree-label">${node.label}</span>
        ${node.status ? `<span style="width:7px;height:7px;border-radius:50%;background:${statusColor};display:inline-block;margin-left:auto;flex-shrink:0"></span>` : ''}
      </div>
      ${hasKids ? `<div class="tree-children" id="tree-${node.id}" style="display:none"></div>` : ''}
    `;
    container.appendChild(div);

    const header = div.querySelector('.tree-node-header');
    if (hasKids) {
      const childrenEl = div.querySelector('.tree-children');
      renderTree(node.children, childrenEl);
      header.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = childrenEl.style.display !== 'none';
        childrenEl.style.display = isOpen ? 'none' : 'block';
        const icon = header.querySelector('.tree-toggle i');
        if (icon) icon.style.transform = isOpen ? '' : 'rotate(90deg)';
        if (!isOpen) gsap.fromTo(childrenEl, { opacity:0 }, { opacity:1, duration:0.2 });
        if (node.specs) showAssetDetail(node);
      });
    } else {
      header.style.cursor = 'pointer';
      header.addEventListener('click', () => showAssetDetail(node));
    }
  });
}

function expandAllTree()   { document.querySelectorAll('.tree-children').forEach(c => c.style.display='block'); }
function collapseAllTree() { document.querySelectorAll('.tree-children').forEach(c => c.style.display='none'); }
function filterAssets(q) {
  const qL = q.toLowerCase();
  document.querySelectorAll('.tree-node').forEach(n => {
    const lbl = n.querySelector('.tree-label')?.textContent.toLowerCase()||'';
    n.style.display = (!qL || lbl.includes(qL)) ? '' : 'none';
  });
}
function filterAssetType(val) { filterAssets(val); }

function showAssetDetail(node) {
  document.querySelectorAll('.tree-node-header').forEach(h => h.classList.remove('selected'));
  document.querySelector(`.tree-node-header[data-nid="${node.id}"]`)?.classList.add('selected');

  document.getElementById('assetPlaceholder').style.display = 'none';
  const content = document.getElementById('assetContent');
  content.style.display = 'block';

  document.getElementById('assetName').textContent = node.label;
  document.getElementById('assetCode').textContent = 'ACT-'+(node.id||'').toUpperCase();
  document.getElementById('assetType').textContent = node.type||'Activo';

  const sBadge = document.getElementById('assetStatus');
  const sMap = { ok:['bg-success','Operativo'], warning:['bg-warning text-dark','Alerta'], critical:['bg-danger','Fuera de Servicio'] };
  const [cls, lbl] = sMap[node.status] || ['bg-secondary','Sin estado'];
  sBadge.className = 'badge '+cls; sBadge.textContent = lbl;
  document.getElementById('assetIcon').innerHTML = `<i class="fa-solid ${node.icon||'fa-cog'}"></i>`;

  // Specs tab
  const specsGrid = document.getElementById('specsGrid');
  if (node.specs && Object.keys(node.specs).length) {
    specsGrid.innerHTML = Object.entries(node.specs).map(([k,v])=>`
      <div class="spec-item"><div class="spec-label">${k}</div><div class="spec-value">${v}</div></div>`).join('');
  } else {
    specsGrid.innerHTML = '<p class="text-muted p-2">Sin especificaciones registradas</p>';
  }

  // Lifecycle
  document.getElementById('lifecycleTimeline').innerHTML = `
    <div class="lifecycle-item"><div class="lc-date">Ene 2019</div><div class="lc-event">Adquisición</div><div class="lc-detail">Proveedor: TecnoMant S.A. · PO-2019-0042 · $2,400,000 MXN</div></div>
    <div class="lifecycle-item"><div class="lc-date">Mar 2019</div><div class="lc-event">Instalación y Comisionamiento</div><div class="lc-detail">Instalado por: Carrier México · Garantía activada</div></div>
    <div class="lifecycle-item"><div class="lc-date">Jun 2022</div><div class="lc-event">Mantenimiento Mayor</div><div class="lc-detail">OT-1204 · Cambio de compresor principal · $45,000 MXN</div></div>
    <div class="lifecycle-item"><div class="lc-date">Mar 2026</div><div class="lc-event">PM Trimestral</div><div class="lc-detail">OT-2801 · Cambio de filtros + limpieza · $4,200 MXN</div></div>
    <div class="lifecycle-item"><div class="lc-date">Hoy</div><div class="lc-event">Estado Actual</div><div class="lc-detail">${lbl} · Horas acumuladas: ver especificaciones</div></div>`;

  // OT history
  document.getElementById('assetOtHistory').innerHTML = `
    <div class="ot-mini mb-2 p-2 rounded" style="background:rgba(16,185,129,0.05);border:1px solid rgba(16,185,129,0.15)">
      <div style="display:flex;justify-content:space-between;font-size:12px"><span class="fw-bold text-success">OT-2801 ✓</span><span class="text-muted">15 Mar 2026</span></div>
      <div style="font-size:11px;color:#94a3b8">PM Trimestral · Cambio filtros + medición amperaje · $4,200 MXN</div>
    </div>
    <div class="ot-mini mb-2 p-2 rounded" style="background:rgba(245,158,11,0.05);border:1px solid rgba(245,158,11,0.15)">
      <div style="display:flex;justify-content:space-between;font-size:12px"><span class="fw-bold text-warning">OT-2744 ⚠</span><span class="text-muted">28 Feb 2026</span></div>
      <div style="font-size:11px;color:#94a3b8">Falla sensor temperatura · Tiempo paro: 4 h · $8,600 MXN</div>
    </div>
    <div class="ot-mini p-2 rounded" style="background:rgba(99,102,241,0.05);border:1px solid rgba(99,102,241,0.15)">
      <div style="display:flex;justify-content:space-between;font-size:12px"><span class="fw-bold text-primary">OT-2690</span><span class="text-muted">10 Feb 2026</span></div>
      <div style="font-size:11px;color:#94a3b8">PM Mensual · Lubricación + calibración · $2,400 MXN</div>
    </div>`;

  gsap.fromTo(content, { opacity:0, x:20 }, { opacity:1, x:0, duration:0.3 });
}

/* =============================================
   PREVENTIVE MAINTENANCE
   ============================================= */
let pmYear = 2026, pmMonth = 3; // April

const PM_EVENTS = {
  2: [{ label:'PM Chiller 1', type:'preventive' }],
  5: [{ label:'Ruta Extintores Ing.', type:'inspection' }],
  8: [{ label:'MP Elevador A', type:'preventive' }],
  10:[{ label:'Inspección HVAC Labs', type:'inspection' }],
  12:[{ label:'Revisión Generador', type:'preventive' }],
  14:[{ label:'EXÁMENES FINALES', type:'blocked' }],
  15:[{ label:'EXÁMENES FINALES', type:'blocked' }],
  16:[{ label:'EXÁMENES FINALES', type:'blocked' }],
  17:[{ label:'EXÁMENES FINALES', type:'blocked' }],
  18:[{ label:'EXÁMENES FINALES', type:'blocked' }],
  19:[{ label:'EXÁMENES FINALES', type:'blocked' }],
  22:[{ label:'PM Bomba BH-01', type:'preventive' }, { label:'Inspección Med.', type:'inspection' }],
  25:[{ label:'PM Servidores DC', type:'preventive' }],
  28:[{ label:'PM HVAC Biblioteca', type:'preventive' }],
  30:[{ label:'Ruta Inspección Campus', type:'inspection' }],
};

function initPreventive() {
  renderPMCalendar(pmYear, pmMonth);
  renderPMUpcoming();
  animatePMCompliance();
}

function pmNavMonth(dir) {
  pmMonth += dir;
  if (pmMonth > 11) { pmMonth = 0; pmYear++; }
  if (pmMonth < 0)  { pmMonth = 11; pmYear--; }
  renderPMCalendar(pmYear, pmMonth);
}

function renderPMCalendar(yr, mo) {
  const MONTHS = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  const label = document.getElementById('pm-month-label');
  const cal   = document.getElementById('pmCalendar');
  if (!label || !cal) return;
  label.textContent = MONTHS[mo] + ' ' + yr;

  const firstDay    = new Date(yr, mo, 1).getDay();
  const daysInMonth = new Date(yr, mo + 1, 0).getDate();
  const today       = new Date();

  const DAYS = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  cal.innerHTML = DAYS.map(d => `<div class="pm-day-header">${d}</div>`).join('');

  for (let i = 0; i < firstDay; i++) cal.innerHTML += '<div class="pm-day other-month"></div>';

  for (let d = 1; d <= daysInMonth; d++) {
    const isToday   = yr===today.getFullYear() && mo===today.getMonth() && d===today.getDate();
    const evs       = PM_EVENTS[d] || [];
    const hasExam   = evs.some(e => e.type==='blocked');
    const cls = ['pm-day', isToday?'today':'', hasExam?'exam-block':''].filter(Boolean).join(' ');
    cal.innerHTML += `
      <div class="${cls}">
        <div class="pm-day-num">${d}</div>
        ${evs.map(e => `<div class="pm-event ${e.type}" title="${e.label}">${e.label.substring(0,13)}</div>`).join('')}
      </div>`;
  }
}

function renderPMUpcoming() {
  const el = document.getElementById('pmUpcoming');
  if (!el) return;
  el.innerHTML = [
    { date:'Hoy — 2 Abr',  label:'PM Chiller 2 — Cambio de filtros', type:'preventive', tech:'Pedro Gómez' },
    { date:'3 Abr',        label:'Ruta extintores Campus Sur', type:'inspection', tech:'Ana Rodríguez' },
    { date:'5 Abr',        label:'Calibración sensores IoT', type:'inspection', tech:'Carlos Mendez' },
    { date:'8 Abr',        label:'PM Elevador Torre A', type:'preventive', tech:'Schindler MX' },
    { date:'12 Abr',       label:'Revisión anual Generador GEN-001', type:'preventive', tech:'Caterpillar MX' },
  ].map(u => `
    <div class="pm-upcoming-item">
      <div class="pm-upcoming-date" style="color:${u.type==='preventive'?'#6366f1':'#06b6d4'}">${u.date}</div>
      <div style="font-size:12px;font-weight:600">${u.label}</div>
      <div style="font-size:11px;color:#64748b"><i class="fa-solid fa-user"></i> ${u.tech}</div>
    </div>`).join('');
}

function animatePMCompliance() {
  const el = document.getElementById('pm-compliance');
  if (!el) return;
  gsap.fromTo({ v:0 }, { v:87, duration:1.5, ease:'power2.out',
    onUpdate: function() { el.textContent = Math.round(this.targets()[0].v)+'%'; }});
}

function showPMView(view) {
  if (view !== 'calendar') showToast(`Vista "${view}" disponible en versión enterprise`, 'info');
}

/* =============================================
   GANTT
   ============================================= */
const GANTT_RESOURCES = [
  { id:'pedro',  name:'Pedro Gómez',   role:'HVAC',         color:'#6366f1' },
  { id:'ana',    name:'Ana Rodríguez', role:'Electricista', color:'#10b981' },
  { id:'carlos', name:'Carlos Mendez', role:'TI/Mecánico',  color:'#f59e0b' },
  { id:'luis',   name:'Luis García',   role:'Plomero',      color:'#06b6d4' },
  { id:'ext1',   name:'Schindler MX',  role:'Elevadores',   color:'#8b5cf6' },
];

const GANTT_TASKS = [
  { res:'pedro',  label:'OT-2841 Chiller 2',    type:'corrective', start:0, dur:3 },
  { res:'pedro',  label:'PM Generador',          type:'preventive', start:4, dur:2 },
  { res:'pedro',  label:'OT-2847 HVAC Med.',     type:'corrective', start:7, dur:2 },
  { res:'ana',    label:'OT-2843 Extintores',    type:'preventive', start:2, dur:2 },
  { res:'ana',    label:'Insp. Eléctrica Lab',   type:'preventive', start:5, dur:3 },
  { res:'carlos', label:'OT-2844 Proyector',     type:'corrective', start:1, dur:1 },
  { res:'carlos', label:'PM Servidores DC',      type:'preventive', start:3, dur:2 },
  { res:'carlos', label:'OT-2849 TI',            type:'corrective', start:5, dur:1 },
  { res:'carlos', label:'CONFLICTO OT-2850',     type:'overassign', start:5, dur:1 },
  { res:'luis',   label:'OT-2842 Fuga agua',     type:'emergency',  start:0, dur:1 },
  { res:'luis',   label:'PM Bomba BH-01',        type:'preventive', start:3, dur:1 },
  { res:'ext1',   label:'OT-2845 Elevador A',    type:'emergency',  start:0, dur:2 },
  { res:'ext1',   label:'PM Anual Elevador B',   type:'preventive', start:8, dur:3 },
];

const EXAM_DAYS_GANTT = [12,13,14,15,16,17];
let ganttZoomMode = 'week';

function initGantt() { renderGantt(); checkOverassignment(); }

function renderGantt() {
  const resCol = document.getElementById('ganttResources');
  const header = document.getElementById('ganttHeader');
  const body   = document.getElementById('ganttBody');
  if (!resCol || !header || !body) return;

  const totalDays = ganttZoomMode === 'week' ? 14 : 30;
  const colW      = ganttZoomMode === 'week' ? 80 : 42;
  const ROW_H     = 52;

  // Resource column
  resCol.innerHTML = `<div class="gantt-res-header">Recurso / Técnico</div>`;
  GANTT_RESOURCES.forEach(res => {
    resCol.innerHTML += `
      <div class="gantt-res-row" style="height:${ROW_H}px">
        <div class="gantt-res-avatar" style="background:${res.color}">${res.name.split(' ').map(n=>n[0]).join('')}</div>
        <div>
          <div style="font-size:12px;font-weight:600;white-space:nowrap">${res.name.split(' ')[0]}</div>
          <div style="font-size:10px;color:#64748b">${res.role}</div>
        </div>
      </div>`;
  });

  // Date headers
  const today = new Date(2026,3,2);
  header.innerHTML = Array.from({length:totalDays},(_,i)=>{
    const d = new Date(today); d.setDate(today.getDate()+i);
    const isExam = EXAM_DAYS_GANTT.includes(i);
    return `<div class="gantt-date-col ${i===0?'today':''}" style="min-width:${colW}px;${isExam?'background:rgba(245,158,11,0.07);color:#f59e0b;':''}">${d.toLocaleDateString('es-MX',{weekday:'short',day:'numeric'})}</div>`;
  }).join('');

  // Bar rows
  body.innerHTML = '';
  GANTT_RESOURCES.forEach(res => {
    const resTasks = GANTT_TASKS.filter(t => t.res === res.id);
    const row = document.createElement('div');
    row.className = 'gantt-bar-row';
    row.style.cssText = `height:${ROW_H}px;min-width:${totalDays*colW}px`;

    // Exam overlays
    EXAM_DAYS_GANTT.filter(d=>d<totalDays).forEach(d => {
      const ov = document.createElement('div');
      ov.style.cssText = `position:absolute;left:${d*colW}px;top:0;width:${colW}px;height:100%;background:rgba(245,158,11,0.06);border-left:1px solid rgba(245,158,11,0.12);pointer-events:none`;
      row.appendChild(ov);
    });

    // Tasks
    resTasks.forEach((task,idx) => {
      if (task.start >= totalDays) return;
      const colors = { preventive:'#6366f1', corrective:'#ef4444', emergency:'#f59e0b', overassign:'rgba(239,68,68,0.3)' };
      const bar = document.createElement('div');
      bar.className = `gantt-bar ${task.type}`;
      bar.style.cssText = `left:${task.start*colW+2}px;width:${Math.min(task.dur,totalDays-task.start)*colW-4}px;top:${12+idx*0}px;background:${colors[task.type]||'#6366f1'}`;
      bar.textContent = task.label;
      bar.title = `${task.label} · ${task.dur} días`;
      bar.onclick = () => showToast(`${task.label} — ${task.dur} día(s)`, task.type==='emergency'?'danger':'info');
      row.appendChild(bar);
    });
    body.appendChild(row);
  });
}

function ganttZoom(mode) { ganttZoomMode = mode; renderGantt(); }

function checkOverassignment() {
  const alert = document.getElementById('overassignAlert');
  if (!alert) return;
  // Carlos has 2 tasks on day 5
  alert.style.display = 'flex';
  alert.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i>&nbsp; Sobre-asignación detectada: <strong>Carlos Mendez</strong> tiene 2 OT simultáneas el Día 5 &nbsp;<a href="#" onclick="autoLevel()">→ Nivelar</a>`;
}

function autoLevel() {
  showToast('Nivelación automática completada — OT-2849 movida al Día 6', 'success', 'fa-wand-magic-sparkles');
  document.getElementById('overassignAlert').style.display = 'none';
}

/* =============================================
   INVENTORY
   ============================================= */
const INVENTORY_DATA = [
  { code:'FILTR-HVAC-16X20', desc:'Filtro HVAC 16×20×1"',           cat:'HVAC',       qty:2,  min:10, reserved:2,  loc:'Pasillo A · Est. A-01' },
  { code:'ACEIT-SAE30-5L',   desc:'Aceite hidráulico SAE 30 (5 L)',  cat:'Lubricantes', qty:4,  min:6,  reserved:0,  loc:'Est. B-03' },
  { code:'CORRE-VA68',       desc:'Correa en V tipo A-68',           cat:'Mecánico',    qty:8,  min:5,  reserved:0,  loc:'Est. B-12' },
  { code:'LAMP-LED-T8-2FT',  desc:'Lámpara LED T8 18 W 2 pies',     cat:'Eléctrico',   qty:45, min:20, reserved:10, loc:'Est. C-05' },
  { code:'TERMI-20A-2P',     desc:'Termomagnético 20 A 2P Schneider',cat:'Eléctrico',   qty:12, min:8,  reserved:0,  loc:'Est. C-08' },
  { code:'TUBER-CPVC-1P',    desc:'Tubo CPVC 1" (tramo 3 m)',        cat:'Plomería',    qty:15, min:10, reserved:3,  loc:'Est. D-02' },
  { code:'GAS-R410A-25LB',   desc:'Refrigerante R-410A (25 lb)',     cat:'HVAC',        qty:1,  min:2,  reserved:1,  loc:'Bodega Fría E-01' },
  { code:'VALVE-BOLA-34',    desc:'Válvula de bola 3/4" PVC',        cat:'Plomería',    qty:6,  min:5,  reserved:0,  loc:'Est. D-04' },
  { code:'GUANT-NITR-L',     desc:'Guantes nitrilo talla L (caja×100)',cat:'EPP',       qty:12, min:5,  reserved:0,  loc:'Est. F-01' },
  { code:'UPS-BAT-9AH',      desc:'Batería UPS APC 12V 9Ah',        cat:'TI',          qty:4,  min:8,  reserved:2,  loc:'Est. G-02' },
];

function initInventory() {
  renderInventoryTable();
  renderLowStockAlerts();
}

function renderInventoryTable() {
  const tbody = document.getElementById('inventoryTableBody');
  if (!tbody) return;
  tbody.innerHTML = INVENTORY_DATA.map(item => {
    const avail = item.qty - item.reserved;
    const isLow = item.qty <= item.min;
    const isCrit= item.qty === 0;
    const qtyColor = isCrit ? '#ef4444' : isLow ? '#f59e0b' : '#10b981';
    return `
      <tr style="${isLow?'background:rgba(239,68,68,0.025)':''}">
        <td><strong class="text-primary" style="font-family:monospace;font-size:11px">${item.code}</strong></td>
        <td>${item.desc}</td>
        <td><span class="badge bg-secondary">${item.cat}</span></td>
        <td style="color:${qtyColor};font-weight:700">${item.qty} <small style="color:#64748b">un</small></td>
        <td style="color:#64748b">${item.min}</td>
        <td>${item.reserved>0?`<span style="color:#f59e0b;font-weight:600">${item.reserved} reserv.</span>`:'—'}</td>
        <td style="color:${qtyColor};font-weight:700">${avail} <small style="color:#64748b">disp.</small></td>
        <td><small class="text-muted">${item.loc}</small></td>
        <td>
          <button class="btn-sm-action" onclick="showToast('Salida registrada: ${item.code}','success')">
            <i class="fa-solid fa-arrow-right-from-bracket"></i>
          </button>
          <button class="btn-sm-action ms-1" onclick="showToast('REQ generada para ${item.code}','warning')">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
        </td>
      </tr>`;
  }).join('');
}

function renderLowStockAlerts() {
  const el = document.getElementById('lowStockItems');
  if (!el) return;
  el.innerHTML = INVENTORY_DATA
    .filter(i => i.qty <= i.min)
    .map(i => `
      <div class="low-stock-pill" onclick="showToast('REQ automática creada para ${i.code}','warning')" title="${i.desc} — Stock: ${i.qty} / Mínimo: ${i.min}">
        <i class="fa-solid fa-triangle-exclamation"></i> ${i.code} (${i.qty}/${i.min})
      </div>`).join('');
}

/* =============================================
   PURCHASING
   ============================================= */
const VENDORS = [
  { name:'TecnoMant S.A.',    cat:'HVAC / Refrigeración',  sla:'48h', rating:4.2, ots:24, pct:'92%', color:'#6366f1' },
  { name:'ElectroPro MX',     cat:'Materiales Eléctricos', sla:'24h', rating:4.7, ots:48, pct:'97%', color:'#10b981' },
  { name:'PlomerService',     cat:'Plomería Industrial',   sla:'72h', rating:3.9, ots:18, pct:'84%', color:'#f59e0b' },
  { name:'Schindler México',  cat:'Elevadores y Acceso',   sla:'4h',  rating:4.5, ots:12, pct:'95%', color:'#8b5cf6' },
  { name:'BioMed Soluciones', cat:'Equipos Biomédicos',    sla:'24h', rating:4.8, ots:8,  pct:'100%',color:'#06b6d4' },
  { name:'TechRecycle',       cat:'RAEE / Sostenibilidad', sla:'5d',  rating:4.1, ots:6,  pct:'90%', color:'#ec4899' },
];

function initPurchasing() { renderVendors(); }

function renderVendors() {
  const grid = document.getElementById('vendorsGrid');
  if (!grid) return;
  grid.innerHTML = VENDORS.map(v => {
    const stars = '★'.repeat(Math.floor(v.rating)) + '☆'.repeat(5-Math.floor(v.rating));
    const pct   = parseFloat(v.pct);
    return `
      <div class="vendor-card" style="border-top:3px solid ${v.color}">
        <div class="vendor-name" style="color:${v.color}">${v.name}</div>
        <div class="vendor-category"><span class="badge bg-secondary">${v.cat}</span></div>
        <div style="color:#f59e0b;font-size:13px;margin-bottom:8px">${stars} <span style="color:#64748b;font-size:11px">${v.rating}/5</span></div>
        <div class="vendor-stats">
          <div class="vendor-stat"><span>${v.sla}</span><label>Resp. SLA</label></div>
          <div class="vendor-stat"><span>${v.ots}</span><label>OTs atend.</label></div>
          <div class="vendor-stat"><span style="color:${pct>=90?'#10b981':'#f59e0b'}">${v.pct}</span><label>Puntualidad</label></div>
        </div>
        <button class="btn-sm-action w-100 mt-2" onclick="showToast('Contactando a ${v.name}...','info')">
          <i class="fa-solid fa-paper-plane"></i> Contactar proveedor
        </button>
      </div>`;
  }).join('');
}

/* =============================================
   HUMAN RESOURCES
   ============================================= */
const STAFF = [
  { initials:'PG', name:'Pedro Gómez',    role:'Técnico HVAC Sr.',      status:'busy',      ots:3, color:'#6366f1', skills:['HVAC','Refrigeración','Gas Refrigerante R-410A'] },
  { initials:'AR', name:'Ana Rodríguez',  role:'Electricista Sr.',       status:'available', ots:1, color:'#10b981', skills:['Alta Tensión','Tableros','Planos Eléctricos'] },
  { initials:'CM', name:'Carlos Mendez',  role:'Téc. TI / Mecánico',     status:'busy',      ots:2, color:'#f59e0b', skills:['Redes LAN/WAN','Servidores','Mec. General'] },
  { initials:'LG', name:'Luis García',    role:'Plomero Industrial',      status:'busy',      ots:2, color:'#06b6d4', skills:['Tuberías CPVC','Hidráulica','Soldadura 6G'] },
  { initials:'ML', name:'María López',    role:'Técnico Biomédico',       status:'available', ots:0, color:'#8b5cf6', skills:['Equipos Médicos','Rayos X','Esterilización'] },
  { initials:'JM', name:'Juan Martínez',  role:'Albañil / Obra Civil',    status:'off',       ots:0, color:'#ef4444', skills:['Albañilería','Carpintería','Impermeabilización'] },
  { initials:'RH', name:'Roberto Hdz.',   role:'Técnico Gral.',           status:'available', ots:1, color:'#64748b', skills:['Mtto. General','Pintura','Jardinería'] },
  { initials:'SO', name:'Sofía Ortega',   role:'Coordinadora MP',         status:'available', ots:0, color:'#ec4899', skills:['SAP PM','Planificación','KPIs CMMS'] },
];

function initHR() {
  renderStaffGrid();
  renderCertifications();
}

function renderStaffGrid() {
  const grid = document.getElementById('staffGrid');
  if (!grid) return;
  const statLbl = { available:'Disponible', busy:'En OT activa', off:'Día libre' };
  const statCls = { available:'staff-available', busy:'staff-busy', off:'staff-off' };
  grid.innerHTML = STAFF.map(s => `
    <div class="staff-card" onclick="showToast('${s.name} — ${s.role} · ${s.ots} OT activas','info')">
      <div class="staff-avatar" style="background:linear-gradient(135deg,${s.color},${s.color}88)">${s.initials}</div>
      <div class="staff-name">${s.name}</div>
      <div class="staff-role">${s.role}</div>
      <div style="display:flex;flex-wrap:wrap;gap:3px;justify-content:center;margin-bottom:8px">
        ${s.skills.slice(0,2).map(sk=>`<span style="font-size:9px;background:rgba(255,255,255,0.05);padding:2px 6px;border-radius:4px;color:#94a3b8">${sk}</span>`).join('')}
      </div>
      <div class="staff-status ${statCls[s.status]}">${statLbl[s.status]} · ${s.ots} OT</div>
    </div>`).join('');
}

const CERTIFICATIONS = [
  { tech:'Pedro Gómez',   cert:'Manipulación Gases Refrigerantes (SEMARNAT)', issued:'2024-01-15', expires:'2026-01-15', status:'ok'      },
  { tech:'Ana Rodríguez', cert:'Electricista Certificado RETIE',              issued:'2023-06-01', expires:'2026-06-01', status:'ok'      },
  { tech:'Ana Rodríguez', cert:'Trabajo en Altura (clase ASME A10.11)',       issued:'2024-05-10', expires:'2026-05-10', status:'ok'      },
  { tech:'María López',   cert:'Operación Equipo Rayos X (CNSNS)',           issued:'2022-09-20', expires:'2026-04-30', status:'warning' },
  { tech:'Pedro Gómez',   cert:'Espacios Confinados (NOM-033-STPS)',         issued:'2023-02-14', expires:'2025-02-14', status:'expired' },
  { tech:'Luis García',   cert:'Soldadura Certificada AWS D1.1',             issued:'2022-11-01', expires:'2026-11-01', status:'ok'      },
  { tech:'Carlos Mendez', cert:'CCNA Security (Cisco)',                      issued:'2024-03-01', expires:'2027-03-01', status:'ok'      },
  { tech:'María López',   cert:'Técnico Biomédico Certificado (AMHBIO)',     issued:'2023-08-15', expires:'2026-08-15', status:'ok'      },
];

function renderCertifications() {
  const tbody = document.getElementById('certTableBody');
  if (!tbody) return;
  tbody.innerHTML = CERTIFICATIONS.map(c => {
    const sMap = {
      ok:      ['bg-success',           'Vigente',           ''],
      warning: ['bg-warning text-dark', 'Vence pronto',      '⚠ '],
      expired: ['bg-danger',            'VENCIDO',           '🔴 '],
    }[c.status];
    return `
      <tr style="${c.status==='expired'?'background:rgba(239,68,68,0.04)':c.status==='warning'?'background:rgba(245,158,11,0.04)':''}">
        <td><strong>${c.tech}</strong></td>
        <td>${c.cert}</td>
        <td><small>${c.issued}</small></td>
        <td style="color:${c.status==='expired'?'#ef4444':c.status==='warning'?'#f59e0b':'inherit'};font-weight:${c.status!=='ok'?700:400}">${sMap[2]}${c.expires}</td>
        <td><span class="badge ${sMap[0]}">${sMap[1]}</span></td>
      </tr>`;
  }).join('');
}

/* =============================================
   SELF SERVICE  (in app.js, referenced here for completeness)
   ============================================= */
// initSelfService lives in app.js — no changes needed

/* =============================================
   CONTRACTS
   ============================================= */
const CONTRACTS_DATA = [
  { id:'CON-2024-001', provider:'Schindler MX',    service:'Mantenimiento Elevadores', start:'2024-01-01', end:'2026-12-31', sla:'4 h respuesta',  compliance:95, status:'ok'      },
  { id:'CON-2024-002', provider:'TecnoMant',        service:'HVAC Central',             start:'2024-04-01', end:'2026-04-09', sla:'8 h respuesta',  compliance:88, status:'warning' },
  { id:'CON-2024-003', provider:'Konica Minolta',   service:'Fotocopiadoras (200 eq.)', start:'2023-06-01', end:'2026-06-01', sla:'24 h respuesta', compliance:98, status:'ok'      },
  { id:'CON-2024-004', provider:'Cisco / NetPro',   service:'Redes y Telecom',          start:'2024-01-15', end:'2027-01-15', sla:'2 h respuesta',  compliance:100,status:'ok'      },
  { id:'CON-2024-005', provider:'Caterpillar MX',   service:'Generadores Eléctricos',   start:'2022-03-01', end:'2026-03-01', sla:'6 h respuesta',  compliance:91, status:'critical'},
  { id:'CON-2024-006', provider:'BioMed Soluciones',service:'Equipo Biomédico',         start:'2024-06-01', end:'2027-06-01', sla:'12 h respuesta', compliance:100,status:'ok'      },
];

function initContracts() {
  renderSLACards();
  renderContracts();
}

function renderSLACards() {
  const el = document.getElementById('slaCards');
  if (!el) return;
  const slaData = [
    { provider:'Schindler MX',  service:'Elevadores',    rt:'2.1h',  slaLim:'4h',  compliance:95,  breaches:0, color:'#10b981' },
    { provider:'TecnoMant',     service:'HVAC Central',  rt:'9.4h',  slaLim:'8h',  compliance:88,  breaches:2, color:'#f59e0b' },
    { provider:'Konica Minolta',service:'Fotocopiadoras',rt:'18h',   slaLim:'24h', compliance:98,  breaches:0, color:'#10b981' },
  ];
  el.innerHTML = slaData.map(s => {
    const violated = parseFloat(s.rt) > parseFloat(s.slaLim);
    return `
      <div class="sla-card" style="border-color:${violated?'rgba(239,68,68,0.4)':'rgba(255,255,255,0.08)'}">
        <div class="sla-provider" style="color:${s.color}">${s.provider}</div>
        <div class="sla-service">${s.service}</div>
        <div class="sla-meters">
          <div class="sla-meter"><div class="sla-meter-val ${violated?'sla-bad':'sla-ok'}">${s.rt}</div><div class="sla-meter-lbl">T. Respuesta</div></div>
          <div class="sla-meter"><div class="sla-meter-val">${s.slaLim}</div><div class="sla-meter-lbl">Límite SLA</div></div>
          <div class="sla-meter"><div class="sla-meter-val ${s.compliance>=95?'sla-ok':s.compliance>=85?'sla-warn':'sla-bad'}">${s.compliance}%</div><div class="sla-meter-lbl">Cumplimiento</div></div>
          <div class="sla-meter"><div class="sla-meter-val ${s.breaches>0?'sla-bad':'sla-ok'}">${s.breaches}</div><div class="sla-meter-lbl">Incumplim.</div></div>
        </div>
        ${violated?`<div style="margin-top:8px;font-size:11px;color:#ef4444;font-weight:600"><i class="fa-solid fa-triangle-exclamation"></i> SLA violado — Escalando a proveedor...</div>`:''}
      </div>`;
  }).join('');
}

function renderContracts() {
  const tbody = document.getElementById('contractsBody');
  if (!tbody) return;
  tbody.innerHTML = CONTRACTS_DATA.map(c => {
    const days   = Math.floor((new Date(c.end)-new Date())/(1000*60*60*24));
    const soon   = days > 0 && days < 60;
    const expired= days < 0;
    const cColor = c.compliance >= 95 ? '#10b981' : c.compliance >= 85 ? '#f59e0b' : '#ef4444';
    const badge  = expired
      ? '<span class="badge bg-danger">Vencido</span>'
      : soon
      ? `<span class="badge bg-warning text-dark">Vence en ${days}d</span>`
      : '<span class="badge bg-success">Vigente</span>';
    return `
      <tr>
        <td><strong class="text-primary">${c.id}</strong></td>
        <td>${c.provider}</td>
        <td>${c.service}</td>
        <td><small>${c.start}</small></td>
        <td style="color:${soon||expired?'#f59e0b':'inherit'};font-weight:${soon||expired?700:400}"><small>${c.end}</small></td>
        <td><small>${c.sla}</small></td>
        <td>
          <div style="display:flex;align-items:center;gap:8px">
            <div style="flex:1;height:4px;background:rgba(255,255,255,0.08);border-radius:4px;overflow:hidden;min-width:60px">
              <div style="width:${c.compliance}%;height:100%;background:${cColor};border-radius:4px"></div>
            </div>
            <span style="color:${cColor};font-weight:700;font-size:12px;white-space:nowrap">${c.compliance}%</span>
          </div>
        </td>
        <td>${badge}</td>
      </tr>`;
  }).join('');
}

/* =============================================
   AR HOTSPOT
   ============================================= */
function showARHotspot(id) {
  const info = {
    valvula1: { msg:'Válvula V-12 (3/4" Ball Valve) — Estado: Cerrada · Presión: 2.4 bar · Sin OT activa', type:'info'    },
    toma1:    { msg:'Toma Eléctrica T-204B — ⚠ FALLA: Cortocircuito detectado · Circuito C4-Panel A2 · OT-2839 activa', type:'danger' },
  };
  const d = info[id];
  if (!d) return;
  showToast(d.msg, d.type);
  if (id === 'toma1') setTimeout(() => showToast('OT de emergencia OT-2851 creada automáticamente', 'danger'), 1000);
}
