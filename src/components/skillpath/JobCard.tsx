"use client";

import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { useI18n } from "@/components/i18n/I18nProvider";
import type { JobListing } from "@/types/skillpath";

export function JobCard({ job }: { job: JobListing }) {
  const { t } = useI18n();

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>{job.title}</CardTitle>
          <p className="mt-1 text-sm text-muted">
            {job.company} · {job.location}
          </p>
        </div>
        <div className="grid h-14 w-14 place-items-center rounded-full bg-blue-50 text-sm font-black text-blue-700">
          {job.matchScore}%
        </div>
      </CardHeader>
      <p className="font-semibold text-ink">{job.salaryRange}</p>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">{t("required")}</p>
          <div className="flex flex-wrap gap-2">
            {job.requiredSkills.map((skill) => (
              <Badge key={skill} variant="blue">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">{t("missing")}</p>
          <div className="flex flex-wrap gap-2">
            {job.missingSkills.map((skill) => (
              <Badge key={skill} variant="amber">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
      <LinkButton href="/documents" className="mt-5 w-full" variant="secondary">
        {t("generateBewerbung")}
      </LinkButton>
    </Card>
  );
}
