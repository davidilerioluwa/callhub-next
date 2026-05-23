"use client";
import React, { useEffect, useState } from "react";
import { Range, getTrackBackground } from "react-range";
import { BrandCategory, DisplaySectionsState } from "@/app/store";
import { brandCategories } from "@/app/brandCategories";
import { useRouter, useSearchParams } from "next/navigation";
import { iProduct } from "@/app/lib/models/Product";

interface TrackPropsWithKey {
  key: React.Key;
  style: React.CSSProperties;
  ref: React.RefObject<any>;
  onMouseDown: React.MouseEventHandler;
  onTouchStart: React.TouchEventHandler;
}

interface ThumbPropsWithKey {
  key: React.Key;
  style: React.CSSProperties;
  tabIndex?: number;
  "aria-valuemax"?: number;
  "aria-valuemin"?: number;
  "aria-valuenow"?: number;
  draggable?: boolean;
  role?: string;
  onKeyDown: React.KeyboardEventHandler;
  onKeyUp: React.KeyboardEventHandler;
}

interface FilterProps {
  // Passed via props if needed elsewhere
  showFilterMobile: boolean;
  setShowFilterMobile: React.Dispatch<React.SetStateAction<boolean>>;
  displaySections: DisplaySectionsState;
  loading: boolean;

  // Optional callback props if you need to pass this state up to a parent component:
}

const PanasonicFilter: React.FC<FilterProps> = ({
  showFilterMobile,
  setShowFilterMobile,
  displaySections,
  loading,
}) => {
  const searchParams = useSearchParams();
  const MIN = 0;
  const MAX = 5000000;

  // Clean Local States
  const [min, setMin] = useState(MIN);
  const [max, setMax] = useState(MAX);
  const [categories, setCategories] = useState<string[]>([]);
  const router = useRouter();
  useEffect(() => {
    const urlCategories = searchParams.getAll("category");
    const urlMin = searchParams.get("minPrice");
    const urlMax = searchParams.get("maxPrice");

    setCategories(urlCategories);
    setMin(urlMin ? Number(urlMin) : MIN);
    setMax(urlMax ? Number(urlMax) : MAX);
  }, [searchParams]);

  const applyFilter = () => {
    const params = new URLSearchParams();
    if (min !== MIN || max !== MAX || categories.length > 0) {
      if (min !== MIN || max !== MAX) {
        params.append("minPrice", min.toString());
        params.append("maxPrice", max.toString());
      }
      if (categories.length > 0) {
        categories.forEach((cat) => {
          params.append("category", cat);
        });
      }
    }
    console.log(params.toString());
    router.push(`/panasonic/?${params.toString()}`);
  };

  // Toggle Category Array Function
  const handleCategoryToggle = (categoryName: string) => {
    setCategories((prevCategories) => {
      const isChecked = prevCategories.includes(categoryName);

      const updatedCategories = isChecked
        ? prevCategories.filter((cat) => cat !== categoryName) // Remove if checked
        : [...prevCategories, categoryName]; // Add if unchecked

      return updatedCategories;
    });
  };

  // Handler for Price Changes
  const handlePriceChange = (values: number[]) => {
    setMin(values[0]);
    setMax(values[1]);
  };

  useEffect(() => {
    setShowFilterMobile(false);
  }, [displaySections, setShowFilterMobile]);

  return (
    <div
      className={`
        w-full text-black md:w-64 h-fit bg-white/95 md:bg-white drop-shadow-lg border border-black/10 
        md:rounded-lg ${showFilterMobile ? "fixed inset-0 z-50 flex" : "hidden"} 
        md:flex flex-col md:sticky md:top-24 items-start gap-8 p-6 
        ${loading ? "!hidden" : ""}
      `}
    >
      {/* Categories Filter */}
      <div className="w-full">
        <h2 className="font-semibold text-lg border-b pb-2">Categories</h2>
        <div className="flex flex-col gap-3 mt-4">
          {brandCategories.panasonic.map((cat) => (
            <label
              key={cat.category}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <input
                type="checkbox"
                className="w-4 h-4 cursor-pointer accent-blue-700"
                // Controlled directly by our local array state
                checked={categories.includes(cat.category)}
                onChange={() => handleCategoryToggle(cat.category)}
              />
              <span className="text-sm text-gray-700 group-hover:text-blue-700 transition-colors">
                {cat.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Slider Filter */}
      <div className="w-full pr-2">
        <h2 className="text-lg font-semibold mb-2">Price Range</h2>
        <div className="flex justify-between w-full mb-4 text-xs font-bold text-blue-700">
          <span>₦{min.toLocaleString()}</span>
          <span>₦{max.toLocaleString()}</span>
        </div>

        <Range
          values={[min, max]}
          step={10000}
          min={MIN}
          max={MAX}
          onChange={handlePriceChange}
          renderTrack={({ props, children }) => {
            const { key, ...trackProps } = props as TrackPropsWithKey;
            return (
              <div
                key={key}
                onMouseDown={trackProps.onMouseDown}
                onTouchStart={trackProps.onTouchStart}
                className="w-full h-8 flex items-center"
                style={trackProps.style}
              >
                <div
                  ref={trackProps.ref}
                  className="h-2 w-full rounded-full"
                  style={{
                    background: getTrackBackground({
                      values: [min, max],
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
          renderThumb={({ props }) => {
            const { key, ...thumbProps } = props as ThumbPropsWithKey;
            return (
              <div
                key={key}
                {...thumbProps}
                className="h-5 w-5 rounded-full bg-blue-700 flex justify-center items-center shadow-md focus:outline-none"
                style={thumbProps.style}
              >
                <div className="h-1.5 w-1.5 rounded-full bg-white/80" />
              </div>
            );
          }}
        />
      </div>

      <button
        type="button"
        className="w-full bg-black text-white py-3 rounded-lg mt-auto font-semibold"
        onClick={() => {
          setShowFilterMobile(false);
          applyFilter();
        }}
      >
        Apply Filters
      </button>
    </div>
  );
};

export default PanasonicFilter;
