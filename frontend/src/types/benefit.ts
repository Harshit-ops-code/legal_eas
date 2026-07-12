export interface Benefit {
  id: string;
  name: string;
  ministry: string;
  description?: string;
  amount: string;
  eligible: boolean;
  category: string;
  applyUrl?: string;
  eligibilityCriteria?: string[];
  deadline?: string;
}
