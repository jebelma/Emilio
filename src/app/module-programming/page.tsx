"use client";

import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

export default function ModuleProgramming() {
  const { t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-4">{t("moduleTitle")}</h1>
      <p className="text-neutral-600 mb-10">{t("moduleDesc")}</p>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-neutral-50 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-3">{t("backToStock")}</h2>
          <p className="text-neutral-600 text-sm">{t("backToStockDesc")}</p>
        </div>
        <div className="bg-neutral-50 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-3">{t("ecuCloning")}</h2>
          <p className="text-neutral-600 text-sm">{t("ecuCloningDesc")}</p>
        </div>
        <div className="bg-neutral-50 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-3">{t("tcuProgramming")}</h2>
          <p className="text-neutral-600 text-sm">{t("tcuProgrammingDesc")}</p>
        </div>
        <div className="bg-neutral-50 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-3">{t("moduleCloning")}</h2>
          <p className="text-neutral-600 text-sm">{t("moduleCloningDesc")}</p>
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/quote"
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 rounded-lg inline-block"
        >
          {t("requestQuote")}
        </Link>
      </div>
    </div>
  );
}
