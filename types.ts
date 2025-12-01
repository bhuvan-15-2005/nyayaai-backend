
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  LEGAL_SECTION_FINDER = 'LEGAL_SECTION_FINDER',
  FIR_REPORTS = 'FIR_REPORTS',
  CIVIC_COMPLAINT_REPORTER = 'CIVIC_COMPLAINT_REPORTER',
  VIEW_REPORTS = 'VIEW_REPORTS',
  LEGAL_GUIDE_CHATBOT = 'LEGAL_GUIDE_CHATBOT',
  CONSTITUTION_EXPLORER = 'CONSTITUTION_EXPLORER',
  CASE_LAW_FINDER = 'CASE_LAW_FINDER',
  DOCUMENT_ANALYZER = 'DOCUMENT_ANALYZER',
  RIGHTS_GUIDES = 'RIGHTS_GUIDES',
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: 'User' | 'Law Officer' | 'Admin';
}

export interface FirReport {
  id: number;
  complainantName: string;
  incidentDescription: string;
  date: string;
  stationName:string;
  sectionsApplied: string;
  status: 'Pending' | 'Under Investigation' | 'Resolved' | 'Closed';
}

export interface LegalSection {
  section_no: string;
  title: string;
  description: string;
  punishment: string;
  cognizable: boolean;
  bailable: boolean;
}

// FIX: Add CaseLaw interface to be used by CaseLawFinder.tsx.
export interface CaseLaw {
  id: string;
  title: string;
  court: string;
  year: number;
  summary: string;
  related_sections: string;
  pdf_link?: string;
}

export interface CivicComplaint {
  id: number;
  complaintType: string;
  description: string;
  location: string;
  contactNumber: string;
  priority: 'Low' | 'Medium' | 'High';
  image?: string;
  createdAt: string;
  status: 'Submitted' | 'In Progress' | 'Resolved';
}

export interface ChatMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
    flowchart?: FlowchartData;
    isError?: boolean;
}

export interface ConstitutionArticle {
    id: string;
    title: string;
    description: string;
}

export interface DocumentAnalysis {
  summary: string;
  keyPoints: string[];
  jargon: {
    term: string;
    definition: string;
  }[];
  actions: string[];
}

export interface FlowchartStep {
  id: number;
  title: string;
  details: string;
}

export interface FlowchartData {
  title: string;
  steps: FlowchartStep[];
}


// --- Web Speech API Type Definitions ---

// These interfaces are for browser APIs that may not be included in default TS DOM typings.
// FIX: Export SpeechRecognition-related interfaces to make them available for import in other modules.
export interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

export interface SpeechRecognitionResult {
  isFinal: boolean;
  [index: number]: SpeechRecognitionAlternative;
  length: number;
}

export interface SpeechRecognitionResultList {
  [index: number]: SpeechRecognitionResult;
  length: number;
}

// FIX: Add resultIndex property to SpeechRecognitionEvent to match the Web Speech API and fix error in LegalGuideChatbot.tsx.
export interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

export interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

export interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onstart: () => void;
  onspeechstart: () => void;
  onspeechend: () => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  // FIX: Use SpeechRecognitionErrorEvent for the onerror handler to correctly access the 'error' property.
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
}

export interface RightsGuide {
  id: string;
  title: string;
  icon: React.FC<{ className?: string }>;
  description: string;
  content: {
    heading: string;
    text: string;
  }[];
}


declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}
