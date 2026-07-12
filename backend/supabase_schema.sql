-- Drop existing tables if they exist
DROP TABLE IF EXISTS consultations CASCADE;
DROP TABLE IF EXISTS lawyers CASCADE;
DROP TABLE IF EXISTS generated_docs CASCADE;
DROP TABLE IF EXISTS contracts CASCADE;
DROP TABLE IF EXISTS documents CASCADE;
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS conversations CASCADE;
DROP TABLE IF EXISTS benefits CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    avatar_url TEXT,
    age_range TEXT CHECK (age_range IN ('18-25', '26-35', '36-50', '50+')),
    state TEXT,
    occupation TEXT CHECK (occupation IN ('Student', 'Employed', 'Self-employed', 'Business', 'Retired')),
    income_range TEXT,
    legal_health_score INTEGER DEFAULT 40 CHECK (legal_health_score BETWEEN 0 AND 100),
    onboarding_complete BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Conversations Table
CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    agent_id TEXT NOT NULL CHECK (agent_id IN ('criminal', 'property', 'family', 'health', 'education', 'work', 'consumer', 'cyber', 'govt')),
    title TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('active', 'resolved', 'archived')) DEFAULT 'active',
    case_summary TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Messages Table
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
    content TEXT NOT NULL,
    sources JSONB DEFAULT '[]'::jsonb,
    confidence TEXT CHECK (confidence IN ('high', 'medium', 'low')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Documents Table
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('identity', 'financial', 'property', 'legal', 'education', 'medical', 'contract')),
    file_url TEXT NOT NULL,
    file_size INTEGER NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE,
    ai_summary TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Contracts Table
CREATE TABLE contracts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    file_url TEXT NOT NULL,
    risk_score INTEGER NOT NULL CHECK (risk_score BETWEEN 1 AND 10),
    risk_level TEXT NOT NULL CHECK (risk_level IN ('low', 'medium', 'high')),
    clauses JSONB DEFAULT '[]'::jsonb,
    summary TEXT,
    analyzed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Generated Documents Table
CREATE TABLE generated_docs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    doc_type TEXT NOT NULL CHECK (doc_type IN ('consumer_complaint', 'police_complaint', 'rti', 'legal_notice', 'affidavit', 'agreement')),
    form_data JSONB NOT NULL DEFAULT '{}'::jsonb,
    file_url TEXT NOT NULL,
    conversation_id UUID REFERENCES conversations(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. Lawyers Table
CREATE TABLE lawyers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    bar_council_no TEXT UNIQUE NOT NULL,
    verified BOOLEAN DEFAULT FALSE,
    practice_areas TEXT[] NOT NULL DEFAULT '{}'::text[],
    languages TEXT[] NOT NULL DEFAULT '{}'::text[],
    state TEXT NOT NULL,
    consultation_fee INTEGER NOT NULL,
    rating NUMERIC(3, 2) DEFAULT 5.00 CHECK (rating BETWEEN 1.00 AND 5.00),
    review_count INTEGER DEFAULT 0,
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. Consultations Table
CREATE TABLE consultations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lawyer_id UUID NOT NULL REFERENCES lawyers(id) ON DELETE CASCADE,
    conversation_id UUID REFERENCES conversations(id) ON DELETE SET NULL,
    scheduled_at TIMESTAMP WITH TIME ZONE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')) DEFAULT 'pending',
    meeting_url TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. Benefits Table
CREATE TABLE benefits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scheme_name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('education', 'housing', 'health', 'agriculture', 'startup', 'skill')),
    description TEXT NOT NULL,
    min_age INTEGER,
    max_age INTEGER,
    max_income INTEGER,
    eligible_states TEXT[] DEFAULT '{}'::text[],
    eligible_occupations TEXT[] DEFAULT '{}'::text[],
    deadline TIMESTAMP WITH TIME ZONE,
    apply_url TEXT NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_docs ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;
ALTER TABLE lawyers ENABLE ROW LEVEL SECURITY;
ALTER TABLE benefits ENABLE ROW LEVEL SECURITY;

-- 10. RLS Policies
-- Users: users can select/update their own row
CREATE POLICY users_self_policy ON users
    FOR ALL USING (auth.uid() = id);

-- Conversations: users can access their own conversations
CREATE POLICY conversations_user_policy ON conversations
    FOR ALL USING (user_id = auth.uid());

-- Messages: users can access messages for their conversations
CREATE POLICY messages_user_policy ON messages
    FOR ALL USING (
        conversation_id IN (
            SELECT id FROM conversations WHERE user_id = auth.uid()
        )
    );

-- Documents: users can access their own vault documents
CREATE POLICY documents_user_policy ON documents
    FOR ALL USING (user_id = auth.uid());

-- Contracts: users can access their own analyzed contracts
CREATE POLICY contracts_user_policy ON contracts
    FOR ALL USING (user_id = auth.uid());

-- Generated Docs: users can access their own generated documents
CREATE POLICY generated_docs_user_policy ON generated_docs
    FOR ALL USING (user_id = auth.uid());

-- Consultations: users can access their own consultations
CREATE POLICY consultations_user_policy ON consultations
    FOR ALL USING (user_id = auth.uid());

-- Lawyers: PUBLIC read access
CREATE POLICY lawyers_public_read ON lawyers
    FOR SELECT TO public USING (TRUE);

-- Benefits: PUBLIC read access
CREATE POLICY benefits_public_read ON benefits
    FOR SELECT TO public USING (TRUE);

-- 11. Seed Data
-- Seed Lawyers
INSERT INTO lawyers (id, full_name, bar_council_no, verified, practice_areas, languages, state, consultation_fee, rating, review_count, bio) VALUES
('1a3b5c7d-9e1f-2a3b-4c5d-6e7f8a9b0c1d', 'Adv. Priya Mehta', 'MAH/1234/2009', TRUE, '{"consumer", "property"}', '{"English", "Hindi"}', 'Maharashtra', 499, 4.80, 124, '15+ years experience in consumer protection, civil disputes, and RTI applications. Has represented clients before District Consumer Forums, State Commissions, and High Courts.'),
('2b4c6d8e-0f2a-3b4c-5d6e-7f8a9b0c1d2e', 'Adv. Rajesh Kumar', 'D/5678/2012', TRUE, '{"criminal", "cyber"}', '{"English", "Hindi", "Punjabi"}', 'Delhi', 799, 4.60, 89, 'Experienced criminal defense lawyer specializing in bail applications, FIR filings, and cybercrime defense.'),
('3c5d7e9f-1a3b-4c5d-6e7f-8a9b0c1d2e3f', 'Adv. Anita Singh', 'UP/4321/2015', FALSE, '{"family", "property"}', '{"English", "Hindi"}', 'Uttar Pradesh', 599, 4.90, 203, 'Specialist in family disputes, mutual consent divorce, custody disputes, and property inheritance cases.');

-- Seed Benefits
INSERT INTO benefits (id, scheme_name, category, description, min_age, max_age, max_income, eligible_states, eligible_occupations, apply_url) VALUES
('aa11bb22-cc33-dd44-ee55-ff6677889900', 'PM Awas Yojana (Urban)', 'housing', 'Provides interest subsidies on home loans for purchase/construction of house.', 18, 99, 600000, '{}', '{}', 'https://pmaymis.gov.in/'),
('bb22cc33-dd44-ee55-ff66-77889900aa11', 'Ayushman Bharat', 'health', 'Provides free health insurance coverage up to Rs. 5 Lakh per family per year for secondary/tertiary care.', 0, 99, NULL, '{}', '{}', 'https://pmjay.gov.in/'),
('cc33dd44-ee55-ff66-7788-9900aa11bb22', 'PM Kisan Samman Nidhi', 'agriculture', 'Provides income support of Rs. 6,000 per year in three equal installments to small and marginal farmer families.', 18, 99, NULL, '{}', '{"farmer"}', 'https://pmkisan.gov.in/');
