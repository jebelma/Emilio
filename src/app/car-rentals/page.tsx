"use client";

import Link from "next/link";
import { vehicles } from "@/data/vehicles";
import { useLanguage } from "@/context/LanguageContext";

export default function CarRentalsPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-2">{t("carRentalsTitle")}</h1>
      <p className="text-xl text-neutral-500 mb-6">{t("carRentalsSubtitle")}</p>
      <p className="text-neutral-700 max-w-2xl mb-10 leading-relaxed">{t("carRentalsIntro")}</p>

      <div className="grid md:grid-cols-3 gap-6">
        {vehicles.map((v) => (
          <Link
            key={v.id}
            href={`/car-rentals/${v.id}`}
            className="border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow bg-white"
          >
            <div className="bg-neutral-100 h-40 flex items-center justify-center">
              <img src={v.image} alt={`${v.make} ${v.model}`} className="max-h-32 object-contain" />
            </div>
            <div className="p-5">
              <p className="text-sm text-red-600 font-medium">{v.year}</p>
              <h2 className="text-xl font-bold mt-1">{v.make} {v.model}</h2>
              <p className="text-neutral-500 text-sm mt-1">{t(v.category.toLowerCase())}</p>
              <p className="text-neutral-700 text-sm mt-3">{v.description}</p>
              <p className="mt-4 text-sm font-medium">{v.passengers} {t("passengers")}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
