/* ============================================================
   SERENITY — Appointments
   ============================================================ */

function renderAppointments() {
  const appts   = getUserData('appointments') || [];
  const upcoming = appts.filter(a => a.status === 'upcoming');
  const past     = appts.filter(a => a.status === 'completed');

  // ── Upcoming ─────────────────────────────────────────────
  const ua = document.getElementById('upcomingAppts');
  ua.innerHTML = upcoming.length
    ? upcoming.map(a => `
        <div class="appt-card">
          <div class="appt-avatar" style="background:${a.therapistColor}">${a.therapistInitials}</div>
          <div class="appt-info">
            <div class="appt-name">${a.therapistName}</div>
            <div class="appt-type">${a.specialty} · ${a.type}</div>
            <div class="appt-time">📅 ${a.date} at ${a.time}</div>
          </div>
          <span class="appt-status appt-status-upcoming">Upcoming</span>
          <div class="appt-actions">
            <button class="appt-btn appt-btn-join"   onclick="joinSession(${a.id})">Join</button>
            <button class="appt-btn appt-btn-cancel" onclick="cancelAppt(${a.id})">Cancel</button>
          </div>
        </div>`)
      .join('')
    : `<div class="empty-state">
         <div class="empty-state-icon">📅</div>
         <div class="empty-state-title">No upcoming sessions</div>
         <div class="empty-state-sub">Book with a therapist to get started</div>
         <button class="btn-small btn-small-primary" onclick="showPage('therapists')">Find a Therapist</button>
       </div>`;

  // ── Past ──────────────────────────────────────────────────
  const pa = document.getElementById('pastAppts');
  pa.innerHTML = past.length
    ? past.map(a => `
        <div class="appt-card">
          <div class="appt-avatar" style="background:${a.therapistColor}">${a.therapistInitials}</div>
          <div class="appt-info">
            <div class="appt-name">${a.therapistName}</div>
            <div class="appt-type">${a.specialty} · ${a.type}</div>
            <div class="appt-time">✓ ${a.date} at ${a.time}</div>
          </div>
          <span class="appt-status appt-status-completed">Completed</span>
        </div>`)
      .join('')
    : `<div style="font-size:0.82rem;color:var(--text-muted);padding:1rem 0;">No past sessions yet.</div>`;
}

// ── Cancel upcoming appointment ───────────────────────────────
function cancelAppt(id) {
  if (!confirm('Cancel this appointment?')) return;
  let appts = getUserData('appointments') || [];
  appts     = appts.filter(a => a.id !== id);
  setUserData('appointments', appts);
  renderAppointments();
  showToast('Appointment cancelled.');
}

// ── Mark as joined / completed ────────────────────────────────
function joinSession(id) {
  let appts = getUserData('appointments') || [];
  appts     = appts.map(a => a.id === id ? { ...a, status: 'completed' } : a);
  setUserData('appointments', appts);
  renderAppointments();
  loadDashboard();
  showToast('Session marked as completed! ✅', 'success');
}
