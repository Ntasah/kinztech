# Kinz Tech — IT Training & Student Registration Platform

A responsive Kinz Tech website with Joel Kings' profile, ten IT training programmes, an online registration form, a Supabase database and a password-protected admin dashboard.

## Technology

- HTML, CSS and JavaScript — frontend
- Supabase — hosted PostgreSQL database and administrator authentication
- GitHub Pages — static website hosting

**Important:** GitHub Pages only hosts the website files. The Supabase project is the online database. The registration system becomes live after you complete the setup below. The browser uses only the Supabase publishable/anon key with Row Level Security; never paste a `service_role` or secret key into website files.

## 1. Create your free database

1. Visit https://supabase.com and create an account.
2. Create a new project named `kinz-tech`.
3. Choose a strong database password and keep it private.
4. Wait for the project to finish setting up.
5. In Supabase, open **SQL Editor → New query**.
6. Open `supabase/schema.sql` from this folder, copy all its contents, paste into SQL Editor and click **Run**.
7. Open **Project Settings → API** (or API Keys). Copy the Project URL and the publishable/anon public key.

## 2. Connect the website

Open `config.js` and replace the two placeholder values:

```js
window.KINZ_SUPABASE_URL = "https://YOUR-PROJECT.supabase.co";
window.KINZ_SUPABASE_ANON_KEY = "YOUR-PUBLISHABLE-OR-ANON-PUBLIC-KEY";
```

Use the public/publishable key only. Never use a secret or service_role key in `config.js`.

## 3. Create your administrator login

1. In Supabase, open **Authentication → Users**.
2. Choose **Add user** and create a user with email `026319@gmail.com` and a strong password.
3. Confirm the user if Supabase asks you to.
4. The SQL policy allows this email to read the registrations. If you change the admin email, also change it in the `Admin can view registrations` policy in `supabase/schema.sql` and rerun the policy after adapting it.

## 4. Test before publishing

1. Open `index.html` in a local web server (VS Code Live Server is recommended). Some browser features can behave differently when opening files directly.
2. Add your Supabase URL and public key to `config.js`.
3. Submit a test student registration.
4. Open `admin.html`, sign in with the admin account and confirm the test registration appears.
5. Delete your test registration from Supabase Table Editor if desired.

## 5. Publish on GitHub Pages

1. Create a GitHub repository, for example `kinz-tech`.
2. Upload all files and folders in this project. Upload the contents, not the ZIP itself.
3. Go to **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.
5. GitHub Pages will provide your public website address.

Keep `index.html`, `admin.html`, `config.js`, `app.js`, `admin.js`, `styles.css`, `admin.css`, and the `assets` and `supabase` folders in the repository.

## Website details included

- Brand: Kinz Tech
- Motto: Learn. Build. Lead.
- Profile name: Joel Kings
- Phone / WhatsApp: 0546686244
- Email: 026319@gmail.com
- Profile photo: `assets/joel-kings.png`
- Ten IT training programmes
- Student registration form with name, phone, email, programme, learning mode, skill level, preferred start date and learning goal
- Admin dashboard with login, registration count, student list and refresh

## Privacy and security notes

- Public visitors can insert registrations but cannot read the student table.
- Only the administrator email configured in the SQL policy can read student registrations.
- Do not commit database passwords or Supabase secret/service_role keys to GitHub.
- Protect access to the administrator's email account and password.
- The registration form collects personal contact details. Publish a privacy notice suitable for your business and explain how long you retain student records.
- The database policy is intentionally read-only for the admin dashboard. To add edit/delete or status management later, create carefully restricted admin-only policies.

## Customising the biography

The About section uses a concise introduction based on the information supplied. Add verified qualifications, work history, certificates, training location, years of experience and testimonials when you are ready. No qualifications or achievements have been invented.
