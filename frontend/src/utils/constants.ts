// Central API configuration — all components import from here.
// In production set VITE_BACKEND_URL (e.g. https://your-backend.vercel.app/api/v1) in Vercel env vars.
export const API_BASE_URL: string = (
  import.meta.env.VITE_BACKEND_URL || 'http://localhost:8002/api/v1'
).replace(/\/+$/, '');

// Reads the JWT the app stores after login (frontend-domain cookie).
export const getStoredToken = (): string | null => {
  const match = document.cookie.split(';').map(c => c.trim()).find(c => c.startsWith('access_token='));
  return match ? decodeURIComponent(match.slice('access_token='.length)) || null : null;
};
