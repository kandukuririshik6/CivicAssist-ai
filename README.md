# CivicAssist AI

A multilingual, voice-assisted AI platform for government scheme guidance and smart form assistance.

> **Current Stage:** Phase 1 — Foundation setup with three independent services and basic health checks. No AI models, voice processing, or external database connections are enabled yet.

## Tech Stack

- **Frontend:** React + Vite (JavaScript)
- **Main Backend:** Node.js + Express.js
- **AI Service:** Python 3.13 + FastAPI
- **Database (Planned):** Supabase PostgreSQL + `pgvector` for RAG

## Folder Structure

```text
CivicAssist-AI/
  frontend/       # React + Vite web application
  backend/        # Node.js + Express API server
  ai-service/     # Python 3.13 + FastAPI service
  docs/           # Architecture and phase notes
  .gitignore
  .env.example
  README.md
```

## Prerequisites

- **Node.js** (tested with `v24.16.0`) and **npm** (tested with `11.13.0`)
- **Python 3.13** (accessible on Windows via the Python Launcher `py`)
- **Git**

## Environment Setup

Copy `.env.example` to `.env` if you want to customize ports or local settings. Never commit real `.env` files or API keys to Git.

```powershell
Copy-Item .env.example .env
```

---

## Service Setup & Run Commands

Run each service in its own terminal window.

### 1. Frontend (`frontend/`)

Install dependencies:

```powershell
cd frontend
npm install
```

Start the development server:

```powershell
npm run dev
```

Build for production:

```powershell
npm run build
```

- **URL:** `http://localhost:5173`

### 2. Main Backend (`backend/`)

Install dependencies:

```powershell
cd backend
npm install
```

Start the development server (auto-reloads on file changes):

```powershell
npm run dev
```

Start without watch mode:

```powershell
npm start
```

- **URL:** `http://localhost:5000`
- **Health Check:** `GET http://localhost:5000/api/health`

### 3. AI Service (`ai-service/`)

Create and activate a Python virtual environment using the Windows Python Launcher (`py`):

```powershell
cd ai-service
py -3.13 -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```powershell
python -m pip install -r requirements.txt
```

*(If your shell does not have `python` mapped inside the venv, use `.\.venv\Scripts\python.exe -m pip install -r requirements.txt`.)*

Start the FastAPI server:

```powershell
uvicorn app.main:app --reload --port 8000
```

- **URL:** `http://127.0.0.1:8000`
- **Health Check:** `GET http://127.0.0.1:8000/health`
- **Interactive API Docs:** `http://127.0.0.1:8000/docs`

---

## Service Endpoints (Phase 1)

| Service | Endpoint | Expected Response |
| --- | --- | --- |
| Frontend | `http://localhost:5173/` | CivicAssist AI welcome page |
| Backend | `http://localhost:5000/` | Service info JSON |
| Backend | `http://localhost:5000/api/health` | `{"status": "ok", ...}` |
| AI Service | `http://127.0.0.1:8000/` | Service info JSON |
| AI Service | `http://127.0.0.1:8000/health` | `{"status": "ok", ...}` |
