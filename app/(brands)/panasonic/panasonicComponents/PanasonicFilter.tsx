"use client";
import React, { useEffect } from "react";
import { Range, getTrackBackground } from "react-range";
import { state, BrandCategory, DisplaySectionsState } from "@/app/store";
import { useSnapshot } from "valtio";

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
  categories: BrandCategory[];
  showFilterMobile: boolean;
  setShowFilterMobile: React.Dispatch<React.SetStateAction<boolean>>;
  displaySections: DisplaySectionsState;
  loading: boolean;
}

const PanasonicFilter: React.FC<FilterProps> = ({
  categories,
  showFilterMobile,
  setShowFilterMobile,
  displaySections,
  loading,
}) => {
  const snap = useSnapshot(state);
  const MIN = 0;
  const MAX = 5000000;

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
      <div className="w-full">
        <h2 className="font-semibold text-lg border-b pb-2">Categories</h2>
        <div className="flex flex-col gap-3 mt-4">
          {categories.map((cat) => (
            <label
              key={cat.id}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <input
                type="checkbox"
                className="w-4 h-4 cursor-pointer accent-blue-700"
                checked={displaySections[cat.id] || false}
                onChange={() => state.toggleCategoryMulti(cat.id)}
              />
              <span className="text-sm text-gray-700 group-hover:text-blue-700 transition-colors">
                {cat.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="w-full pr-2">
        <h2 className="text-lg font-semibold mb-2">Price Range</h2>
        <div className="flex justify-between w-full mb-4 text-xs font-bold text-blue-700">
          <span>₦{snap.priceRange[0].toLocaleString()}</span>
          <span>₦{snap.priceRange[1].toLocaleString()}</span>
        </div>

        <Range
          values={[...snap.priceRange]}
          step={10000}
          min={MIN}
          max={MAX}
          onChange={(val: number[]) => state.setPriceRange(val)}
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
                      values: [...snap.priceRange],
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
        className="w-full bg-black text-white py-3 rounded-lg md:hidden mt-auto font-semibold"
        onClick={() => setShowFilterMobile(false)}
      >
        Apply Filters
      </button>
    </div>
  );
};

export default PanasonicFilter;
