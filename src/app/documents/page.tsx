"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { DocumentPreview } from "@/components/skillpath/DocumentPreview";
import { useI18n } from "@/components/i18n/I18nProvider";
import { localeLabels } from "@/lib/i18n/config";
import type { DocumentGenerationResult, UserProfileInput } from "@/types/skillpath";

const fallbackProfile: UserProfileInput = {
  name: "Demo User",
  country: "Germany",
  city: "Berlin",
  preferredInterfaceLanguage: "en",
  currentProfession: "driver",
  pastExperience: "Delivery driver with customer contact and time management.",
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

export default function DocumentsPage() {
  const { t } = useI18n();
  const [documents, setDocuments] = useState<DocumentGenerationResult | null>(null);
  const [documentLanguage, setDocumentLanguage] = useState("de");
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    const stored = localStorage.getItem("skillpath.profile");
    const profile = stored ? { ...fallbackProfile, ...JSON.parse(stored) } : fallbackProfile;
    const response = await fetch("/api/documents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile, careerId: "junior-qa-tester", documentLanguage }),
    });
    const data = await response.json();
    setDocuments(data);
    localStorage.setItem("skillpath.documents", JSON.stringify(data));
    setLoading(false);
  }

  useEffect(() => {
    const stored = localStorage.getItem("skillpath.documents");
    if (stored) setDocuments(JSON.parse(stored));
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-5 py-10">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-emerald">Mock document generation</p>
          <h1 className="mt-3 text-4xl font-black text-ink">{t("documentsTitle")}</h1>
          <p className="mt-3 max-w-3xl text-slate-700">
            {t("documentsDisclaimer")}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-[220px_auto] sm:items-end">
          <label className="grid gap-2 text-sm font-semibold text-ink">
            {t("documentLanguage")}
            <select
              value={documentLanguage}
              onChange={(event) => setDocumentLanguage(event.target.value)}
              className="min-h-11 rounded-lg border border-line bg-white px-3"
            >
              {(["en", "de", "uk", "ru"] as const).map((item) => (
                <option key={item} value={item}>
                  {localeLabels[item]}
                </option>
              ))}
            </select>
          </label>
          <Button onClick={generate} disabled={loading}>
            {loading ? t("generating") : t("generateDocuments")}
          </Button>
        </div>
      </div>

      {!documents && (
        <Card>
          <CardTitle>{t("readyToGenerate")}</CardTitle>
          <p className="mt-3 text-slate-700">{t("readyToGenerateText")}</p>
        </Card>
      )}

      {documents && (
        <div className="grid gap-5 lg:grid-cols-2">
          <DocumentPreview title={t("cvSummary")} content={documents.cvSummary} />
          <DocumentPreview title={t("bewerbung")} content={documents.bewerbung} />
          <DocumentPreview title={t("linkedInXingSummary")} content={documents.xingSummary} />
          <DocumentPreview title={t("interviewQuestions")} content={documents.interviewQuestions} />
        </div>
      )}
    </main>
  );
}
