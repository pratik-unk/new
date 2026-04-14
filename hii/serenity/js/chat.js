/* ============================================================
   SERENITY — AI Support Chat (powered by Claude API)
   ============================================================ */

let chatHistory = [];

const CHAT_SYSTEM = `You are a compassionate mental health support companion named Sage, part of the Serenity platform.
You provide empathetic, non-judgmental support.
You are NOT a licensed therapist and always gently remind users to seek professional help when appropriate.
Keep responses warm, supportive, and concise (2-4 sentences typically).
Never diagnose. Always validate feelings.
If someone expresses crisis or suicidal thoughts, immediately provide crisis resources: call 988 or text HOME to 741741.`;

// ── Initialise / reset chat ───────────────────────────────────
function initChat() {
  chatHistory = [];
  const msgs  = document.getElementById('chatMessages');
  msgs.innerHTML = '';
  _appendMessage('assistant', "Hello 🌿 I'm Sage, your wellness companion. I'm here to listen and support you. What's on your mind today?");
}

function clearChat() { initChat(); }

// ── Send a message ────────────────────────────────────────────
async function sendChat() {
  const input = document.getElementById('chatInput');
  const msg   = input.value.trim();
  if (!msg) return;

  input.value = '';
  document.getElementById('chatSendBtn').disabled = true;

  _appendMessage('user', msg);
  chatHistory.push({ role: 'user', content: msg });

  const typingEl = _appendTyping();

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model:      'claude-sonnet-4-20250514',
        max_tokens: 400,
        system:     CHAT_SYSTEM,
        messages:   chatHistory.slice(-10)
      })
    });

    const data  = await response.json();
    const reply = data.content?.[0]?.text
      || "I'm having trouble connecting right now. Please try again.";

    typingEl.remove();
    _appendMessage('assistant', reply);
    chatHistory.push({ role: 'assistant', content: reply });

  } catch (e) {
    typingEl.remove();
    _appendMessage('assistant', "I'm having trouble connecting right now. Please try again in a moment.");
  }

  document.getElementById('chatSendBtn').disabled = false;
  input.focus();
}

// ── Enter key to send ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const inp = document.getElementById('chatInput');
  if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });
});

// ── Internal helpers ──────────────────────────────────────────
function _appendMessage(role, text) {
  const msgs     = document.getElementById('chatMessages');
  const div      = document.createElement('div');
  div.className  = `chat-msg ${role}`;
  const initials = currentUser ? currentUser.initials : 'U';
  div.innerHTML  = `
    <div class="chat-msg-avatar">${role === 'assistant' ? '🌿' : initials}</div>
    <div class="chat-bubble">${text}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}

function _appendTyping() {
  const msgs    = document.getElementById('chatMessages');
  const div     = document.createElement('div');
  div.className = 'chat-msg assistant';
  div.innerHTML = `
    <div class="chat-msg-avatar">🌿</div>
    <div class="chat-bubble">
      <div class="chat-typing">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}
