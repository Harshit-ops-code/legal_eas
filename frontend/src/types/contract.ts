export type RiskLevel = 'low' | 'medium' | 'high';

export interface Clause {
  id: string;
  title: string;
  content: string;
  risk: RiskLevel;
  page: number;
  explanation?: string;
}

export interface ContractAnalysis {
  id: string;
  fileName: string;
  uploadedAt: string;
  riskScore: number;
  summary: string;
  clauses: Clause[];
  recommendations: string[];
}
