"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";

export default function Shop() {
  const { t } = useLanguage();
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [years, setYears] = useState("");

  const brands = Array.from(new Set(products.map((p) => p.brand))).sort();
  const models = brand
    ? Array.from(new Set(products.filter((p) => p.brand === brand).map((p) => p.model).filter(Boolean) as string[])).sort()
    : [];
  const yearOptions = brand && model
    ? Array.from(new Set(products.filter((p) => p.brand === brand && p.model === model).map((p) => p.years).filter(Boolean) as string[])).sort()
    : [];

  const filtered = products.filter((p) => {
    if (brand && p.brand !== brand) return false;
    if (model && p.model !== model) return false;
    if (years && p.years !== years) return false;
    return true;
  });

  const categoryLabel = (cat: string) => {
    if (cat === "Remote Key") return t("remoteKey");
    if (cat === "Key Shell") return t("keyShell");
    if (cat === "Transponder Key") return t("transponderKey");
    if (cat === "Key Blade") return t("keyBlade");
    return cat;
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">{t("shopTitle")}</h1>
      <p className="text-neutral-600 mb-8">{t("shopDescNew")}</p>

      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {/* Brand */}
        <div>
          <label className="block text-sm font-medium mb-2">{t("carBrand")}</label>
          <select
            value={brand}
            onChange={(e) => {
              setBrand(e.target.value);
              setModel("");
              setYears("");
            }}
            className="w-full border border-neutral-300 rounded-lg px-4 py-3 bg-white"
          >
            <option value="">{t("selectBrand")}</option>
            {brands.map((b, index) => (
              <option key={`${b}-${index}`} value={b}>{b}</option>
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
            }}
            disabled={!brand}
            className="w-full border border-neutral-300 rounded-lg px-4 py-3 bg-white disabled:bg-neutral-100"
          >
            <option value="">{t("selectModel")}</option>
            {models.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        {/* Year */}
        <div>
          <label className="block text-sm font-medium mb-2">{t("year")}</label>
          <select
            value={years}
            onChange={(e) => setYears(e.target.value)}
            disabled={!model}
            className="w-full border border-neutral-300 rounded-lg px-4 py-3 bg-white disabled:bg-neutral-100"
          >
            <option value="">{t("selectYear")}</option>
            {yearOptions.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      {!brand || !model || !years ? (
        <p className="text-center text-neutral-500 py-12 text-lg">{t("selectAllToSee")}</p>
      ) : filtered.length === 0 ? (
        <p className="text-center text-neutral-500 py-12">{t("noProducts")}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <Link key={product.id} href={`/shop/${product.id}`} className="border rounded-xl overflow-hidden hover:shadow-lg transition bg-white block">
              <div className="bg-neutral-100 h-48 flex items-center justify-center overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-4"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/products/key-placeholder.jpg";
                  }}
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                <p className="text-sm text-neutral-500 mb-2">{categoryLabel(product.category)}</p>
                <p className="text-sm text-neutral-600 line-clamp-2 mb-4">{product.description}</p>
                <div className="space-y-1">
                  <p className="text-lg font-bold">{product.price.toFixed(0)}€ VAT 0%</p>
                  <p className="text-sm text-neutral-500">{(product.price * 1.255).toFixed(2).replace('.', ',')}€ incl. VAT</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}