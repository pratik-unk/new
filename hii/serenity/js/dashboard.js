/* ============================================================
   SERENITY — Dashboard
   ============================================================ */

function loadDashboard() {
  const appts   = getUserData('appointments') || [];
  const entries = getUserData('journal')      || [];
  const moods   = getUserData('moods')        || [];

  // Stat cards
  document.getElementById('dashSessions').textContent    = appts.filter(a => a.status === 'completed').length;
  document.getElementById('dashJournalDays').textContent = entries.length;

  const recent7 = moods.slice(-7);
  const avg = recent7.length
    ? (recent7.reduce((sum, m) => sum + m.val, 0) / recent7.length).toFixed(1)
    : '—';
  document.getElementById('dashMoodTrend').textContent = avg === '—' ? '—' : avg + '/5';

  // Upcoming appointments widget
  const upcoming = appts.filter(a => a.status === 'upcoming').slice(0, 2);
  const ua = document.getElementById('dashUpcomingAppts');
  ua.innerHTML = upcoming.length
    ? upcoming.map(a =>
        `<div style="padding:0.7rem 0;border-bottom:1px solid var(--border);font-size:0.82rem;">
          <strong>${a.therapistName}</strong>
          <div style="color:var(--text-muted);font-size:0.75rem;margin-top:2px;">${a.date} at ${a.time}</div>
        </div>`
      ).join('')
    : `<div class="empty-state" style="padding:1.5rem 0;">
         <div style="font-size:1.5rem;opacity:0.4">📅</div>
         <div style="font-size:0.82rem;margin-top:0.4rem;">No upcoming appointments</div>
         <button class="btn-small btn-small-secondary" style="margin-top:0.8rem;"
           onclick="showPage('therapists')">Find a Therapist</button>
       </div>`;

  // Mini mood chart
  const mc = document.getElementById('dashMoodChart');
  mc.innerHTML = recent7.length
    ? recent7.map(m =>
        `<div class="mood-bar ${m.val === 5 ? 'active' : ''}"
              style="height:${m.val * 18}%;background:${getMoodColor(m.val)};"></div>`
      ).join('')
    : `<div style="font-size:0.8rem;color:var(--text-muted);width:100%;text-align:center;">No mood data yet</div>`;
}
