const configuredApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

export const apiBaseUrl = (
  configuredApiBaseUrl ?? "http://localhost:8000/api/v1"
).replace(/\/$/, "");
