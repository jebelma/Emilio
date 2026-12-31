"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";

export default function Contact() {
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
        setStatus(t("thankYouMessage"));
        form.reset();
      } else {
        setStatus("Error. Please try again.");
      }
    } catch {
      setStatus("Error. Please try again.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">{t("contactTitle")}</h1>
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <p className="mb-4">
            <strong>{t("emailLabel")}</strong><br />
            <a href="mailto:info@jebelma.fi" className="text-red-600">info@jebelma.fi</a>
          </p>

          <div className="mb-6">
            <p className="font-semibold mb-2">WhatsApp</p>
            <a href="https://wa.me/358466260369" target="_blank" rel="noopener noreferrer" style={{display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#16a34a", color: "white", fontWeight: "600", padding: "10px 20px", borderRadius: "8px", textDecoration: "none"}}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Message us on WhatsApp
            </a>
          </div>

          <p className="mb-4">
            <strong>{t("serviceArea")}</strong><br />
            {t("serviceAreaDesc")}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" required placeholder={t("namePlaceholder")} className="w-full border rounded-lg px-4 py-3" />
          <input name="email" required type="email" placeholder={t("emailPlaceholder")} className="w-full border rounded-lg px-4 py-3" />
          <textarea name="message" required placeholder={t("messagePlaceholder")} className="w-full border rounded-lg px-4 py-3 h-32" />
          <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg">
            {t("sendMessage")}
          </button>
          {status && <p className="text-green-600 text-center">{status}</p>}
        </form>
      </div>
    </div>
  );
}
