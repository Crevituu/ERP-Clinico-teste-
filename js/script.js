/* ============================================================
   HEALIX ERP — script.js
============================================================ */

// ── Navegação ──────────────────────────────────────────────
function navigate(page) {
  document.querySelectorAll('.page').forEach(function(p) {
    p.classList.remove('active');
  });
  document.querySelectorAll('.nav-item[data-page]').forEach(function(n) {
    n.classList.remove('active');
  });

  var target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  var nav = document.querySelector('.nav-item[data-page="' + page + '"]');
  if (nav) nav.classList.add('active');

  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sbOverlay').classList.remove('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.nav-item[data-page]').forEach(function(item) {
  item.addEventListener('click', function(e) {
    e.preventDefault();
    navigate(this.getAttribute('data-page'));
  });
});

// ── Sidebar mobile ─────────────────────────────────────────
document.getElementById('menuBtn').addEventListener('click', function() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sbOverlay').classList.toggle('active');
});

document.getElementById('sbOverlay').addEventListener('click', function() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sbOverlay').classList.remove('active');
});

// ── Filter chips ───────────────────────────────────────────
document.querySelectorAll('.filter-chip').forEach(function(chip) {
  chip.addEventListener('click', function() {
    var bar = this.closest('.filters-bar');
    if (bar) bar.querySelectorAll('.filter-chip').forEach(function(c) { c.classList.remove('active'); });
    this.classList.add('active');
  });
});

// ── Paginação (cosmética) ──────────────────────────────────
document.querySelectorAll('.pg-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    if (this.querySelector('i')) return;
    var pg = this.closest('.pagination');
    if (pg) pg.querySelectorAll('.pg-btn').forEach(function(b) { b.classList.remove('active'); });
    this.classList.add('active');
  });
});

// ── Modais ────────────────────────────────────────────────
function openModal(id) {
  var el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function closeModal(id) {
  var el = document.getElementById(id);
  if (el) el.classList.remove('active');
}

document.querySelectorAll('.overlay').forEach(function(overlay) {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('active');
  });
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.overlay.active').forEach(function(o) {
      o.classList.remove('active');
    });
  }
});

// ── Toast ─────────────────────────────────────────────────
function showToast(message, type) {
  type = type || 'info';
  var icons = {
    success: 'fa-check-circle',
    error:   'fa-times-circle',
    warning: 'fa-exclamation-triangle',
    info:    'fa-info-circle'
  };
  var box = document.getElementById('toastBox');
  var t   = document.createElement('div');
  t.className = 'toast ' + type;
  t.innerHTML = '<i class="fas ' + (icons[type] || icons.info) + '"></i> ' + message;
  box.appendChild(t);
  setTimeout(function() {
    t.style.animation = 'slideIn .3s ease-out reverse';
    setTimeout(function() { if (t.parentNode) t.parentNode.removeChild(t); }, 300);
  }, 3000);
}

// ── Widget de data ────────────────────────────────────────
(function() {
  var now    = new Date();
  var months = ['Janeiro','Fevereiro','Marco','Abril','Maio','Junho',
                'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  var days   = ['Domingo','Segunda-feira','Terca-feira','Quarta-feira',
                'Quinta-feira','Sexta-feira','Sabado'];
  var em = document.getElementById('calMonth');
  var ed = document.getElementById('calDay');
  var en = document.getElementById('calDayName');
  if (em) em.textContent = months[now.getMonth()] + ' ' + now.getFullYear();
  if (ed) ed.textContent = now.getDate();
  if (en) en.textContent = days[now.getDay()];
})();

console.log('Healix ERP iniciado com sucesso.');
