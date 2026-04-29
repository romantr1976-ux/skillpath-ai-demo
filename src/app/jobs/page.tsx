"use client";

import { JobCard } from "@/components/skillpath/JobCard";
import { Card } from "@/components/ui/Card";
import { useI18n } from "@/components/i18n/I18nProvider";
import { demoJobs } from "@/lib/mock/jobs";

export default function JobsPage() {
  const { t } = useI18n();

  return (
    <main className="mx-auto max-w-7xl px-5 py-10">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-brand-emerald">Mock job listings</p>
        <h1 className="mt-3 text-4xl font-black text-ink">{t("jobsTitle")}</h1>
        <p className="mt-3 max-w-3xl text-slate-700">{t("jobsDisclaimer")}</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {demoJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
      <Card className="mt-6 bg-amber-50">
        <p className="text-sm font-semibold text-amber-900">
          No live LinkedIn, scraping, ATS, or job API integration is included.
        </p>
      </Card>
    </main>
  );
}

