# TPS Django backend

## Stack
Django, Django REST Framework, PostgreSQL, JWT authentication, Django Admin and local media storage.

## Setup (Windows PowerShell)
```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
# Create a PostgreSQL database named tps_db and update .env credentials.
python manage.py makemigrations core
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

API: http://127.0.0.1:8000/api/
Health check: http://127.0.0.1:8000/api/health/
Admin: http://127.0.0.1:8000/django-admin/

## Public API
- GET /api/episodes/
- GET /api/guests/
- GET /api/articles/
- GET /api/community/
- POST /api/applications/
- POST /api/community/
- POST /api/contact/

## Protected API
Authenticate with POST /api/auth/token/ using Django username and password. Send the returned access token as `Authorization: Bearer <token>`.
Staff users can create, edit and delete editorial content, review applications, moderate community posts and manage contact messages through the API or Django Admin.

## Production
Set a strong DJANGO_SECRET_KEY, DJANGO_DEBUG=false, DJANGO_ALLOWED_HOSTS, CORS_ALLOWED_ORIGINS and secure PostgreSQL credentials. Put media on persistent object storage for multi-instance production deployments. Never commit real secrets.
