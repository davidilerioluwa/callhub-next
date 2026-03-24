"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const Services = () => {
  const cardOneRef = useRef();
  const cardTwoRef = useRef();
  const cardThreeRef = useRef();
  const [factorOne, setFactorOne] = useState(1);
  const [factorTwo, setFactorTwo] = useState(1);
  console.log(factorOne);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const cardOneBottom =
            cardOneRef.current.getBoundingClientRect().bottom;
          const offsetCardTwo = cardTwoRef.current.getBoundingClientRect().top;
          const newFactorOne =
            ((offsetCardTwo - 160) / (cardOneBottom - 160)) * 0.5;
          if (newFactorOne > 0) {
            setFactorOne(newFactorOne);
          }

          const cardTwoBottom =
            cardTwoRef.current.getBoundingClientRect().bottom;
          const offsetCardThree =
            cardThreeRef.current.getBoundingClientRect().top;
          const newFactorTwo =
            ((offsetCardThree - 128) / (cardTwoBottom - 128)) * 0.5;
          if (newFactorTwo > 0) {
            setFactorTwo(newFactorTwo);
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scaleOne = factorOne < 0.5 ? factorOne / 4 + 0.875 : 1;
  const scaleTwo = factorTwo < 0.5 ? factorTwo / 4 + 0.875 : 1;
  const opacityOne = factorTwo < 0.5 ? factorTwo * 2 - 0.6 : 1;

  return (
    <div className="relative w-full text-[#b1c5ce] bg-[#22282a] py-20">
      <div className="flex flex-col justify-center items-center z-10">
        <div className="px-10 lg:w-1/2 flex flex-col gap-2 lg:gap-6">
          <span className="text-xl sm:text-2xl md:text-3xl lg:text-5xl xl:text-6xl font-bold text-white text-center">
            The full Customer Service Package, All in One...
          </span>
          <p className="text-sm md:text-md text-center">
            At Call Hub Nigeria, we offer customer service, sales consultation,
            and market research, all tailored to help individuals and businesses
            make confident decisions and enjoy better product experiences every
            time.
          </p>
        </div>

        <div className="w-full flex flex-col gap-40 justify-center items-center mt-12 px-6">
          {/* Card 1 */}
          <motion.div
            ref={cardOneRef}
            className="bg-[#394247] lg:h-[500px] rounded-2xl flex flex-col lg:flex-row flex-col-reverse lg:flex-row-reverse justify-between sticky top-28 p-1 drop-shadow-lg"
            animate={{ scale: scaleOne, opacity: opacityOne }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            // style={{opacity:`${c}`}}
          >
            <div className="w-80 p-4 lg:p-8 lg:pr-16 flex flex-col gap-0.5">
              <p className="font-bold text-xl text-white  mb-2">
                Inbound/Outbound Call Center
              </p>
              <p className=" text-cyan-100">
                We offer customer support, telemarketing and lead generation.
              </p>
            </div>
            <img
              src="callGuy.jpg"
              className="w-[full] sm:w-[500px] md:w-[600px] lg:w-[650px] xl:w-[700px] rounded-2xl"
            />
          </motion.div>

          {/* Card 2 */}
          <motion.div
            ref={cardTwoRef}
            className="bg-[#394247] lg:h-[500px] rounded-2xl flex flex-col lg:flex-row flex-col-reverse justify-between p-1 sticky top-40 drop-shadow-lg"
            animate={{ scale: scaleTwo }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="w-80 p-4 lg:p-8 lg:pr-16 flex flex-col gap-0.5">
              <p className="font-bold text-xl text-white  mb-2">
                Sales Consultation
              </p>
              <p className=" text-cyan-100">
                Expert advice on domestic, office and industrial devices.
              </p>
            </div>
            <img
              src="support.jpg"
              className="w-[full] sm:w-[500px] md:w-[600px] lg:w-[650px] xl:w-[700px] rounded-2xl"
            />
          </motion.div>

          {/* Card 3 */}
          <motion.div
            ref={cardThreeRef}
            className="bg-[#394247] lg:h-[500px] rounded-2xl flex flex-col lg:flex-row flex-col-reverse lg:flex-row-reverse justify-between p-1 relative drop-shadow-lg"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="w-80 p-4 lg:p-8 lg:pr-16 flex flex-col gap-0.5">
              <p className="font-bold text-xl text-white mb-2">
                Market Research
              </p>
              <p className="text-cyan-100">
                We provide consumer insights and statistics for top brands and
                startups.
              </p>
            </div>
            <img
              src="research.jpg"
              className="w-[full] sm:w-[500px] md:w-[600px] lg:w-[650px] xl:w-[700px] rounded-2xl"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Services;
