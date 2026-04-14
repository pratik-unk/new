/* ============================================================
   SERENITY — Authentication Module
   ============================================================ */

// Active user (set after login / register)
let currentUser = DB.get('user') || null;

// ── Open / close auth modal ───────────────────────────────────
function openAuth()  { openModal('authModal'); }

function switchAuthTab(tab, el) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('auth-login').style.display    = tab === 'login'    ? 'block' : 'none';
  document.getElementById('auth-register').style.display = tab === 'register' ? 'block' : 'none';
}

// ── Sign in ───────────────────────────────────────────────────
function login() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPassword').value;
  if (!email || !pass) { showError('loginError', 'Please fill in all fields.'); return; }
  const users = DB.get('users') || {};
  if (!users[email] || users[email].password !== pass) {
    showError('loginError', 'Invalid email or password.');
    return;
  }
  currentUser = users[email];
  DB.set('user', currentUser);
  closeModal('authModal');
  enterApp();
}

// ── Register ──────────────────────────────────────────────────
function register() {
  const first = document.getElementById('regFirst').value.trim();
  const last  = document.getElementById('regLast').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass  = document.getElementById('regPassword').value;

  if (!first || !last || !email || !pass) { showError('registerError', 'Please fill in all fields.'); return; }
  if (pass.length < 6)                    { showError('registerError', 'Password must be at least 6 characters.'); return; }
  if (!/\S+@\S+\.\S+/.test(email))       { showError('registerError', 'Please enter a valid email.'); return; }

  const users = DB.get('users') || {};
  if (users[email]) { showError('registerError', 'An account with this email already exists.'); return; }

  const user = {
    id: Date.now(),
    first, last, email,
    password: pass,
    initials: first[0] + last[0],
    joinedAt: new Date().toISOString()
  };
  users[email] = user;
  DB.set('users', users);
  currentUser = user;
  DB.set('user', currentUser);
  closeModal('authModal');
  enterApp();
  showToast('Welcome to Serenity, ' + first + '! 🌿', 'success');
}

// ── Demo / guest login ────────────────────────────────────────
function demoLogin() {
  currentUser = {
    id: 'demo', first: 'Demo', last: 'User',
    email: 'demo@serenity.app', initials: 'DU',
    joinedAt: new Date().toISOString()
  };
  DB.set('user', currentUser);
  closeModal('authModal');
  enterApp();
  showToast('Welcome! Explore all features in demo mode.', 'success');
}

// ── Sign out ──────────────────────────────────────────────────
function logout() {
  currentUser = null;
  DB.del('user');
  document.getElementById('app-view').classList.remove('active');
  document.getElementById('landing-view').classList.remove('hidden');
  document.getElementById('landingNav').style.display = 'flex';
  document.getElementById('appNav').style.display     = 'none';
  showToast('You have been signed out.');
}

// ── Enter the app after successful auth ───────────────────────
function enterApp() {
  document.getElementById('landing-view').classList.add('hidden');
  document.getElementById('app-view').classList.add('active');
  document.getElementById('landingNav').style.display = 'none';
  document.getElementById('appNav').style.display     = 'flex';
  document.getElementById('navAvatar').textContent    = currentUser.initials;
  document.getElementById('navUsername').textContent  = currentUser.first;

  // Time-based greeting
  const h     = new Date().getHours();
  const greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  document.getElementById('dashGreeting').textContent = greet + ', ' + currentUser.first;

  // Boot all sections
  loadDashboard();
  loadMoodHistory();
  loadJournalList();
  renderTherapists('all');
  renderAppointments();
  renderCommunity('all');
  renderResources();
  initChat();
}

// ── Go back to landing (only when logged out) ─────────────────
function goHome() {
  if (currentUser) return;
  document.getElementById('app-view').classList.remove('active');
  document.getElementById('landing-view').classList.remove('hidden');
}
