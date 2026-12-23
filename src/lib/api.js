const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

export function saveTokens(tokens) {
  localStorage.setItem("tps_tokens", JSON.stringify(tokens));
}
export function getTokens() {
  try { return JSON.parse(localStorage.getItem("tps_tokens") || "null"); }
  catch { return null; }
}
export function clearTokens() { localStorage.removeItem("tps_tokens"); }

export async function apiRequest(path, options = {}) {
  const tokens = getTokens();
  const headers = { ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }), ...options.headers };
  if (options.auth !== false && tokens?.access) headers.Authorization = `Bearer ${tokens.access}`;
  let response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (response.status === 401 && tokens?.refresh && options.auth !== false) {
    const refreshed = await fetch(`${API_BASE}/auth/token/refresh/`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh: tokens.refresh })
    });
    if (refreshed.ok) {
      const next = await refreshed.json(); saveTokens({ ...tokens, access: next.access });
      headers.Authorization = `Bearer ${next.access}`;
      response = await fetch(`${API_BASE}${path}`, { ...options, headers });
    } else clearTokens();
  }
  const payload = response.status === 204 ? null : await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = payload?.detail || Object.values(payload || {}).flat().join(" ") || "Request failed.";
    throw new Error(message);
  }
  return payload;
}
