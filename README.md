# Meridian — AI Tax Workspace

Vercel-deployable frontend prototype for the **AI Engineer Candidate Case Study**: designing an AI-powered tax platform from scratch.

**Live intent:** clickable UX for all ten case-study challenges.  
**Backend:** fully simulated (hardcoded data + client-side logic). No OCR, no real AI, no auth, no database.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

1. Push this repo to GitHub (already set up for that).
2. Import the repo in [Vercel](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected).
4. Build command: `npm run build` · Output: Next.js default.
5. Deploy — no env vars required.

Or from CLI:

```bash
npx vercel
```

## Download from GitHub

Clone or download the branch/PR ZIP:

```bash
git clone https://github.com/Lakshmi-Nali/Tax_web.git
cd Tax_web
npm install
npm run dev
```

On GitHub: **Code → Download ZIP** (or download the PR branch ZIP).

## What this prototype covers

| # | Challenge | Where to click |
|---|-----------|----------------|
| 01 | Source document traceability | Firm → Active return → select any field (right rail) |
| 02 | Client & CPA collaboration | Firm → Collaboration / Client → Messages |
| 03 | Where to start | Enter as **new client** |
| 04 | Context-preserving navigation | Document detail ↔ messages ↔ status trails |
| 05 | Role-aware experiences | Top-right role switcher + “Firm + personal” toggle |
| 06 | Return status & progress | Client → Return status / Firm return page timeline |
| 07 | Actionable dashboard | Firm dashboard prioritization + filters |
| 08 | Clickable vs editable | Affordance chips on return fields |
| 09 | Complexity made navigable | Firm → Document inventory (220 docs) |
| 10 | Trustworthy AI | AI panel on return review (accept / correct) |

## Real vs simulated

**Real (wired in the UI)**

- Role switching and nav adaptation
- Return prioritization / filter logic (`src/lib/prioritize.ts`)
- Field selection → source trace panel
- Message composer with client vs internal visibility
- AI accept / correct interaction state
- Search + filters over large mock document set
- Deep links between return, document, and thread

**Simulated**

- All taxpayers, returns, documents, threads, AI confidence / evidence
- Document page previews and OCR excerpts
- File upload buttons (no storage)
- Auth / permissions (role is a local toggle)

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4 for base tooling; product UI styled via `globals.css`
- Mock data in `src/data/mock.ts`

## Design notes (short)

- Brand-first entry screen (**Meridian**) before role entry
- Cool slate + teal system (professional tax feel; not purple / cream-terracotta)
- Affordance language reused across review screens
- Client copy vs firm copy for the same status phases
