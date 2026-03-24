import React from 'react'
import { motion } from "framer-motion";

const logos = [
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  // Repeat them for seamless scroll effect
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  "hisense.png",
  "hp.png",
  // "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
    "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  // Repeat them for seamless scroll effect
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
  "hisense.png",
  "hp.png",
  "binatone.png",
  "daikin.png",
  "samsung.png",
  "benz.png",
];
const Partners = () => {
  return (
     <div className='relative z-20 bg-[#22282a] w-screen pb-4'>
        <div className='text-gray-500 w-screen pl-28 md:pl-60'>TRUSTED BY THE BEST</div>
        <div className='py-4 flex relative overflow-hidden'>
          <motion.div
            className="flex gap-6 md:gap-8 lg:gap-16 items-center w-fit pt-8"
            animate={{ x: ["0%", "-100%"] }}
            transition={{
              repeat: Infinity,
              duration: 240,
              ease: "linear",
            }}
          >
            {logos.map((logo, i) => (
              <div
                key={i}
                className=" px-6 py-2 w:4 h:12  md:h-20 rounded-xl flex items-center justify-center flex-shrink-0"
              >
                <img src={logo} alt={`logo-${i}`} className="max-h-16 md:max-h-20 object-contain" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
  )
}

export default Partners