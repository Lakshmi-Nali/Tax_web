import type {
  AiRecommendation,
  DocumentItem,
  Person,
  RoleId,
  TaskItem,
  TaxReturn,
  Thread,
} from "@/lib/types";

export const people: Person[] = [
  { id: "p-maya", name: "Maya Chen", role: "client" },
  { id: "p-jordan", name: "Jordan Hale", role: "preparer", firm: "Northline CPA" },
  { id: "p-sam", name: "Sam Ortiz", role: "reviewer", firm: "Northline CPA" },
  { id: "p-ava", name: "Ava Kim", role: "firm_admin", firm: "Northline CPA" },
  { id: "p-lee", name: "Lee Brooks", role: "business_owner" },
  { id: "p-riley", name: "Riley Nguyen", role: "seasonal", firm: "Northline CPA" },
];

export const roleLabels: Record<RoleId, string> = {
  client: "Individual taxpayer",
  preparer: "Tax preparer",
  reviewer: "Reviewer",
  firm_admin: "Firm administrator",
  business_owner: "Business owner",
  seasonal: "Seasonal staff",
};

const sampleFields: TaxReturn["fields"] = [
  {
    id: "wages",
    label: "Wages, salaries, tips",
    form: "1040",
    line: "1a",
    value: "$148,420",
    state: "verified",
    confidence: 0.98,
    source: {
      documentId: "doc-w2-acme",
      documentName: "W-2 · Acme Systems",
      page: 1,
      section: "Box 1 — Wages, tips, other compensation",
      excerpt: "148420.00",
      transformation: "Sum of Box 1 across 1 employer W-2",
    },
  },
  {
    id: "federal-withheld",
    label: "Federal income tax withheld",
    form: "1040",
    line: "25a",
    value: "$28,110",
    state: "ai_suggested",
    confidence: 0.91,
    source: {
      documentId: "doc-w2-acme",
      documentName: "W-2 · Acme Systems",
      page: 1,
      section: "Box 2 — Federal income tax withheld",
      excerpt: "28110.00",
      transformation: "Direct extract from Box 2",
    },
  },
  {
    id: "interest",
    label: "Taxable interest",
    form: "1040",
    line: "2b",
    value: "$1,842",
    state: "needs_approval",
    confidence: 0.74,
    source: {
      documentId: "doc-1099int",
      documentName: "1099-INT · First National",
      page: 1,
      section: "Box 1 — Interest income",
      excerpt: "1842.17",
      transformation: "Rounded to nearest dollar per IRS instructions",
    },
  },
  {
    id: "charitable",
    label: "Charitable contributions",
    form: "Schedule A",
    line: "11",
    value: "$4,200",
    state: "editable",
    confidence: 0.62,
    source: {
      documentId: "doc-donation",
      documentName: "Donation receipt · Habitat",
      page: 1,
      section: "Cash contribution total",
      excerpt: "4200",
      transformation: "Client-entered; awaiting receipt match",
    },
  },
  {
    id: "agi",
    label: "Adjusted gross income",
    form: "1040",
    line: "11",
    value: "$146,578",
    state: "locked",
    whyLocked: "Calculated from upstream lines. Edit source fields to change AGI.",
    source: {
      documentId: "doc-w2-acme",
      documentName: "Computed field",
      page: 1,
      section: "Line 11 computation",
      excerpt: "Wages + interest − adjustments",
      transformation: "148420 + 1842 − 3684 = 146578",
    },
  },
  {
    id: "refund",
    label: "Estimated refund",
    form: "1040",
    line: "34",
    value: "$3,240",
    state: "readonly",
    whyLocked: "Preview only until review sign-off.",
    confidence: 0.88,
  },
];

function daysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

function daysFromNow(n: number) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

const clientNames = [
  "Maya Chen",
  "Priya Shah",
  "Owen Blake",
  "Elena Rossi",
  "Noah Park",
  "Grace Lin",
  "Marcus Cole",
  "Ivy Nakamura",
  "Theo Alvarez",
  "Hannah Cho",
  "Ben Carter",
  "Sofia Mendes",
  "Chris Duffy",
  "Amara Okonkwo",
  "Victor Lang",
  "Nina Patel",
  "Jonah Reed",
  "Clara West",
  "Diego Morales",
  "Quinn Avery",
];

const phases: TaxReturn["phase"][] = [
  "intake",
  "gathering",
  "preparation",
  "review",
  "client_approval",
  "filing",
  "complete",
];

export const returns: TaxReturn[] = Array.from({ length: 48 }, (_, i) => {
  const phase = phases[i % phases.length];
  const clientOwned = phase === "gathering" || phase === "client_approval" || phase === "intake";
  const blockers =
    i % 5 === 0
      ? ["Missing brokerage 1099-B"]
      : i % 7 === 0
        ? ["Open K-1 question"]
        : [];
  const urgencyScore =
    (blockers.length ? 40 : 0) +
    (clientOwned ? 25 : 10) +
    (phase === "review" ? 30 : 0) +
    (phase === "filing" ? 35 : 0) +
    ((i * 7) % 20);

  return {
    id: `ret-${1000 + i}`,
    clientName: clientNames[i % clientNames.length],
    type: i % 9 === 0 ? "1120S" : i % 6 === 0 ? "1065" : "1040",
    year: 2025,
    phase,
    nextAction: clientOwned
      ? blockers[0] ?? "Upload remaining documents"
      : phase === "review"
        ? "Complete reviewer checklist"
        : phase === "filing"
          ? "Transmit e-file"
          : phase === "complete"
            ? "No action — filed"
            : "Continue preparation",
    nextOwner: clientOwned ? "client" : "firm",
    nextOwnerName: clientOwned
      ? clientNames[i % clientNames.length]
      : i % 2 === 0
        ? "Jordan Hale"
        : "Sam Ortiz",
    blockers,
    progress:
      phase === "intake"
        ? 8
        : phase === "gathering"
          ? 28
          : phase === "preparation"
            ? 55
            : phase === "review"
              ? 72
              : phase === "client_approval"
                ? 84
                : phase === "filing"
                  ? 94
                  : 100,
    preparer: i % 2 === 0 ? "Jordan Hale" : "Riley Nguyen",
    reviewer: phase === "review" || phase === "filing" || phase === "complete" ? "Sam Ortiz" : undefined,
    updatedAt: daysAgo(i % 12),
    urgencyScore,
    fields: i === 0 ? sampleFields : sampleFields.map((f) => ({ ...f, id: `${f.id}-${i}` })),
  };
});

export const focusReturn = returns[0];

const docTypes = [
  "W-2",
  "1099-INT",
  "1099-DIV",
  "1099-B",
  "1099-NEC",
  "K-1",
  "Donation receipt",
  "Mortgage interest",
  "Property tax",
  "Brokerage statement",
  "Prior-year return",
  "ID scan",
];

export const documents: DocumentItem[] = Array.from({ length: 220 }, (_, i) => {
  const type = docTypes[i % docTypes.length];
  const statusCycle: DocumentItem["status"][] = [
    "received",
    "processing",
    "needs_attention",
    "verified",
  ];
  return {
    id: i === 0 ? "doc-w2-acme" : i === 1 ? "doc-1099int" : i === 2 ? "doc-donation" : `doc-${i}`,
    name:
      i === 0
        ? "W-2 · Acme Systems"
        : i === 1
          ? "1099-INT · First National"
          : i === 2
            ? "Donation receipt · Habitat"
            : `${type} · ${clientNames[i % clientNames.length]}`,
    type,
    year: 2025,
    status: statusCycle[i % statusCycle.length],
    pages: (i % 5) + 1,
    uploadedAt: daysAgo(i % 40),
    linkedReturnId: `ret-${1000 + (i % 48)}`,
    linkedTaskId: i % 3 === 0 ? `task-${i % 24}` : undefined,
    linkedThreadId: i % 4 === 0 ? "thread-w2-clarify" : undefined,
    tags: [type.toLowerCase(), i % 2 === 0 ? "priority" : "standard"],
  };
});

export const tasks: TaskItem[] = [
  {
    id: "task-0",
    title: "Upload missing brokerage 1099-B",
    description: "Your broker statement is needed to finish Schedule D.",
    owner: "client",
    ownerName: "Maya Chen",
    due: daysFromNow(2),
    urgency: "critical",
    status: "open",
    returnId: "ret-1000",
    documentId: "doc-3",
    threadId: "thread-brokerage",
  },
  {
    id: "task-1",
    title: "Answer charity contribution question",
    description: "Confirm whether the Habitat donation was cash or non-cash.",
    owner: "client",
    ownerName: "Maya Chen",
    due: daysFromNow(4),
    urgency: "high",
    status: "open",
    returnId: "ret-1000",
    documentId: "doc-donation",
    threadId: "thread-charity",
  },
  {
    id: "task-2",
    title: "Review AI interest extraction",
    description: "Confidence is 74%. Confirm rounding before approval.",
    owner: "firm",
    ownerName: "Jordan Hale",
    due: daysFromNow(1),
    urgency: "high",
    status: "open",
    returnId: "ret-1000",
    documentId: "doc-1099int",
  },
  {
    id: "task-3",
    title: "Complete organizer questionnaire",
    description: "3 of 12 sections remaining.",
    owner: "client",
    ownerName: "Maya Chen",
    due: daysFromNow(5),
    urgency: "medium",
    status: "open",
    returnId: "ret-1000",
  },
  {
    id: "task-4",
    title: "Internal note: K-1 timing risk",
    description: "Partnership K-1 historically arrives late — flag for manager.",
    owner: "firm",
    ownerName: "Sam Ortiz",
    due: daysFromNow(3),
    urgency: "medium",
    status: "waiting",
    returnId: "ret-1006",
  },
];

export const threads: Thread[] = [
  {
    id: "thread-w2-clarify",
    subject: "W-2 Box 12 code DD clarification",
    returnId: "ret-1000",
    documentId: "doc-w2-acme",
    issue: "Employer health coverage amount looks unusually high vs prior year.",
    nextOwner: "client",
    nextOwnerName: "Maya Chen",
    openRequest: "Confirm whether you changed employers mid-year.",
    messages: [
      {
        id: "m1",
        authorId: "p-jordan",
        authorName: "Jordan Hale",
        body: "Maya — Box 12 code DD jumped ~40% from last year. Was there a benefits plan change?",
        createdAt: daysAgo(2),
        visibility: "client",
      },
      {
        id: "m2",
        authorId: "p-sam",
        authorName: "Sam Ortiz",
        body: "Internal: if she confirms plan upgrade, no further docs needed. Otherwise request benefits summary.",
        createdAt: daysAgo(2),
        visibility: "internal",
      },
      {
        id: "m3",
        authorId: "p-maya",
        authorName: "Maya Chen",
        body: "Yes — company switched carriers in June. I can upload the benefits PDF if helpful.",
        createdAt: daysAgo(1),
        visibility: "client",
      },
    ],
  },
  {
    id: "thread-charity",
    subject: "Charitable contribution type",
    returnId: "ret-1000",
    documentId: "doc-donation",
    issue: "Need cash vs non-cash classification for Schedule A.",
    nextOwner: "client",
    nextOwnerName: "Maya Chen",
    openRequest: "Reply with contribution type.",
    messages: [
      {
        id: "m4",
        authorId: "p-jordan",
        authorName: "Jordan Hale",
        body: "Was the $4,200 Habitat gift cash, or did it include goods?",
        createdAt: daysAgo(1),
        visibility: "client",
      },
    ],
  },
  {
    id: "thread-brokerage",
    subject: "Missing 1099-B",
    returnId: "ret-1000",
    documentId: "doc-3",
    issue: "Brokerage sales detected in organizer but no 1099-B on file.",
    nextOwner: "client",
    nextOwnerName: "Maya Chen",
    openRequest: "Upload 1099-B from Fidelity.",
    messages: [
      {
        id: "m5",
        authorId: "p-jordan",
        authorName: "Jordan Hale",
        body: "We can't finish Schedule D until the 1099-B arrives. Fidelity usually posts it under Tax Documents.",
        createdAt: daysAgo(3),
        visibility: "client",
      },
    ],
  },
];

export const aiRecommendations: AiRecommendation[] = [
  {
    id: "ai-1",
    title: "Approve interest income rounding",
    summary: "Extracted $1,842.17 and rounded to $1,842 for Form 1040 line 2b.",
    rationale:
      "IRS instructions allow rounding to the nearest dollar. Prior-year return used the same method.",
    evidence: [
      "1099-INT Box 1 shows 1842.17",
      "No other interest documents on file",
      "Matches First National account on organizer",
    ],
    confidence: 0.74,
    uncertainty: "A second bank account listed in the organizer has no 1099 yet.",
    suggestedAction: "Approve value, or wait for missing 1099 before finalizing.",
    fieldId: "interest",
  },
  {
    id: "ai-2",
    title: "Flag possible under-withholding",
    summary: "Withholding is ~19% of wages; estimated refund is still positive but thinner than last year.",
    rationale: "Compared current W-2 Box 2 ratio to 2024 filed return and standard tables.",
    evidence: [
      "2025 W-2 wages $148,420 / withheld $28,110",
      "2024 refund was $6,110 vs current estimate $3,240",
    ],
    confidence: 0.81,
    uncertainty: "Does not yet include estimated tax payments (none entered).",
    suggestedAction: "Mention in client review notes; no return change required.",
  },
];

export const onboardingSteps = [
  {
    id: "welcome",
    title: "Confirm your 2025 return",
    detail: "We'll prepare your Form 1040 with Northline CPA.",
    done: true,
  },
  {
    id: "upload",
    title: "Upload your W-2",
    detail: "Most people finish this in under two minutes.",
    done: true,
  },
  {
    id: "brokerage",
    title: "Add brokerage tax forms",
    detail: "One item is still blocking preparation.",
    done: false,
    primary: true,
  },
  {
    id: "questions",
    title: "Answer 3 remaining questions",
    detail: "Only the sections that apply to you.",
    done: false,
  },
];

export const statusCopy: Record<
  TaxReturn["phase"],
  { client: string; firm: string; meaning: string }
> = {
  intake: {
    client: "Getting started",
    firm: "Intake",
    meaning: "Return created; waiting on first documents.",
  },
  gathering: {
    client: "Waiting on your documents",
    firm: "Information gathering",
    meaning: "Firm cannot advance until client uploads or answers.",
  },
  preparation: {
    client: "Your CPA is preparing",
    firm: "In preparation",
    meaning: "Preparer is working; no client action required.",
  },
  review: {
    client: "Quality review in progress",
    firm: "Under review",
    meaning: "Second set of eyes inside the firm.",
  },
  client_approval: {
    client: "Ready for your approval",
    firm: "Client approval",
    meaning: "Return is complete pending client e-sign.",
  },
  filing: {
    client: "Filing with the IRS",
    firm: "E-filing",
    meaning: "Approved and transmitting.",
  },
  complete: {
    client: "Filed",
    firm: "Complete",
    meaning: "Accepted / finished for the season.",
  },
};
