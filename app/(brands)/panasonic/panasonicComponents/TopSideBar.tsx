"use client";
import { state } from "@/app/store";
import React from "react";
import { BiSolidRightArrowAlt } from "react-icons/bi";
import { useSnapshot } from "valtio";

const TopSideBar = () => {
  const snap = useSnapshot(state);
  // Mapping labels to the specific IDs used in your store
  const categories = [
    { label: "Air Conditioners", id: "AC" },
    { label: "Television", id: "TV" },
    { label: "Washing Machines", id: "WashingMachines" },
  ];

  const handleCategoryClick = (id: string) => {
    // 1. Update the global display sections (exclusive selection)
    Object.keys(state.displaySections).forEach((key) => {
      state.displaySections[key] = key === id;
    });

    // 2. Trigger loading for the fetch logic in the sections
    state.loading = true;

    // 3. Close the sidebar
    state.showSideBar = false;

    // 4. Scroll to results
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <div
      className={`fixed top-18.25 p-6 md:p-10 px-4 md:px-8 xl:px-20 md:top-18 backdrop-blur-lg left-0 bg-white/10 w-full h-screen z-50 flex flex-col gap-4 ${snap.showSideBar ? "block" : "hidden"}`}
      onClick={() => (state.showSideBar = false)}
    >
      <h1 className="text-2xl font-bold">Categories</h1>
      <div className="flex flex-col gap-4 pl-2">
        {categories.map((category) => (
          <p
            key={category.id}
            onClick={(e) => {
              e.stopPropagation(); // Prevents the parent div from closing it before logic runs
              handleCategoryClick(category.id);
            }}
            className="flex justify-between max-w-md items-center hover:border-y border-black p-2"
          >
            <span className="font-semibold cursor-pointer">
              {category.label}
            </span>{" "}
            <BiSolidRightArrowAlt />
          </p>
        ))}
      </div>
    </div>
  );
};

export default TopSideBar;
