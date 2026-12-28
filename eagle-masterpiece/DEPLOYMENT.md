# Static Deployment

The Eagle Masterpiece website is a fully static Next.js export.

- No application backend is required.
- No API URL environment variable is required.
- No backend credentials should be deployed.

## Configure public contact details

Set this public environment variable on the hosting service:

```text
NEXT_PUBLIC_CONTACT_EMAIL=your-real-contact@example.com
```

This value is used only to open the visitor's email application. It must not contain a password or secret.

The static company and content data currently lives in:

```text
frontend/src/services/content.ts
frontend/src/constants/homepage.ts
```

Edit those files and redeploy whenever the displayed content changes.

## Render static-site deployment

Render supports the exported files as a Static Site:

1. Open **New > Static Site**.
2. Connect this GitHub repository.
3. Set **Root Directory** to `frontend`.
4. Set **Build Command** to:

```text
npm ci && npm run build
```

5. Set **Publish Directory** to `out`.
6. Add `NEXT_PUBLIC_CONTACT_EMAIL`.
7. Deploy.

No card, database, application server, or migration command is required.

## Build and verify locally

```powershell
cd frontend
npm ci
npm run build
```

The static output is generated in `frontend/out/`.

Verify these routes after deployment:

```text
/
/about
/services
/projects
/impact
/insights
/contact
/privacy-policy
/terms-and-conditions
```
