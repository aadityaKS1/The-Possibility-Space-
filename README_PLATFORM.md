# The Possibility Space

A React + Django podcast and conversation platform.

## Technology
- Frontend: React + Vite
- Backend: Django + Django REST Framework
- Database: PostgreSQL
- Authentication: Django JWT (SimpleJWT)
- Admin: Django Admin and protected REST endpoints
- Media: Django media uploads (local development)

## Run locally

### 1. PostgreSQL
Install PostgreSQL and create a database named `tps_db`. Update the credentials in `backend/.env`.

### 2. Django backend (PowerShell)
```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python manage.py makemigrations core
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Backend: http://127.0.0.1:8000  
Django Admin: http://127.0.0.1:8000/django-admin/  
API health: http://127.0.0.1:8000/api/health/

### 3. React frontend
Open a second terminal in the repository root:
```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```
Frontend: http://localhost:5173

## API routes
Public: `GET /api/episodes/`, `GET /api/guests/`, `GET /api/articles/`, `GET /api/community/`, and `POST /api/applications/`, `POST /api/community/`, `POST /api/contact/`.

Admin login: `POST /api/auth/token/` with Django username and password. Use the access token as `Authorization: Bearer <token>`. Staff users manage content through Django Admin or protected API endpoints.

## Production checklist
Set a strong `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=false`, correct allowed hosts and CORS origins, secure PostgreSQL credentials, HTTPS, and persistent media/object storage. Do not commit real secrets.
