/* ============================================================
   SERENITY — Mood Tracker
   ============================================================ */

let selectedMood = null;

function selectMood(val) {
  selectedMood = val;
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  document.querySelector(`.mood-btn[data-val="${val}"]`).classList.add('selected');
}

function saveMood() {
  if (!selectedMood) { showToast('Please select a mood first.', 'error'); return; }

  const note   = document.getElementById('moodNote').value.trim();
  const moods  = getUserData('moods') || [];
  const today  = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  moods.push({ id: Date.now(), val: selectedMood, note, date: today, ts: Date.now() });
  setUserData('moods', moods);

  // Reset UI
  selectedMood = null;
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('moodNote').value = '';

  loadMoodHistory();
  showToast('Mood logged! 🌿', 'success');
}

function loadMoodHistory() {
  const moods   = getUserData('moods') || [];
  const history = document.getElementById('moodHistory');

  // History list
  if (!moods.length) {
    history.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🌿</div>
        <div class="empty-state-title">No entries yet</div>
        <div class="empty-state-sub">Start tracking your mood daily</div>
      </div>`;
  } else {
    history.innerHTML = moods
      .slice()
      .reverse()
      .slice(0, 14)
      .map(m => `
        <div class="mood-history-item">
          <span style="font-size:1.3rem">${MOOD_EMOJIS[m.val]}</span>
          <div class="mood-history-date">${m.date}</div>
          <div class="mood-history-note">${m.note || '(no note)'}</div>
        </div>`)
      .join('');
  }

  // 7-day bar chart
  const chart  = document.getElementById('moodBigChart');
  const recent = moods.slice(-7);

  chart.innerHTML = recent.length
    ? recent
        .map(m => `
          <div class="mood-bar"
               style="height:${m.val * 18}%;background:${getMoodColor(m.val)};border-radius:4px 4px 0 0;"
               title="${m.date}: ${m.val}/5"></div>`)
        .join('')
    : `<div style="font-size:0.8rem;color:var(--text-muted);width:100%;text-align:center;align-self:center;">
         Log your mood to see trends
       </div>`;
}
