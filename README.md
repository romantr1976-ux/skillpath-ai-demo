# SkillPath AI - Public Demo

**AI Career Reskilling Demo Platform**

SkillPath AI is a public demo of an AI-assisted career reskilling platform. It helps users explore how their existing experience can transfer into new career paths by identifying transferable skills, showing career match cards, generating skill gap insights, and creating simple learning roadmaps.

This repository is intentionally limited to a public demo layer. Production AI prompts, private scoring logic, real job integrations, production translation APIs, monetization logic, and commercial systems are not included.

## What is SkillPath AI?

SkillPath AI helps users move from:

```text
Past Experience -> Transferable Skills -> Career Match -> Skill Gap -> Learning Roadmap -> Job Application
```

Core message: **You are not starting from zero.**

Russian: **Вы не начинаете с нуля.**

## Social Purpose

SkillPath AI is designed as an accessibility-first career transition demo for migrants, refugees, and career changers adapting their existing experience to the European labor market.

Language preference is treated only as a UI accessibility preference. It is not used as nationality, ethnicity, refugee status, or identity classification.

## Demo Features

- Demo landing page
- Onboarding form for career transition context
- Mock AI profile analysis
- Mock transferable skills extraction
- Career matching with 15 demo paths
- 30/60/90 day roadmap pages
- Mock job listing cards
- Demo CV summary, German Bewerbung, Xing/LinkedIn summary, and interview questions
- Dashboard with learning and application progress
- Public-demo multilingual UI layer
- Private-core-ready architecture

## Multilingual Support

SkillPath AI includes a public demo i18n structure for migrant and refugee accessibility. The demo includes English, German, Ukrainian, Russian and additional high-priority languages for European migration contexts. Production-grade localization and translation workflows are intentionally not included in this public repository.

Included demo locales:

- English
- Deutsch
- Українська
- Русский
- Arabic
- Spanish
- Turkish
- Farsi/Dari
- Pashto
- French

Optional future locales are documented in config but not enabled in the switcher yet: Polish, Romanian, and Italian.

Arabic, Farsi/Dari, and Pashto use basic RTL layout support. Translations are stored as local demo dictionaries in `src/lib/i18n`. No production translation API, private localization workflow, translation memory, vendor key, or sensitive content pipeline is included.

## What is Intentionally Not Included

- Production AI prompts
- Private scoring logic
- Real job scraping tools
- Real job APIs
- Commercial strategy
- Monetization logic
- Real user data
- API keys
- Private datasets
- Production translation API
- Payment systems
- Authentication or admin systems
- Internal roadmap files

## Tech Stack

- Next.js App Router
- React
- TypeScript
- TailwindCSS
- Simple reusable UI components inspired by shadcn/ui patterns
- Next.js API routes
- Zod validation
- Mock data / local browser state
- Local public-demo i18n dictionaries

## Local Setup

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Environment Variables

Copy `.env.example` to `.env.local` if needed.

```text
NEXT_PUBLIC_APP_NAME="SkillPath AI"
OPENAI_API_KEY=""
AI_PROVIDER="mock"
DATABASE_URL="file:./dev.db"
```

Default provider is `mock`. If `OPENAI_API_KEY` is absent, the application still works with structured mock responses.

## Project Structure

```text
src/
  app/
  components/
    i18n/
  lib/
    ai/
    documents/
    i18n/
      dictionaries/
    mock/
    scoring/
  types/
docs/
```

## Security Notes

This is a public demo repository. Do not commit secrets, production prompts, real CVs, customer data, private datasets, scraping credentials, billing logic, production translation memory, localization vendor keys, private URLs, or internal strategy documents.

This repository is not intended for production self-hosting as-is. `npm audit` currently reports unresolved transitive framework/dev dependency advisories in the Next.js 14 demo stack. Do not deploy publicly without a dependency review and framework upgrade plan. See [docs/DEPENDENCY_AUDIT.md](docs/DEPENDENCY_AUDIT.md).

## Public/Private Boundary

The public repository shows the product flow and UI. In a commercial deployment, private services would provide prompt orchestration, scoring, job integrations, learning-provider connectors, localization workflows, billing, analytics, and compliance controls.

Read more in [docs/PRIVATE_CORE_BOUNDARY.md](docs/PRIVATE_CORE_BOUNDARY.md).

## License / Notice

See [NOTICE](NOTICE).

