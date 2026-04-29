"use client";

import Link from "next/link";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { useI18n } from "@/components/i18n/I18nProvider";
import { LinkButton } from "@/components/ui/Button";

export function Header() {
  const { t } = useI18n();
  const nav = [
    [t("navHome"), "/"],
    [t("navOnboarding"), "/onboarding"],
    [t("navAnalysis"), "/analysis"],
    [t("navCareers"), "/careers"],
    [t("navJobs"), "/jobs"],
    [t("navDocuments"), "/documents"],
    [t("navDashboard"), "/dashboard"],
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-blue font-black text-white">SP</span>
          <span>
            <strong className="block text-base text-ink">SkillPath AI</strong>
            <span className="block text-xs font-medium text-muted">{t("demoVersion")}</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-2 lg:flex">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <LinkButton href="/onboarding" className="shrink-0">
            {t("startDemo")}
          </LinkButton>
        </div>
      </div>
    </header>
  );
}
