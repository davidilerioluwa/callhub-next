import React from 'react'
import { FaArrowRight } from 'react-icons/fa'
const HisenseProducts = () => {
  return (
     <div className='text-[#b1c5ce] bg-[#22282a] lg:min-h-screen flex flex-col gap-2 md:gap-5 items-center py-20'>
          <div className='md:text-2xl flex gap-2 items-center border-b-2 border-[#b1c5ce]'>
            <span className='font-semibold'>HISENSE</span>
            <span className='text-lg'><FaArrowRight/></span>
          </div>
          <div className='pb-2 text-2xl  md:text-3xl lg:text-5xl'>HISENSE U8: MAGICAL COLORS</div>
          <div className='w-screen bg-red aspect-video'>
            <video style={{width:"100vw"}} autoPlay loop muted>
              <source src='U8.mp4' type='video/mp4'/>
            </video>
          </div>
          <div className='flex gap-2 items-center border-b-2 border-[#b1c5ce] text-lg pt-4 lg:p-0'>
            <span className='font-semibold'>VIEW ALL HISENSE PRODUCTS</span>
            <span className='text-lg'><FaArrowRight/></span>
          </div>
            
        </div>
  )
}

export default HisenseProducts