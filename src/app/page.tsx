"use client";

import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { useI18n } from "@/components/i18n/I18nProvider";
import { demoSkills } from "@/lib/mock/skills";

export default function LandingPage() {
  const { t } = useI18n();
  const steps = [
    t("pastExperience"),
    t("transferableSkills"),
    t("careerMatch"),
    t("skillGap"),
    t("learningRoadmap"),
    t("jobApplication"),
  ];

  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div>
            <Badge variant="emerald">{t("demoVersion")}</Badge>
            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-tight text-ink md:text-7xl">{t("heroTitle")}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">{t("heroSubtext")}</p>
            <p className="mt-4 text-xl font-bold text-brand-emerald">{t("notZero")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/onboarding">{t("startDemoAnalysis")}</LinkButton>
              <LinkButton href="/careers" variant="secondary">
                {t("exploreCareers")}
              </LinkButton>
            </div>
          </div>
          <Card className="shadow-soft">
            <div className="grid gap-3">
              {steps.map((step, index) => (
                <div key={step} className="grid grid-cols-[44px_1fr] items-center gap-3 rounded-lg border border-line bg-canvas p-4">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-blue font-black text-white">
                    {index + 1}
                  </span>
                  <span className="font-bold text-ink">{step}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-14 md:grid-cols-3">
        <Card>
          <CardTitle>{t("problem")}</CardTitle>
          <p className="mt-3 text-sm leading-6 text-slate-700">{t("problemText")}</p>
        </Card>
        <Card>
          <CardTitle>{t("solution")}</CardTitle>
          <p className="mt-3 text-sm leading-6 text-slate-700">{t("solutionText")}</p>
        </Card>
        <Card>
          <CardTitle>{t("publicScope")}</CardTitle>
          <p className="mt-3 text-sm leading-6 text-slate-700">{t("publicScopeText")}</p>
        </Card>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14">
          <div className="max-w-2xl">
            <Badge variant="indigo">{t("howItWorks")}</Badge>
            <h2 className="mt-4 text-3xl font-black text-ink md:text-4xl">{t("sixSteps")}</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <Card key={step}>
                <CardTitle>{step}</CardTitle>
                <p className="mt-3 text-sm leading-6 text-slate-700">{t("demoStateText")}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Badge variant="blue">{t("transferableExamples")}</Badge>
            <h2 className="mt-4 text-3xl font-black text-ink">{t("notZero")}</h2>
            <p className="mt-4 leading-7 text-slate-700">{t("examplesText")}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {Object.entries(demoSkills).map(([group, skills]) => (
              <Card key={group}>
                <CardTitle className="capitalize">{group}</CardTitle>
                <div className="mt-4 flex flex-wrap gap-2">
                  {skills.slice(0, 6).map((skill) => (
                    <Badge key={skill} variant="emerald">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-navy text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold text-blue-200">{t("readyDemo")}</p>
            <h2 className="mt-2 text-3xl font-black">{t("sampleAnalysis")}</h2>
          </div>
          <LinkButton href="/onboarding" variant="emerald">
            {t("startDemoAnalysis")}
          </LinkButton>
        </div>
      </section>
    </main>
  );
}

