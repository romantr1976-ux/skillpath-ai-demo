# I18N Public Demo Architecture

SkillPath AI is intended for migrants and refugees in Europe. The public demo therefore includes a multilingual interface layer.

## Supported Demo Locales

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

Optional future locales are registered in config as future candidates:

- Polish
- Romanian
- Italian

## RTL Support

The following locales use basic right-to-left layout support:

- Arabic
- Farsi/Dari
- Pashto

The demo language provider updates `document.documentElement.lang` and `document.documentElement.dir`.

## Public Demo Boundary

This repository uses local dictionaries only:

```text
src/lib/i18n/config.ts
src/lib/i18n/dictionaries.ts
src/components/i18n/I18nProvider.tsx
src/components/i18n/LanguageSwitcher.tsx
```

No production translation API, private translation memory, vendor localization keys, or sensitive localization workflow is included.

Language preference is treated as a UI preference only. It must not be used to infer nationality, ethnicity, refugee status, or any other sensitive identity.

In production, localization would likely move behind a private workflow with human review, translation memory, accessibility QA, and content governance.
