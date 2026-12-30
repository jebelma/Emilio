"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-6">{t("aboutTitle")}</h1>
      <p className="text-neutral-700 mb-6 leading-relaxed">{t("aboutIntro")}</p>

      <h2 className="text-xl font-semibold mt-10 mb-4">{t("whatWeOffer")}</h2>
      <ul className="space-y-3 text-neutral-700">
        <li><strong>{t("aboutKeys")}</strong></li>
        <li><strong>{t("aboutProgramming")}</strong></li>
        <li><strong>{t("aboutECU")}</strong></li>
        <li><strong>{t("aboutModules")}</strong></li>
        <li><strong>{t("aboutMobile")}</strong></li>
        <li>{t("aboutDoor")}</li>
        <li>{t("aboutProducts")}</li>
        <li>{t("aboutSupport")}</li>
      </ul>

      <h2 className="text-xl font-semibold mt-10 mb-4">{t("ourCommitment") || "Our Commitment"}</h2>
      <p className="text-neutral-700 leading-relaxed">{t("aboutPromise")}</p>
    </div>
  );
}
