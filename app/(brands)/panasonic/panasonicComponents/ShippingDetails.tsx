"use client";
import React, { useState } from "react";
import { X, MapPin, Phone, User, Truck, ChevronRight } from "lucide-react";

// Example location data - move this to a separate config file later
const LOCATIONS = [
  { id: "lagos-island", label: "Lagos Island", price: 5000 },
  { id: "lagos-mainland", label: "Lagos Mainland", price: 3500 },
  { id: "abuja", label: "Abuja", price: 12000 },
  { id: "port-harcourt", label: "Port Harcourt", price: 15000 },
  { id: "kano", label: "Kano", price: 18000 },
];

const ShippingDetails = ({
  setShowShippingDetails,
}: {
  setShowShippingDetails: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [selectedLocation, setSelectedLocation] = useState("");

  const handleLocationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const loc = LOCATIONS.find((l) => l.id === e.target.value);
    setSelectedLocation(e.target.value);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-gray-100 overflow-hidden relative">
        {/* Header */}
        <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-white">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Delivery Details
            </h2>
            <p className="text-sm text-gray-500">
              Where should we send your order?
            </p>
          </div>
          <button
            onClick={() => setShowShippingDetails(false)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-900 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Contact Section */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 mb-1">
              <User size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">
                Contact Info
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-3  border border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:outline-none transition-all"
              />
              <div className="relative">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:outline-none transition-all"
                />
              </div>
              <div className="relative col-span-2">
                <input
                  type="tel"
                  placeholder="Email Address"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Location Selection */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 mb-1">
              <MapPin size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">
                Delivery Address
              </span>
            </div>

            <div className="space-y-4">
              <select
                value={selectedLocation}
                onChange={handleLocationChange}
                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black appearance-none cursor-pointer"
              >
                <option value="">Select State/Region</option>
                {LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.label} — ₦{loc.price.toLocaleString()}
                  </option>
                ))}
              </select>

              <textarea
                placeholder="Detailed Street Address (House No, Street Name, etc.)"
                rows={3}
                className="w-full p-3  border border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:outline-none transition-all"
              />
            </div>
          </div>
        </div>

        {/* Footer / Confirm */}
        <div className="p-6 bg-gray-50/50 border-t border-gray-100 mt-2">
          <button className="w-full bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all active:scale-[0.98]">
            Confirm Delivery Details
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShippingDetails;
