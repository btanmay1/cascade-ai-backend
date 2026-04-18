# Cascade
> The personal life intelligence engine.

## What is Cascade?
Cascade is an autonomous engine that transforms scattered personal metrics into a unified, actionable Life Score. By ingesting health, calendar, finance, and device data, it eliminates guesswork—detecting exact bottlenecks in your routine and delivering human-readable interventions to optimize your daily performance.

## Key Features
- **Unified Life Scoring** — Computes daily metrics across Physical, Mental, Productivity, and Financial domains.
- **Heuristic Bottleneck Detection** — Pinpoints exact friction points limiting your output.
- **Actionable Interventions** — Delivers targeted, human-centric recommendations to course-correct immediately.
- **Nightly CRON Processing** — Asynchronous jobs aggregate and score data while you sleep.
- **Robust Security Model** — End-to-end JWT authentication ensures complete data privacy.
- **Production-Ready Core** — Fully tested with Jest and deployed on edge infrastructure.

## Tech Stack
| Layer | Technology |
| :--- | :--- |
| **Core** | Node.js, Express |
| **Data Layer** | PostgreSQL, Prisma ORM |
| **Auth & Security** | JWT |
| **Ops & Testing** | node-cron, Jest |
| **Infrastructure** | Railway, Supabase |

## How It Works
1. **Ingest** → Securely pulls health, calendar, financial, and device data.
2. **Normalize** → Standardizes fragmented JSON payloads into a cohesive data model.
3. **Score** → Evaluates metrics through weighted domain algorithms.
4. **Recommend** → Synthesizes bottlenecks into actionable human feedback.

## API Highlights
**`POST /scores/compute`** — Generates daily analytics and actionable insights.
```json
{
  "date": "2026-04-18",
  "lifeScore": 82.4,
  "domains": {
    "physical": 88,
    "mental": 76,
    "productivity": 65,
    "financial": 92
  },
  "bottlenecks": [
    {
      "rule": "Context Thrashing",
      "severity": "High",
      "impact": "Productivity"
    }
  ],
  "recommendations": [
    "Schedule a 90-minute focus block to recover from high context switching."
  ]
}
```

## Scoring Engine
| Domain | Model |
| :--- | :--- |
| **Physical** | `(Sleep * 0.4) + (Activity * 0.4) + (Recovery * 0.2)` |
| **Mental** | `(Focus * 0.5) + (Breaks * 0.3) - (Stress * 0.2)` |
| **Productivity** | `(Deep Work * 0.6) + (Task Velocity * 0.4)` |
| **Financial** | `(Burn Rate * -0.5) + (Budget Adherence * 0.5)` |

## Bottleneck Detection
| Rule | Trigger | Severity |
| :--- | :--- | :--- |
| **Sleep Deprivation** | `< 6 hours total sleep` | Critical |
| **Context Thrashing** | `> 10 app switches/hr` | High |
| **Sedentary Streak** | `> 4 hours unmoving` | High |
| **Recovery Deficit** | `HRV < 20% of baseline` | Critical |
| **Meeting Overload** | `> 5 hours mapped` | Medium |
| **Budget Bleed** | `> 120% daily average` | Medium |

## Getting Started
```bash
git clone <repo-url>
cd cascade
npm install
# Configure .env
npx prisma migrate dev
node index.js
```

---
*Built at **[Hackathon Name]**.*
