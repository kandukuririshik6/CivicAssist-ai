# CivicAssist AI — Architecture Overview (Phase 1)

**CivicAssist AI** is a multilingual, voice-assisted AI platform for government scheme guidance and smart form assistance.

Phase 1 sets up three independent services with minimal dependencies and no external database or AI logic yet.

## Services

| Service | Directory | Stack | Default URL | Health Endpoint |
| --- | --- | --- | --- | --- |
| Frontend | `frontend/` | React + Vite (JavaScript) | `http://localhost:5173` | `/` |
| Main Backend | `backend/` | Node.js + Express.js | `http://localhost:5000` | `GET /api/health` |
| AI Service | `ai-service/` | Python 3.13 + FastAPI | `http://localhost:8000` | `GET /health` |

## Future Integration Plan

- **Database:** Supabase PostgreSQL with `pgvector` for Retrieval-Augmented Generation (RAG) over government scheme documents.
- **AI & Voice:** Multilingual LLM guidance, speech-to-text, text-to-speech, and smart form assistance pipelines inside `ai-service/`.
- **API Flow:** React Frontend → Express Backend (auth, orchestration, CRUD) → FastAPI AI Service (RAG, NLP, voice processing).
