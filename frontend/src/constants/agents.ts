export interface AgentConfig {
  id: string;
  name: string;
  emoji: string;
  description: string;
  specialties: string[];
}

export const AGENTS: AgentConfig[] = [
  {
    id: 'auto',
    name: 'Auto',
    emoji: '🤖',
    description: 'Automatically routes to the best specialist',
    specialties: ['Routing', 'General'],
  },
  {
    id: 'criminal',
    name: 'Criminal',
    emoji: '👮',
    description: 'Criminal law, FIR, bail, IPC sections',
    specialties: ['IPC', 'CrPC', 'FIR', 'Bail', 'Cyber Crime'],
  },
  {
    id: 'property',
    name: 'Property',
    emoji: '🏠',
    description: 'Property disputes, tenant rights, RERA',
    specialties: ['Transfer of Property Act', 'RERA', 'Rental', 'Land'],
  },
  {
    id: 'family',
    name: 'Family',
    emoji: '👨‍👩‍👧',
    description: 'Marriage, divorce, maintenance, custody',
    specialties: ['Hindu Marriage Act', 'Divorce', 'Custody', 'Maintenance'],
  },
  {
    id: 'health',
    name: 'Health',
    emoji: '🏥',
    description: 'Medical negligence, patient rights, insurance',
    specialties: ['Medical Negligence', 'Consumer Protection', 'Insurance'],
  },
  {
    id: 'education',
    name: 'Education',
    emoji: '📚',
    description: 'School fees, student rights, RTI for education',
    specialties: ['RTE Act', 'Student Rights', 'University Rules'],
  },
  {
    id: 'work',
    name: 'Labour',
    emoji: '👷',
    description: 'Employment, wages, termination, POSH',
    specialties: ['Labour Law', 'EPF', 'ESIC', 'Minimum Wages', 'POSH'],
  },
  {
    id: 'consumer',
    name: 'Consumer',
    emoji: '🛒',
    description: 'Consumer complaints, product defects, e-commerce',
    specialties: ['Consumer Protection Act 2019', 'NCDRC', 'E-Commerce'],
  },
  {
    id: 'cyber',
    name: 'Cyber',
    emoji: '💻',
    description: 'Cyber crime, data privacy, online fraud',
    specialties: ['IT Act 2000', 'DPDP Act', 'Cyber Crime', 'Online Fraud'],
  },
  {
    id: 'govt',
    name: 'Govt',
    emoji: '🏛️',
    description: 'RTI, government schemes, public welfare',
    specialties: ['RTI Act', 'Government Schemes', 'PIL', 'Public Services'],
  },
];
