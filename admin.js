let client = null;
const byId = id => document.getElementById(id);
const loginPanel = byId('loginPanel'), dashboardPanel = byId('dashboardPanel');
const message = byId('loginMessage'), dashMessage = byId('dashMessage');

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
function ready() {
  return window.supabase && window.KINZ_SUPABASE_URL && window.KINZ_SUPABASE_ANON_KEY &&
    !window.KINZ_SUPABASE_URL.includes('PASTE_') && !window.KINZ_SUPABASE_ANON_KEY.includes('PASTE_');
}
if (ready()) client = window.supabase.createClient(window.KINZ_SUPABASE_URL, window.KINZ_SUPABASE_ANON_KEY);
else message.textContent = 'Database not configured. Follow the Supabase setup instructions in README.md.';

async function loadRegistrations() {
  dashMessage.textContent = 'Loading registrations...';
  const { data, error } = await client.from('student_registrations').select('*').order('created_at', {ascending:false});
  if (error) {
  dashMessage.textContent = "Database error: " + error.message;
  console.error("Registration loading error:", error);
  return;
}
  byId('countLabel').textContent = `${data.length} registration${data.length === 1 ? '' : 's'} received`;
  const tbody = byId('registrationsBody');
  if (!data.length) tbody.innerHTML = '<tr><td colspan="8" class="empty-row">No registrations yet.</td></tr>';
  else tbody.innerHTML = data.map(row => `<tr><td>${escapeHtml(new Date(row.created_at).toLocaleDateString())}</td><td>${escapeHtml(row.full_name)}</td><td>${escapeHtml(row.phone)}<br>${escapeHtml(row.email)}</td><td>${escapeHtml(row.course)}</td><td>${escapeHtml(row.learning_mode)}</td><td>${escapeHtml(row.skill_level)}</td><td>${escapeHtml(row.preferred_start || 'Not specified')}</td><td>${escapeHtml(row.goals || '—')}</td></tr>`).join('');
  dashMessage.textContent = '';
}

async function updateSession() {
  if (!client) return;
  const { data: { session } } = await client.auth.getSession();
  loginPanel.classList.toggle('hidden', !!session);
  dashboardPanel.classList.toggle('hidden', !session);
  if (session) await loadRegistrations();
}
byId('loginBtn').addEventListener('click', async () => {
  if (!client) return;
  message.textContent = 'Signing in...';
  const { error } = await client.auth.signInWithPassword({email:byId('adminEmail').value.trim(),password:byId('adminPassword').value});
  if (error) { message.textContent = 'Sign-in failed. Check your email and password.'; return; }
  message.textContent = '';
  await updateSession();
});
byId('logoutBtn').addEventListener('click', async () => { await client.auth.signOut(); await updateSession(); });
byId('refreshBtn').addEventListener('click', loadRegistrations);
if (client) client.auth.onAuthStateChange(() => updateSession());
updateSession();
