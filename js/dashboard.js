/* ============================================
   UniCMMS Pro — Dashboard Module
   Charts, KPIs, Campus Map, AI Insights
   ============================================ */

let dashCharts = {};

function initDashboard() {
  animateCounters('');
  initDashboardCharts();
  initActivityFeedLoop();
  initAIInsightCycle();
}

// ---- Charts ----
function initDashboardCharts() {
  Chart.defaults.color = '#94a3b8';
  Chart.defaults.borderColor = 'rgba(255,255,255,0.06)';

  // OT by Type (Donut)
  const ctx1 = document.getElementById('chart-ot-type');
  if (ctx1 && !dashCharts.otType) {
    dashCharts.otType = new Chart(ctx1, {
      type: 'doughnut',
      data: {
        labels: ['Correctiva', 'Preventiva', 'Emergente', 'Correctiva Menor'],
        datasets: [{
          data: [38, 42, 12, 8],
          backgroundColor: ['#ef4444','#10b981','#f59e0b','#6366f1'],
          borderWidth: 0,
          spacing: 3,
        }]
      },
      options: {
        cutout: '68%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: { font: { size: 11 }, padding: 10, boxWidth: 12, usePointStyle: true }
          },
          tooltip: {
            backgroundColor: '#1a1a2e',
            borderColor: 'rgba(255,255,255,0.08)',
            borderWidth: 1,
            callbacks: {
              label: ctx => ` ${ctx.label}: ${ctx.parsed}%`
            }
          }
        },
        animation: { duration: 1200, easing: 'easeOutQuart' }
      }
    });
  }

  // OT Trend (Line)
  const ctx2 = document.getElementById('chart-ot-trend');
  if (ctx2 && !dashCharts.otTrend) {
    const months = ['May','Jun','Jul','Ago','Sep','Oct','Nov','Dic','Ene','Feb','Mar','Abr'];
    dashCharts.otTrend = new Chart(ctx2, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          {
            label: 'Correctivas',
            data: [120,135,142,128,155,148,162,138,170,158,145,162],
            borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.08)',
            tension: 0.4, fill: true, pointRadius: 4, pointHoverRadius: 6,
          },
          {
            label: 'Preventivas',
            data: [85,90,88,95,98,102,110,108,115,120,118,125],
            borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.08)',
            tension: 0.4, fill: true, pointRadius: 4, pointHoverRadius: 6,
          },
          {
            label: 'Emergentes',
            data: [18,22,15,28,20,25,18,30,22,28,24,19],
            borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.08)',
            tension: 0.4, fill: false, pointRadius: 4, pointHoverRadius: 6,
            borderDash: [4,4],
          }
        ]
      },
      options: {
        responsive: true,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'top', labels: { font: { size: 11 }, boxWidth: 12, usePointStyle: true } },
          tooltip: {
            backgroundColor: '#1a1a2e',
            borderColor: 'rgba(255,255,255,0.08)',
            borderWidth: 1,
          }
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, beginAtZero: true }
        },
        animation: { duration: 1500, easing: 'easeOutQuart' }
      }
    });
  }

  // Reliability by Building (Bar)
  const ctx3 = document.getElementById('chart-reliability');
  if (ctx3 && !dashCharts.reliability) {
    dashCharts.reliability = new Chart(ctx3, {
      type: 'bar',
      data: {
        labels: ['Rectoría','Ing.','Ciencias','Med.','Biblio.','Labs.','Dep.','Admin.'],
        datasets: [{
          label: 'Confiabilidad %',
          data: [98.2, 91.4, 94.8, 89.1, 97.5, 93.2, 96.8, 98.1],
          backgroundColor: (ctx) => {
            const val = ctx.raw;
            if (val >= 96) return 'rgba(16,185,129,0.7)';
            if (val >= 92) return 'rgba(245,158,11,0.7)';
            return 'rgba(239,68,68,0.7)';
          },
          borderRadius: 6,
          borderSkipped: false,
        }]
      },
      options: {
        responsive: true,
        indexAxis: 'y',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1a1a2e',
            borderColor: 'rgba(255,255,255,0.08)',
            borderWidth: 1,
            callbacks: { label: ctx => ` ${ctx.raw}%` }
          }
        },
        scales: {
          x: { min: 85, max: 100, grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { grid: { display: false } }
        },
        animation: { duration: 1200, easing: 'easeOutQuart' }
      }
    });
  }
}

// ---- Activity Feed Live Updates ----
const activityMessages = [
  { icon: 'success', fa: 'fa-check', msg: '<strong>OT-2847</strong> completada — Cambio de bombilla auditorio Principal' },
  { icon: 'warning', fa: 'fa-triangle-exclamation', msg: '<strong>Alerta IoT</strong> — Vibración excesiva en Chiller 2: 1.8 mm/s' },
  { icon: 'primary', fa: 'fa-brain-circuit', msg: '<strong>IA</strong> clasificó solicitud SRS-0843 → Categoría: Eléctrico, Prioridad: Alta' },
  { icon: 'info',    fa: 'fa-truck', msg: '<strong>Recepción</strong> — PO-2024-0291 recibida: Correas HVAC ×10 unidades' },
  { icon: 'danger',  fa: 'fa-fire', msg: '<strong>Alerta PM</strong> — Mantenimiento de generador vence en 2 días' },
  { icon: 'success', fa: 'fa-signature', msg: '<strong>Firma digital</strong> — OT-2841 firmada por Prof. García (conforme)' },
  { icon: 'warning', fa: 'fa-boxes-stacked', msg: '<strong>Stock</strong> — Aceite SAE 30 bajo mínimo: 2L restantes' },
  { icon: 'primary', fa: 'fa-wrench', msg: '<strong>OT-2848</strong> asignada a Pedro Gómez — HVAC Facultad Ciencias' },
];

let activityIdx = 0;
function initActivityFeedLoop() {
  setInterval(() => {
    const feed = document.getElementById('activityFeed');
    if (!feed) return;
    const item = activityMessages[activityIdx % activityMessages.length];
    activityIdx++;
    const now = 'hace unos segundos';
    const el = document.createElement('div');
    el.className = 'activity-item';
    el.innerHTML = `
      <div class="act-icon ${item.icon}"><i class="fa-solid ${item.fa}"></i></div>
      <div class="act-body">${item.msg}<br><small class="text-muted">${now}</small></div>
    `;
    el.style.opacity = 0;
    feed.insertBefore(el, feed.firstChild);
    gsap.to(el, { opacity: 1, y: 0, duration: 0.4, from: { y: -20 } });
    // Trim to 6 items
    while (feed.children.length > 6) feed.removeChild(feed.lastChild);
  }, 4500);
}

// ---- AI Insight Cycle ----
const aiInsights = [
  'La <strong>Facultad de Ingeniería</strong> ha registrado un <strong>30% más de fugas de agua</strong> este mes. Se recomiendan 3 OT preventivas en tuberías del sótano.',
  'El <strong>Chiller 2</strong> muestra una tendencia de temperatura al alza. Predicción ML: <strong>87% probabilidad de falla</strong> en los próximos 7 días.',
  'El consumo eléctrico del <strong>Edificio de Medicina</strong> aumentó un <strong>18%</strong> respecto al mes anterior. Verificar HVAC principal.',
  '<strong>12 certificaciones</strong> de técnicos vencen en los próximos 30 días. Se requiere acción en RRHH para renovaciones.',
  'Basado en historial, <strong>Lunes 7:00-9:00 AM</strong> es el horario de mayor ocurrencia de fallas eléctricas. Considerar PM preventivo los domingos nocturnos.',
  'La <strong>ruta de extintores Edificio B</strong> no ha sido completada en 45 días. Cumplimiento NFPA 10 en riesgo.',
];
let aiInsightIdx = 0;
function initAIInsightCycle() {
  setInterval(() => {
    const el = document.getElementById('ai-insight-text');
    if (!el) return;
    aiInsightIdx = (aiInsightIdx + 1) % aiInsights.length;
    gsap.to(el, { opacity: 0, y: -10, duration: 0.3, onComplete: () => {
      el.innerHTML = aiInsights[aiInsightIdx];
      gsap.to(el, { opacity: 1, y: 0, duration: 0.3 });
    }});
  }, 7000);
}

// ---- BI Section ----
let biCharts = {};
function initBI() {
  Chart.defaults.color = '#94a3b8';
  Chart.defaults.borderColor = 'rgba(255,255,255,0.06)';

  // MTBF by Category
  const ctx1 = document.getElementById('bi-mtbf');
  if (ctx1 && !biCharts.mtbf) {
    biCharts.mtbf = new Chart(ctx1, {
      type: 'bar',
      data: {
        labels: ['HVAC','Eléctrico','Plomería','Elevadores','Cómputo','Lab','Vehículos'],
        datasets: [{
          label: 'MTBF (horas)',
          data: [168, 220, 145, 340, 280, 192, 115],
          backgroundColor: 'rgba(99,102,241,0.6)',
          borderRadius: 6,
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => ` ${c.raw}h` } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, title: { display: true, text: 'Horas' } }
        },
        animation: { duration: 1000 }
      }
    });
  }

  // Cost vs Budget
  const ctx3 = document.getElementById('bi-costs');
  if (ctx3 && !biCharts.costs) {
    biCharts.costs = new Chart(ctx3, {
      type: 'bar',
      data: {
        labels: ['Ene','Feb','Mar','Abr','May','Jun'],
        datasets: [
          { label: 'Presupuesto', data: [120000,120000,130000,125000,130000,130000], backgroundColor: 'rgba(100,116,139,0.3)', borderRadius: 4 },
          { label: 'Ejecutado',   data: [98000, 115000, 127000, 104000, 118000, 112000], backgroundColor: 'rgba(99,102,241,0.6)', borderRadius: 4 },
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'top', labels: { font: { size: 11 }, boxWidth: 10, usePointStyle: true } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { callback: v => '$' + (v/1000).toFixed(0) + 'K' } }
        },
        animation: { duration: 1000 }
      }
    });
  }

  // RCA
  const ctx4 = document.getElementById('bi-rca');
  if (ctx4 && !biCharts.rca) {
    biCharts.rca = new Chart(ctx4, {
      type: 'doughnut',
      data: {
        labels: ['Falta de MP', 'Desgaste normal', 'Error humano', 'Falla material', 'Vandalism', 'Sobrecarga'],
        datasets: [{
          data: [34, 25, 18, 12, 6, 5],
          backgroundColor: ['#ef4444','#f59e0b','#6366f1','#10b981','#8b5cf6','#06b6d4'],
          borderWidth: 0,
          spacing: 2,
        }]
      },
      options: {
        cutout: '60%',
        plugins: { legend: { position: 'right', labels: { font: { size: 10 }, boxWidth: 10, usePointStyle: true } } },
        animation: { duration: 1200 }
      }
    });
  }

  // Heatmap
  buildBIHeatmap();
}

function buildBIHeatmap() {
  const container = document.getElementById('bi-heatmap');
  if (!container) return;
  container.innerHTML = '';
  const zones = ['Rectoría','Ingeniería','Ciencias','Medicina','Biblioteca','Labs','Deportes','Admin'];
  const days  = ['L','M','X','J','V','S','D'];
  // Header row
  const header = document.createElement('div');
  header.style.cssText = 'grid-column:1;font-size:9px;color:#64748b;';
  container.appendChild(header);
  days.forEach(d => {
    const dh = document.createElement('div');
    dh.style.cssText = 'text-align:center;font-size:9px;color:#64748b;';
    dh.textContent = d;
    container.appendChild(dh);
  });
  zones.forEach(z => {
    const zl = document.createElement('div');
    zl.style.cssText = 'font-size:9px;color:#94a3b8;display:flex;align-items:center;';
    zl.textContent = z.substring(0,6);
    container.appendChild(zl);
    days.forEach(() => {
      const val = Math.floor(Math.random() * 12);
      const cell = document.createElement('div');
      cell.className = 'bi-heat-cell';
      const intensity = val / 12;
      const r = Math.round(239 * intensity);
      const g = Math.round(68  * intensity);
      const b = Math.round(68  * intensity);
      cell.style.background = intensity < 0.1
        ? 'rgba(16,185,129,0.15)'
        : `rgba(${r},${g},${b},${0.2 + intensity * 0.6})`;
      cell.title = `${z}: ${val} fallas`;
      container.appendChild(cell);
    });
  });
}

function initSustainability() {
  Chart.defaults.color = '#94a3b8';
  // Energy chart
  const ctx1 = document.getElementById('sustain-energy');
  if (ctx1) {
    new Chart(ctx1, {
      type: 'line',
      data: {
        labels: ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],
        datasets: [
          { label: 'Consumo kWh', data: [310000,295000,280000,270000,265000,290000,310000,305000,285000,275000,268000,284500], borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.1)', tension: 0.4, fill: true },
          { label: 'Meta kWh',    data: [300000,300000,300000,300000,300000,300000,300000,300000,300000,300000,300000,300000], borderColor: '#6366f1', borderDash: [6,4], pointRadius: 0 }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'top', labels: { font: { size: 11 }, boxWidth: 10, usePointStyle: true } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { callback: v => (v/1000).toFixed(0)+'K' } }
        },
        animation: { duration: 1000 }
      }
    });
  }
  // Carbon chart
  const ctx2 = document.getElementById('sustain-carbon');
  if (ctx2) {
    new Chart(ctx2, {
      type: 'bar',
      data: {
        labels: ['Ingeniería','Medicina','Ciencias','Biblioteca','Labs','Admin','Deportes','Rectoría'],
        datasets: [{
          label: 'tCO₂e',
          data: [38, 32, 25, 18, 14, 8, 5, 2],
          backgroundColor: ['#ef4444','#f59e0b','#f97316','#eab308','#84cc16','#10b981','#06b6d4','#6366f1'].map(c => c + 'aa'),
          borderRadius: 6,
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, title: { display: true, text: 'tCO₂e/mes' } }
        },
        animation: { duration: 1000 }
      }
    });
  }
}
