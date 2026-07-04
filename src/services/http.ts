/**
 * Minimal fetch wrapper placeholder.
 * Swap `BASE_URL` and add auth headers when the backend lands.
 */

export const BASE_URL = "";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public body?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function http<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      "content-type": "application/json",
      ...(init.headers ?? {}),
    },
  });
  if (!res.ok) {
    let body: unknown;
    try {
      body = await res.json();
    } catch {
      /* ignore */
    }
    throw new ApiError(res.status, res.statusText, body);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

/** Simulate an API call around synchronous mock data. */
export const mock = <T>(data: T, delay = 120): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(data), delay));
