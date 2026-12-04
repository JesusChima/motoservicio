
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export async function request<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {}),
    },
  });

  if (!res.ok) {
    const error = await res.json().catch(() => null);
    throw new Error(error?.error || `Error ${res.status} en ${path}`);
  }

  return res.json() as Promise<T>;
}
