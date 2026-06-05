# FlexForce Prototype

A lightweight trades hiring prototype: recruiter-configured screening questions with **expected answers**, applicant Q&A intake, and AI-powered fit scoring.

## Quick Start

```bash
cd flexforce-prototype
npm install
cp .env.example .env   # Add GEMINI_API_KEY here (not in parent flexforce/.env)
npm run seed           # Optional: load demo applications
npm run dev            # http://localhost:3002
```

**Important:** Put `GEMINI_API_KEY` in `flexforce-prototype/.env`, not the parent `flexforce/` folder.

## How to Test

1. Open **http://localhost:3002/recruiter**
2. Set each **question** and **expected answer** → **Save questions**
3. Open **http://localhost:3002/apply** — candidates see questions only (expected answers hidden)
4. Submit answers aligned (or not) with expected rubric
5. Return to **/recruiter** — see fit score
6. Click applicant — see **Expected** vs **Candidate answered** + AI signals

**Note:** Screening questions live in memory and reset when you restart the dev server.

## Expected Answer Workflow

| Role | What they see |
|------|----------------|
| Recruiter | Question + expected answer (rubric for AI scoring) |
| Candidate | Question text only |
| AI | Compares candidate answer vs expected answer → fit score, summary, strengths, concerns |

## Routes

| Route | Purpose |
|-------|---------|
| `/` | Landing page |
| `/apply` | Candidate Q&A intake |
| `/apply/success` | Submission confirmation |
| `/recruiter` | Set questions + expected answers + view applications |
| `/recruiter/[id]` | AI summary + expected vs actual answers |

## API

| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/api/questions` | Public questions (no expected answers) |
| GET | `/api/questions?full=true` | Full questions for recruiter config |
| PUT | `/api/questions` | Save questions with expected answers |
| POST | `/api/applications` | Submit answers + run AI analysis |
| GET | `/api/applications` | List applications |
| GET | `/api/applications/[id]` | Get one application |
| PATCH | `/api/applications/[id]` | Update recruiter notes / follow-up status |
| POST | `/api/webhook` | Mock automation hook (logs to console) |

## Architecture

- **Questions:** In-memory (`src/lib/questionStore.ts`) — resets on server restart
- **Applications:** JSON file at `data/applications.json`
- **AI:** Gemini 2.0 Flash — scores by comparing candidate vs expected answers
- **Deterministic layer:** Score bands map to recommendation labels (80/65/50 thresholds)

## Scripts

```bash
npm run dev      # Port 3002
npm run seed     # Load demo applications from data/seed.json
npm run build    # Production build
```
