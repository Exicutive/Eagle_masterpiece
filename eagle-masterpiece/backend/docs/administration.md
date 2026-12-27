# Administrative access

## Authentication design

Django Admin is the initial content-administration interface. It uses Django's server-side session authentication, CSRF protection, password hashing, secure HttpOnly cookies and the built-in password-change/logout flows. No JWTs are issued and no authentication token is stored in browser local storage.

Administrative sign-in: `/accounts/login/` (or `/admin/login/`).

Authenticated staff can change their password at `/accounts/password_change/`, reset a forgotten password from `/accounts/password_reset/`, and log out through Django Admin.

## Create the first Super Administrator

1. Set a unique production `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=False`, explicit `DJANGO_ALLOWED_HOSTS`, HTTPS and production email settings in `backend/.env`.
2. Run `python manage.py migrate`.
3. Run `python manage.py createsuperuser` and choose a unique username, a monitored email address and a strong generated password.
4. Sign in at `/admin/`. A Django superuser is always treated as the highest-authority account.
5. Create other staff accounts from **Users** and assign one application role:
   - **Super Administrator:** user/content/settings/enquiry access. Only a Django superuser may delete users.
   - **Content Administrator:** services, projects, blog, impact and team content.
   - **Enquiry Manager:** enquiry viewing and status/internal-note updates only.
6. Create staff accounts as inactive when an activation flow is required. Send the one-time activation email with `python manage.py send_activation_email <username>`; the recipient chooses their own password to activate the account.

## Operational safeguards

- Public API endpoints are read-only. No anonymous or staff content-write REST endpoint is exposed.
- Draft and archived content are not returned by public content APIs.
- Contact-enquiry internal notes are Admin-only and are never serialized to the public API.
- Django Admin uses native confirmation pages for deletion. Staff should prefer archiving/unpublishing content over deletion where a record should be retained.
- `django.contrib.admin.models.LogEntry` records Admin create/change/delete activity automatically.
- Production SMTP values belong in environment variables, never source control.

## Password reset email

The default development backend writes reset emails to the server console. Configure SMTP in `backend/.env` for production:

```text
DJANGO_EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
DEFAULT_FROM_EMAIL=admin@example.com
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_HOST_USER=...
EMAIL_HOST_PASSWORD=...
EMAIL_USE_TLS=True
```

Set `DJANGO_ADMIN_BASE_URL` to the public HTTPS backend address before sending activation emails.

## Why there is no custom dashboard

Django Admin already provides the required protected content-management workflow, operational list views, filters, search, status controls, image uploads, native deletion confirmations and automatic audit log. A separate dashboard would duplicate that capability without adding a defined staff need. It should be considered only after the organisation identifies workflows Django Admin cannot support cleanly.
