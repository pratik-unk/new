/* ============================================================
   SERENITY — Community Forums & Resource Library
   ============================================================ */

let currentPostFilter = 'all';

// ══════════════════════════════════════════════════════════════
//  COMMUNITY
// ══════════════════════════════════════════════════════════════

function renderCommunity(filter) {
  currentPostFilter = filter;

  // Merge seed posts with any user-submitted posts
  let posts = getUserData('posts') || [...SEED_POSTS];
  if (filter !== 'all') posts = posts.filter(p => p.category === filter);

  const list = document.getElementById('forumList');

  if (!posts.length) {
    list.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🌐</div>
        <div class="empty-state-title">No posts yet</div>
        <div class="empty-state-sub">Be the first to share</div>
      </div>`;
    return;
  }

  list.innerHTML = posts.map(p => `
    <div class="forum-post" onclick="showToast('Post detail coming soon!')">
      <div class="forum-post-header">
        <div class="forum-avatar">${p.user}</div>
        <div class="forum-username">Anonymous</div>
        <span class="forum-tag">${p.category}</span>
        <span class="forum-time">${p.time}</span>
      </div>
      <div class="forum-title">${p.title}</div>
      <div class="forum-body">${p.body}</div>
      <div class="forum-footer">
        <span class="forum-stat">❤️ ${p.likes}</span>
        <span class="forum-stat">💬 ${p.comments}</span>
      </div>
    </div>`).join('');
}

function filterPosts(filter, el) {
  document.querySelectorAll('#page-community .filter-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  renderCommunity(filter);
}

function openNewPost() { openModal('newPostModal'); }

function submitPost() {
  const title    = document.getElementById('postTitle').value.trim();
  const body     = document.getElementById('postBody').value.trim();
  const category = document.getElementById('postCategory').value;

  if (!title || !body) { showToast('Please fill in title and message.', 'error'); return; }

  let posts = getUserData('posts') || [...SEED_POSTS];
  posts.unshift({
    id:       Date.now(),
    user:     currentUser.initials,
    category, title, body,
    time:     'Just now',
    likes:    0,
    comments: 0
  });

  setUserData('posts', posts);
  closeModal('newPostModal');
  document.getElementById('postTitle').value = '';
  document.getElementById('postBody').value  = '';
  renderCommunity(currentPostFilter);
  showToast('Post shared with the community! 🌐', 'success');
}

// ══════════════════════════════════════════════════════════════
//  RESOURCE LIBRARY
// ══════════════════════════════════════════════════════════════

function renderResources() {
  document.getElementById('resourceGrid').innerHTML = RESOURCES.map(r => `
    <div class="resource-card" onclick="showToast('Opening: ${r.title}')">
      <div class="resource-thumb" style="background:${r.bg}">${r.icon}</div>
      <div class="resource-info">
        <div class="resource-type">${r.type}</div>
        <div class="resource-title">${r.title}</div>
        <div class="resource-duration">${r.duration}</div>
      </div>
    </div>`).join('');
}
