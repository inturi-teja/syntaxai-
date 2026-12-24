# SyntaxAI

**Learn. Code. Understand.**

SyntaxAI is a local-first coding education platform for beginners learning **C** and **Python**. It uses structured lessons, predefined examples, keyword and pattern matching, and rule-based feedback — with no external AI service or API key.

## What you can learn

- Separate 30-day C and Python learning paths
- Topic introductions, definitions, syntax guides, and common mistakes
- Three working examples for every daily lesson
- Clickable line-by-line explanations
- Three coding practice questions with hints and solutions
- A debugging exercise and five-question quiz for every lesson
- Daily C/Python programming challenges
- A debugging lab for common beginner errors
- Topic-wise revision with FAQs and practice tests
- Dashboard and progress tracking with localStorage

## Main pages

| Page | Purpose |
| --- | --- |
| `/` | Landing page and feature overview |
| `/dashboard` | C/Python learning overview, current day, streak, and activity |
| `/academy` | 30-day C and Python course roadmaps |
| `/academy/c/<day>` | A C lesson from day 1 to 30 |
| `/academy/python/<day>` | A Python lesson from day 1 to 30 |
| `/challenge` | Date-based daily programming challenge |
| `/revision` | Definitions, syntax summaries, FAQs, and practice tests |
| `/playground` | Local code editing, templates, copy/clear, and line explanations |
| `/debugging` | Rule-based debugging workspace and predefined lab exercises |
| `/progress` | Completed lessons, quiz scores, practice history, and charts |

## How the rule-based engine works

SyntaxAI does not execute submitted code and does not claim to use human-level AI.

- `src/data/learning-paths.ts` stores the two 30-day course outlines.
- `src/data/lesson-content.ts` stores lesson examples, practice questions, debugging exercises, and quizzes.
- `src/lib/rule-engine.ts` detects supported topics, intent, syntax constructs, and common beginner errors.
- `src/lib/challenge-engine.ts` checks daily challenge answers against predefined local patterns.
- `src/data/daily-challenges.ts`, `src/data/debugging-challenges.ts`, and `src/data/revision-content.ts` contain local learning content.

If a question or topic is unsupported, the engine clearly says so and suggests a related supported topic.

## Local setup

Requirements:

- Node.js 20 or newer
- npm

```powershell
cd C:\Users\Teja Inturi\syntaxai
npm install
npm run dev
```

Open `http://localhost:3000`.

No `.env` file, API key, or external AI service is required.

## Available commands

```powershell
npm run dev      # Start the development server
npm run lint     # Run ESLint
npm run build    # Create a production build
npm test         # Run local rule-engine and content tests
npm start        # Start the production build
```

## Tests

The test suite covers:

- Supported topic detection and intent analysis
- Python and C template generation
- All 60 daily lesson sections
- Python example syntax compilation
- C example bracket structure
- Daily challenge rule matching
- Revision content structure
- Debugging challenge solutions

## Data storage

SyntaxAI stores progress in the browser with `localStorage`:

- Completed lessons
- Current C/Python learning day
- Quiz scores
- Practice history
- Daily streak
- Theme preference
- Playground/debugging activity

Progress remains available after refreshing or reopening the browser on the same device.

## Notes-based learning

The course structure and lesson content are separated from the UI:

- Add or update course topics in `src/data/learning-paths.ts`.
- Add or update daily lesson material in `src/data/lesson-content.ts`.
- Add challenge content in `src/data/daily-challenges.ts`.
- Add debugging exercises in `src/data/debugging-challenges.ts`.
- Add revision topics in `src/data/revision-content.ts`.

When college notes are supplied, place their important definitions, terminology, examples, and topic order in the structured content. If notes do not cover a topic, label the extra material as supplementary.

## API routes

The application has local server routes for the rule engine:

- `POST /api/generate`
- `POST /api/explain`
- `POST /api/debug`

Each route validates input and uses local TypeScript rules. It does not call an external AI provider.

## Deployment

1. Import the repository into Vercel.
2. Keep the framework preset as **Next.js**.
3. Deploy without adding API credentials.

The included `vercel.json` uses `npm install` and `npm run build`.

## Important limitation

The playground and debugging lab provide editing and rule-based explanations. They do not execute C or Python code because no safe execution environment is implemented.
