import React from "react";
import { FaArrowRight } from "react-icons/fa";

// import "@fontsource/space-mono"; // Defaults to weight 400

const Hero = () => {
  return (
    <div className="h-screen relative overflow-x-hidden overflow-y-hidden  bg-[radial-gradient(ellipse_at_50%_99%,#22282a_0%,#2C3335_0%,#22282a)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,#4f5b5f_0%,#22282a_40%,#22282a_100%)] w-full h-full scale-x-[2.5]">
        {/* This inner div creates the stretched background */}
      </div>
      <div className="flex justify-center w-screen items-center relative z-20 h-screen">
        <div className="flex flex-col px-20 md:w-150 lg:w200 xl:w-250 text-center items-center gap-10">
          {/* <p className='text-gray-600 text-sm'>[RECOGNIZED AS THE BEST MVNE GLOBALLY]</p> */}
          <h1 className="text-3xl lg:5xl xl:text-7xl text-white font-bold">
            Simplify Support, Boost Sales, and Elevate Customer Experience
          </h1>
          <div className="flex gap-3">
            <div className="bg-[#1B2123] text-white  rounded-xl flex items-center gap-2 p-[4px]">
              <span className="px-3">SERVICES</span>
              <span className="text-[#66E8FA] py-4 px-4 rounded-lg bg-[#2C3335]">
                <FaArrowRight />
              </span>
            </div>
            <div className="bg-[#66E8FA] text-white  rounded-xl flex items-center gap-2 p-[4px]">
              <span className="px-3 text-[#1B2123]">PRODUCTS</span>
              <span className="text-[#66E8FA] py-4 px-4 rounded-lg bg-[#1B2123]">
                <FaArrowRight />
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="h-80 bg-[#22282a] rounded-t-[100%] translate-y-[200px] overflow-x-hidden translate-x-[-2vw] absolute bottom-0 w-[104vw]"></div>
    </div>
  );
};

export default Hero;
