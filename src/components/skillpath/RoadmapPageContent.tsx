"use client";

import { Badge } from "@/components/ui/Badge";
import { Card, CardTitle } from "@/components/ui/Card";
import { useI18n } from "@/components/i18n/I18nProvider";
import { RoadmapTimeline } from "@/components/skillpath/RoadmapTimeline";
import type { RoadmapResult } from "@/types/skillpath";

export function RoadmapPageContent({ roadmap }: { roadmap: RoadmapResult }) {
  const { t } = useI18n();
  const blocks = [
    [t("days30"), roadmap.days30],
    [t("days60"), roadmap.days60],
    [t("days90"), roadmap.days90],
  ] as const;

  return (
    <main className="mx-auto max-w-7xl px-5 py-10">
      <div className="mb-8">
        <Badge variant="emerald">{t("mockRoadmap")}</Badge>
        <h1 className="mt-3 text-4xl font-black text-ink">{roadmap.title}</h1>
        <p className="mt-3 max-w-3xl text-slate-700">{roadmap.summary}</p>
      </div>

      <div className="mb-6 grid gap-5 md:grid-cols-3">
        {blocks.map(([title, items]) => (
          <Card key={title}>
            <CardTitle>{title}</CardTitle>
            <ul className="mt-4 grid gap-2 text-sm text-slate-700">
              {items.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <div className="mb-4">
        <h2 className="text-2xl font-black text-ink">{t("weeklyPlan")}</h2>
      </div>
      <RoadmapTimeline roadmap={roadmap} />
    </main>
  );
}

