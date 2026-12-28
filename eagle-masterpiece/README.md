# Eagle Masterpiece Limited

Corporate website platform with a Next.js public frontend and a Django REST API.

## Structure

- `frontend/`: Next.js App Router application; presentation, SEO, and API consumption.
- `backend/`: Django REST API, business rules, database access, media, and Django Admin.
- `docker-compose.yml`: local PostgreSQL service.

## Prerequisites

- Node.js 20 LTS or newer
- Python 3.12 or newer
- Docker Desktop with Docker Compose, or PostgreSQL 16 or newer

## Local database

Start PostgreSQL with Docker:

```powershell
docker compose up -d postgres
```

The supplied development database credentials are intentionally local-only:

```text
database: eagle_masterpiece
user:     eagle_masterpiece
password: eagle_masterpiece
host:     localhost
port:     5432
```

To use an existing PostgreSQL installation instead, create the database and role, then set `DATABASE_URL` in `backend/.env` to its PostgreSQL connection URL.

## Backend setup

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
python manage.py migrate
python manage.py runserver
```

Before running in any non-local environment, generate a unique `DJANGO_SECRET_KEY`, set `DJANGO_DEBUG=False`, set explicit `DJANGO_ALLOWED_HOSTS`, and enable HTTPS with `DJANGO_SECURE_SSL_REDIRECT=True`.

The API health endpoint is available at `http://localhost:8000/api/v1/health/`. Django Admin is at `http://localhost:8000/admin/` after creating an administrator with `python manage.py createsuperuser`.

Administrative authentication, role setup and first Super Administrator guidance are documented in [backend/docs/administration.md](backend/docs/administration.md).

## Frontend setup

```powershell
cd frontend
npm install
Copy-Item .env.example .env.local
npm run dev
```

The frontend is available at `http://localhost:3000/`. `NEXT_PUBLIC_API_BASE_URL` must point to the Django API base URL; it contains no secret and is intentionally public.

## Checks

```powershell
cd frontend
npm run lint
npm run build

cd ..\backend
.\.venv\Scripts\python.exe manage.py check
```

## Render deployment

Production deployment instructions for Neon PostgreSQL, Cloudinary media, and separate Django/Next.js Render services are documented in [DEPLOYMENT.md](DEPLOYMENT.md).

## Security boundaries

Only Django owns persistence, validation, authentication, administration, and business rules. The Next.js application consumes published REST data and never stores backend credentials or secrets.
