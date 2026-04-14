/* ============================================================
   SERENITY — Data Store & Static Data
   ============================================================ */

// ── LocalStorage helper ──────────────────────────────────────
const DB = {
  get: (k)    => { try { return JSON.parse(localStorage.getItem('sry_' + k)); } catch(e) { return null; } },
  set: (k, v) => { try { localStorage.setItem('sry_' + k, JSON.stringify(v)); } catch(e) {} },
  del: (k)    => { try { localStorage.removeItem('sry_' + k); } catch(e) {} }
};

// ── Per-user scoped helpers ───────────────────────────────────
function getUserData(key) {
  return currentUser ? (DB.get(currentUser.id + '_' + key) || null) : null;
}
function setUserData(key, val) {
  if (currentUser) DB.set(currentUser.id + '_' + key, val);
}

// ── Therapist roster ─────────────────────────────────────────
const THERAPISTS = [
  {
    id: 1, name: 'Dr. Sofia Reyes', initials: 'SR',
    color: 'linear-gradient(135deg,#7a9e87,#4a6b56)',
    specialty: 'Trauma & Anxiety', exp: '9 yrs', rating: 4.9,
    price: '$120/session',
    tags: ['anxiety','trauma','cbt','mindfulness'],
    avail: 'Tomorrow from 9am'
  },
  {
    id: 2, name: 'Dr. Amara Khan', initials: 'AK',
    color: 'linear-gradient(135deg,#c4836a,#a06450)',
    specialty: 'CBT & Depression', exp: '12 yrs', rating: 4.8,
    price: '$140/session',
    tags: ['depression','cbt','anxiety','relationships'],
    avail: 'Today at 4pm'
  },
  {
    id: 3, name: 'Dr. Marcus Webb', initials: 'MW',
    color: 'linear-gradient(135deg,#4a6b56,#2d4235)',
    specialty: 'Grief & Loss', exp: '15 yrs', rating: 4.9,
    price: '$130/session',
    tags: ['grief','depression','trauma','cbt'],
    avail: 'Thu from 10am'
  },
  {
    id: 4, name: 'Dr. Priya Sharma', initials: 'PS',
    color: 'linear-gradient(135deg,#b5cebf,#7a9e87)',
    specialty: 'Relationships', exp: '7 yrs', rating: 4.7,
    price: '$110/session',
    tags: ['relationships','anxiety','cbt'],
    avail: 'Fri from 2pm'
  },
  {
    id: 5, name: 'Dr. James Osei', initials: 'JO',
    color: 'linear-gradient(135deg,#e8b89e,#c4836a)',
    specialty: 'ADHD & Anxiety', exp: '10 yrs', rating: 4.8,
    price: '$125/session',
    tags: ['anxiety','depression','relationships'],
    avail: 'Mon from 9am'
  },
  {
    id: 6, name: 'Dr. Elena Vasquez', initials: 'EV',
    color: 'linear-gradient(135deg,#6b7d73,#4a6b56)',
    specialty: 'PTSD & Trauma', exp: '11 yrs', rating: 4.9,
    price: '$150/session',
    tags: ['trauma','anxiety','mindfulness','cbt'],
    avail: 'Wed from 11am'
  }
];

// ── Assessment questions ─────────────────────────────────────
const ASSESSMENT_QUESTIONS = [
  {
    q: 'What brings you to Serenity today?',
    opts: ['Managing anxiety or stress','Overcoming depression','Processing trauma or grief','Improving relationships','General wellbeing & growth']
  },
  {
    q: 'How long have you been experiencing these feelings?',
    opts: ['Less than a month','1-3 months','3-6 months','More than 6 months','On and off for years']
  },
  {
    q: 'Have you worked with a therapist before?',
    opts: ["Yes, and it was helpful","Yes, but I want to try a different approach","No, this is my first time","I've tried but stopped"]
  },
  {
    q: 'What type of therapy are you interested in?',
    opts: ['Cognitive Behavioral Therapy (CBT)','Mindfulness-Based Therapy','Psychodynamic Therapy','Not sure — let AI decide','Any / open to options']
  },
  {
    q: 'When would you prefer sessions?',
    opts: ['Mornings (7am–12pm)','Afternoons (12pm–5pm)','Evenings (5pm–9pm)','Weekends only','Flexible']
  }
];

// ── Resource library ─────────────────────────────────────────
const RESOURCES = [
  { icon: '🧘', type: 'Meditation',   title: '5-Minute Breathing Reset',      duration: '5 min',      bg: 'rgba(122,158,135,0.1)' },
  { icon: '📖', type: 'Article',      title: 'Understanding Anxiety: A Guide', duration: '8 min read', bg: 'rgba(181,206,191,0.15)' },
  { icon: '🎧', type: 'Audio',        title: 'Body Scan Relaxation',           duration: '12 min',     bg: 'rgba(232,184,158,0.15)' },
  { icon: '✍️', type: 'CBT Exercise', title: 'Thought Record Worksheet',       duration: '15 min',     bg: 'rgba(196,131,106,0.08)' },
  { icon: '🎬', type: 'Video',        title: 'What is CBT?',                   duration: '6 min',      bg: 'rgba(122,158,135,0.08)' },
  { icon: '🌿', type: 'Meditation',   title: 'Loving-Kindness Meditation',     duration: '10 min',     bg: 'rgba(181,206,191,0.12)' },
  { icon: '📖', type: 'Article',      title: 'Coping with Grief',              duration: '6 min read', bg: 'rgba(232,184,158,0.12)' },
  { icon: '✍️', type: 'CBT Exercise', title: 'Behavioral Activation Plan',     duration: '20 min',     bg: 'rgba(122,158,135,0.06)' }
];

// ── Community seed posts ─────────────────────────────────────
const SEED_POSTS = [
  { id: 1, user: 'A.', category: 'anxiety',    title: 'Finally had a good week!',          body: "After months of struggling, I actually felt okay this week. Wanted to share because I know it's hard out there.",              time: '2h ago', likes: 24, comments: 8  },
  { id: 2, user: 'M.', category: 'checkin',    title: 'Daily check-in — feeling 6/10',     body: "Started my morning routine again. It's small but it helps. How is everyone else doing today?",                               time: '4h ago', likes: 15, comments: 12 },
  { id: 3, user: 'R.', category: 'depression', title: 'Tips for getting out of bed?',      body: "Depression makes mornings so hard. Does anyone have strategies that actually work? I've tried alarms and they don't help.",   time: '6h ago', likes: 31, comments: 19 },
  { id: 4, user: 'K.', category: 'grief',      title: 'One year without my dad',           body: "Today marks one year. I thought it would get easier but grief is non-linear. Grateful for this community.",                   time: '1d ago', likes: 67, comments: 23 }
];

// ── Mood helpers ─────────────────────────────────────────────
const MOOD_EMOJIS  = ['', '😔', '😕', '😐', '🙂', '😊'];
const MOOD_COLORS  = ['', '#ef4444', '#f97316', '#eab308', '#22c55e', '#10b981'];

function getMoodColor(val) {
  return MOOD_COLORS[val] || 'var(--sage)';
}
