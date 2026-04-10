import React from "react";

const DiscountCard = () => {
  return (
    <div className="bg-zinc-900 rounded-xl p-6 text-white mb-20 md:mb-0">
      <p className="text-sm font-light opacity-80">Got a discount code?</p>
      <div className="mt-2 flex gap-2">
        <input
          type="text"
          placeholder="Enter code"
          className="bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-sm flex-1 outline-none min-w-0"
        />
        <button className="bg-white text-black px-4 py-2 rounded-md text-sm font-bold active:scale-95 transition-transform">
          Apply
        </button>
      </div>
    </div>
  );
};

export default DiscountCard;
