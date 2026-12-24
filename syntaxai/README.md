# SyntaxAI

**Learn. Code. Understand.**

SyntaxAI is a complete local-first coding learning platform for C and Python, built with Next.js App Router, TypeScript, React, and Tailwind CSS.

## Features

- Separate 30-day C and Python learning paths
- Daily lessons with examples, practice, debugging, and quizzes
- Local rule-based code generation and explanations
- Daily programming challenges with pattern feedback
- Structured debugging lab
- Revision Centre with definitions, syntax summaries, FAQs, and tests
- Dashboard and My Progress views
- Persistent localStorage progress and theme preference
- Responsive light/dark SaaS interface
- Offline use after dependencies are installed

## Main pages

- `/dashboard` — learning overview
- `/academy` — C and Python 30-day roadmaps
- `/academy/c/<day>` or `/academy/python/<day>` — daily lesson
- `/challenge` — daily programming challenge
- `/revision` — topic-wise revision
- `/playground` — local code editing and explanations
- `/debugging` — debugging workspace and practice lab
- `/progress` — completed lessons, quizzes, streak, and practice history

## Local setup

```powershell
cd C:\Users\Teja Inturi\syntaxai
npm install
npm run dev
```

Open `http://localhost:3000`.

## Commands

```powershell
npm run dev
npm run lint
npm run build
npm test
npm start
```

## API routes

- `POST /api/generate`
- `POST /api/explain`
- `POST /api/debug`

Each route validates input and runs the local rule engine. No API key or external service is used.

## Local content

Lesson topics, lesson examples, daily challenges, debugging challenges, and revision content are stored in `src/data/`. The course outline is preserved in `src/data/learning-paths.ts`, while the lesson system reads from `src/data/lesson-content.ts`.

When supplied college notes are available, add them to the structured lesson content and mark the source as supplied notes. Any additional material should be clearly identified as supplementary.

## Vercel deployment

1. Import the `syntaxai` repository in Vercel.
2. Keep the framework preset as Next.js.
3. Deploy.

The included `vercel.json` uses `npm install` and `npm run build`.
