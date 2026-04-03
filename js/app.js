/* ============================================
   UniCMMS Pro — App Core (Navigation, GSAP, Utilities)
   ============================================ */

// ---- Splash & Init ----
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const splash = document.getElementById('splash-screen');
    const app    = document.getElementById('app');
    gsap.to(splash, { opacity: 0, duration: 0.5, delay: 0.3, onComplete: () => {
      splash.style.display = 'none';
      app.style.display = 'flex';
      gsap.fromTo(app, { opacity: 0 }, { opacity: 1, duration: 0.5 });
      initApp();
    }});
  }, 2400);
});

function initApp() {
  initNavigation();
  initClock();
  initThemeToggle();
  initSidebarToggle();
  initSidebarSearch();
  initBuildingTooltips();
  // Load default section
  navigateTo('dashboard');
}

// ---- Navigation ----
// NOTE: Arrow functions used for lazy evaluation — the init functions live in other
// script files loaded AFTER app.js. Referencing them directly would capture undefined.
// Wrapping in () => fn() defers lookup until call time, when all scripts are loaded.
const SECTION_CONFIG = {
  'dashboard':    { title: 'Dashboard Ejecutivo',            breadcrumb: 'Dashboard',          init: () => initDashboard()     },
  'digital-twin': { title: 'Visor 3D / Digital Twin',        breadcrumb: 'Digital Twin',       init: () => initDigitalTwin()   },
  'assets':       { title: 'Activos y Jerarquía',            breadcrumb: 'Activos',            init: () => initAssets()        },
  'workorders':   { title: 'Órdenes de Trabajo',             breadcrumb: 'Órdenes de Trabajo', init: () => initWorkOrders()    },
  'preventive':   { title: 'Mantenimiento Preventivo',       breadcrumb: 'MP',                 init: () => initPreventive()    },
  'gantt':        { title: 'Gantt de Planificación',         breadcrumb: 'Gantt',              init: () => initGantt()         },
  'inventory':    { title: 'Inventario y Almacén',           breadcrumb: 'Inventario',         init: () => initInventory()     },
  'purchasing':   { title: 'Compras y Adquisiciones',        breadcrumb: 'Compras',            init: () => initPurchasing()    },
  'hr':           { title: 'Recursos Humanos',               breadcrumb: 'RRHH',               init: () => initHR()            },
  'contracts':    { title: 'Contratos Externos',             breadcrumb: 'Contratos',          init: () => initContracts()     },
  'selfservice':  { title: 'Portal Auto-Servicio',           breadcrumb: 'Auto-Servicio',      init: () => initSelfService()   },
  'bi':           { title: 'BI & Reportería Avanzada',       breadcrumb: 'BI',                 init: () => initBI()            },
  'ai':           { title: 'Motor de IA / Machine Learning', breadcrumb: 'IA/ML',              init: () => initAI()            },
  'ar':           { title: 'AR & Asistencia Remota',         breadcrumb: 'AR',                 init: () => initAR()            },
  'sustainability':{ title: 'Energía & ESG',               breadcrumb: 'ESG',  init: () => initSustainability() },
  'compliance':   { title: 'Cumplimiento GRC',             breadcrumb: 'GRC',  init: () => initCompliance()     },
};

const initializedSections = new Set();

function navigateTo(sectionId) {
  // Deactivate all
  document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  // Activate target
  const section = document.getElementById(`section-${sectionId}`);
  const navItem = document.querySelector(`.nav-item[data-section="${sectionId}"]`);
  if (!section) return;

  section.classList.add('active');
  if (navItem) navItem.classList.add('active');

  // Update header
  const cfg = SECTION_CONFIG[sectionId];
  if (cfg) {
    document.getElementById('page-title').textContent = cfg.title;
    document.getElementById('breadcrumb').innerHTML =
      `<li class="breadcrumb-item"><a href="#">UniCMMS</a></li>
       <li class="breadcrumb-item active">${cfg.breadcrumb}</li>`;
  }

  // GSAP entrance
  gsap.fromTo(section, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });

  // Init section once
  if (cfg && cfg.init && !initializedSections.has(sectionId)) {
    initializedSections.add(sectionId);
    cfg.init();
  }

  // Scroll to top
  document.getElementById('sections-container').scrollTop = 0;
}

function initNavigation() {
  document.querySelectorAll('.nav-item[data-section]').forEach(item => {
    item.addEventListener('click', () => navigateTo(item.dataset.section));
  });
}

// ---- Clock ----
function initClock() {
  function tick() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2,'0');
    const m = String(now.getMinutes()).padStart(2,'0');
    const s = String(now.getSeconds()).padStart(2,'0');
    const el = document.getElementById('header-time');
    if (el) el.textContent = `${h}:${m}:${s}`;
  }
  tick();
  setInterval(tick, 1000);
}

// ---- Theme Toggle ----
let darkMode = true;
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    darkMode = !darkMode;
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    document.documentElement.setAttribute('data-bs-theme', darkMode ? 'dark' : 'light');
    btn.querySelector('i').className = darkMode ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  });
}

// ---- Sidebar Toggle ----
function initSidebarToggle() {
  const btn = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  if (!btn || !sidebar) return;
  btn.addEventListener('click', () => sidebar.classList.toggle('collapsed'));
}

// ---- Sidebar Search ----
function initSidebarSearch() {
  const input = document.getElementById('sidebarSearch');
  if (!input) return;
  input.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.nav-item[data-section]').forEach(item => {
      const label = item.querySelector('span')?.textContent.toLowerCase() || '';
      item.style.display = (!q || label.includes(q)) ? '' : 'none';
    });
    document.querySelectorAll('.nav-group-label').forEach(label => {
      label.style.display = q ? 'none' : '';
    });
  });
}

// ---- Building Tooltips ----
function initBuildingTooltips() {
  document.querySelectorAll('.campus-building').forEach(building => {
    building.addEventListener('click', () => {
      const rect = building.getBoundingClientRect();
      const svgRect = document.getElementById('campus-svg').getBoundingClientRect();
      const tt = document.getElementById('building-tooltip');
      const bd = document.getElementById('tooltipBackdrop');

      document.getElementById('tt-name').textContent   = building.dataset.name;
      document.getElementById('tt-ot').textContent     = building.dataset.ot;
      document.getElementById('tt-alerts').textContent = building.dataset.alerts;
      const statusMap = { ok: 'Operativo', warning: 'Alerta', critical: 'Crítico' };
      const statusColors = { ok: '#10b981', warning: '#f59e0b', critical: '#ef4444' };
      const st = building.dataset.status;
      const statusEl = document.getElementById('tt-status');
      statusEl.textContent = statusMap[st] || st;
      statusEl.style.color = statusColors[st] || 'inherit';

      // Position tooltip
      const x = rect.left - svgRect.left + rect.width / 2;
      const y = rect.top  - svgRect.top  + rect.height;
      tt.style.display = 'block';
      tt.style.left = Math.min(x, svgRect.width - 250) + 'px';
      tt.style.top  = y + 10 + 'px';
      bd.style.display = 'block';

      gsap.fromTo(tt, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.2 });
    });
  });
}
function closeBuildingTooltip() {
  document.getElementById('building-tooltip').style.display = 'none';
  document.getElementById('tooltipBackdrop').style.display = 'none';
}

// ---- KPI Counter Animation ----
function animateCounters(containerSelector) {
  const els = document.querySelectorAll(`${containerSelector || ''} .kpi-value[data-target]`);
  els.forEach(el => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    gsap.fromTo({ val: 0 }, { val: target, duration: 1.8, ease: 'power2.out',
      onUpdate: function() {
        el.textContent = Math.round(this.targets()[0].val) + suffix;
      }
    });
  });
}

// ---- Toast System ----
function showToast(message, type = 'info', icon = null) {
  const icons = { success: 'fa-circle-check', warning: 'fa-triangle-exclamation', danger: 'fa-circle-xmark', info: 'fa-circle-info' };
  const colors = { success: '#10b981', warning: '#f59e0b', danger: '#ef4444', info: '#6366f1' };
  const toast = document.createElement('div');
  toast.className = `cmms-toast ${type}`;
  toast.innerHTML = `
    <i class="fa-solid ${icon || icons[type]}" style="color:${colors[type]};font-size:18px"></i>
    <span>${message}</span>
  `;
  const container = document.getElementById('toastContainer');
  container.appendChild(toast);
  setTimeout(() => {
    gsap.to(toast, { opacity: 0, x: 40, duration: 0.3, onComplete: () => toast.remove() });
  }, 3500);
}

// ---- Modal Helper ----
function showModal(id) {
  const modal = new bootstrap.Modal(document.getElementById(id));
  modal.show();
}

// ---- Emergency OT ----
let otCounter = 2846;
function createEmergencyOT(type, location) {
  otCounter++;
  showToast(`OT-${otCounter} de emergencia creada — Categoría: ${type || 'General'}`, 'danger', 'fa-triangle-exclamation');
  setTimeout(() => showToast(`Notificación enviada al técnico asignado`, 'info'), 800);
  if (window.addOTToList) window.addOTToList(otCounter, type, location);
}

// ---- Stub inits for sections not in other files ----
function initAR() {
  // AR section is mostly static HTML + CSS animations
  console.log('AR section loaded');
}

function initSelfService() {
  const requests = [
    { id: 'SRS-0841', desc: 'Proyector no enciende, Aula 301', status: 'En progreso', progress: 60, techInfo: 'Técnico Pedro en camino (ETA 25 min)' },
    { id: 'SRS-0832', desc: 'Fuga de agua en baño piso 2', status: 'Completada', progress: 100, techInfo: 'Reparado por Luis García' },
    { id: 'SRS-0818', desc: 'Ventilador con ruido anormal, Of. 212', status: 'Asignada', progress: 20, techInfo: 'Asignado: Carlos Mendez' },
  ];
  const statusColors = { 'En progreso': '#6366f1', 'Completada': '#10b981', 'Asignada': '#f59e0b' };
  const el = document.getElementById('ssRequests');
  if (!el) return;
  el.innerHTML = requests.map(r => `
    <div class="ss-request-card">
      <div class="ss-req-header">
        <span class="ss-req-id">${r.id}</span>
        <span class="status-badge" style="background:${statusColors[r.status]}22;color:${statusColors[r.status]}">${r.status}</span>
      </div>
      <div class="ss-req-desc">${r.desc}</div>
      <div class="ss-req-progress"><div class="ss-req-progress-fill" style="width:${r.progress}%;background:${statusColors[r.status]}"></div></div>
      <small class="text-muted mt-1 d-block">${r.techInfo}</small>
    </div>
  `).join('');
}

function ssAnalyzeText(text) {
  const lower = text.toLowerCase();
  const rules = [
    { kw: ['proyector','pantalla','tv','monitor'], cat: 'Tecnología', pri: 'Media', dept: 'TI / AV' },
    { kw: ['calor','frio','temperatura','hvac','aire','ventilador'], cat: 'HVAC', pri: 'Alta', dept: 'Refrigeración' },
    { kw: ['fuga','agua','plomería','baño','tubería','gotear'], cat: 'Plomería', pri: 'Alta', dept: 'Plomería' },
    { kw: ['luz','foco','iluminación','eléctrico','apagado'], cat: 'Eléctrico', pri: 'Media', dept: 'Electricidad' },
    { kw: ['ruido','sonido','vibración'], cat: 'Mecánico', pri: 'Media', dept: 'Mecánica General' },
    { kw: ['puerta','cerradura','vidrio','ventana'], cat: 'Obra Civil', pri: 'Baja', dept: 'Albañilería' },
  ];
  const suggestion = document.getElementById('ssAiSuggestion');
  if (text.length < 8) { suggestion.style.display = 'none'; return; }
  for (const rule of rules) {
    if (rule.kw.some(k => lower.includes(k))) {
      document.getElementById('ssAiCategory').textContent = rule.cat;
      document.getElementById('ssAiPriority').textContent = rule.pri;
      document.getElementById('ssAiDept').textContent = rule.dept;
      suggestion.style.display = 'flex';
      gsap.fromTo(suggestion, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.3 });
      return;
    }
  }
  suggestion.style.display = 'none';
}

function initCompliance() {
  // Render compliance donut
  const ctx = document.getElementById('compliance-donut');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      datasets: [{
        data: [156, 8, 2],
        backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
        borderWidth: 0,
        spacing: 2,
      }]
    },
    options: {
      cutout: '75%',
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      animation: { duration: 1500 }
    }
  });
}
