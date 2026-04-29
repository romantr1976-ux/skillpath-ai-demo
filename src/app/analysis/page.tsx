"use client";

import { useEffect, useState } from "react";
import { LinkButton } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useI18n } from "@/components/i18n/I18nProvider";
import type { AnalyzeProfileResult, CareerMatchResult, UserProfileInput } from "@/types/skillpath";

const fallbackProfile: UserProfileInput = {
  name: "Demo User",
  country: "Germany",
  city: "Berlin",
  preferredInterfaceLanguage: "en",
  currentProfession: "driver",
  pastExperience: "Delivery driver with route planning, customer contact, responsibility and time management.",
  education: "Secondary school",
  languages: "German, English",
  languagesSpoken: ["de", "en"],
  otherLanguageNotes: "",
  germanLevel: "B1",
  englishLevel: "B1",
  targetSalary: "35000",
  preferredWorkType: "any",
  physicalWorkAllowed: true,
  itInterest: 6,
  weeklyLearningHours: 8,
  relocationRadius: "25 km",
  cvText: "",
};

function SkillGroup({
  title,
  items,
  intro,
  variant = "blue",
}: {
  title: string;
  items: string[];
  intro?: string;
  variant?: "blue" | "emerald" | "indigo" | "amber";
}) {
  return (
    <Card>
      <CardTitle>{title}</CardTitle>
      {intro && <p className="mt-2 text-sm leading-6 text-slate-600">{intro}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item} variant={variant}>{item}</Badge>
        ))}
      </div>
    </Card>
  );
}

export default function AnalysisPage() {
  const { t } = useI18n();
  const [profile, setProfile] = useState<UserProfileInput>(fallbackProfile);
  const [analysis, setAnalysis] = useState<AnalyzeProfileResult | null>(null);
  const [matches, setMatches] = useState<CareerMatchResult[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("skillpath.profile");
    const nextProfile = stored ? { ...fallbackProfile, ...JSON.parse(stored) } : fallbackProfile;
    setProfile(nextProfile);

    fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nextProfile),
    })
      .then((response) => response.json())
      .then((data) => {
        setAnalysis(data.analysis);
        setMatches(data.matches);
        localStorage.setItem("skillpath.analysis", JSON.stringify(data.analysis));
        localStorage.setItem("skillpath.matches", JSON.stringify(data.matches));
      });
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-5 py-10">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-emerald">{t("mockAiAnalysis")}</p>
          <h1 className="mt-3 text-4xl font-black text-ink">{t("analysisTitle")}</h1>
          <p className="mt-3 text-slate-700">{t("analysisSubtitle")}</p>
        </div>
        <LinkButton href="/careers" variant="emerald">{t("viewMatches")}</LinkButton>
      </div>

      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <Card>
          <CardTitle>{t("userSummary")}</CardTitle>
          <div className="mt-4 grid gap-3 text-sm text-slate-700">
            <p><strong>{t("name")}:</strong> {profile.name}</p>
            <p><strong>{t("location")}:</strong> {profile.city}, {profile.country}</p>
            <p><strong>{t("currentProfession")}:</strong> {profile.currentProfession}</p>
            <p><strong>{t("learningCapacity")}:</strong> {profile.weeklyLearningHours} {t("hoursPerWeek")}</p>
            <p><strong>{t("languagesSpoken")}:</strong> {profile.languages || t("notSpecified")}</p>
          </div>
        </Card>
        <Card>
          <CardTitle>{t("notZero")}</CardTitle>
          <p className="mt-4 text-lg leading-8 text-slate-700">{analysis?.summary ?? t("runningMockAnalysis")}</p>
        </Card>
      </div>

      {analysis && (
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <SkillGroup title={t("hardSkills")} items={analysis.hardSkills} />
          <SkillGroup title={t("softSkills")} items={analysis.softSkills} variant="indigo" />
          <SkillGroup title={t("transferableSkills")} items={analysis.transferableSkills} variant="emerald" />
          <SkillGroup title={t("strengths")} items={analysis.strengths} intro={analysis.strengthsIntro} variant="blue" />
          <SkillGroup title={t("constraints")} items={analysis.constraints} intro={analysis.constraintsIntro} variant="amber" />
          <SkillGroup title={t("recommendedDirections")} items={analysis.recommendedDirections} intro={analysis.recommendedDirectionsIntro} variant="emerald" />
        </div>
      )}

      <Card className="mt-5">
        <CardTitle>{t("topMatches")}</CardTitle>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {matches.slice(0, 3).map((match) => (
            <div key={match.careerId} className="rounded-lg bg-canvas p-4">
              <p className="text-3xl font-black text-brand-blue">{match.matchScore}%</p>
              <p className="mt-2 text-sm font-semibold text-ink">{match.careerId}</p>
              <p className="mt-2 text-sm text-muted">{match.explanation}</p>
            </div>
          ))}
        </div>
      </Card>
    </main>
  );
}
