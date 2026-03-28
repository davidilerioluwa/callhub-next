"use client";
import React, { useState } from "react";
import Navbar from "./panasonicComponents/Navbar.jsx";
import AirConditioners from "./panasonicHomeSections.jsx/AirConditioners";
import Televisions from "./panasonicHomeSections.jsx/Televisions";
import PanasonicFilter from "./panasonicComponents/PanasonicFilter";
import Loading from "./panasonicComponents/Loading";
import { FiFilter } from "react-icons/fi";
import WashingMachines from "./panasonicHomeSections.jsx/WashingMachines";
import TopSideBar from "./panasonicComponents/TopSideBar";
import { useSnapshot } from "valtio";
import { state } from "@/app/store";

// --- TYPES ---
export interface PanasonicCategory {
  id: string;
  label: string;
  component: React.ComponentType<any> | null;
  img: string;
}

// This defines our state as an object where keys are strings and values are booleans
export type DisplaySectionsState = Record<string, boolean>;

// --- CONSTANTS ---
const PANASONIC_CATEGORIES: PanasonicCategory[] = [
  {
    id: "AC",
    label: "Air Conditioners",
    component: AirConditioners,
    img: "panasonic/panasonicAc.png",
  },
  {
    id: "TV",
    label: "Televisions",
    component: Televisions,
    img: "panasonic/panasonicTv.png",
  },
  {
    id: "WashingMachines",
    label: "Washing Machines",
    component: WashingMachines,
    img: "panasonic/panasonicHomeAppliances.png",
  },
  {
    id: "HomeAppliances",
    label: "Home Appliances",
    component: null,
    img: "panasonic/panasonicAc.png",
  },
];

const Home: React.FC = () => {
  const [showFilterMobile, setShowFilterMobile] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const snap = useSnapshot(state);
  // Initialize state dynamically based on the category IDs
  const [displaySections, setDisplaySections] = useState<DisplaySectionsState>(
    PANASONIC_CATEGORIES.reduce(
      (acc, cat) => ({ ...acc, [cat.id]: false }),
      {},
    ),
  );

  const isFiltering = Object.values(displaySections).some(Boolean);

  const toggleCategory = (id: string): void => {
    setLoading(true);
    setDisplaySections(() => {
      const newState: DisplaySectionsState = {};
      PANASONIC_CATEGORIES.forEach((cat) => {
        newState[cat.id] = cat.id === id;
      });
      return newState;
    });
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <div className="text-black">
      {/* <Navbar /> */}
      {snap.showSideBar && <TopSideBar />}
      {/* Hero Section */}
      <div className="h-screen flex items-center justify-center relative py-20 w-full">
        <div className="absolute w-full h-full inset-0">
          <img
            src="panasonic/panasonicBackgroundMobile.png"
            alt="Panasonic Mobile"
            className="w-full h-full object-cover md:hidden"
          />
          <img
            src="backgroundPanasonic.png"
            alt="Panasonic Desktop"
            className="w-full h-full object-cover hidden md:block"
          />
        </div>

        <div className="h-full pt-10 md:pt-20 pb-10 px-6 md:px-10 lg:px-20 flex flex-col items-start justify-center gap-8 relative z-10 w-full">
          <div>
            <span className="text-sm text-blue-700 font-medium">
              *Callhub's official partner store for Panasonic
            </span>
            <div className="text-3xl md:text-4xl lg:text-6xl text-left font-semibold text-black w-4/5 lg:w-1/2 leading-tight">
              Perfecting Your Atmosphere. Mastered Comfort.
            </div>
          </div>

          <div className="grid grid-cols-2 lg:flex flex-wrap gap-4">
            {PANASONIC_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                onClick={() => toggleCategory(cat.id)}
                className="bg-white/50 backdrop-blur-sm w-40 h-40 md:w-52 md:h-52 xl:w-60 xl:h-60 flex flex-col items-center justify-center gap-2 rounded-lg cursor-pointer hover:bg-white/70 transition-all border border-transparent hover:border-blue-500"
              >
                <span className="sm:text-lg font-medium text-center px-2">
                  {cat.label}
                </span>
                <img
                  src={cat.img}
                  alt={cat.label}
                  className="h-20 object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Filter Toggle */}
      <div
        className="sticky top-0 py-4 px-4 flex justify-between items-center border-y border-gray-300 bg-white/80 backdrop-blur-lg md:hidden z-30 cursor-pointer"
        onClick={() => {
          window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
          setShowFilterMobile(!showFilterMobile);
        }}
      >
        <h2 className="text-lg font-semibold">Filter</h2>
        <span className="text-2xl">
          <FiFilter />
        </span>
      </div>

      {loading && <Loading />}

      <div className="w-full min-h-screen flex flex-col md:flex-row gap-8 px-4 md:px-10 lg:px-12 bg-gray-50 pt-10 md:pt-20">
        <PanasonicFilter
          categories={PANASONIC_CATEGORIES}
          displaySections={displaySections}
          setDisplaySections={setDisplaySections}
          showFilterMobile={showFilterMobile}
          setShowFilterMobile={setShowFilterMobile}
          setLoading={setLoading}
          loading={loading}
        />

        <div className="flex flex-col gap-10 flex-1">
          {PANASONIC_CATEGORIES.map((cat) => {
            const Section = cat.component;
            if ((displaySections[cat.id] || !isFiltering) && Section) {
              return (
                <Section
                  key={cat.id}
                  displaySections={displaySections}
                  setLoading={setLoading}
                  loading={loading}
                />
              );
            }
            return null;
          })}
        </div>
      </div>
    </div>
  );
};

export default Home;
