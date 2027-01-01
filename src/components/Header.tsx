"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  const nav = [
    { href: "/", label: t("home") },
    { href: "/shop", label: t("shop") },
    { href: "/mobile-services", label: t("mobileServices") },
    { href: "/module-programming", label: t("moduleProgramming") },
    { href: "/car-rentals", label: t("carRentals") },
    { href: "/quote", label: t("requestQuote") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <header className="bg-black text-white sticky top-0 z-50 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Jebelma
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`hover:text-white transition-colors ${
                pathname === item.href ? "text-white relative" : "text-neutral-300"
              }`}
            >
              {item.label}
              {pathname === item.href && (
                <span className="absolute -bottom-5 left-0 right-0 h-0.5 bg-red-600" />
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop language + cart */}
        <div className="hidden lg:flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1 text-neutral-400">
            <button onClick={() => setLang("en")} className={lang === "en" ? "text-white font-medium" : "hover:text-white"}>EN</button>
            <span>|</span>
            <button onClick={() => setLang("fi")} className={lang === "fi" ? "text-white font-medium" : "hover:text-white"}>FI</button>
            <span>|</span>
            <button onClick={() => setLang("sv")} className={lang === "sv" ? "text-white font-medium" : "hover:text-white"}>SV</button>
          </div>
          <button className="relative">
            🛒
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
        </div>

        {/* Mobile: language box + menu box */}
        <div className="flex lg:hidden items-center gap-2">
          <div className="flex items-center border border-white rounded-lg overflow-hidden text-sm">
            <button
              onClick={() => setLang("en")}
              className={`px-2.5 py-1.5 ${lang === "en" ? "bg-white text-black font-medium" : "text-white"}`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("fi")}
              className={`px-2.5 py-1.5 border-l border-white ${lang === "fi" ? "bg-white text-black font-medium" : "text-white"}`}
            >
              FI
            </button>
            <button
              onClick={() => setLang("sv")}
              className={`px-2.5 py-1.5 border-l border-white ${lang === "sv" ? "bg-white text-black font-medium" : "text-white"}`}
            >
              SV
            </button>
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="w-9 h-9 border border-white rounded-lg flex items-center justify-center text-lg"
          >
            ☰
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden bg-neutral-900 border-t border-neutral-800">
          <div className="px-6 py-4 flex flex-col gap-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`text-sm font-medium ${pathname === item.href ? "text-white" : "text-neutral-300"}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
