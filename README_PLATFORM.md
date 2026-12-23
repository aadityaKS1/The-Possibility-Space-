# The Possibility Space

An English-language conversation and editorial platform for people, stories and different perspectives.

## Technology
- Frontend: React + Vite
- Backend: Django + Django REST Framework
- Database: PostgreSQL
- Authentication: JWT (SimpleJWT)
- Content management: Django Admin and protected REST endpoints

## Local development on Windows

Follow the complete backend setup in [backend/README.md](backend/README.md). The short order is:

1. Install PostgreSQL, create the `tps_db` database and set the PostgreSQL password in `backend/.env`.
2. Create and activate a Python virtual environment inside `backend`.
3. Install `backend/requirements.txt`.
4. Run `py manage.py migrate` and `py manage.py createsuperuser`.
5. Start Django with `py manage.py runserver`.
6. Open a second terminal in the repository root, run `npm install`, then `npm run dev`.

Local addresses:
- Frontend: http://localhost:5173/
- Backend health: http://127.0.0.1:8000/api/health/
- Django Admin: http://127.0.0.1:8000/django-admin/

The backend and frontend must both be running while developing the full platform. Keep the Django terminal open while using the website.
