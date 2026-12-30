"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function MobileServices() {
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t("thankYou"));
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">{t("mobileTitle")}</h1>
      <p className="text-neutral-600 mb-10">{t("mobileDesc")}</p>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-xl font-semibold mb-6">{t("ourMobileServices")}</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-red-600 font-semibold">{t("addKey")}</h3>
              <p className="text-neutral-600 text-sm">{t("addKeyDesc")}</p>
            </div>
            <div>
              <h3 className="text-red-600 font-semibold">{t("allKeysLost")}</h3>
              <p className="text-neutral-600 text-sm">{t("allKeysLostDesc")}</p>
            </div>
            <div>
              <h3 className="text-red-600 font-semibold">{t("doorOpening")}</h3>
              <p className="text-neutral-600 text-sm">{t("doorOpeningDesc")}</p>
            </div>
            <div>
              <h3 className="text-red-600 font-semibold">{t("moduleProg")}</h3>
              <p className="text-neutral-600 text-sm">{t("moduleProgDesc")}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-neutral-50 p-6 rounded-xl space-y-4">
          <h2 className="text-xl font-semibold">{t("requestMobile")}</h2>
          <input required placeholder={t("fullName")} className="w-full border rounded-lg px-4 py-3" />
          <input required placeholder={t("phone")} className="w-full border rounded-lg px-4 py-3" />
          <select required className="w-full border rounded-lg px-4 py-3">
            <option value="">{t("serviceNeeded")}</option>
            <option>{t("addKey")}</option>
            <option>{t("allKeysLost")}</option>
            <option>{t("doorOpening")}</option>
            <option>{t("moduleProg")}</option>
            <option>{t("other")}</option>
          </select>
          <input required placeholder={t("carMakeModel")} className="w-full border rounded-lg px-4 py-3" />
          <input required placeholder={t("location")} className="w-full border rounded-lg px-4 py-3" />
          <textarea placeholder={t("additionalDetails")} className="w-full border rounded-lg px-4 py-3 h-24" />
          <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg">
            {t("sendRequest")}
          </button>
        </form>
      </div>
    </div>
  );
}
