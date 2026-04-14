/* ============================================================
   SERENITY — Therapists & Appointment Booking
   ============================================================ */

let currentTherapistFilter = 'all';
let bookingDate = null;
let bookingTime = null;

// ── Render therapist cards ────────────────────────────────────
function renderTherapists(filter) {
  currentTherapistFilter = filter;
  const grid = document.getElementById('therapistGrid');
  const list = filter === 'all'
    ? THERAPISTS
    : THERAPISTS.filter(t => t.tags.includes(filter));

  if (!list.length) {
    grid.innerHTML = '<p style="color:var(--text-muted);font-size:0.875rem;">No therapists found for this filter.</p>';
    return;
  }

  grid.innerHTML = list.map(t => `
    <div class="therapist-card">
      <div class="tc-header">
        <div class="tc-avatar" style="background:${t.color}">${t.initials}</div>
        <div>
          <div class="tc-name">${t.name}</div>
          <div class="tc-specialty">${t.specialty} · ${t.exp}</div>
        </div>
        <div class="tc-rating">⭐ ${t.rating}</div>
      </div>
      <div class="tc-tags">
        ${t.tags.slice(0, 3).map(tag => `<span class="tc-tag">${tag}</span>`).join('')}
      </div>
      <div class="tc-avail"><span class="avail-dot"></span>${t.avail}</div>
      <div class="tc-price">${t.price}</div>
      <button class="tc-book-btn" onclick="openBooking(${t.id})">Book a Session</button>
    </div>`).join('');
}

function filterTherapists(filter, el) {
  document.querySelectorAll('#therapistFilters .filter-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  renderTherapists(filter);
}

// ── Open booking modal ────────────────────────────────────────
function openBooking(therapistId) {
  if (!currentUser) { openAuth(); return; }

  const t = THERAPISTS.find(t => t.id === therapistId);
  if (!t) return;

  document.getElementById('bookingTherapistName').textContent = 'Book with ' + t.name;
  document.getElementById('bookingTherapistId').value         = therapistId;
  bookingDate = null;
  bookingTime = null;

  _buildBookingCalendar();
  _buildTimeSlots();
  openModal('bookingModal');
}

// ── Calendar ─────────────────────────────────────────────────
function _buildBookingCalendar() {
  const cal     = document.getElementById('bookingCalendar');
  const headers = document.getElementById('calHeaders');
  const days    = ['Su','Mo','Tu','We','Th','Fr','Sa'];

  headers.innerHTML = days.map(d => `<div class="cal-day-label">${d}</div>`).join('');
  cal.innerHTML = '';

  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const d        = new Date(today);
    d.setDate(today.getDate() + i);
    const dateStr  = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const disabled = i === 0;

    const el = document.createElement('div');
    el.className = 'cal-day' + (disabled ? ' disabled' : '');
    el.textContent = d.getDate();
    el.title       = dateStr;
    if (!disabled) el.onclick = () => selectCalDay(el, dateStr);
    cal.appendChild(el);
  }
}

function selectCalDay(el, dateStr) {
  document.querySelectorAll('.cal-day').forEach(d => d.classList.remove('selected'));
  el.classList.add('selected');
  bookingDate = dateStr;
}

// ── Time slots ────────────────────────────────────────────────
function _buildTimeSlots() {
  const slots = ['9:00 AM','10:00 AM','11:00 AM','12:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM'];
  document.getElementById('timeSlots').innerHTML = slots
    .map(t => `<div class="time-slot" onclick="selectTime(this,'${t}')">${t}</div>`)
    .join('');
}

function selectTime(el, time) {
  document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
  el.classList.add('selected');
  bookingTime = time;
}

// ── Confirm booking ───────────────────────────────────────────
function confirmBooking() {
  if (!bookingDate) { showToast('Please select a date.', 'error'); return; }
  if (!bookingTime) { showToast('Please select a time.', 'error'); return; }

  const tid   = document.getElementById('bookingTherapistId').value;
  const t     = THERAPISTS.find(t => t.id == tid);
  const type  = document.getElementById('sessionType').value;
  const notes = document.getElementById('bookingNotes').value;

  const appts = getUserData('appointments') || [];
  appts.push({
    id:               Date.now(),
    therapistId:      tid,
    therapistName:    t.name,
    therapistInitials:t.initials,
    therapistColor:   t.color,
    specialty:        t.specialty,
    type, notes,
    date:             bookingDate,
    time:             bookingTime,
    status:           'upcoming',
    ts:               Date.now()
  });

  setUserData('appointments', appts);
  closeModal('bookingModal');
  showToast(`Appointment booked with ${t.name}! 📅`, 'success');
  renderAppointments();
  loadDashboard();
}
