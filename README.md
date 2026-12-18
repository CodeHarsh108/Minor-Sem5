# AyurSamhita

A healthcare platform that brings Ayurvedic and modern (allopathic) medicine together: search remedies for a health condition, find and book doctors, browse a medicine store, take a dosha quiz, and manage appointments from patient and doctor dashboards.

**Live site:** https://ayursamhita.vercel.app

| Part | Tech | Folder |
|---|---|---|
| Frontend | React + TypeScript + Vite | [`frontend/`](frontend) |
| Backend API | Node.js + Express + Mongoose | [`backend/`](backend) |
| Database | MongoDB (local or Atlas) | — |

---

## Run it locally

### 1. Prerequisites

- **Node.js 20 or newer**: https://nodejs.org
- **MongoDB**, either:
  - installed locally ([MongoDB Community Server](https://www.mongodb.com/try/download/community)), or
  - a free cloud cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).

### 2. Clone and install

```bash
git clone https://github.com/CodeHarsh108/Minor-Sem5.git
cd Minor-Sem5

cd backend  && npm install && cd ..
cd frontend && npm install && cd ..
```

> Install inside `backend/` and `frontend/`. You don't need to run `npm install` in the repository root.

### 3. Configure the backend

```bash
cd backend
cp .env.example .env        # Windows (cmd): copy .env.example .env
```

Open `backend/.env` and set:

| Variable | What to put |
|---|---|
| `DATA_BASE_URL` | `mongodb://127.0.0.1:27017/ayursamhita` for local MongoDB, or your Atlas connection string |
| `JWT_SECRET` | any long random string |
| `PORT` | `8002` (the frontend expects this) |

The other variables are optional.

### 4. Load the sample data

From `backend/`:

```bash
node seed-diseases.js    # 118 health conditions with allopathic + ayurvedic remedies
node seed-doctors.js     # 40 demo doctors (Ayurveda, Homeopathy, Unani, Naturopathy, modern medicine)
node seed-doctor.js      # 1 test doctor account
```

You can run these scripts again safely. They update existing records instead of creating duplicates.

### 5. Start both servers

Use two terminals:

```bash
# Terminal 1 — API on http://localhost:8002
cd backend
npm run dev

# Terminal 2 — website on http://localhost:3000
cd frontend
npm run dev
```

Open **http://localhost:3000**.

### 6. Log in

| Role | How |
|---|---|
| Patient | Click **Sign Up** and create an account |
| Doctor | **Login → Doctor** tab, `doctor@ayursamhita.com` / `Doctor@123` |
| Demo doctors | any `firstname.lastname@demo.ayursamhita.com` (e.g. `arvind.sharma@demo.ayursamhita.com`) / `Doctor@123` |

Demo doctors are fictional. Their emails end in `@demo.ayursamhita.com` and their licence numbers start with `DEMO-`.

**Google sign-in** only works on origins registered for the app's Google OAuth client. To use it locally, add `http://localhost:3000` under *Authorised JavaScript origins* in Google Cloud Console. Email and password login works without this.

---

## Project structure

```
backend/
  api/index.js          Express app entry point (also the Vercel serverless handler)
  routes/               /api/v1/auth/* and /api/v1/user/*
  controllers/          Request handlers (auth, doctors, appointments, medicines)
  models/               Mongoose schemas (User, Doctor, Patient, Appointment, Disease, …)
  seed-data/            Sample diseases and demo doctors
  seed-*.js             Scripts that load the sample data
  .env.example          Backend configuration template

frontend/
  src/App.tsx           Routes and auth context
  src/components/       Pages: herbs, doctors, store, dosha quiz, dashboards, FAQ bot, …
  src/utils/constants.ts  Backend URL (reads VITE_BACKEND_URL)
  .env.example          Optional frontend configuration
```

## Deployment

The live site runs as follows:

- **Frontend: Vercel.** Project root is `frontend/`. Set `VITE_BACKEND_URL` to the backend URL, then redeploy so the build picks it up. `frontend/vercel.json` makes direct links such as `/login` work.
- **Backend: Render.** Root directory is `backend/`, start command is `npm start`. Set `DATA_BASE_URL`, `JWT_SECRET`, `GOOGLE_CLIENT_ID` and `NODE_ENV=production`.
- **Database: MongoDB Atlas.** Network Access must allow the backend's IP addresses (`0.0.0.0/0` for Render's free tier).

Free-tier notes:

- The Render backend sleeps after about 15 minutes of inactivity, so the first request afterwards takes up to a minute.
- Atlas pauses free clusters after long inactivity. If the site stops loading data, resume the cluster in Atlas.

## Disclaimer

The remedy data is for educational and demonstration purposes only. It is not medical advice and is not a prescription; consult a qualified practitioner.
