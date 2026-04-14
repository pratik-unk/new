/* ============================================================
   SERENITY — AI Matching Assessment Wizard
   ============================================================ */

let assessmentStep    = 0;
let assessmentAnswers = {};

// ── Open the modal ────────────────────────────────────────────
function openAssessment() {
  assessmentStep    = 0;
  assessmentAnswers = {};
  _buildAssessmentUI();
  openModal('assessmentModal');
}

// ── Build / re-render the wizard step ────────────────────────
function _buildAssessmentUI() {
  const progress = document.getElementById('assessProgress');
  const steps    = document.getElementById('assessmentSteps');

  // Progress bars
  progress.innerHTML = ASSESSMENT_QUESTIONS.map((_, i) => {
    const cls = i < assessmentStep ? 'done' : i === assessmentStep ? 'current' : '';
    return `<div class="ap-bar ${cls}"></div>`;
  }).join('');

  // Question steps
  steps.innerHTML = ASSESSMENT_QUESTIONS.map((q, i) => `
    <div class="assessment-step ${i === assessmentStep ? 'active' : ''}" id="aStep${i}">
      <div class="assessment-q">${q.q}</div>
      <div class="assessment-options">
        ${q.opts.map((o, j) => `
          <div class="assessment-option ${assessmentAnswers[i] === j ? 'selected' : ''}"
               onclick="selectAssessOpt(${i},${j},this)">
            ${o}
          </div>`).join('')}
      </div>
    </div>`).join('');

  // Back/Next buttons
  document.getElementById('assessBackBtn').style.visibility =
    assessmentStep === 0 ? 'hidden' : 'visible';
  document.getElementById('assessNextBtn').textContent =
    assessmentStep === ASSESSMENT_QUESTIONS.length - 1 ? 'See Results →' : 'Next →';
  document.getElementById('assessNextBtn').onclick = assessNext;
}

// ── Select an answer option ───────────────────────────────────
function selectAssessOpt(step, optIdx, el) {
  assessmentAnswers[step] = optIdx;
  document.querySelectorAll(`#aStep${step} .assessment-option`)
    .forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
}

// ── Navigate forward ──────────────────────────────────────────
function assessNext() {
  if (assessmentAnswers[assessmentStep] === undefined) {
    showToast('Please select an answer to continue.', 'error');
    return;
  }

  if (assessmentStep < ASSESSMENT_QUESTIONS.length - 1) {
    assessmentStep++;
    _buildAssessmentUI();
  } else {
    _showAssessmentResults();
  }
}

// ── Navigate backward ─────────────────────────────────────────
function assessBack() {
  if (assessmentStep > 0) {
    assessmentStep--;
    _buildAssessmentUI();
  }
}

// ── Results screen ────────────────────────────────────────────
function _showAssessmentResults() {
  const concern    = assessmentAnswers[0];
  // Map concern index → THERAPISTS array index
  const matchMap   = [2, 4, 0, 3, 1];
  const bestIdx    = matchMap[concern] ?? 0;
  const matched    = THERAPISTS[bestIdx];
  const score      = 88 + Math.floor(Math.random() * 10);

  document.getElementById('assessmentSteps').innerHTML = `
    <div class="result-card">
      <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.1em;opacity:0.7;margin-bottom:0.5rem;">
        Your Top Match
      </div>
      <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1rem;">
        <div style="width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,0.2);
                    display:flex;align-items:center;justify-content:center;
                    font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-weight:600;">
          ${matched.initials}
        </div>
        <div>
          <div style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-weight:600;">${matched.name}</div>
          <div style="font-size:0.75rem;opacity:0.8;">${matched.specialty}</div>
        </div>
        <div style="margin-left:auto;text-align:right;">
          <div class="result-match-pct">${score}%</div>
          <div style="font-size:0.65rem;opacity:0.7;">match</div>
        </div>
      </div>
      <div style="font-size:0.78rem;opacity:0.8;">
        Based on your responses, ${matched.name} specializes in exactly the areas you're seeking support with.
      </div>
    </div>
    <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:1.5rem;line-height:1.7;">
      We've identified 3 additional therapists that are a strong fit. Book a session to begin your journey.
    </p>`;

  // Hide back, update next → "Book Now"
  document.getElementById('assessBackBtn').style.visibility = 'hidden';
  document.getElementById('assessNextBtn').textContent      = 'Book Now →';
  document.getElementById('assessNextBtn').onclick          = () => {
    closeModal('assessmentModal');
    if (currentUser) showPage('therapists');
    else openAuth();
  };

  // All bars green
  document.getElementById('assessProgress').innerHTML =
    ASSESSMENT_QUESTIONS.map(() => `<div class="ap-bar done"></div>`).join('');
}
