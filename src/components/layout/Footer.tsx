"use client";

import { useI18n } from "@/components/i18n/I18nProvider";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-3 px-5 py-8 text-sm text-muted md:grid-cols-[1fr_auto]">
        <p>{t("footerScope")}</p>
        <p className="font-semibold text-ink">{t("notZero")}</p>
      </div>
    </footer>
  );
}

