import React, { useState } from "react";
import { Range, getTrackBackground } from "react-range";

const PanasonicFilter = ({ showFilterMobile, setShowFilterMobile }) => {
  const [category, setCategory] = useState("Air Conditioners");

  // State: Define the bounds of the dual slider
  const MIN = 0;
  const MAX = 5000000;
  // Initialize values as an array [lowerBound, upperBound]
  const [values, setValues] = useState([MIN, MAX]);
  return (
    <div
      className={`w-full text-black  md:w-fit h-fit bg-white/50 backdrop-blur-lg md:bg-white drop-shadow-lg border border-black/10  md:top-24 md:rounded-lg ${showFilterMobile ? "flex" : "hidden"} md:flex flex-col fixed md:sticky top-30 md:top-0 inset-0 items-start gap-8 p-6 `}
    >
      <div className="w-full">
        <h2 className="font-semibold text-lg">Categories</h2>
        <div className="flex flex-col gap-0.5 mt-2">
          <span
            className="flex items-center gap-2 text-gray-700 cursor-pointer"
            onClick={() => setCategory("Air Conditioners")}
          >
            <input
              type="radio"
              name="category"
              checked={category === "Air Conditioners"}
              onChange={() => setCategory("Air Conditioners")}
            />
            <span className="text-nowrap">Air Conditioners</span>
          </span>
          <span
            className="flex items-center gap-2 text-gray-700 cursor-pointer"
            onClick={() => setCategory("Televisions")}
          >
            <input
              type="radio"
              name="category"
              checked={category === "Televisions"}
              onChange={() => setCategory("Televisions")}
            />
            <span>Televisions</span>
          </span>
          <span
            className="flex items-center gap-2 text-gray-700 cursor-pointer"
            onClick={() => setCategory("Home Appliances")}
          >
            <input
              type="radio"
              name="category"
              checked={category === "Home Appliances"}
              onChange={() => setCategory("Home Appliances")}
            />
            <span>Home Appliances</span>
          </span>
          <span
            className="flex items-center gap-2 text-gray-700 cursor-pointer"
            onClick={() => setCategory("Others")}
          >
            <input
              type="radio"
              name="category"
              checked={category === "Others"}
              onChange={() => setCategory("Others")}
            />
            <span>Others</span>
          </span>
        </div>
      </div>

      {/* Price Filter Section (Dual Slider with colored middle) */}
      <div className="w-full pr-4">
        <h2 className="text-lg font-semibold mb-2">Price</h2>
        <div className="flex justify-between w-full mb-1 text-sm font-semibold">
          <span className="">₦{values[0].toLocaleString()}</span>
          <span className="">₦{values[1].toLocaleString()}</span>
        </div>

        <Range
          values={values}
          step={10000} // Jumps of 10k
          min={MIN}
          max={MAX}
          onChange={(values) => setValues(values)}
          renderTrack={({ props, children }) => {
            const { key, ...trackProps } = props; // Extract key
            return (
              <div
                key={key} // Pass key explicitly
                onMouseDown={trackProps.onMouseDown}
                onTouchStart={trackProps.onTouchStart}
                className="w-full md:w-60 h-8 flex items-center justify-center px-2"
                style={trackProps.style}
              >
                <div
                  ref={trackProps.ref}
                  className="h-2 w-full rounded-full"
                  style={{
                    background: getTrackBackground({
                      values: values,
                      colors: ["#e5e7eb", "#1d4ed8", "#e5e7eb"],
                      min: MIN,
                      max: MAX,
                    }),
                  }}
                >
                  {children}
                </div>
              </div>
            );
          }}
          renderThumb={({ props, isDragged }) => {
            const { key, ...thumbProps } = props; // Extract key
            return (
              <div
                key={key} // Pass key explicitly
                {...thumbProps} // Spread the rest
                className="h-5 w-5 rounded-full bg-blue-700 flex justify-center items-center shadow-md focus:outline-none focus:ring-2 focus:ring-blue-700/50"
                style={{
                  ...thumbProps.style,
                }}
              >
                <div className="h-1.5 w-1.5 rounded-full bg-white/50" />
              </div>
            );
          }}
        />
        <div className="flex justify-between w-full mb-1 text-sm text-gray-600">
          <span className=" ">₦0</span>
          <span className=" ">₦5,000,000</span>
        </div>
      </div>
      <div className="w-full">
        <button
          className="w-full bg-black text-white py-2 rounded-lg"
          onClick={() => setShowFilterMobile(false)}
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default PanasonicFilter;
