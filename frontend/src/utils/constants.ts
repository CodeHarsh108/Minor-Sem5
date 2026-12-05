// Central API configuration — all components import from here.
// In production set VITE_BACKEND_URL (e.g. https://your-backend.vercel.app/api/v1) in Vercel env vars.
// Accepts either "https://host" or "https://host/api/v1" — the /api/v1 suffix is added if missing.
const rawBackendUrl = (import.meta.env.VITE_BACKEND_URL || 'http://localhost:8002').replace(/\/+$/, '');
export const API_BASE_URL: string = /\/api\/v1$/.test(rawBackendUrl) ? rawBackendUrl : `${rawBackendUrl}/api/v1`;

// Reads the JWT the app stores after login (frontend-domain cookie).
export const getStoredToken = (): string | null => {
  const match = document.cookie.split(';').map(c => c.trim()).find(c => c.startsWith('access_token='));
  return match ? decodeURIComponent(match.slice('access_token='.length)) || null : null;
};
