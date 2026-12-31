# Cascade (API)

**Turns a day of sleep, meetings, spending and screen time into four scores and one piece of advice.**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square) ![Express](https://img.shields.io/badge/Express-000000?style=flat-square) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square) ![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square)

## How it works

```mermaid
flowchart LR
    H[Health] --> S[Score engine]
    C[Calendar] --> S
    F[Spending] --> S
    D[Screen time] --> S
    M[Mood check-in] --> S
    S --> X[Physical, mental,<br/>productivity, financial]
    S --> B[Find the biggest<br/>bottleneck]
    B --> R([Advice])
```

## What counts as a bottleneck

| Signal | Triggered when |
|---|---|
| 😴 Sleep deficit | Under 6 hours of sleep |
| 📅 Meeting overload | More than 5 meetings and under 60 free minutes |
| 💸 Budget breach | Over 90% of the budget used |
| 📱 Screen overuse | More than 6 hours of screen time |
| 🧍 Isolation and stress | Stress above 7 and under 30 social minutes |
| 🫀 Recovery deficit | Heart rate variability under 40 |

## Main endpoints

| | |
|---|---|
| `POST /api/v1/auth/register` | Create an account |
| `POST /api/v1/snapshot` | Save today's check-in |
| `POST /api/v1/scores/compute` | Get scores, bottleneck and advice |

## Run it

```bash
npm install
# create .env with DATABASE_URL and JWT_SECRET
npx prisma migrate dev
npm run dev
```

> Hackathon prototype. Health, calendar, spending and device data are **sample values** for now, not real integrations.

🖥️ Web app: [cascade-ai-frontend](https://github.com/btanmay1/cascade-ai-frontend)
