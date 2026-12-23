# The Possibility Space: Backend

The backend uses Django, Django REST Framework, PostgreSQL and JWT authentication.

## First-time setup on Windows

### 1. Install PostgreSQL
1. Install PostgreSQL for Windows: https://www.postgresql.org/download/windows/
2. During installation, keep the database username as `postgres`.
3. Create a password when the installer asks. Save it because Django needs the same password.
4. Keep port `5432` and install pgAdmin 4.
5. Open pgAdmin and confirm the PostgreSQL server is running.
6. Create a database named `tps_db`:
   - Expand Servers, then your PostgreSQL server.
   - Right-click Databases, select Create > Database.
   - Enter `tps_db` and save.

### 2. Configure Django
Open PowerShell in the repository's `backend` folder:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, run this once in the same terminal, then activate again:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

Install Python packages:

```powershell
py -m pip install --upgrade pip
py -m pip install -r requirements.txt
```

Create your local environment file and open it in Notepad:

```powershell
Copy-Item .env.example .env
notepad .env
```

In Notepad, replace `CHANGE_THIS_TO_YOUR_POSTGRES_PASSWORD` with the password you created during PostgreSQL installation. Do not type the `KEY=value` lines as PowerShell commands. Save the file.

### 3. Create database tables and admin login

The initial database migration is included in this repository. Run:

```powershell
py manage.py migrate
py manage.py createsuperuser
```

Enter the username, email and password requested for your website administrator. This is the Django admin account, separate from your PostgreSQL password.

### 4. Start the backend

```powershell
py manage.py runserver
```

Keep this terminal open. Check the API at http://127.0.0.1:8000/api/health/ and the admin panel at http://127.0.0.1:8000/django-admin/.

## Start the React frontend

Open a second PowerShell window in the repository root (the folder containing `package.json`):

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open the local URL printed by Vite, normally http://localhost:5173/.

If PowerShell blocks `npm`, use `npm.cmd` instead.

## API overview

Public reads:
- `GET /api/health/`
- `GET /api/episodes/`
- `GET /api/guests/`
- `GET /api/articles/`
- `GET /api/community/` (approved messages only)

Public submissions:
- `POST /api/applications/`
- `POST /api/community/` (messages are held for moderation)
- `POST /api/contact/`

Admin authentication:
- `POST /api/auth/token/`
- `POST /api/auth/token/refresh/`

Staff users can manage episodes, guests, articles, applications, community moderation and contact messages in Django Admin or through protected API endpoints.

## Important notes

- `POSTGRES_PASSWORD` is the password for the PostgreSQL database user, not your Windows password and not your Django admin password.
- The Django superuser created with `createsuperuser` is used to sign in to the website admin and Django Admin.
- Keep `.env` private. Never commit it or share its secrets.
- Local media uploads are stored in `backend/media/`. Back up this folder if you add uploaded images.
- Before production, set a unique secret key, turn debug off, configure allowed hosts and CORS, use HTTPS, and configure persistent media storage.
