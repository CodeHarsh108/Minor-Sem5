# AyurSamhita — Frontend

React + TypeScript + Vite app for AyurSamhita.

Full setup (backend, database, sample data): see the [main README](../README.md).

```bash
npm install
npm run dev      # http://localhost:3000, expects the API on http://localhost:8002
npm run build    # production build into build/
```

Backend address: set `VITE_BACKEND_URL` (see `.env.example`). If it isn't set, the app uses `http://localhost:8002/api/v1`.
