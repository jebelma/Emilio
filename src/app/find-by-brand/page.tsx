"use client";

import { useState } from "react";

const brands = [
  { name: "Volkswagen", available: true },
  { name: "Audi", available: true },
  { name: "BMW", available: true },
  { name: "Mercedes-Benz", available: true },
  { name: "Toyota", available: true },
  { name: "Volvo", available: true },
  { name: "Škoda", available: true },
  { name: "Seat", available: true },
  { name: "Ford", available: true },
  { name: "Opel", available: true },
  { name: "Peugeot", available: false },
  { name: "Citroën", available: false },
  { name: "Renault", available: false },
  { name: "Nissan", available: false },
  { name: "Honda", available: false },
  { name: "Hyundai", available: false },
  { name: "Kia", available: false },
  { name: "Mazda", available: false },
  { name: "Tesla", available: false },
  { name: "Porsche", available: false },
].sort((a, b) => a.name.localeCompare(b.name));

export default function FindByBrand() {
  const [selected, setSelected] = useState("");

  const selectedBrand = brands.find((b) => b.name === selected);

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">Find Keys by Car Brand</h1>
      <p className="text-neutral-600 mb-8">Select your car brand to see available keys and parts</p>

      <div className="mb-8">
        <label className="block text-sm font-medium mb-2">Car Brand</label>
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="w-full max-w-md border border-neutral-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:border-red-600 bg-white"
        >
          <option value="">Select a brand...</option>
          <optgroup label="Available now">
            {brands
              .filter((b) => b.available)
              .map((b) => (
                <option key={b.name} value={b.name}>
                  {b.name}
                </option>
              ))}
          </optgroup>
          <optgroup label="Coming soon">
            {brands
              .filter((b) => !b.available)
              .map((b) => (
                <option key={b.name} value={b.name}>
                  {b.name} (Coming soon)
                </option>
              ))}
          </optgroup>
        </select>
      </div>

      {selectedBrand && (
        <div className="mt-6 p-6 border rounded-xl bg-neutral-50">
          {selectedBrand.available ? (
            <>
              <h2 className="text-xl font-semibold text-green-700 mb-2">
                {selectedBrand.name} is available
              </h2>
              <p className="text-neutral-600 mb-4">
                You can continue to see matching keys and parts for this brand.
              </p>
              <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg">
                View keys for {selectedBrand.name} →
              </button>
            </>
          ) : (
            <>
              <h2 className="text-xl font-semibold text-neutral-500 mb-2">
                {selectedBrand.name} – Coming soon
              </h2>
              <p className="text-neutral-600">
                We are working on adding support for {selectedBrand.name}. Check back later or contact us for special requests.
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
