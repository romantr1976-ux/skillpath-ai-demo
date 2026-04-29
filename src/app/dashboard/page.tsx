"use client";

import { useEffect, useState } from "react";
import { Card, CardTitle } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { useI18n } from "@/components/i18n/I18nProvider";

export default function DashboardPage() {
  const { t } = useI18n();
  const [name, setName] = useState("Demo User");

  useEffect(() => {
    const stored = localStorage.getItem("skillpath.profile");
    if (stored) setName(JSON.parse(stored).name || "Demo User");
  }, []);

  const stats = [
    ["Selected career", "Junior QA Tester"],
    ["Current skill score", "68%"],
    ["Completed roadmap tasks", "7 / 24"],
    ["Applications count", "3"],
    ["Next recommended action", "Write a QA bug report"],
    ["Profile completeness", "82%"],
  ];

  return (
    <main className="mx-auto max-w-7xl px-5 py-10">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-brand-emerald">Demo dashboard</p>
        <h1 className="mt-3 text-4xl font-black text-ink">{t("dashboardTitle")}, {name}</h1>
        <p className="mt-3 text-slate-700">Track learning progress and next actions in the public demo flow.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {stats.map(([label, value]) => (
          <Card key={label}>
            <p className="text-sm font-semibold text-muted">{label}</p>
            <CardTitle className="mt-3">{value}</CardTitle>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <Card>
          <CardTitle>{t("learningProgress")}</CardTitle>
          <div className="mt-5 grid gap-4">
            <div>
              <div className="mb-2 flex justify-between text-sm font-semibold text-muted">
                <span>{t("roadmapCompletion")}</span>
                <span>29%</span>
              </div>
              <Progress value={29} />
            </div>
            <div>
              <div className="mb-2 flex justify-between text-sm font-semibold text-muted">
                <span>{t("applicationReadiness")}</span>
                <span>64%</span>
              </div>
              <Progress value={64} />
            </div>
            <div>
              <div className="mb-2 flex justify-between text-sm font-semibold text-muted">
                <span>{t("profileCompleteness")}</span>
                <span>82%</span>
              </div>
              <Progress value={82} />
            </div>
          </div>
        </Card>
        <Card className="bg-emerald-50">
          <CardTitle>{t("notZero")}</CardTitle>
          <p className="mt-4 leading-7 text-emerald-950">
            The demo dashboard connects previous experience, transferable skills, roadmap work, and application steps
            without exposing production analytics, monetization, or private product strategy.
          </p>
        </Card>
      </div>
    </main>
  );
}
