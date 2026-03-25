"use client";
import Navbar from "./panasonicComponents/Navbar.jsx";
import AirConditioners from "./panasonicHomeSections.jsx/AirConditioners";
import Televisions from "./panasonicHomeSections.jsx/Televisions";
import PanasonicFilter from "./panasonicComponents/PanasonicFilter.jsx";
import { FiFilter } from "react-icons/fi";
import React from "react";
import Loading from "./panasonicComponents/Loading";

const Home = () => {
  const [showFilterMobile, setShowFilterMobile] = React.useState(false);
  const [displaySections, setDisplaySections] = React.useState({
    AC: false,
    TV: false,
    BLENDER: false,
  });
  const [loading, setLoading] = React.useState(true);
  return (
    <div className="text-black">
      <Navbar />
      <div className="h-screen flex items-center justify-center relative py-20 w-full">
        <div className="absolute w-full h-full inset-0">
          <img
            src="panasonic/panasonicBackgroundMobile.png"
            alt="Panasonic Background"
            className="w-full h-full object-cover md:hidden "
          />
          <img
            src="backgroundPanasonic.png"
            alt="Panasonic Background"
            className="w-full h-full object-cover hidden md:block"
          />
        </div>
        <div className="h-full pt-10 md:pt-20 pb-10 px-6 md:px-10 lg:px-20 flex flex-col items-start justify-center gap-8 relative z-10 w-full">
          <div>
            <span className=" text-sm md:text-sm text-blue-700">
              *Callhub's official partner store for panasonic
            </span>
            <div className=" text-3xl  md:text-4xl lg:text-6xl text-left font-semibold sm:font-normal text-black w-4/5 sm:w-3/4 lg:w-1/2">
              Perfecting Your Atmosphere. Mastered Comfort.
            </div>
          </div>
          <div className="grid grid-cols-2 lg:flex flex-wrap gap-4">
            <div className="bg-white/50 backdrop-blur-sm w-40 h-40 md:w-52 md:h-52 xl:w-60 xl:h-60 flex flex-col items-center justify-center gap-2 rounded-lg">
              <span className="sm:text-lg"> Air Conditioners</span>
              <img src="panasonic/panasonicAc.png" />
            </div>
            <div className="bg-white/50 backdrop-blur-sm w-40 h-40 md:w-52 md:h-52 xl:w-60 xl:h-60 flex flex-col items-center justify-center gap-2 rounded-lg">
              <span className="sm:text-lg"> Televisions</span>
              <img src="panasonic/panasonicTv.png" />
            </div>
            <div className="bg-white/50 backdrop-blur-sm w-40 h-40 md:w-52 md:h-52 xl:w-60 xl:h-60 flex flex-col items-center justify-center gap-2 rounded-lg">
              <span className="sm:text-lg"> Home Appliances</span>
              <img src="panasonic/panasonicHomeAppliances.png" />
            </div>
            <div className="bg-white/50 backdrop-blur-sm w-40 h-40 md:w-52 md:h-52 xl:w-60 xl:h-60 flex flex-col items-center justify-center gap-2 rounded-lg">
              <span className="sm:text-lg"> Microwaves</span>
              <img src="panasonic/panasonicAc.png" />
            </div>
          </div>
        </div>
      </div>
      <div
        className="sticky top-0 py-4 px-4 flex justify-between items-center border-y border-gray-300 bg-transparent backdrop-blur-lg md:hidden cursor-pointer "
        onClick={() => {
          window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth",
          });
          setShowFilterMobile(!showFilterMobile);
        }}
      >
        <h2 className="text-lg font-semibold">Filter</h2>
        <span className="text-2xl">
          <FiFilter />
        </span>
      </div>
      {/* Categories sections */}
      {loading && <Loading />}
      <div
        className={`w-full min-h-screen flex flex-col md:flex-row gap-8 px-4 md:px-10 lg:px-12 bg-gray-50 pt-10 md:pt-20 `}
      >
        <PanasonicFilter
          loading={loading}
          setDisplaySections={setDisplaySections}
          displaySections={displaySections}
          showFilterMobile={showFilterMobile}
          setShowFilterMobile={setShowFilterMobile}
          setLoading={setLoading}
        />
        <div className="flex flex-col gap-4 md:gap-10">
          <AirConditioners
            setDisplaySections={setDisplaySections}
            displaySections={displaySections}
            setLoading={setLoading}
            loading={loading}
          />
          <Televisions
            setDisplaySections={setDisplaySections}
            displaySections={displaySections}
            setLoading={setLoading}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
