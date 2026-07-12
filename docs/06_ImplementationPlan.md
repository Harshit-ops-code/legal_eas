# Document 06: Implementation Plan — Step-by-Step Build Sequence
**Exact phases, tasks, and done criteria for building Juris**

## Phase 1: Project Setup & Infrastructure
* **Init repos:** Create GitHub repo. Init React + Vite frontend with TypeScript. Init FastAPI backend. Set up monorepo structure.
* **Install core deps:**
  * **Frontend:** React Router, Tailwind, Framer Motion, Axios, Zustand.
  * **Backend:** FastAPI, LangChain, Supabase client, python-docx, ReportLab.
* **Environment:** Create `.env.local` (frontend) and `.env` (backend). Add all variables listed in TRD Doc 02. Add `.env.example` with keys but no values.
* **Supabase setup:** Create Supabase project. Enable Auth (email + Google). Create storage buckets: `documents`, `contracts`, `generated-docs`.
* **Deploy base:** Deploy empty frontend to Vercel. Deploy empty backend to Render. Confirm both URLs live.
* **Done criteria:** Both apps deploy successfully. Env vars set on all platforms. GitHub CI passes.

---

## Phase 2: Database Schema & Migrations
* **Write migrations:** Create all 9 tables using Supabase SQL editor (from Schema Doc 05).
* **Set RLS policies:** Enable RLS on all user-data tables. Write policies as defined in Doc 05.
* **Seed data:** Insert 10 sample lawyers. Insert 20 government benefit schemes. Insert sample users for testing.
* **Test RLS:** Verify users cannot access each other's data. Test admin role access.
* **Done criteria:** All tables created. RLS blocks cross-user access. Seed data present and queryable.

---

## Phase 3: Authentication Flow
* **Supabase Auth frontend:** Build `/signup` and `/login` pages. Email/password forms. Google OAuth button. Handle errors (wrong password, email exists).
* **Auth store:** Zustand store for user session. Persist session across page refreshes.
* **Protected routes:** Auth guard component wrapping all `/dashboard/*` routes. Redirect to `/login` with `?redirect` param.
* **Onboarding:** 3-step onboarding flow. Save profile to users table on complete. Set `onboarding_complete = true`.
* **Session handling:** Auto-refresh JWT tokens. Logout clears session and redirects to `/`.
* **Done criteria:** Full signup $\rightarrow$ onboarding $\rightarrow$ dashboard flow works. Logout works. Protected routes redirect unauthenticated users.

---

## Phase 4: AI Legal Chat (Core Feature)
* **RAG pipeline:** Download 20 key Indian laws as PDFs from `indiacode.nic.in`. Chunk + embed with Sentence Transformers. Store in ChromaDB.
* **Agent system:** Create 9 agent configs (system prompts, domain focus, example queries). Agent router detects category from user message.
* **Chat API:** `POST /api/chat` endpoint. Takes `message` + `agent_id` + `conversation_id`. Returns `response` + `sources` + `confidence`.
* **Fallback chain:** Claude $\rightarrow$ Gemini $\rightarrow$ Groq. Each wrapped in try/catch with 8s timeout. Log all failures.
* **Chat frontend:** Chat UI with agent selector. Message rendering with sources. Typing indicator. Suggested prompts for empty state.
* **Conversation persistence:** Save all messages to DB. Load conversation history on resume. Conversation list in sidebar.
* **Done criteria:** Can chat with all 9 agents. Sources cited on every response. Conversation saved and resumable. Fallback works when Claude fails.

---

## Phase 5: Contract Analyzer
* **Upload endpoint:** `POST /api/contracts/analyze`. Accept PDF + DOCX. Extract text with `pdfplumber` + `python-docx`.
* **AI analysis:** Send extracted text to Claude with structured prompt. Return: `risk_score`, `risk_level`, `clauses` array, `summary`.
* **Clause parsing:** Each clause: `original_text`, `simplified_text`, `risk_level`, `risk_reason`.
* **Frontend — upload:** Drag-drop zone. File type validation. Upload progress bar.
* **Frontend — results:** Risk score ring. Clause list with color-coded risk. Click clause $\rightarrow$ explanation popup. 'Ask AI' button pre-loads chat.
* **Done criteria:** Upload PDF $\rightarrow$ get risk score + flagged clauses in under 30 seconds. Results saved to contracts table.

---

## Phase 6: Document Generator
* **Template system:** Create base templates for: consumer complaint, police complaint, cyber crime, RTI, legal notice, rental agreement, affidavit.
* **Guided form API:** `POST /api/documents/generate`. AI asks questions conversationally. Extracts structured data. Fills template.
* **PDF + DOCX output:** Generate both formats with ReportLab (PDF) and python-docx (DOCX). Save to Supabase storage.
* **Frontend flow:** Type selector grid $\rightarrow$ conversational form $\rightarrow$ preview $\rightarrow$ download buttons.
* **Done criteria:** All 7 document types generate correctly. Both PDF and DOCX download work. Documents saved to vault automatically.

---

## Phase 7: Legal Vault, Benefits & Dashboard
* **Legal Vault:** File upload to Supabase storage. Auto-categorization by AI. Smart search. Expiry date tracking. Missing document detection.
* **Govt Benefits:** Benefits database seeded. Eligibility matching algorithm (filter by age, state, income, occupation). Application links.
* **Legal Health Score:** Score calculation: documents completeness (30%) + benefits claimed (20%) + contract safety (25%) + case activity (25%). Recalculate on profile/vault changes.
* **Dashboard:** Assemble all data: score, active cases, deadlines, quick actions, agent grid, recent activity feed, benefits alert.
* **Done criteria:** Vault stores and retrieves files. Benefits show personalized results. Health score updates on data changes. Dashboard loads all sections.

---

## Phase 8: Lawyer Marketplace
* **Lawyer search API:** `GET /api/lawyers` with filters: `practice_area`, `state`, `language`, `min_rating`, `max_fee`. Pagination.
* **AI matching:** `POST /api/lawyers/match`. Takes `conversation_id`. Returns top 3 matched lawyers based on case category.
* **Case summary gen:** `POST /api/consultations/summary`. Generates structured case summary from conversation history.
* **Booking flow:** Create consultation record. Generate meeting link. Trigger email to both parties (Supabase email or Resend).
* **Frontend:** Search + filter UI. Lawyer cards. Profile page. Booking calendar widget. Case summary preview before sharing.
* **Done criteria:** Search returns filtered results. AI suggests relevant lawyers. Booking creates consultation record. Case summary generated and shareable.

---

## Phase 9: Polish, Testing & Edge Cases
* **Loading states:** Skeleton screens on all data-fetching pages. Spinner on all async actions. Never blank screens.
* **Empty states:** Illustrated empty states with CTA for: no conversations, empty vault, no benefits found, no lawyers found.
* **Error handling:** Global error boundary. API error toasts. Network offline detection. Retry buttons on failed requests.
* **Mobile responsive:** Test all screens at 375px, 768px, 1280px. Fix any overflow or layout issues. Bottom tab nav on mobile.
* **Accessibility:** Add `aria-labels` to all icons. Test keyboard navigation. Check color contrast ratios.
* **Done criteria:** All flows tested manually. No blank screens. No unhandled errors. Works on mobile.

---

## Phase 10: Production Deploy & Launch
* **Env vars:** Set all production env vars on Vercel + Render. Double-check no dev keys in production.
* **Render keep-alive:** Add self-ping every 14 minutes. Add `/health` endpoint. Set `RENDER_URL` env var.
* **Custom domain:** Configure custom domain on Vercel. Update CORS origin in backend to match.
* **Rate limiting:** Add express-rate-limit (or FastAPI equivalent) to all AI endpoints. Max 10 req/min per user.
* **Final test:** End-to-end test all 3 core journeys on production URL. Test on real mobile device.
* **Done criteria:** Production URL live. All core flows work. No API keys exposed. Rate limiting active. Health endpoint returns 200.

---

## Build Timeline (Estimated)
| Phase | Focus | Est. Time |
|---|---|---|
| **1-2** | Setup + Database | 3-4 days |
| **3** | Auth | 2-3 days |
| **4** | AI Chat (Core) | 5-7 days |
| **5-6** | Contract + Document tools | 4-5 days |
| **7** | Vault + Benefits + Dashboard | 4-5 days |
| **8** | Lawyer Marketplace | 3-4 days |
| **9-10** | Polish + Deploy | 3-4 days |
| **Total** | **Full MVP** | **~4-6 weeks solo** |
