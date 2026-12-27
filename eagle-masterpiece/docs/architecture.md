# Foundation architecture

The platform is intentionally split into two applications. Next.js supplies the public user interface, accessibility, and SEO. Django exposes versioned REST endpoints and owns all content, database, permissions, contact submissions, and media operations.

The applications communicate through `NEXT_PUBLIC_API_BASE_URL`. Browser-visible variables are restricted to public values; database and Django configuration remain in the backend environment.

Django Admin is the initial staff-only content-management interface. A custom administrative interface will be assessed only after editorial workflows are defined.
