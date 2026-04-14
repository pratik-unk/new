/* ============================================================
   SERENITY — UI Utilities (modals, toasts, navigation)
   ============================================================ */

// ── Modal helpers ─────────────────────────────────────────────
function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// Close modals when clicking backdrop
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });
});

// ── Toast notifications ───────────────────────────────────────
function showToast(msg, type = '') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast' + (type ? ' ' + type : '');
  toast.innerHTML = (type === 'success' ? '✓ ' : '') + msg;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => container.removeChild(toast), 300);
  }, 3000);
}

function showError(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 4000);
}

// ── Page navigation (sidebar) ─────────────────────────────────
function showPage(page) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.sidebar-nav a').forEach(a => a.classList.remove('active'));

  document.getElementById('page-' + page).classList.add('active');

  const navEl = document.getElementById('nav-' + page);
  if (navEl) navEl.classList.add('active');

  // Refresh data when switching pages
  if (page === 'dashboard')    loadDashboard();
  if (page === 'mood')         loadMoodHistory();
  if (page === 'journal')      loadJournalList();
  if (page === 'appointments') renderAppointments();
}

// ── Smooth scroll to section (landing page) ───────────────────
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

// ── Nav shadow on scroll ──────────────────────────────────────
window.addEventListener('scroll', () => {
  document.querySelector('nav').style.boxShadow =
    window.scrollY > 20 ? '0 4px 20px rgba(28,43,36,0.08)' : 'none';
});

// ── Scroll reveal (landing sections) ─────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Landing hero mood dots
  document.querySelectorAll('.mood-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.mood-dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });
});

// ── Crisis modal ──────────────────────────────────────────────
function openCrisis() { openModal('crisisModal'); }
