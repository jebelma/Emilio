"use client";

import { useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { vehicles } from "@/data/vehicles";
import { useLanguage } from "@/context/LanguageContext";

function VehicleContent() {
  const params = useParams();
  const { t } = useLanguage();
  const vehicle = vehicles.find((v) => v.id === params.id);

  const [activeImage, setActiveImage] = useState(0);
  const [form, setForm] = useState({
    pickupDate: "",
    returnDate: "",
    pickupLocation: "",
    returnLocation: "",
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const images = vehicle ? (vehicle.images && vehicle.images.length > 0 ? vehicle.images : [vehicle.image]) : [];

  if (!vehicle) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-16 text-center">
        <p className="text-neutral-500">{t("vehicleNotFound")}</p>
        <Link href="/car-rentals" className="text-red-600 hover:underline mt-4 inline-block">{t("backToRentals")}</Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append("vehicle", `${vehicle?.year} ${vehicle?.make} ${vehicle?.model}`);
    data.append("pickupDate", form.pickupDate);
    data.append("returnDate", form.returnDate);
    data.append("pickupLocation", form.pickupLocation);
    data.append("returnLocation", form.returnLocation);
    data.append("name", form.name);
    data.append("phone", form.phone);
    data.append("email", form.email);
    data.append("message", form.message);

    try {
      const response = await fetch("https://formspree.io/f/xrpkdrqz", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        alert(t("bookingSent"));
        setForm({
          pickupDate: "",
          returnDate: "",
          pickupLocation: "",
          returnLocation: "",
          name: "",
          phone: "",
          email: "",
          message: "",
        });
      } else {
        alert("Error. Please try again.");
      }
    } catch {
      alert("Error. Please try again.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Link href="/car-rentals" className="text-sm text-neutral-500 hover:text-black mb-6 inline-block">
        ← {t("backToRentals")}
      </Link>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 520px", gap: "32px", alignItems: "start" }}>
        {/* LEFT COLUMN - Image + Vehicle Info */}
        <div>
          {/* Main Image */}
          <div style={{ background: "#f5f5f5", borderRadius: "16px", overflow: "hidden", aspectRatio: "16/9", maxHeight: "340px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
            <img
              src={images[activeImage]}
              alt={`${vehicle.make} ${vehicle.model}`}
              style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
            />
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2 mb-8">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`border-2 rounded-lg overflow-hidden ${i === activeImage ? "border-red-600" : "border-transparent"}`}
                >
                  <img src={img} alt="" className="w-16 h-16 object-contain bg-neutral-100" />
                </button>
              ))}
            </div>
          )}

          {/* Vehicle Information */}
          <div>
            <h1 className="text-3xl font-bold mb-1">{vehicle.year} {vehicle.make} {vehicle.model}</h1>
            <p className="text-neutral-500 mb-4">{t(vehicle.category.toLowerCase())}</p>
            <p className="text-red-600 font-bold leading-relaxed mb-6">{vehicle.description}</p>

            <div className="grid grid-cols-2 gap-4 text-sm border-t pt-6">
              <div><span className="text-neutral-500">{t("passengers")}:</span> <span className="font-medium">{vehicle.passengers}</span></div>
              <div><span className="text-neutral-500">{t("transmission")}:</span> <span className="font-medium">{vehicle.transmission}</span></div>
              <div><span className="text-neutral-500">{t("fuel")}:</span> <span className="font-medium">{vehicle.fuel}</span></div>
              <div><span className="text-neutral-500">{t("includedMileage")}:</span> <span className="font-medium">{vehicle.includedMileage}</span></div>
              <div><span className="text-neutral-500">{t("deposit")}:</span> <span className="font-medium">{vehicle.deposit || "—"}</span></div>
              <div><span className="text-neutral-500">{t("status")}:</span> <span className="font-medium">{vehicle.available ? t("available") : t("notAvailable")}</span></div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - Price + Booking Form */}
        <div>
          <div className="bg-neutral-50 border rounded-2xl p-6 h-full">
            <div className="mb-6">
              <p className="text-3xl font-bold">{vehicle.dailyPrice || "—"}€ <span className="text-lg font-normal text-neutral-500">/ {t("day")}</span></p>
              <p className="text-neutral-500 mt-1">{vehicle.weeklyPrice || "—"}€ / {t("week")}</p>
            </div>

            <h2 className="text-xl font-bold mb-4">{t("bookingEnquiry")}</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-neutral-500">{t("pickupDate")}</label>
                  <input type="date" required value={form.pickupDate} onChange={(e) => setForm({ ...form, pickupDate: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1" />
                </div>
                <div>
                  <label className="text-sm text-neutral-500">{t("returnDate")}</label>
                  <input type="date" required value={form.returnDate} onChange={(e) => setForm({ ...form, returnDate: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1" />
                </div>
              </div>
              <div>
                <label className="text-sm text-neutral-500">{t("pickupLocation")}</label>
                <select required value={form.pickupLocation} onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1">
                  <option value="">Select...</option>
                  <option value="Helsinki">Helsinki</option>
                  <option value="Vantaa">Vantaa</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-neutral-500">{t("returnLocation")}</label>
                <select required value={form.returnLocation} onChange={(e) => setForm({ ...form, returnLocation: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1">
                  <option value="">Select...</option>
                  <option value="Helsinki">Helsinki</option>
                  <option value="Vantaa">Vantaa</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-neutral-500">{t("name")}</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1" />
              </div>
              <div>
                <label className="text-sm text-neutral-500">{t("phone")}</label>
                <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1" />
              </div>
              <div>
                <label className="text-sm text-neutral-500">{t("email")}</label>
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1" />
              </div>
              <div>
                <label className="text-sm text-neutral-500">{t("message")}</label>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={3} className="w-full border rounded-lg px-3 py-2 mt-1" />
              </div>
              <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg">
                {t("sendBookingRequest")}
              </button>
              <p className="text-xs text-neutral-500 text-center">{t("bookingNote")}</p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VehiclePage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-16">Loading...</div>}>
      <VehicleContent />
    </Suspense>
  );
}
