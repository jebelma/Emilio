"use client";

import { useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { products } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";

function ProductContent() {
  const params = useParams();
  const { t } = useLanguage();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(0);

  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-16 text-center">
        <p className="text-neutral-500">Product not found</p>
        <Link href="/shop" className="text-red-600 hover:underline mt-4 inline-block">Back to shop</Link>
      </div>
    );
  }

  const variants = product.buttonOptions || [];
  const currentVariant = variants[selectedVariant];
  const displayImage = currentVariant?.image || product.image;
  const images = product.images && product.images.length > 0 ? product.images : [displayImage];
  const displayPrice = currentVariant?.price ?? product.price;

  const categoryLabel = (cat: string) => {
    if (cat === "Remote Key") return t("remoteKey");
    if (cat === "Key Shell") return t("keyShell");
    if (cat === "Transponder Key") return t("transponderKey");
    if (cat === "Key Blade") return t("keyBlade");
    return cat;
  };

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("jebelma-cart") || "[]");
    cart.push({
      id: product.id + (currentVariant ? `-${currentVariant.label}` : ""),
      name: product.name + (currentVariant ? ` (${currentVariant.label})` : ""),
      price: displayPrice,
      image: displayImage,
      quantity,
    });
    localStorage.setItem("jebelma-cart", JSON.stringify(cart));
    alert(t("addedToCart"));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Link href="/shop" className="text-sm text-neutral-500 hover:text-black mb-6 inline-block">
        ← {t("backToShop")}
      </Link>

      <div style={{ display: "flex", gap: "40px", alignItems: "flex-start", flexWrap: "wrap" }}>
        {/* Images */}
        <div style={{ width: "280px", flexShrink: 0 }}>
          <div style={{ background: "#f5f5f5", borderRadius: "12px", height: "220px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img
              src={currentVariant ? currentVariant.image : images[activeImage]}
              alt={product.name}
              style={{ maxHeight: "200px", maxWidth: "100%", objectFit: "contain" }}
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/products/key-placeholder.jpg";
              }}
            />
          </div>
          {images.length > 1 && (
            <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  style={{ border: i === activeImage ? "2px solid #dc2626" : "2px solid transparent", borderRadius: "8px", overflow: "hidden" }}
                >
                  <img src={img} alt="" style={{ width: "56px", height: "56px", objectFit: "contain", background: "#f5f5f5" }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div style={{ flex: 1, minWidth: "280px" }}>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-neutral-500 mb-6">
            {categoryLabel(product.category)} • {product.brand} {product.model} ({product.years})
          </p>

          <p className="text-neutral-700 mb-6 leading-relaxed">{product.description}</p>

          {/* Button type variants */}
          {variants.length > 0 && (
            <div className="mb-6">
              <p className="font-medium mb-2">{t("buttonType")}</p>
              <div className="flex gap-2">
                {variants.map((v, i) => (
                  <button
                    key={i}
                    onClick={() => { setSelectedVariant(i); setActiveImage(0); }}
                    className={`px-4 py-2 rounded-lg border ${i === selectedVariant ? "bg-red-600 text-white border-red-600" : "border-neutral-300 hover:border-black"}`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mb-8">
            <p className="text-3xl font-bold">{displayPrice.toFixed(0)}€ VAT 0%</p>
            <p className="text-neutral-500 mt-1">{(displayPrice * 1.255).toFixed(2).replace(".", ",")}€ incl. VAT</p>
          </div>

          {/* Specs grid */}
          {(product.frequency || product.keyProfile || product.transponder || product.oemPartNumber || product.fccId || product.battery || product.buttons) && (
            <div className="flex flex-wrap gap-3 mb-8 text-sm">
              {product.frequency && (
                <div className="bg-black text-white rounded-lg px-4 py-2 min-w-[120px]">
                  <p className="text-neutral-400 text-xs">{t("frequency")}</p>
                  <p className="font-medium">{product.frequency}</p>
                </div>
              )}
              {product.keyProfile && (
                <div className="bg-black text-white rounded-lg px-4 py-2 min-w-[120px]">
                  <p className="text-neutral-400 text-xs">{t("keyProfile")}</p>
                  <p className="font-medium">{product.keyProfile}</p>
                </div>
              )}
              {product.transponder && (
                <div className="bg-black text-white rounded-lg px-4 py-2 min-w-[120px]">
                  <p className="text-neutral-400 text-xs">{t("transponder")}</p>
                  <p className="font-medium">{product.transponder}</p>
                </div>
              )}
              {product.oemPartNumber && (
                <div className="bg-black text-white rounded-lg px-4 py-2 min-w-[120px]">
                  <p className="text-neutral-400 text-xs">{t("oemPartNumber")}</p>
                  <p className="font-medium">{product.oemPartNumber}</p>
                </div>
              )}
              {product.fccId && (
                <div className="bg-black text-white rounded-lg px-4 py-2 min-w-[120px]">
                  <p className="text-neutral-400 text-xs">{t("fccId")}</p>
                  <p className="font-medium">{product.fccId}</p>
                </div>
              )}
              {product.battery && (
                <div className="bg-black text-white rounded-lg px-4 py-2 min-w-[120px]">
                  <p className="text-neutral-400 text-xs">{t("battery")}</p>
                  <p className="font-medium">{product.battery}</p>
                </div>
              )}
              {product.buttons && (
                <div className="bg-black text-white rounded-lg px-4 py-2 min-w-[120px]">
                  <p className="text-neutral-400 text-xs">{t("buttons")}</p>
                  <p className="font-medium">{product.buttons}</p>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center gap-4 mb-8">
            <span className="font-medium">{t("quantity")}</span>
            <div className="flex items-center border rounded-lg">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 text-xl">−</button>
              <span className="px-5 py-2 min-w-[3rem] text-center">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 text-xl">+</button>
            </div>
          </div>

          <button
            onClick={addToCart}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3.5 rounded-lg text-lg"
          >
            {t("addToCart")}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-16">Loading...</div>}>
      <ProductContent />
    </Suspense>
  );
}