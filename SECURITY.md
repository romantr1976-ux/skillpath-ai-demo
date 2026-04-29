# Security Policy

SkillPath AI Public Demo contains demo-only code and mock data. It must not contain production secrets, real user records, private prompt chains, scraping credentials, or commercial business logic.

This repository is a public demo/showcase and is not intended for production self-hosting as-is. `npm audit` currently reports unresolved transitive framework/dev dependency advisories. Do not deploy publicly without dependency review and a tested framework upgrade.

## Rules for Contributors

- Do not commit API keys.
- Use `.env.local` for local environment values.
- Keep `AI_PROVIDER=mock` for public demo usage.
- Do not commit real user data, CVs, resumes, or personal documents.
- Do not commit production AI prompts.
- Do not commit scraping credentials or vendor tokens.
- Do not add payment, billing, or monetization internals.
- Do not commit private translation memory, vendor localization keys, or production localization workflows.

## Reporting Security Issues

For security concerns, use the private maintainer contact channel configured outside this public demo repository.

Do not publish personal email addresses, phone numbers, private URLs, or customer contact details in this repository.
