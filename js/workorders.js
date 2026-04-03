/* ============================================
   UniCMMS Pro — Work Orders Module
   Smart OT creation, Kanban, AI analysis
   ============================================ */

const OT_DATA = [
  { id: 2840, type: 'Preventiva', desc: 'Mantenimiento HVAC trimestral — Chiller 1', asset: 'Chiller 1', location: 'Piso B1 · Sala Técnica', priority: 'Alta', tech: 'Pedro Gómez', status: 'progress', due: '2026-04-05' },
  { id: 2841, type: 'Correctiva', desc: 'Falla en compresor de Chiller 2 — Temperatura alta', asset: 'Chiller 2', location: 'Piso B1 · Sala Técnica', priority: 'Crítica', tech: 'Pedro Gómez', status: 'progress', due: '2026-04-03' },
  { id: 2842, type: 'Emergente',  desc: 'Fuga de agua en tubería principal piso 2 Ingeniería', asset: 'Tubería Piso 2', location: 'Ing. · Piso 2', priority: 'Crítica', tech: 'Luis García', status: 'pending', due: '2026-04-02' },
  { id: 2843, type: 'Preventiva', desc: 'Inspección extintores — Ruta Edificio Medicina', asset: 'Extintores', location: 'Medicina · Todos los pisos', priority: 'Media', tech: 'Ana Rodríguez', status: 'pending', due: '2026-04-08' },
  { id: 2844, type: 'Correctiva', desc: 'Proyector no enciende — Aula 301', asset: 'Proyector EPSON EB-X50', location: 'Ing. · Piso 3 · Aula 301', priority: 'Media', tech: 'Carlos Mendez', status: 'pending', due: '2026-04-04' },
  { id: 2845, type: 'Emergente',  desc: 'Elevador Torre A detenido entre pisos 3 y 4', asset: 'Elevador Torre A', location: 'Torre A · Eje Central', priority: 'Crítica', tech: 'Pedro Gómez', status: 'progress', due: '2026-04-02' },
  { id: 2838, type: 'Correctiva Menor', desc: 'Cambio de celosía rota en ventana Lab Q-1', asset: 'Ventana Lab Q-1', location: 'Ciencias · Piso 1', priority: 'Baja', tech: 'Juan Martínez', status: 'completed', due: '2026-04-01' },
  { id: 2837, type: 'Preventiva', desc: 'Calibración de sensores de temperatura sala servidores', asset: 'Servidor Rack 01', location: 'Admin · Piso 2 · Data Center', priority: 'Alta', tech: 'Carlos Mendez', status: 'completed', due: '2026-03-31' },
  { id: 2830, type: 'Correctiva', desc: 'Sustitución de bomba de agua secundaria', asset: 'Bomba BH-02', location: 'Planta Sótano', priority: 'Alta', tech: 'Luis García', status: 'closed', due: '2026-03-28' },
  { id: 2828, type: 'Preventiva', desc: 'Mantenimiento anual generador eléctrico principal', asset: 'Generador GEN-001', location: 'Exterior Norte', priority: 'Alta', tech: 'Ana Rodríguez', status: 'closed', due: '2026-03-25' },
];

const AI_RULES = [
  { kw: ['calor','temperatura','hvac','aire','frío','congelador','climatización'], cat: 'HVAC / Refrigeración', pri: 'Alta', dept: 'Refrigeración', type: 'Correctiva' },
  { kw: ['ruido','sonido','vibración','chillido','zumbido'], cat: 'Mecánico / Vibración', pri: 'Media', dept: 'Mecánica General', type: 'Correctiva' },
  { kw: ['fuga','agua','tubería','plomería','gotear','inundación','humedad'], cat: 'Plomería', pri: 'Alta', dept: 'Plomería', type: 'Emergente' },
  { kw: ['luz','foco','iluminación','eléctrico','apagado','cortocircuito'], cat: 'Eléctrico', pri: 'Media', dept: 'Electricidad', type: 'Correctiva' },
  { kw: ['proyector','pantalla','computadora','monitor','tv','cañón'], cat: 'Tecnología / AV', pri: 'Media', dept: 'TI / Audiovisual', type: 'Correctiva Menor' },
  { kw: ['elevador','ascensor','escalera','puerta','atascado'], cat: 'Elevación / Acceso', pri: 'Crítica', dept: 'Mecánica Elevadores', type: 'Emergente' },
  { kw: ['extintor','incendio','alarma','humo','sprinkler'], cat: 'Seguridad / Contra incendios', pri: 'Crítica', dept: 'Seguridad', type: 'Emergente' },
  { kw: ['mantenimiento','revisión','inspección','preventivo'], cat: 'Mantenimiento General', pri: 'Baja', dept: 'Mantenimiento General', type: 'Preventiva' },
  { kw: ['generador','ups','batería','corte','transformador'], cat: 'Eléctrico / Generación', pri: 'Alta', dept: 'Alta Tensión', type: 'Correctiva' },
];

let otView = 'list';

function initWorkOrders() {
  renderOTTable();
  renderKanban();
  // Set today's date as default due date
  const dueDateEl = document.getElementById('otDueDate');
  if (dueDateEl) {
    const d = new Date(); d.setDate(d.getDate() + 3);
    dueDateEl.valueAsDate = d;
  }
  renderMiniGantt();
}

// ---- Render Table ----
function renderOTTable(filter = null, data = null) {
  const tbody = document.getElementById('otTableBody');
  if (!tbody) return;
  const rows = (data || OT_DATA).filter(ot => !filter || filter === '' || ot.type === filter || ot.status === filter || ot.priority === filter);
  tbody.innerHTML = rows.map(ot => {
    const typeClass = { 'Correctiva': 'ot-type-correctiva', 'Preventiva': 'ot-type-preventiva', 'Emergente': 'ot-type-emergente', 'Correctiva Menor': 'ot-type-menor' }[ot.type] || '';
    const priClass  = { 'Crítica': 'priority-critica', 'Alta': 'priority-alta', 'Media': 'priority-media', 'Baja': 'priority-baja' }[ot.priority] || '';
    const statClass = { 'pending': 'status-pending', 'progress': 'status-progress', 'completed': 'status-completed', 'closed': 'status-closed' }[ot.status] || '';
    const statLabel = { 'pending': 'Pendiente', 'progress': 'En Progreso', 'completed': 'Completada', 'closed': 'Cerrada' }[ot.status] || ot.status;
    const isOverdue = new Date(ot.due) < new Date() && ot.status !== 'completed' && ot.status !== 'closed';
    return `
      <tr>
        <td><strong class="text-primary" style="cursor:pointer" onclick="showOTDetail(${ot.id})">OT-${ot.id}</strong></td>
        <td><span class="ot-type-badge ${typeClass}">${ot.type}</span></td>
        <td>${ot.desc.substring(0,50)}${ot.desc.length > 50 ? '...' : ''}</td>
        <td>${ot.asset}</td>
        <td><small>${ot.location}</small></td>
        <td><span class="priority-badge ${priClass}">${ot.priority}</span></td>
        <td>${ot.tech}</td>
        <td><span class="status-badge ${statClass}">${statLabel}</span></td>
        <td class="${isOverdue ? 'text-danger fw-bold' : ''}">${ot.due}${isOverdue ? ' ⚠' : ''}</td>
        <td>
          <button class="btn-sm-action" onclick="changeOTStatus(${ot.id},'progress')"><i class="fa-solid fa-play"></i></button>
          <button class="btn-sm-action ms-1" onclick="changeOTStatus(${ot.id},'completed')"><i class="fa-solid fa-check"></i></button>
        </td>
      </tr>
    `;
  }).join('');
}

// ---- Kanban ----
function renderKanban() {
  const cols = { pending: [], progress: [], completed: [], closed: [] };
  OT_DATA.forEach(ot => { if (cols[ot.status]) cols[ot.status].push(ot); });

  Object.entries(cols).forEach(([status, ots]) => {
    const col = document.getElementById(`k-col-${status}`);
    const count = document.getElementById(`k-count-${status}`);
    if (!col) return;
    if (count) count.textContent = ots.length;
    col.innerHTML = ots.map(ot => {
      const priColors = { 'Crítica': '#ef4444', 'Alta': '#f59e0b', 'Media': '#6366f1', 'Baja': '#94a3b8' };
      const color = priColors[ot.priority] || '#94a3b8';
      return `
        <div class="kanban-card" draggable="true" id="kc-${ot.id}"
             ondragstart="dragOT(event, ${ot.id})"
             style="border-left: 3px solid ${color}">
          <div class="kc-header">
            <span class="kc-id">OT-${ot.id}</span>
            <span class="ot-type-badge ${ot.type === 'Emergente' ? 'ot-type-emergente' : ot.type === 'Preventiva' ? 'ot-type-preventiva' : 'ot-type-correctiva'}">${ot.type}</span>
          </div>
          <div class="kc-desc">${ot.desc.substring(0,70)}${ot.desc.length>70?'...':''}</div>
          <div class="kc-footer">
            <span class="kc-tech"><i class="fa-solid fa-user"></i> ${ot.tech.split(' ')[0]}</span>
            <span class="kc-date">${ot.due}</span>
          </div>
        </div>
      `;
    }).join('');
  });
}

// Drag & Drop
let draggedOTId = null;
function dragOT(event, id) {
  draggedOTId = id;
  event.dataTransfer.effectAllowed = 'move';
}
function dropOT(event, newStatus) {
  event.preventDefault();
  if (!draggedOTId) return;
  const ot = OT_DATA.find(o => o.id === draggedOTId);
  if (ot) {
    ot.status = newStatus;
    renderKanban();
    renderOTTable();
    const labels = { pending: 'Pendiente', progress: 'En Progreso', completed: 'Completada', closed: 'Cerrada' };
    showToast(`OT-${draggedOTId} movida a "${labels[newStatus]}"`, 'success');
  }
  draggedOTId = null;
}

// ---- View Toggle ----
function showOTView(view) {
  otView = view;
  const listView   = document.getElementById('ot-list-view');
  const kanbanView = document.getElementById('ot-kanban-view');
  const btnList    = document.getElementById('btn-view-list');
  const btnKanban  = document.getElementById('btn-view-kanban');
  if (view === 'list') {
    listView.style.display   = 'block';
    kanbanView.style.display = 'none';
    btnList.style.background = 'rgba(99,102,241,0.15)';
    btnList.style.color      = '#6366f1';
    btnKanban.style.background = '';
    btnKanban.style.color = '';
  } else {
    listView.style.display   = 'none';
    kanbanView.style.display = 'block';
    btnList.style.background = '';
    btnList.style.color = '';
    btnKanban.style.background = 'rgba(99,102,241,0.15)';
    btnKanban.style.color      = '#6366f1';
  }
  gsap.fromTo('#ot-list-view,#ot-kanban-view', { opacity: 0 }, { opacity: 1, duration: 0.3 });
}

function filterOTType(val) { renderOTTable(val); }
function filterOTPriority(val) { renderOTTable(val); }

function changeOTStatus(id, newStatus) {
  const ot = OT_DATA.find(o => o.id === id);
  if (ot) {
    ot.status = newStatus;
    renderOTTable(); renderKanban();
    const labels = { progress: 'En Progreso', completed: 'Completada' };
    showToast(`OT-${id} → ${labels[newStatus] || newStatus}`, 'success');
  }
}

function showOTDetail(id) {
  showToast(`Abriendo OT-${id}...`, 'info');
}

// ---- AI Analysis ----
let aiTimer = null;
function analyzeOTDescription(text) {
  clearTimeout(aiTimer);
  const resultEl = document.getElementById('otAiResult');
  if (!resultEl) return;
  if (text.length < 10) { resultEl.style.display = 'none'; return; }

  aiTimer = setTimeout(() => {
    const lower = text.toLowerCase();
    let match = null;
    for (const rule of AI_RULES) {
      if (rule.kw.some(k => lower.includes(k))) { match = rule; break; }
    }
    if (!match) {
      match = { cat: 'General', pri: 'Media', dept: 'Mantenimiento General', type: 'Correctiva' };
    }

    // Extract location from text
    const locationMatch = text.match(/aula\s+(\d+)|edificio\s+(\w+)|piso\s+(\d+)|lab(?:oratorio)?\s+(\w+)/i);
    const location = locationMatch ? locationMatch[0] : 'Por determinar';

    document.getElementById('ot-ai-cat').textContent  = match.cat;
    document.getElementById('ot-ai-pri').textContent  = match.pri;
    document.getElementById('ot-ai-dept').textContent = match.dept;
    document.getElementById('ot-ai-type').textContent = match.type;

    // Auto-fill form fields
    const typeEl = document.getElementById('otType');
    const priEl  = document.getElementById('otPriority');
    const locEl  = document.getElementById('otLocation');
    if (typeEl && match.type) {
      typeEl.value = match.type;
    }
    if (priEl) priEl.value = match.pri;
    if (locEl && location !== 'Por determinar') locEl.value = location.charAt(0).toUpperCase() + location.slice(1);

    resultEl.style.display = 'block';
    gsap.fromTo(resultEl, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.4 });
  }, 600);
}

// ---- NLP Module ----
let nlpTimer = null;
function runNLP(text) {
  clearTimeout(nlpTimer);
  const scanBar  = document.getElementById('aiScanBar');
  const result   = document.getElementById('nlpResult');
  if (!text || text.length < 10) {
    if (scanBar) scanBar.style.display = 'none';
    if (result) result.style.display = 'none';
    return;
  }

  if (scanBar) { scanBar.style.display = 'flex'; if (result) result.style.display = 'none'; }

  nlpTimer = setTimeout(() => {
    if (scanBar) scanBar.style.display = 'none';
    const lower = text.toLowerCase();

    // Location extraction
    const locationRx = /aula\s+(\d+)|edificio\s+([a-záéíóú\w]+)|piso\s+(\d+)|lab(?:oratorio)?\s+([a-z0-9]+)|sala\s+(\w+)/gi;
    const locMatch = text.match(locationRx);
    const location = locMatch ? locMatch[0] : 'Pendiente de verificación';

    let match = null;
    for (const rule of AI_RULES) {
      if (rule.kw.some(k => lower.includes(k))) { match = rule; break; }
    }
    if (!match) match = { cat: 'General', pri: 'Media', dept: 'Mantenimiento', type: 'Correctiva' };

    const techMap = {
      'HVAC / Refrigeración': 'Pedro Gómez (HVAC)',
      'Plomería': 'Luis García (Plomero)',
      'Eléctrico': 'Ana Rodríguez (Electricista)',
      'Tecnología / AV': 'Carlos Mendez (TI)',
      'Elevación / Acceso': 'Pedro Gómez (Elevadores)',
      'Seguridad / Contra incendios': 'Ana Rodríguez (Seguridad)',
    };

    document.getElementById('nlp-location').textContent = location.charAt(0).toUpperCase() + location.slice(1).toLowerCase();
    document.getElementById('nlp-category').textContent = match.cat;
    document.getElementById('nlp-priority').textContent = match.pri;
    document.getElementById('nlp-tech').textContent     = techMap[match.cat] || 'Asignar manualmente';

    if (result) {
      result.style.display = 'block';
      gsap.fromTo(result, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 });
    }
  }, 1200);
}

// ---- Mini Gantt in Modal ----
function renderMiniGantt() {
  const container = document.getElementById('otMiniGantt');
  if (!container) return;
  const today = new Date();
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today); d.setDate(d.getDate() + i);
    return d.toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric' });
  });

  const tasks = [
    { label: 'OT-2842 Fuga agua', start: 0, dur: 1, color: '#ef4444' },
    { label: 'OT-2841 Chiller 2', start: 0, dur: 3, color: '#f59e0b' },
    { label: 'OT-2843 Extintores', start: 2, dur: 2, color: '#10b981' },
    { label: 'OT-2844 Proyector', start: 1, dur: 1, color: '#6366f1' },
    { label: 'Nueva OT', start: 2, dur: 4, color: '#8b5cf6', isNew: true },
  ];

  const colW = 36;
  const totalW = days.length * colW;

  container.innerHTML = `
    <div style="overflow-x:auto;">
      <div style="min-width:${totalW+120}px;font-size:10px;">
        <div style="display:flex;margin-left:120px;">
          ${days.map(d => `<div style="width:${colW}px;text-align:center;color:#64748b;padding:2px;border-left:1px solid rgba(255,255,255,0.05)">${d}</div>`).join('')}
        </div>
        ${tasks.map(t => `
          <div style="display:flex;align-items:center;margin-bottom:3px;">
            <div style="width:120px;color:${t.isNew?'#8b5cf6':'#94a3b8'};font-weight:${t.isNew?700:400};padding-right:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:9px;">${t.label}</div>
            <div style="position:relative;flex:1;height:18px;">
              <div style="position:absolute;left:${t.start*colW}px;width:${t.dur*colW-4}px;height:100%;background:${t.color}${t.isNew?'':'88'};border-radius:4px;display:flex;align-items:center;padding:0 4px;color:white;font-size:9px;${t.isNew?'box-shadow:0 0 8px '+t.color+'66':''}">
                ${t.isNew ? '★ Nueva' : ''}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ---- Save OT ----
function saveOT() {
  const desc = document.getElementById('otDescription')?.value;
  if (!desc || desc.trim().length < 5) {
    showToast('Por favor describe el problema', 'warning');
    return;
  }
  const newId = Math.max(...OT_DATA.map(o => o.id)) + 1;
  const type = document.getElementById('otType')?.value || 'Correctiva';
  const priority = document.getElementById('otPriority')?.value || 'Media';
  const tech = document.getElementById('otTech')?.value?.split('—')[0]?.trim() || 'Sin asignar';
  const location = document.getElementById('otLocation')?.value || 'Por determinar';
  const due = document.getElementById('otDueDate')?.value || '2026-04-10';

  OT_DATA.unshift({
    id: newId, type, desc: desc.substring(0,100), asset: 'Por asignar',
    location, priority, tech, status: 'pending', due
  });

  bootstrap.Modal.getInstance(document.getElementById('newOTModal'))?.hide();
  renderOTTable(); renderKanban();
  showToast(`OT-${newId} creada exitosamente`, 'success', 'fa-circle-check');
  // Reset form
  document.getElementById('otDescription').value = '';
  document.getElementById('otAiResult').style.display = 'none';
}

// ---- Add OT from emergency button ----
window.addOTToList = function(id, type, location) {
  OT_DATA.unshift({
    id, type: 'Emergente', desc: `OT de emergencia — ${type} en ${location}`,
    asset: location, location, priority: 'Crítica', tech: 'Pedro Gómez',
    status: 'pending', due: new Date().toISOString().split('T')[0]
  });
  if (initializedSections.has('workorders')) {
    renderOTTable(); renderKanban();
  }
};

// ---- Image Scan Simulation ----
function simulateImageScan() {
  const result = document.getElementById('imgScanResult');
  const zone   = document.querySelector('.img-drop-zone');
  if (!result || !zone) return;
  zone.innerHTML = '<i class="fa-solid fa-spinner fa-spin fa-2x text-primary"></i><p class="text-muted mt-2">Analizando imagen con IA...</p>';
  setTimeout(() => {
    zone.style.display = 'none';
    result.style.display = 'block';
    gsap.fromTo(result, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.4 });
    showToast('Pieza identificada: Correa en V tipo A-68 (94.3% confianza)', 'success');
  }, 2000);
}

// ---- AI Predictions ----
function initAI() {
  renderAIPredictions();
  initAIPredictionChart();
}

function renderAIPredictions() {
  const list = document.getElementById('aiPredictionList');
  if (!list) return;
  const predictions = [
    { eq: 'Chiller 2 — HVAC Central', prob: 87, color: '#ef4444', time: 'Próximos 7 días' },
    { eq: 'Generador Principal GEN-001', prob: 94, color: '#ef4444', time: 'Próximos 3 días' },
    { eq: 'UMA-3 Facultad Medicina', prob: 65, color: '#f59e0b', time: 'Próximas 3 semanas' },
    { eq: 'Bomba Hidráulica BH-01', prob: 41, color: '#6366f1', time: 'Próximo mes' },
    { eq: 'Elevador Torre A', prob: 28, color: '#10b981', time: 'Sin riesgo inmediato' },
  ];
  list.innerHTML = predictions.map(p => `
    <div class="ai-pred-item">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="ai-pred-equipment">${p.eq}</span>
        <strong style="color:${p.color}">${p.prob}%</strong>
      </div>
      <small style="color:#64748b">${p.time}</small>
      <div class="ai-pred-bar">
        <div class="ai-pred-fill" style="width:${p.prob}%;background:${p.color}"></div>
      </div>
    </div>
  `).join('');
}

let predChart = null;
function initAIPredictionChart() {
  const ctx = document.getElementById('ai-prediction-chart');
  if (!ctx || predChart) return;
  const days = Array.from({ length: 30 }, (_, i) => `D+${i}`);
  const chillerData   = Array.from({ length: 30 }, (_, i) => Math.min(95, 45 + i * 1.8 + (Math.random()-0.5)*3));
  const generatorData = Array.from({ length: 30 }, (_, i) => Math.min(99, 60 + i * 1.3 + (Math.random()-0.5)*2));
  predChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: days,
      datasets: [
        { label: 'Chiller 2', data: chillerData, borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.08)', tension: 0.4, pointRadius: 2 },
        { label: 'Generador', data: generatorData, borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.06)', tension: 0.4, pointRadius: 2 },
      ]
    },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'top', labels: { font: { size: 11 }, boxWidth: 10, usePointStyle: true } },
        annotation: { annotations: {
          threshold: { type: 'line', yMin: 80, yMax: 80, borderColor: '#ef4444', borderWidth: 1, borderDash: [4,4], label: { content: 'Umbral crítico 80%', enabled: true, font: { size: 10 }, color: '#ef4444' } }
        }}
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { font: { size: 9 } } },
        y: { min: 0, max: 100, grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { callback: v => v + '%', font: { size: 9 } } }
      },
      animation: { duration: 1000 }
    }
  });
}
