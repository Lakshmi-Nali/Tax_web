export type RoleId =
  | "client"
  | "preparer"
  | "reviewer"
  | "firm_admin"
  | "business_owner"
  | "seasonal";

export type AffordanceState =
  | "editable"
  | "ai_suggested"
  | "verified"
  | "needs_approval"
  | "locked"
  | "readonly";

export type ReturnPhase =
  | "intake"
  | "gathering"
  | "preparation"
  | "review"
  | "client_approval"
  | "filing"
  | "complete";

export type OwnerSide = "client" | "firm";

export interface Person {
  id: string;
  name: string;
  role: RoleId;
  firm?: string;
}

export interface TraceSource {
  documentId: string;
  documentName: string;
  page: number;
  section: string;
  excerpt: string;
  transformation?: string;
}

export interface ReturnField {
  id: string;
  label: string;
  form: string;
  line: string;
  value: string;
  state: AffordanceState;
  confidence?: number;
  source?: TraceSource;
  whyLocked?: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  type: string;
  year: number;
  status: "received" | "processing" | "needs_attention" | "verified";
  pages: number;
  uploadedAt: string;
  linkedReturnId?: string;
  linkedTaskId?: string;
  linkedThreadId?: string;
  tags: string[];
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  owner: OwnerSide;
  ownerName: string;
  due: string;
  urgency: "critical" | "high" | "medium" | "low";
  status: "open" | "waiting" | "done";
  returnId?: string;
  documentId?: string;
  threadId?: string;
}

export interface Message {
  id: string;
  authorId: string;
  authorName: string;
  body: string;
  createdAt: string;
  visibility: "client" | "internal";
}

export interface Thread {
  id: string;
  subject: string;
  returnId?: string;
  documentId?: string;
  issue: string;
  nextOwner: OwnerSide;
  nextOwnerName: string;
  openRequest?: string;
  messages: Message[];
}

export interface TaxReturn {
  id: string;
  clientName: string;
  type: "1040" | "1120S" | "1065";
  year: number;
  phase: ReturnPhase;
  nextAction: string;
  nextOwner: OwnerSide;
  nextOwnerName: string;
  blockers: string[];
  progress: number;
  preparer: string;
  reviewer?: string;
  updatedAt: string;
  urgencyScore: number;
  fields: ReturnField[];
}

export interface AiRecommendation {
  id: string;
  title: string;
  summary: string;
  rationale: string;
  evidence: string[];
  confidence: number;
  uncertainty: string;
  suggestedAction: string;
  fieldId?: string;
}
