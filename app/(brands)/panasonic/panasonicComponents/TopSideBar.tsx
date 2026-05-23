"use client";
import { state } from "@/app/store";
import Link from "next/link";
import React from "react";
import { BiSolidRightArrowAlt } from "react-icons/bi";
import { useSnapshot } from "valtio";

const TopSideBar = () => {
  const snap = useSnapshot(state);
  // Mapping labels to the specific IDs used in your store
  const categories = [
    { label: "Air Conditioners", id: "AC" },
    { label: "Television", id: "TV" },
    { label: "Washing Machines", id: "Washing Machine" },
  ];

  const handleCategoryClick = (id: string) => {
    state.loading = true;
    state.showSideBar = false;
  };

  return (
    <div
      className={`fixed top-18.25 p-6 md:p-10 px-4 md:px-8 xl:px-20 md:top-18 backdrop-blur-lg left-0 bg-white/10 w-full h-screen z-50 flex flex-col gap-4 ${snap.showSideBar ? "block" : "hidden"}`}
      onClick={() => (state.showSideBar = false)}
    >
      <h1 className="text-2xl font-bold">Categories</h1>
      <div className="flex flex-col gap-4 pl-2">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/panasonic/?category=${category.id}`}
            className="flex justify-between max-w-md items-center hover:border-y border-black p-2"
          >
            <span className="font-semibold cursor-pointer">
              {category.label}
            </span>
            <BiSolidRightArrowAlt />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TopSideBar;
