import { useEffect, useState } from "react";
import { Range, getTrackBackground } from "react-range";

const PanasonicFilter = ({
  showFilterMobile,
  setShowFilterMobile,
  setDisplaySections,
  displaySections,
  setLoading,
  loading,
}) => {
  const [category, setCategory] = useState("Air Conditioners");

  // State: Define the bounds of the dual slider
  const MIN = 0;
  const MAX = 5000000;
  // Initialize values as an array [lowerBound, upperBound]
  const [values, setValues] = useState([MIN, MAX]);
  useEffect(() => {
    setShowFilterMobile(false);
  }, [displaySections]);
  return (
    <div
      className={`
  w-full text-black md:w-fit h-fit bg-white/50 backdrop-blur-lg 
  md:bg-white drop-shadow-lg border border-black/10 md:top-24 
  md:rounded-lg ${showFilterMobile ? "flex z-20" : "hidden"} 
  md:flex flex-col fixed md:sticky top-14 md:top-0 inset-0 
  items-start gap-8 p-6 
  ${loading ? "!hidden" : ""}
`}
    >
      <div className="w-full">
        <h2 className="font-semibold text-lg">Categories</h2>
        <div className="flex flex-col gap-0.5 mt-2">
          <span
            className="flex items-center gap-2 text-gray-700 cursor-pointer"
            onClick={() => {
              setLoading(true);
              window.scrollTo(0, window.innerHeight);
              setDisplaySections((prev) => ({
                ...prev,
                AC: !displaySections.AC,
              }));
            }}
          >
            <input
              type="checkbox"
              name="category"
              className="w-4 h-4 cursor-pointer"
              checked={displaySections.AC}
              onChange={() => {
                window.scrollTo(0, window.innerHeight);
                setDisplaySections((prev) => ({
                  ...displaySections,
                  AC: !displaySections.AC,
                }));
              }}
            />
            <span className="text-nowrap">Air Conditioners</span>
          </span>
          <span
            className="flex items-center gap-2 text-gray-700 cursor-pointer"
            onClick={() => {
              setLoading(true);
              setDisplaySections((prev) => ({
                ...prev,
                TV: !displaySections.TV,
              }));
              window.scrollTo({
                top: window.innerHeight,
                behavior: "smooth",
              });
            }}
          >
            <input
              type="checkbox"
              name="category"
              className="w-4 h-4 cursor-pointer"
              checked={displaySections.TV}
              onChange={() => {
                setLoading(true);
                setDisplaySections((prev) => ({
                  ...prev,
                  TV: !displaySections.TV,
                }));
                window.scrollTo({
                  top: window.innerHeight,
                  behavior: "smooth",
                });
              }}
            />
            <span>Televisions</span>
          </span>
          <span
            className="flex items-center gap-2 text-gray-700 cursor-pointer"
            onClick={() => {
              setDisplaySections((prev) => ({
                ...prev,
                BLENDER: !displaySections.BLENDER,
              }));
              window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
            }}
          >
            <input
              type="checkbox"
              name="category"
              className="w-4 h-4 cursor-pointer"
              checked={displaySections.BLENDER}
              onChange={() => {
                setDisplaySections((prev) => ({
                  ...prev,
                  BLENDER: !displaySections.BLENDER,
                }));
                window.scrollTo({
                  top: window.innerHeight,
                  behavior: "smooth",
                });
              }}
            />
            <span>Blenders</span>
          </span>
          {/* <span
            className="flex items-center gap-2 text-gray-700 cursor-pointer"
            onClick={() => {
              setCategory("Others");
              window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
            }}
          >
            <input
              type="radio"
              name="category"
              checked={category === "Others"}
              onChange={() => {
                setCategory("Others");
                window.scrollTo({
                  top: window.innerHeight,
                  behavior: "smooth",
                });
              }}
            />
            <span>Others</span>
          </span> */}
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
          className="w-full bg-black text-white py-2 rounded-lg md:hidden"
          onClick={() => {
            setShowFilterMobile(false);
            window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default PanasonicFilter;
