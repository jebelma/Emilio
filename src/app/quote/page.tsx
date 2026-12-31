"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";

export default function Quote() {
  const { t } = useLanguage();
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xrpkdrqz", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus(t("quoteThankYou"));
        form.reset();
      } else {
        setStatus("Error. Please try again.");
      }
    } catch {
      setStatus("Error. Please try again.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">{t("quoteTitle")}</h1>
      <p className="text-neutral-600 mb-8">{t("quoteDesc")}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" required placeholder={t("fullName")} className="w-full border rounded-lg px-4 py-3" />
        <div className="grid grid-cols-2 gap-4">
          <input name="phone" required placeholder={t("phone")} className="border rounded-lg px-4 py-3" />
          <input name="email" required type="email" placeholder={t("emailPlaceholder")} className="border rounded-lg px-4 py-3" />
        </div>
        <input name="car" required placeholder={t("carMakeModelYear")} className="w-full border rounded-lg px-4 py-3" />
        <select name="need" required className="w-full border rounded-lg px-4 py-3">
          <option value="">{t("whatDoYouNeed")}</option>
          <option>{t("completeKey")}</option>
          <option>{t("remoteOnly")}</option>
          <option>{t("transponderChip")}</option>
          <option>{t("keyShell")}</option>
          <option>{t("ecuModuleWork")}</option>
          <option>{t("other")}</option>
        </select>
        <textarea name="message" placeholder={t("description")} className="w-full border rounded-lg px-4 py-3 h-28" />
        <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg">
          {t("sendQuoteRequest")}
        </button>
        {status && <p className="text-green-600 text-center">{status}</p>}
      </form>
    </div>
  );
}
