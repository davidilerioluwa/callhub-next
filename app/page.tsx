"use client";
import React, { useState } from "react";
import Navbar from "./Navbar";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Partners from "./sections/Partners";
// import HorizontalParallax from './sections/scroll'
// import HorizontalScrollSection from './sections/scroll'
import WhyChooseUs from "./sections/Whychooseus";
import Footer from "./sections/Footer";
import { SamsungProducts } from "./sections/SamsungProducts";
import HisenseProducts from "./sections/HisenseProducts";
import DaikinProducts from "./sections/DaikinProducts";
import HpProducts from "./sections/HpProducts";
import { motion } from "framer-motion";

const App = () => {
  const [hovered, setHovered] = useState(null);
  return (
    <div className="">
      <Navbar />
      <Hero />
      <div className="overflow-x-hidden">
        <Partners />
      </div>
      <div className="overflow-x-hidden">
        <SamsungProducts />
        <HisenseProducts />
      </div>
      <motion.div
        className="flex flex-col gap-10 lg:grid grid-cols-2 lg:min-h-screen  bg-[#b1c5ce] text-[#22282a] p-8 px-6 md:px-8 lg:gap-8 pt-20"
        style={{ gridTemplateColumns: "1fr 1fr" }}
        animate={{
          gridTemplateColumns:
            hovered === "left"
              ? "2fr 1fr"
              : hovered === "right"
                ? "1fr 2fr"
                : "1fr 1fr",
        }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <DaikinProducts setHovered={setHovered} />
        <HpProducts setHovered={setHovered} />
      </motion.div>
      <Services />
      {/* <CEO/> */}
      <WhyChooseUs />
      <Footer />
      {/* <HorizontalScrollSection/> */}
    </div>
  );
};

export default App;
