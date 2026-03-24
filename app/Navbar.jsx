"use client";
import { useRouter } from "next/navigation";
import React from "react";

const Navbar = () => {
  const navigate = useRouter;
  return (
    <div className="fixed top-0 left-0 w-screen border-b border-[#66E8FA]/10 z-30">
      <div className="flex justify-between items-center py-3 px-4 md:px-8 text-white bg-[#22282a]">
        <div className=" font-bold text-2xl flex items-center gap-4">
          <div className="h-10 w-10 bg-[#66E8FA] rounded-lg"></div>
          <span>callhub</span>
        </div>
        <div className="hidden md:flex gap-6 text-cyan-100">
          <div className="flex gap-2 items-center">
            <span onClick={() => navigate("/panasonic")}>PRODUCTS</span>{" "}
            <span className="text-2xl text-[#66E8FA]">+</span>
          </div>
          <div className="flex gap-2 items-center">
            <span>CHOOSE US</span>
          </div>
          {/* <div className='flex gap-2 items-center'><span>RESOURCES</span> <span className='text-2xl text-[#66E8FA]'>+</span></div> */}
          <div className="flex gap-2 items-center">
            <span>SERVICES</span>{" "}
          </div>
        </div>
        <div className="flex gap-4">
          {/* <button className='text-cyan-100 px-4 py-2.5 rounded-xl border border-cyan-100/20'>GET IN TOUCH</button> */}
          <button className="bg-[#66E8FA] text-[#1B2123] px-4 py-2.5 rounded-xl font-semibold">
            GET IN TOUCH
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
