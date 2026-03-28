import { state } from "@/app/store";
import React from "react";
import { BiRightArrow, BiSolidRightArrowAlt } from "react-icons/bi";

const TopSideBar = () => {
  const categories = [
    "Air Conditioners",
    "Television",
    "Washing Machines",
    "Blenders",
    "Irons",
    "Microwaves",
  ];
  return (
    <div
      className="fixed top-18.25 p-6 md:p-10 px-4 md:px-8 xl:px-20 md:top-18 backdrop-blur-lg left-0 bg-white/10 w-full h-screen z-50 flex flex-col gap-4"
      onClick={() => (state.showSideBar = false)}
    >
      <h1 className="text-2xl font-bold">Categories</h1>
      <div className="flex flex-col gap-4 pl-2">
        {categories.map((category) => (
          <p
            key={category}
            className="flex justify-between max-w-md items-center hover:border-y border-black p-2"
          >
            <span className="font-semibold cursor-pointer">{category}</span>{" "}
            <BiSolidRightArrowAlt />
          </p>
        ))}
      </div>
    </div>
  );
};

export default TopSideBar;
