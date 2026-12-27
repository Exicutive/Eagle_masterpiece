const configuredApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
export const apiBaseUrl = (configuredApiBaseUrl ?? "http://localhost:8000/api/v1").replace(/\/$/, "");

export function toMediaUrl(url: string | null | undefined) {
  if (!url || /^https?:\/\//i.test(url)) return url;
  return new URL(url, `${apiBaseUrl}/`).toString();
}

export class ApiError extends Error {
  constructor(message: string, public readonly status?: number) { super(message); this.name = "ApiError"; }
}

type ApiOptions = RequestInit & { timeoutMs?: number };

export async function apiFetch<T>(path: string, { timeoutMs = 8000, ...options }: ApiOptions = {}): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${apiBaseUrl}${path}`, { ...options, headers: { Accept: "application/json", ...options.headers }, next: options.method && options.method !== "GET" ? undefined : { revalidate: 60 }, signal: controller.signal });
    if (!response.ok) throw new ApiError("The requested content is unavailable.", response.status);
    return response.json() as Promise<T>;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error instanceof DOMException && error.name === "AbortError") throw new ApiError("The request timed out.");
    throw new ApiError("Unable to reach the content service.");
  } finally { clearTimeout(timeout); }
}
