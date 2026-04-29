"use client";

import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { useI18n } from "@/components/i18n/I18nProvider";
import { formatSalary } from "@/lib/utils";
import type { CareerMatchResult, CareerPath } from "@/types/skillpath";

type CareerCardProps = {
  career: CareerPath;
  match?: CareerMatchResult;
};

export function CareerCard({ career, match }: CareerCardProps) {
  const { t } = useI18n();
  const score = match?.matchScore ?? 68;

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <div>
          <CardTitle>{career.title}</CardTitle>
          <p className="mt-1 text-sm text-muted">{career.category}</p>
        </div>
        <div className="grid h-14 w-14 place-items-center rounded-full border-4 border-emerald-100 bg-emerald-50 text-sm font-black text-emerald-700">
          {score}%
        </div>
      </CardHeader>
      <p className="text-sm leading-6 text-slate-700">{career.description}</p>
      <div className="mt-4 grid gap-3 text-sm">
        <div>
          <div className="mb-1 flex justify-between text-xs font-semibold text-muted">
            <span>{t("demoMatch")}</span>
            <span>{score}%</span>
          </div>
          <Progress value={score} />
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="indigo">{career.difficulty}</Badge>
          <Badge variant="emerald">{career.demandLevel} demand</Badge>
          <Badge variant="slate">{career.transitionTime}</Badge>
        </div>
        <p className="font-semibold text-ink">{formatSalary(career.salaryMin, career.salaryMax)}</p>
        <p className="text-sm text-muted">{match?.explanation ?? "Demo match uses sample-only public scoring."}</p>
      </div>
      <div className="mt-4 grid gap-2">
        <p className="text-xs font-bold uppercase tracking-wide text-muted">{t("strengths")}</p>
        <div className="flex flex-wrap gap-2">
          {(match?.strengths ?? career.requiredSkills.slice(0, 2)).map((skill) => (
            <Badge key={skill} variant="blue">
              {skill}
            </Badge>
          ))}
        </div>
      </div>
      <div className="mt-4 grid gap-2">
        <p className="text-xs font-bold uppercase tracking-wide text-muted">{t("missingSkills")}</p>
        <div className="flex flex-wrap gap-2">
          {(match?.missingSkills ?? career.requiredSkills.slice(2, 5)).map((skill) => (
            <Badge key={skill} variant="amber">
              {skill}
            </Badge>
          ))}
        </div>
      </div>
      <LinkButton href={`/roadmap/${career.id}`} className="mt-5 w-full" variant="emerald">
        {t("buildRoadmap")}
      </LinkButton>
    </Card>
  );
}
