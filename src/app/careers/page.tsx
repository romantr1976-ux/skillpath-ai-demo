"use client";

import { useEffect, useState } from "react";
import { CareerCard } from "@/components/skillpath/CareerCard";
import { Card } from "@/components/ui/Card";
import { useI18n } from "@/components/i18n/I18nProvider";
import { careerPaths } from "@/lib/mock/careerPaths";
import type { CareerMatchResult } from "@/types/skillpath";

export default function CareersPage() {
  const { t } = useI18n();
  const [matches, setMatches] = useState<CareerMatchResult[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("skillpath.matches");
    if (stored) setMatches(JSON.parse(stored));
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-5 py-10">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-brand-emerald">Mock career matching</p>
        <h1 className="mt-3 text-4xl font-black text-ink">{t("careersTitle")}</h1>
        <p className="mt-3 max-w-3xl text-slate-700">
          {t("salaryDisclaimer")}
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {careerPaths.map((career) => (
          <CareerCard key={career.id} career={career} match={matches.find((match) => match.careerId === career.id)} />
        ))}
      </div>
      <Card className="mt-6 bg-blue-50">
        <p className="text-sm font-semibold text-blue-900">
          Demo only: exact career ranking formulas and production scoring logic are intentionally excluded.
        </p>
      </Card>
    </main>
  );
}
