"use client";

import { Card, CardTitle } from "@/components/ui/Card";
import { useI18n } from "@/components/i18n/I18nProvider";
import type { RoadmapResult } from "@/types/skillpath";

export function RoadmapTimeline({ roadmap }: { roadmap: RoadmapResult }) {
  const { t } = useI18n();

  return (
    <div className="grid gap-4">
      {roadmap.weeklyPlan.map((week) => (
        <Card key={week.week}>
          <div className="grid gap-4 md:grid-cols-[160px_1fr]">
            <div>
              <CardTitle>{week.week}</CardTitle>
              <p className="mt-2 text-sm text-muted">{week.expectedOutcome}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="mb-2 text-sm font-bold text-ink">{t("tasks")}</p>
                <div className="grid gap-2">
                  {week.tasks.map((task) => (
                    <label key={task} className="flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                      <input type="checkbox" className="mt-1 h-4 w-4 rounded border-line" />
                      <span>{task}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-bold text-ink">{t("practiceAssignments")}</p>
                <div className="grid gap-2">
                  {week.practiceAssignments.map((task) => (
                    <label key={task} className="flex items-start gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
                      <input type="checkbox" className="mt-1 h-4 w-4 rounded border-line" />
                      <span>{task}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
