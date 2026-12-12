const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

const form = document.getElementById('registrationForm');
const statusBox = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

function showStatus(message, type) {
  statusBox.textContent = message;
  statusBox.className = `form-status ${type}`;
}

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!window.supabase || !window.KINZ_SUPABASE_URL || !window.KINZ_SUPABASE_ANON_KEY ||
      window.KINZ_SUPABASE_URL.includes('PASTE_') || window.KINZ_SUPABASE_ANON_KEY.includes('PASTE_')) {
    showStatus('Registration is not connected yet. The website owner must complete the database setup in the README first.', 'error');
    return;
  }
  const data = Object.fromEntries(new FormData(form).entries());
  data.preferred_start = data.preferred_start || null;
  data.goals = data.goals || null;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Submitting...';
  try {
    const client = window.supabase.createClient(window.KINZ_SUPABASE_URL, window.KINZ_SUPABASE_ANON_KEY);
    const { error } = await client.from('student_registrations').insert([data]);
    if (error) throw error;
    form.reset();
    showStatus('Thank you! Your registration has been received. Kinz Tech will contact you using the details provided.', 'success');
  } catch (error) {
    console.error(error);
    showStatus('We could not submit your registration. Please check your internet connection or contact Kinz Tech on WhatsApp.', 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Submit registration <span>↗</span>';
  }
});
