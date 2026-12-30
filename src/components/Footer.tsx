"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-black text-neutral-400 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <Link href="/" className="text-white text-xl font-bold block mb-4">
            Jebelma
          </Link>
          <p className="text-sm max-w-xs">{t("footerDesc")}</p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">{t("shopFooter")}</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/shop" className="hover:text-white">{t("transponderKeys")}</Link></li>
            <li><Link href="/shop" className="hover:text-white">{t("remoteKeys")}</Link></li>
            <li><Link href="/shop" className="hover:text-white">{t("keyBlanks")}</Link></li>
            <li><Link href="/shop" className="hover:text-white">{t("batteries")}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">{t("services")}</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/mobile-services" className="hover:text-white">{t("mobileLocksmith")}</Link></li>
            <li><Link href="/quote" className="hover:text-white">{t("requestQuote")}</Link></li>
            <li><Link href="/about" className="hover:text-white">{t("aboutUs")}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">{t("help")}</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/contact" className="hover:text-white">{t("contact")}</Link></li>
            <li><Link href="#" className="hover:text-white">{t("shippingReturns")}</Link></li>
            <li><Link href="#" className="hover:text-white">{t("faq")}</Link></li>
            <li><Link href="#" className="hover:text-white">{t("privacyPolicy")}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-2 text-sm">
          <span>© 2026 Jebelma. {t("allRights")}</span>
          <span className="text-neutral-500 text-xs">{t("websiteUpdated")}</span>
        </div>
      </div>
    </footer>
  );
}
