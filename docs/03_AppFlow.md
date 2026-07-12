# Document 03: App Flow — Navigation & User Journey Map
**Every screen, every click, every path through the product**

## All Pages / Screens
| Route | Screen Name | Access | Description |
|---|---|---|---|
| `/` | Landing Page | Public | Marketing page with hero, agent showcase, features, CTA |
| `/login` | Login | Public | Email/password + Google OAuth login form |
| `/signup` | Sign Up | Public | Register with email/password |
| `/onboarding` | Onboarding | Auth | 3-step profile setup (demographics, topics, baseline score) |
| `/dashboard` | Dashboard | Auth | Main hub — health score, quick actions, recent activity |
| `/chat` | Legal Chat | Auth | AI chat with agent selector (default: auto-detect) |
| `/chat/:agentId` | Agent Chat | Auth | Pre-loaded chat with specific agent |
| `/contracts` | Contract Analyzer | Auth | Upload + analyze contracts |
| `/contracts/:id` | Contract Result | Auth | Analysis results with highlighted clauses |
| `/documents` | Document Generator | Auth | Choose type + guided AI form + preview |
| `/vault` | Legal Vault | Auth | Document storage with categories and search |
| `/benefits` | Govt Benefits | Auth | Personalized scheme matching and applications |
| `/lawyers` | Lawyer Marketplace | Auth | Search, filter, book verified lawyers |
| `/lawyers/:id` | Lawyer Profile | Auth | Full profile + booking calendar |
| `/health` | Legal Health | Auth | Score breakdown, trends, recommendations |
| `/settings` | Settings | Auth | Profile, notifications, privacy, account |

---

## Navigation Structure
* **Desktop:** Left sidebar (240px, sticky) with all main nav items + user profile at bottom.
* **Mobile:** Bottom tab bar: Home \| Chat \| Vault \| Benefits \| Profile. Sidebar becomes drawer.
* **Top Bar:** Page title + contextual actions (e.g. 'New chat', 'Upload contract') on right.
* **Auth Guard:** All `/dashboard` and sub-routes redirect to `/login` if no active session.

---

## Core User Journeys

### Core User Journey 1 — Legal Problem Resolution
1. User visits site (`/`) $\rightarrow$ Sees hero + CTA.
2. Clicks 'Ask a legal question' $\rightarrow$ Goes to `/signup` $\rightarrow$ Creates account.
3. Completes onboarding (`/onboarding`) $\rightarrow$ Profile created, baseline score set.
4. Lands on dashboard (`/dashboard`) $\rightarrow$ Sees health score + quick actions.
5. Clicks 'Ask AI' $\rightarrow$ Goes to `/chat` $\rightarrow$ Opens chat, auto-detect agent active.
6. Types legal problem $\rightarrow$ AI detects category $\rightarrow$ Activates specialist agent.
7. Reads guidance + sources $\rightarrow$ Gets action plan with law citations.
8. Clicks 'Generate complaint' $\rightarrow$ Goes to `/documents` $\rightarrow$ AI pre-fills form with case context.
9. Reviews + downloads $\rightarrow$ Downloads PDF/DOCX.
10. Optionally books lawyer $\rightarrow$ Goes to `/lawyers` $\rightarrow$ AI sends case summary to lawyer.

### Core User Journey 2 — Contract Review
1. User clicks 'Scan contract' from dashboard $\rightarrow$ Goes to `/contracts`.
2. Drag-drops PDF offer letter $\rightarrow$ File uploaded, processing spinner shown.
3. AI analyzes all clauses $\rightarrow$ Risk score 8/10 shown, 4 risks flagged.
4. User clicks on highlighted clause $\rightarrow$ Plain English explanation popup shown.
5. User clicks 'Ask AI about this clause' $\rightarrow$ Opens `/chat` with clause pre-loaded.
6. User clicks 'Get lawyer review' $\rightarrow$ Goes to `/lawyers` filtered by Employment Law.
7. Books consultation $\rightarrow$ AI case summary auto-generated and shared.

---

## Auth Flow
* **New User:** `/` $\rightarrow$ Sign up $\rightarrow$ Email verify $\rightarrow$ `/onboarding` (3 steps) $\rightarrow$ `/dashboard`.
* **Returning User:** `/` $\rightarrow$ Login $\rightarrow$ `/dashboard` (skip onboarding if profile complete).
* **Google OAuth:** `/` $\rightarrow$ 'Continue with Google' $\rightarrow$ Supabase OAuth $\rightarrow$ `/onboarding` (first time) or `/dashboard`.
* **Session Expiry:** Any protected route $\rightarrow$ `/login` with redirect param $\rightarrow$ after login, return to original route.
* **Logout:** Settings $\rightarrow$ Logout $\rightarrow$ clear session $\rightarrow$ redirect to `/`.

---

## Empty & Error States
| Screen | Empty State | Error State |
|---|---|---|
| **Legal Chat** | Welcome message + 4 suggested prompts per agent | API error $\rightarrow$ 'Having trouble thinking, try again' + retry button |
| **Contract Analyzer** | Drag-drop zone with supported formats listed | Parse fail $\rightarrow$ 'Could not read file, try PDF or DOCX' |
| **Legal Vault** | Illustration + 'Upload your first document' CTA | Upload fail $\rightarrow$ toast error with file size/type hint |
| **Govt Benefits** | 'Complete your profile to see matched benefits' | API timeout $\rightarrow$ show cached results with 'last updated' label |
| **Lawyer Marketplace** | No results $\rightarrow$ 'Try a broader search or different area' | Network error $\rightarrow$ offline illustration + retry |
