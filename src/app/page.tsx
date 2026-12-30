"use client";

import Link from "next/link";
import ProgrammingPriceChecker from "@/components/ProgrammingPriceChecker";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      {/* Pre-launch Announcement */}
      <div className="bg-neutral-900 border-b border-red-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center">
          <p className="text-red-500 font-bold text-sm md:text-base tracking-wide mb-1">
            {t("comingSoonTitle")}
          </p>
          <p className="text-neutral-300 text-sm max-w-3xl mx-auto leading-relaxed">
            {t("comingSoonText")}
          </p>
        </div>
      </div>

      {/* Hero + Price Checker */}
      <section className="bg-gradient-to-b from-black to-neutral-900 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              {t("heroTitle")}
            </h1>
            <p className="text-lg text-neutral-300 max-w-2xl mx-auto">
              {t("heroDesc")}
            </p>
          </div>

          <ProgrammingPriceChecker />

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Link
              href="/mobile-services"
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-7 py-3.5 rounded-md transition"
            >
              {t("bookMobile")}
            </Link>
            <Link
              href="/shop"
              className="border-2 border-neutral-600 hover:border-white text-white font-semibold px-7 py-3.5 rounded-md transition"
            >
              {t("shopKeys")}
            </Link>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-b bg-white py-7">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-sm">
          {[
            ["🔑", t("keyProgramming"), t("keyProgrammingSub")],
            ["🚗", t("mobileService"), t("mobileServiceSub")],
            ["⚙️", t("ecuModule"), t("ecuModuleSub")],
            ["🔒", t("trustedService"), t("trustedServiceSub")],
          ].map(([icon, title, sub]) => (
            <div key={title} className="flex flex-col items-center gap-1">
              <div className="text-2xl text-red-600">{icon}</div>
              <strong>{title}</strong>
              <span className="text-neutral-500 text-xs">{sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Mobile Services */}
      <section className="bg-neutral-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-3">{t("mobileLocksmithTitle")}</h2>
              <p className="text-neutral-600">{t("mobileLocksmithDesc")}</p>
            </div>
            <div className="space-y-4">
              {[
                ["🔑", t("addProgramKey")],
                ["🚗", t("allKeysLostShort")],
                ["🚪", t("doorOpeningShort")],
                ["⚙️", t("ecuModuleProg")],
              ].map(([icon, text]) => (
                <div key={text} className="flex items-center gap-3">
                  <span className="text-xl">{icon}</span>
                  <span className="font-medium">{text}</span>
                </div>
              ))}
            </div>
            <div>
              <Link
                href="/mobile-services"
                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-md inline-block w-full text-center"
              >
                {t("requestMobileArrow")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
