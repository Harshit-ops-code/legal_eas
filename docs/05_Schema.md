# Document 05: Backend Schema — Data Model & Auth Architecture
**Database tables, relationships, auth, and RLS policies**

## Database Tables

### Table: `users`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key, auto-generated (matches Supabase auth.users) |
| `email` | text | Unique, not null |
| `full_name` | text | Display name |
| `avatar_url` | text | Supabase storage URL |
| `age_range` | text | 18-25 \| 26-35 \| 36-50 \| 50+ |
| `state` | text | Indian state name |
| `occupation` | text | Student \| Employed \| Self-employed \| Business \| Retired |
| `income_range` | text | Optional, for benefits matching |
| `legal_health_score` | integer | 0-100, computed and cached |
| `onboarding_complete` | boolean | Default false |
| `created_at` | timestamp | Auto `now()` |
| `updated_at` | timestamp | Auto on update |

### Table: `conversations`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `user_id` | uuid | FK $\rightarrow$ `users.id` |
| `agent_id` | text | criminal \| property \| family \| health \| education \| work \| consumer \| cyber \| govt |
| `title` | text | Auto-generated from first message |
| `status` | text | active \| resolved \| archived |
| `case_summary` | text | AI-generated summary for lawyer handover |
| `created_at` | timestamp | Auto `now()` |

### Table: `messages`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `conversation_id` | uuid | FK $\rightarrow$ `conversations.id` |
| `role` | text | user \| assistant |
| `content` | text | Message text |
| `sources` | jsonb | Array of `{law_name, section, confidence}` |
| `confidence` | text | high \| medium \| low |
| `created_at` | timestamp | Auto `now()` |

### Table: `documents`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `user_id` | uuid | FK $\rightarrow$ `users.id` |
| `name` | text | Display name |
| `type` | text | identity \| financial \| property \| legal \| education \| medical \| contract |
| `file_url` | text | Supabase storage URL |
| `file_size` | integer | Bytes |
| `expires_at` | timestamp | Nullable, for expiry monitoring |
| `ai_summary` | text | Auto-generated document summary |
| `created_at` | timestamp | Auto `now()` |

### Table: `contracts`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `user_id` | uuid | FK $\rightarrow$ `users.id` |
| `name` | text | Contract filename or label |
| `file_url` | text | Supabase storage URL |
| `risk_score` | integer | 1-10 |
| `risk_level` | text | low \| medium \| high |
| `clauses` | jsonb | Array of analyzed clauses with risk + explanation |
| `summary` | text | Plain English contract summary |
| `analyzed_at` | timestamp | When analysis completed |
| `created_at` | timestamp | Auto `now()` |

### Table: `generated_docs`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `user_id` | uuid | FK $\rightarrow$ `users.id` |
| `doc_type` | text | consumer_complaint \| police_complaint \| rti \| legal_notice \| affidavit \| agreement |
| `form_data` | jsonb | User-provided answers for generation |
| `file_url` | text | Generated PDF/DOCX in storage |
| `conversation_id` | uuid | Nullable FK $\rightarrow$ `conversations.id` |
| `created_at` | timestamp | Auto `now()` |

### Table: `lawyers`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `full_name` | text | Full legal name |
| `bar_council_no` | text | Unique registration number |
| `verified` | boolean | Bar Council verified status |
| `practice_areas` | text[] | Array: criminal \| property \| family \| etc. |
| `languages` | text[] | Array: English \| Hindi \| Tamil \| etc. |
| `state` | text | Practice location |
| `consultation_fee` | integer | Per hour in INR |
| `rating` | decimal | Average from reviews |
| `review_count` | integer | Total reviews |
| `bio` | text | Professional description |
| `created_at` | timestamp | Auto `now()` |

### Table: `consultations`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `user_id` | uuid | FK $\rightarrow$ `users.id` |
| `lawyer_id` | uuid | FK $\rightarrow$ `lawyers.id` |
| `conversation_id` | uuid | FK $\rightarrow$ `conversations.id` (case context) |
| `scheduled_at` | timestamp | Booking time |
| `status` | text | pending \| confirmed \| completed \| cancelled |
| `meeting_url` | text | Google Meet / Calendly link |
| `notes` | text | User notes for lawyer |
| `created_at` | timestamp | Auto `now()` |

### Table: `benefits`
| Column | Type | Notes |
|---|---|---|
| `id` | uuid | Primary key |
| `scheme_name` | text | Official name |
| `category` | text | education \| housing \| health \| agriculture \| startup \| skill |
| `description` | text | Plain English summary |
| `min_age` | integer | Nullable |
| `max_age` | integer | Nullable |
| `max_income` | integer | Annual INR limit, nullable |
| `eligible_states` | text[] | Empty = all India |
| `eligible_occupations` | text[] | Empty = all |
| `deadline` | timestamp | Nullable application deadline |
| `apply_url` | text | Official application link |
| `updated_at` | timestamp | Last sync from govt source |

---

## Key Relationships
* `users` $\rightarrow$ `conversations` (One-to-many): A user has many chat conversations.
* `conversations` $\rightarrow$ `messages` (One-to-many): Each conversation has many messages.
* `users` $\rightarrow$ `documents` (One-to-many): A user stores many documents in vault.
* `users` $\rightarrow$ `contracts` (One-to-many): A user can analyze many contracts.
* `users` $\rightarrow$ `generated_docs` (One-to-many): A user generates many documents.
* `users` $\rightarrow$ `consultations` (One-to-many): A user books many lawyer consultations.
* `lawyers` $\rightarrow$ `consultations` (One-to-many): A lawyer receives many consultations.
* `conversations` $\rightarrow$ `consultations` (One-to-one): Case context shared with lawyer.

---

## Auth & Row Level Security (RLS)
* **Auth Provider:** Supabase Auth — email/password + Google OAuth. JWT tokens stored in httpOnly cookies.
* **RLS Policy — `users`:** Users can only SELECT/UPDATE their own row (`auth.uid() = id`).
* **RLS Policy — `conversations`:** Users can only access conversations where `user_id = auth.uid()`.
* **RLS Policy — `messages`:** Users access messages through conversation ownership (JOIN check).
* **RLS Policy — `documents`:** Users can only CRUD their own documents (`user_id = auth.uid()`).
* **RLS Policy — `lawyers`:** PUBLIC read access. Only admin role can INSERT/UPDATE.
* **RLS Policy — `benefits`:** PUBLIC read access. Only admin role can INSERT/UPDATE.
* **Admin Role:** Separate admin panel for managing lawyers, benefits, and content. `admin` boolean on users table.
* **Sensitive Data:** No payment data stored — use Razorpay/Stripe for lawyer fees in v2. Legal conversations stored encrypted at rest via Supabase.
