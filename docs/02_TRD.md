# Document 02: TRD — Technical Requirements Document
**Tech stack, tools, APIs, and architecture decisions**

## Stack Overview
* **Frontend:** React 18 with TypeScript + Vite. Tailwind CSS for styling. Framer Motion for animations. React Router v6 for navigation.
* **Backend:** FastAPI (Python 3.11). Async endpoints. Pydantic for validation. LangChain for AI orchestration.
* **Database:** PostgreSQL via Supabase (free tier). Primary data store for users, cases, documents, lawyers.
* **Auth:** Supabase Auth — email/password + Google OAuth. JWT tokens. Row Level Security (RLS) on all tables.
* **AI / LLM:** Claude API (primary — legal reasoning). Google Gemini 1.5 Flash (free tier fallback). Groq + LLaMA 3 (fast responses).
* **Vector DB:** ChromaDB (local, free). Stores embeddings of Indian legal documents for RAG retrieval.
* **File Storage:** Supabase Storage (free tier — 1GB). For Legal Vault documents and contract uploads.
* **Document Gen:** `python-docx` for DOCX generation. `ReportLab` for PDF generation.
* **Frontend Deploy:** Vercel (free tier). Auto-deploy from GitHub `main` branch.
* **Backend Deploy:** Render.com (free tier). Docker container. Auto-deploy from GitHub.
* **CI/CD:** GitHub Actions. Lint + type-check on every PR. Deploy on merge to `main`.

---

## Third-Party APIs
| API / Service | Purpose | Tier |
|---|---|---|
| **Claude API (Anthropic)** | Primary legal reasoning, contract analysis, document generation | Paid — $3/M tokens |
| **Google Gemini 1.5 Flash** | Fallback LLM, govt benefits analysis | Free — 1M tokens/month |
| **Groq API** | Fast LLaMA 3 responses for quick queries | Free — 14,400 req/day |
| **Supabase** | PostgreSQL DB + Auth + File Storage | Free — 500MB DB, 1GB storage |
| **ChromaDB** | Vector embeddings for legal document RAG | Free — local/self-hosted |
| **Google Fact Check API** | Fake news verification (future) | Free |
| **India Code API / Scraper** | Source of Indian laws and sections for RAG | Free — public domain |

---

## Environment Variables
| Variable | Purpose |
|---|---|
| `ANTHROPIC_API_KEY` | Claude API access |
| `GEMINI_API_KEY` | Google Gemini fallback |
| `GROQ_API_KEY` | Groq LLaMA access |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_ANON_KEY` | Supabase public key |
| `SUPABASE_SERVICE_KEY` | Supabase admin key (backend only) |
| `CHROMA_PERSIST_DIR` | ChromaDB local storage path |
| `RENDER_URL` | Self-ping URL for Render keep-alive |
| `NODE_ENV / ENVIRONMENT` | production / development toggle |

---

## Folder Structure
* **Frontend:** `frontend/` $\rightarrow$ `src/components/` \| `src/pages/` \| `src/hooks/` \| `src/store/` \| `src/utils/`
* **Backend:** `backend/` $\rightarrow$ `agents/` \| `routes/` \| `models/` \| `services/` \| `rag/` \| `utils/`
* **Shared:** `shared/` $\rightarrow$ `types/` (TypeScript interfaces shared between front and back)
* **Docs:** `docs/` $\rightarrow$ Project documentation and all 6 project docs

---

## Technical Constraints
* **Free Tier Only (MVP):** All services must have a workable free tier for development and demo.
* **Mobile Responsive:** All screens must work on 375px wide mobile viewport.
* **No Real Legal Advice:** System must always clarify it provides guidance, not legal advice.
* **Data Privacy:** No legal conversation content stored without explicit user consent.
* **RAG Required:** All AI answers must be grounded in actual Indian law documents via ChromaDB.
* **Fallback Chain:** If Claude fails $\rightarrow$ Gemini $\rightarrow$ Groq. Never show raw API errors to users.
