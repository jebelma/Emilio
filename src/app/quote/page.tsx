"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function Quote() {
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t("quoteThankYou"));
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">{t("quoteTitle")}</h1>
      <p className="text-neutral-600 mb-8">{t("quoteDesc")}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input required placeholder={t("fullName")} className="w-full border rounded-lg px-4 py-3" />
        <div className="grid grid-cols-2 gap-4">
          <input required placeholder={t("phone")} className="border rounded-lg px-4 py-3" />
          <input required type="email" placeholder={t("emailPlaceholder")} className="border rounded-lg px-4 py-3" />
        </div>
        <input required placeholder={t("carMakeModelYear")} className="w-full border rounded-lg px-4 py-3" />
        <select required className="w-full border rounded-lg px-4 py-3">
          <option value="">{t("whatDoYouNeed")}</option>
          <option>{t("completeKey")}</option>
          <option>{t("remoteOnly")}</option>
          <option>{t("transponderChip")}</option>
          <option>{t("keyShell")}</option>
          <option>{t("ecuModuleWork")}</option>
          <option>{t("other")}</option>
        </select>
        <textarea placeholder={t("description")} className="w-full border rounded-lg px-4 py-3 h-28" />
        <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg">
          {t("sendQuoteRequest")}
        </button>
      </form>
    </div>
  );
}
