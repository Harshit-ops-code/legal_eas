# Juris — AI-Powered Legal Platform (India)

Juris simplifies understanding contracts, exercising rights, finding lawyers, and accessing government benefits under Indian law.

---

## Folder Structure

* `frontend/` — React 18 + Vite + TypeScript + Tailwind CSS
* `backend/` — FastAPI + Python 3.11 + RAG ChromaDB Pipeline
* `docs/` — 6 Complete Project Specification Documents (PRD, TRD, AppFlow, UIUX, Schema, Implementation)

---

## Setup and Running

### 1. Database Setup
1. Open the [Supabase SQL Editor](https://database.supabase.com).
2. Copy and execute the contents of [supabase_schema.sql](file:///d:/juris/backend/supabase_schema.sql) to initialize the tables, RLS policies, and seed data.

### 2. Backend Setup
1. Navigate to the `backend` folder.
2. Initialize a virtual environment and install dependencies:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: .\venv\Scripts\activate
   pip install -r requirements.txt
   ```
3. Set up the backend configuration in [backend/.env](file:///d:/juris/backend/.env).
4. Run the FastAPI development server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   *The server runs locally at http://localhost:8000.*

### 3. Frontend Setup
1. Navigate to the `frontend` folder.
2. Run standard setup and launch scripts:
   ```bash
   npm install
   npm run dev
   ```
   *The app runs locally at http://localhost:3000.*
