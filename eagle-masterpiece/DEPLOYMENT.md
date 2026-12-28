# Render Deployment

This project is configured for:

- Django API on a Render Web Service
- Next.js frontend on a separate Render Web Service
- Neon PostgreSQL
- Cloudinary media storage
- Render-provided HTTPS

## 1. Create the Neon database

Create a Neon project and database, then copy the pooled PostgreSQL connection URL.

The URL should use this shape:

```text
postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require
```

Keep the complete URL secret. It is only needed by the Render API service.

## 2. Configure Cloudinary

Create or select a Cloudinary product environment and collect:

- Cloud name
- API key
- API secret

Do not expose the API secret in frontend code or commit it to the repository.

## 3. Create the API service manually

You do not need to create a Render PostgreSQL database. The Neon database is already external, and the two applications can be added as separate Render Web Services.

In Render:

1. Open **New > Web Service**.
2. Connect this GitHub repository.
3. Set **Root Directory** to `backend`.
4. Set **Runtime** to `Python 3`.
5. Set **Build Command** to:

```text
pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate
```

6. Set **Start Command** to:

```text
gunicorn config.wsgi:application --bind 0.0.0.0:$PORT --workers 2
```

7. Set **Health Check Path** to `/api/v1/health/`.
8. Add the API environment variables listed below.
9. Deploy the service.

You may use Render's current free web-service option if it is available for your account and region. If Render prompts for a card, cancel that service tier or confirm its plan requirements before continuing. The application does not need a Render PostgreSQL service.

## 4. API environment variables

Set these values on `eagle-masterpiece-api`:

| Variable | Value |
| --- | --- |
| `DJANGO_SECRET_KEY` | A long random value generated only in Render |
| `DJANGO_DEBUG` | `False` |
| `DJANGO_ALLOWED_HOSTS` | Your API hostname, for example `eagle-masterpiece-api.onrender.com` |
| `RENDER_EXTERNAL_HOSTNAME` | Optional exact API hostname; Render also supports automatic hostname detection in settings |
| `DATABASE_URL` | Neon pooled connection URL, including `sslmode=require` |
| `DATABASE_CONN_MAX_AGE` | `60` |
| `DJANGO_ADMIN_BASE_URL` | The final API HTTPS URL |
| `CORS_ALLOWED_ORIGINS` | Final frontend HTTPS origin, no trailing slash |
| `CSRF_TRUSTED_ORIGINS` | Final frontend HTTPS origin, no trailing slash |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

Optional SMTP variables:

| Variable | Purpose |
| --- | --- |
| `DJANGO_EMAIL_BACKEND` | Use `django.core.mail.backends.smtp.EmailBackend` for production |
| `DEFAULT_FROM_EMAIL` | Sender address |
| `EMAIL_HOST` | SMTP server |
| `EMAIL_PORT` | Usually `587` |
| `EMAIL_HOST_USER` | SMTP username |
| `EMAIL_HOST_PASSWORD` | SMTP password |
| `EMAIL_USE_TLS` | `True` |

## 5. Frontend environment variables

Create a second Render Web Service manually:

1. Open **New > Web Service**.
2. Connect the same GitHub repository.
3. Set **Root Directory** to `frontend`.
4. Set **Runtime** to `Node`.
5. Set **Build Command** to:

```text
npm ci && npm run build
```

6. Set **Start Command** to:

```text
npm start
```

7. Set **Health Check Path** to `/`.
8. Add the frontend environment variables below.
9. Deploy the service.

Set these values on `eagle-masterpiece-web`:

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | `https://YOUR-API-SERVICE.onrender.com/api/v1` |
| `CLOUDINARY_CLOUD_NAME` | Same Cloudinary cloud name as the API |

`NEXT_PUBLIC_*` variables are compiled into the browser bundle. Never use them for API secrets or Cloudinary API secrets.

## 6. Custom domains

When adding custom domains in Render:

1. Update `DJANGO_ALLOWED_HOSTS` with the API hostname.
2. Set `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS` to the exact frontend HTTPS origin.
3. Set `DJANGO_ADMIN_BASE_URL` to the final API HTTPS origin.
4. Set `NEXT_PUBLIC_API_BASE_URL` to the final API origin plus `/api/v1`.
5. Redeploy both services.

Use comma-separated values for Django host settings if multiple hosts are required:

```text
api.example.com,eagle-masterpiece-api.onrender.com
```

For CORS and CSRF variables, use comma-separated full origins:

```text
https://example.com,https://www.example.com
```

## 7. Database migrations and admin

The manual API build command runs:

```text
python manage.py migrate
python manage.py collectstatic --noinput
```

On Render's free plan, Shell access may be unavailable. The repository includes an automatic, idempotent `bootstrap_admin` management command. Update the API build command to:

```text
pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate && python manage.py bootstrap_admin
```

Set these environment variables on `eagle-masterpiece-api`:

| Variable | Value |
| --- | --- |
| `DJANGO_ADMIN_USERNAME` | Desired Django Admin username |
| `DJANGO_ADMIN_EMAIL` | Desired Django Admin email |
| `DJANGO_ADMIN_PASSWORD` | A strong unique password |

The command creates the superuser once. It does not reset an existing user's password. Remove the three variables after the account is created; retain an environment backup outside source control.

## 8. Verify the deployment

Check these URLs after both services deploy:

```text
https://YOUR-API-SERVICE.onrender.com/api/v1/health/
https://YOUR-API-SERVICE.onrender.com/admin/
https://YOUR-FRONTEND-SERVICE.onrender.com/
```

Use Django Admin to upload a test image and confirm that it is returned as a Cloudinary URL.

## 9. Troubleshooting "Content service unavailable"

This message is shown when the Next.js frontend cannot fetch a Django API resource.

### Confirm the API is reachable

Open this URL in a browser:

```text
https://YOUR-API-SERVICE.onrender.com/api/v1/health/
```

It must return JSON containing `"status": "ok"`. A `400` response means `DJANGO_ALLOWED_HOSTS` is missing the API hostname. A `500` or timeout means the API service, Neon connection, or migration failed.

Then open:

```text
https://YOUR-API-SERVICE.onrender.com/api/v1/company/
```

- `200` with company JSON means the API and published company profile are working.
- `404` means the company profile has not been created or is not marked published in Django Admin.
- `400`, `401`, `403`, or `502/503/504` indicates a host, CORS, service, database, or network issue.

### Confirm the frontend API URL

Set `NEXT_PUBLIC_API_BASE_URL` on the frontend service to the exact API URL, including `/api/v1` and no trailing slash:

```text
https://YOUR-API-SERVICE.onrender.com/api/v1
```

This is a build-time Next.js variable. After changing it, select **Manual Deploy > Clear build cache & deploy** or trigger a new build. A frontend deployment that was built before the variable was set will continue to use `http://localhost:8000/api/v1`.

Do not use the Django `/admin/` URL or only the API hostname without `/api/v1`.

## 10. Troubleshooting "Server Error (500)"

Open the API service logs in Render and look for the first traceback below `GET /admin/`. A 500 is usually caused by a missing or incorrect `DATABASE_URL`, an incomplete migration, or a missing `DJANGO_SECRET_KEY`.

Free Render plans may not provide Shell access. Use the build-command bootstrap instead:

```text
pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate && python manage.py bootstrap_admin
```

Set `DJANGO_ADMIN_USERNAME`, `DJANGO_ADMIN_EMAIL`, and `DJANGO_ADMIN_PASSWORD`, then redeploy. Remove those variables after the superuser is created.

Open `/api/v1/health/`. It should return `{"status":"ok","database":"ok"}`. If it returns `503` with `"database":"unavailable"`, fix `DATABASE_URL` and redeploy. The URL must be a Neon PostgreSQL URL, include `sslmode=require`, and contain no surrounding quotes or spaces.
