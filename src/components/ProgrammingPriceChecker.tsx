"use client";

import { useState } from "react";
import Link from "next/link";
import {
  brands,
  getModelsForBrand,
  getYearsForModel,
  getKeyTypesForYear,
  getPrice,
  getImage,
  KeyType,
} from "@/data/programming";
import { useLanguage } from "@/context/LanguageContext";

export default function ProgrammingPriceChecker() {
  const { t, lang } = useLanguage();
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [years, setYears] = useState("");
  const [keyType, setKeyType] = useState<KeyType | "">("");

  const models = brand ? getModelsForBrand(brand) : [];
  const yearOptions = brand && model ? getYearsForModel(brand, model) : [];
  const keyTypes = brand && model && years ? getKeyTypesForYear(brand, model, years) : [];
  const price = brand && model && years && keyType ? getPrice(brand, model, years, keyType as KeyType) : null;
  const image = brand && model && years && keyType ? getImage(brand, model, years, keyType as KeyType) : null;

  const hasSelection = brand && model && years && keyType;

  const keyTypeLabel = (kt: string) => {
    const remote = t("remoteKey");
    const smart = t("smartKey");
    const transponder = t("transponderKey");

    const lower = kt.toLowerCase();

    if (lower === "remote key") return remote;
    if (lower === "smart key") return smart;
    if (lower === "transponder key") return transponder;

    if (lower.startsWith("remote key ")) return `${remote} ${kt.slice(11)}`;
    if (lower.startsWith("smart key ")) return `${smart} ${kt.slice(10)}`;

    return kt
      .replace(/remote key/gi, remote)
      .replace(/smart key/gi, smart)
      .replace(/transponder key/gi, transponder);
  };

  return (
    <div className="bg-neutral-900 text-white rounded-2xl p-6 md:p-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-2">{t("checkPrice")}</h2>
      <p className="text-neutral-300 mb-6">{t("selectDesc")}</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Brand */}
        <div>
          <label className="block text-sm font-medium mb-2">{t("carBrand")}</label>
          <select
            value={brand}
            onChange={(e) => {
              setBrand(e.target.value);
              setModel("");
              setYears("");
              setKeyType("");
            }}
            className="w-full border border-neutral-700 bg-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500"
          >
            <option value="">{t("selectBrand")}</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        {/* Model */}
        <div>
          <label className="block text-sm font-medium mb-2">{t("model")}</label>
          <select
            value={model}
            onChange={(e) => {
              setModel(e.target.value);
              setYears("");
              setKeyType("");
            }}
            disabled={!brand}
            className="w-full border border-neutral-700 bg-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 disabled:opacity-50"
          >
            <option value="">{t("selectModel")}</option>
            {models.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {/* Year */}
        <div>
          <label className="block text-sm font-medium mb-2">{t("year")}</label>
          <select
            value={years}
            onChange={(e) => {
              setYears(e.target.value);
              setKeyType("");
            }}
            disabled={!model}
            className="w-full border border-neutral-700 bg-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 disabled:opacity-50"
          >
            <option value="">{t("selectYear")}</option>
            {yearOptions.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        {/* Key Type */}
        <div>
          <label className="block text-sm font-medium mb-2">{t("keyType")}</label>
          <select
            value={keyType}
            onChange={(e) => setKeyType(e.target.value as KeyType)}
            disabled={!years}
            className="w-full border border-neutral-700 bg-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 disabled:opacity-50"
          >
            <option value="">{t("selectKeyType")}</option>
            {keyTypes.map((kt) => (
              <option key={`${kt}-${lang}`} value={kt}>
                {keyTypeLabel(kt)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Result */}
      <div className="mt-8 text-center">
        {price !== null ? (
          <div className="bg-neutral-800 rounded-xl p-6 inline-block max-w-md">
            {image && (
              <div className="mb-4 flex justify-center">
                <img
                  src={image}
                  alt={`${brand} ${model} ${keyType}`}
                  className="h-40 object-contain"
                />
              </div>
            )}
            <p className="text-neutral-400 text-sm mb-1">{t("programmingPrice")}</p>
            <p className="text-4xl font-bold text-red-500">€{price}</p>
            <p className="text-sm text-neutral-400 mt-2">
              {brand} {model} ({years}) – {keyTypeLabel(keyType)}
            </p>
            <p className="text-xs text-neutral-500 mt-3">{t("priceIncludes")}</p>
          </div>
        ) : hasSelection ? (
          <div className="bg-neutral-800 rounded-xl p-6 inline-block max-w-md">
            <p className="text-yellow-400 font-medium mb-2">{t("priceNotListed")}</p>
            <p className="text-sm text-neutral-300">{t("requestQuoteMsg")}</p>
          </div>
        ) : (
          <p className="text-neutral-400">{t("selectToSee")}</p>
        )}
      </div>

      {/* Action buttons */}
      {hasSelection && (
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/quote"
            className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg text-center transition"
          >
            {t("requestQuote")}
          </Link>
          <Link
            href="/mobile-services"
            className="border-2 border-neutral-600 hover:border-white text-white font-semibold px-6 py-3 rounded-lg text-center transition"
          >
            {t("bookMobile")}
          </Link>
          <Link
            href="/contact"
            className="border-2 border-neutral-600 hover:border-white text-white font-semibold px-6 py-3 rounded-lg text-center transition"
          >
            {t("contactUs")}
          </Link>
        </div>
      )}
    </div>
  );
}
