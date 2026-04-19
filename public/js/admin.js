// Auto-dismiss alerts
document.querySelectorAll('.alert').forEach(el => {
  setTimeout(() => {
    el.style.transition = 'opacity 0.4s';
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 400);
  }, 4000);
});

// Sidebar toggle (mobile)
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebar-overlay').classList.toggle('open');
  document.body.style.overflow =
    document.getElementById('sidebar').classList.contains('open') ? 'hidden' : '';
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Inquiry message modal
function openMsg(id) {
  const data = window._msgs && window._msgs[id];
  if (!data) return;
  const initials = data.name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
  document.getElementById('msg-avatar').textContent = initials;
  document.getElementById('msg-sender-name').textContent = data.name;
  document.getElementById('msg-sender-email').textContent = data.email;
  document.getElementById('msg-sender-phone').textContent = data.phone || '';
  document.getElementById('msg-date').textContent = data.date;
  document.getElementById('msg-body').textContent = data.message || '(no message)';
  document.getElementById('msg-reply-btn').href =
    'mailto:' + data.email + '?subject=Re: Your Inquiry – ART Real Estate';
  document.getElementById('msg-overlay').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}
function closeMsg() {
  document.getElementById('msg-overlay').style.display = 'none';
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMsg(); });
