# Eagle Masterpiece Limited

Corporate website platform with a fully static Next.js frontend.

## Structure

- `frontend/`: Next.js App Router application and static content.
- `DEPLOYMENT.md`: static hosting instructions.

## Prerequisites

- Node.js 20 LTS or newer

## Local setup

```powershell
cd frontend
npm install
Copy-Item .env.example .env.local
npm run dev
```

The frontend is available at `http://localhost:3000/`.

Set `NEXT_PUBLIC_CONTACT_EMAIL` in `frontend/.env.local` to the public recipient address used by the contact form.

## Static export

```powershell
cd frontend
npm run build
```

The generated static website is in `frontend/out/`.

## Deployment

Static hosting instructions are documented in [DEPLOYMENT.md](DEPLOYMENT.md).
