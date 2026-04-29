"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle } from "@/components/ui/Card";
import { useI18n } from "@/components/i18n/I18nProvider";
import { localeLabels, locales, type Locale } from "@/lib/i18n/config";

const fields = [
  ["name", "name", "text"],
  ["country", "country", "text"],
  ["city", "city", "text"],
  ["currentProfession", "currentProfession", "text"],
  ["education", "education", "text"],
  ["germanLevel", "germanLevel", "text"],
  ["englishLevel", "englishLevel", "text"],
  ["otherLanguageNotes", "otherLanguageNotes", "text"],
  ["targetSalary", "targetSalary", "text"],
  ["relocationRadius", "relocationRadius", "text"],
] as const;

export default function OnboardingPage() {
  const router = useRouter();
  const { locale, setLocale, t } = useI18n();
  const [country, setCountry] = useState("Germany");

  const languageHint = country.toLowerCase().includes("ukraine")
    ? t("ukraineLanguageHint")
    : country.toLowerCase().includes("germany") || country.toLowerCase().includes("deutschland")
      ? t("germanyLanguageHint")
      : "";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const profile = {
      name: String(formData.get("name") || "Demo User"),
      country: String(formData.get("country") || "Germany"),
      city: String(formData.get("city") || "Berlin"),
      preferredInterfaceLanguage: String(formData.get("preferredInterfaceLanguage") || locale),
      currentProfession: String(formData.get("currentProfession") || "driver"),
      pastExperience: String(formData.get("pastExperience") || ""),
      education: String(formData.get("education") || ""),
      languages: formData.getAll("languagesSpoken").join(", "),
      languagesSpoken: formData.getAll("languagesSpoken").map(String),
      otherLanguageNotes: String(formData.get("otherLanguageNotes") || ""),
      germanLevel: String(formData.get("germanLevel") || "A2"),
      englishLevel: String(formData.get("englishLevel") || "B1"),
      targetSalary: String(formData.get("targetSalary") || ""),
      preferredWorkType: String(formData.get("preferredWorkType") || "any"),
      physicalWorkAllowed: formData.get("physicalWorkAllowed") === "on",
      itInterest: Number(formData.get("itInterest") || 6),
      weeklyLearningHours: Number(formData.get("weeklyLearningHours") || 8),
      relocationRadius: String(formData.get("relocationRadius") || "25 km"),
      cvText: String(formData.get("cvText") || ""),
    };

    localStorage.setItem("skillpath.profile", JSON.stringify(profile));
    router.push("/analysis");
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-brand-emerald">Demo onboarding</p>
        <h1 className="mt-3 text-4xl font-black text-ink">{t("onboardingTitle")}</h1>
        <p className="mt-3 max-w-2xl text-slate-700">{t("notZero")} {t("onboardingSubtitle")}</p>
      </div>
      <Card>
        <CardTitle>{t("careerProfile")}</CardTitle>
        <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
          <div className="grid gap-4 md:grid-cols-2">
            {fields.map(([name, label, type]) => (
              <label key={name} className="grid gap-2 text-sm font-semibold text-ink">
                {t(label)}
                <input
                  name={name}
                  type={type}
                  onChange={name === "country" ? (event) => setCountry(event.target.value) : undefined}
                  defaultValue={name === "country" ? "Germany" : undefined}
                  className="min-h-11 rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-brand-blue"
                />
              </label>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-ink">
              {t("preferredInterfaceLanguage")}
              <select
                name="preferredInterfaceLanguage"
                value={locale}
                onChange={(event) => setLocale(event.target.value as Locale)}
                className="min-h-11 rounded-lg border border-line bg-white px-3"
              >
                {locales.map((item) => (
                  <option key={item} value={item}>
                    {localeLabels[item]}
                  </option>
                ))}
              </select>
            </label>
            <div className="rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm text-blue-950">
              <p className="font-semibold">{languageHint || t("languagePreferenceNote")}</p>
              <p className="mt-2 text-blue-900">{t("interfaceAccessibilityNote")}</p>
            </div>
          </div>
          <fieldset className="grid gap-3 rounded-lg border border-line p-4">
            <legend className="px-1 text-sm font-semibold text-ink">{t("languagesSpoken")}</legend>
            <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
              {locales.map((item) => (
                <label key={item} className="flex items-center gap-2 text-sm text-slate-700">
                  <input name="languagesSpoken" type="checkbox" value={item} className="h-4 w-4 rounded border-line" />
                  {localeLabels[item]}
                </label>
              ))}
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input name="languagesSpoken" type="checkbox" value="other" className="h-4 w-4 rounded border-line" />
                {t("otherLanguage")}
              </label>
            </div>
          </fieldset>
          <label className="grid gap-2 text-sm font-semibold text-ink">
            {t("pastExperience")}
            <textarea name="pastExperience" rows={4} className="rounded-lg border border-line bg-white p-3 text-sm outline-none focus:border-brand-blue" />
          </label>
          <div className="grid gap-4 md:grid-cols-3">
            <label className="grid gap-2 text-sm font-semibold text-ink">
              {t("preferredWorkType")}
              <select name="preferredWorkType" className="min-h-11 rounded-lg border border-line bg-white px-3">
                <option value="any">Any</option>
                <option value="remote">Remote</option>
                <option value="hybrid">Hybrid</option>
                <option value="onsite">Onsite</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold text-ink">
              {t("itInterest")}
              <input name="itInterest" type="number" min="0" max="10" defaultValue="6" className="min-h-11 rounded-lg border border-line bg-white px-3" />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-ink">
              {t("weeklyLearningHours")}
              <input name="weeklyLearningHours" type="number" min="1" max="60" defaultValue="8" className="min-h-11 rounded-lg border border-line bg-white px-3" />
            </label>
          </div>
          <label className="flex items-center gap-3 text-sm font-semibold text-ink">
            <input name="physicalWorkAllowed" type="checkbox" defaultChecked className="h-4 w-4 rounded border-line" />
            {t("physicalWorkAllowed")}
          </label>
          <label className="grid gap-2 text-sm font-semibold text-ink">
            {t("cvText")}
            <textarea name="cvText" rows={7} className="rounded-lg border border-line bg-white p-3 text-sm outline-none focus:border-brand-blue" />
          </label>
          <Button type="submit" className="w-full md:w-auto">{t("runAnalysis")}</Button>
        </form>
      </Card>
    </main>
  );
}
