/* ============================================================
   SERENITY — Journal (CRUD)
   ============================================================ */

let editingJournalId = null;

// ── Render sidebar list ───────────────────────────────────────
function loadJournalList() {
  const entries = getUserData('journal') || [];
  document.getElementById('journalCount').textContent = entries.length;

  const list = document.getElementById('journalListItems');

  if (!entries.length) {
    list.innerHTML = `
      <div class="empty-state" style="padding:2rem 1rem;">
        <div style="font-size:1.5rem;opacity:0.4">📝</div>
        <div style="font-size:0.85rem;margin-top:0.5rem;">No entries yet</div>
      </div>`;
    return;
  }

  list.innerHTML = entries
    .slice()
    .reverse()
    .map(e => `
      <div class="journal-entry-item ${editingJournalId == e.id ? 'active' : ''}"
           onclick="openJournalEntry('${e.id}')">
        <div class="journal-entry-date">${e.date}</div>
        <div class="journal-entry-preview">${e.title || '(untitled)'}</div>
      </div>`)
    .join('');
}

// ── New blank entry ───────────────────────────────────────────
function newJournalEntry() {
  editingJournalId = null;
  _showEditor();
  document.getElementById('editingEntryId').value  = '';
  document.getElementById('journalTitle').value    = '';
  document.getElementById('journalBody').value     = '';
  document.getElementById('journalEntryDate').textContent =
    new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  document.getElementById('journalDeleteBtn').style.display = 'none';
}

// ── Open existing entry ───────────────────────────────────────
function openJournalEntry(id) {
  const entries = getUserData('journal') || [];
  const entry   = entries.find(e => e.id == id);
  if (!entry) return;

  editingJournalId = id;
  _showEditor();
  document.getElementById('editingEntryId').value          = id;
  document.getElementById('journalTitle').value            = entry.title || '';
  document.getElementById('journalBody').value             = entry.body  || '';
  document.getElementById('journalEntryDate').textContent  = entry.date;
  document.getElementById('journalDeleteBtn').style.display = 'inline-flex';
  loadJournalList();
}

// ── Save (create or update) ───────────────────────────────────
function saveJournalEntry() {
  const title = document.getElementById('journalTitle').value.trim();
  const body  = document.getElementById('journalBody').value.trim();
  if (!body) { showToast('Please write something first.', 'error'); return; }

  let entries = getUserData('journal') || [];
  const eid   = document.getElementById('editingEntryId').value;

  if (eid) {
    // Update
    entries = entries.map(e => e.id == eid ? { ...e, title, body } : e);
    showToast('Entry updated!', 'success');
  } else {
    // Create
    const newEntry = {
      id:    Date.now(),
      title, body,
      date:  new Date().toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' }),
      ts:    Date.now()
    };
    entries.push(newEntry);
    document.getElementById('editingEntryId').value = newEntry.id;
    document.getElementById('journalDeleteBtn').style.display = 'inline-flex';
    showToast('Entry saved! ✍️', 'success');
  }

  setUserData('journal', entries);
  loadJournalList();
}

// ── Delete ────────────────────────────────────────────────────
function deleteJournalEntry() {
  if (!confirm('Delete this entry? This cannot be undone.')) return;
  const eid     = document.getElementById('editingEntryId').value;
  let entries   = getUserData('journal') || [];
  entries       = entries.filter(e => e.id != eid);
  setUserData('journal', entries);
  cancelJournalEdit();
  loadJournalList();
  showToast('Entry deleted.');
}

// ── Cancel / close editor ─────────────────────────────────────
function cancelJournalEdit() {
  editingJournalId = null;
  document.getElementById('journalEditorEmpty').style.display = '';
  document.getElementById('journalEditorForm').style.display  = 'none';
}

// ── Internal helper: show editor panel ───────────────────────
function _showEditor() {
  document.getElementById('journalEditorEmpty').style.display      = 'none';
  document.getElementById('journalEditorForm').style.display       = 'flex';
  document.getElementById('journalEditorForm').style.flexDirection = 'column';
}
