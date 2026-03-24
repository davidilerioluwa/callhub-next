import React from 'react'
import { BiArrowFromLeft, BiArrowToRight } from 'react-icons/bi'
import { FaArrowRight } from 'react-icons/fa'

export const SamsungProducts = () => {
  return (
    <div className='bg-[#b1c5ce] text-[#22282a] lg:min-h-screen flex flex-col gap-2 md:gap-5 items-center py-16 lg:pb-20'>
      <div className='md:text-2xl flex gap-2 items-center border-b-2 border-[#22282a]'>
        <span className='font-semibold'>SAMSUNG</span>
        <span className='text-lg'><FaArrowRight/></span>
      </div>
      <div className=' text-2xl pb-2 md:text-3xl  lg:text-5xl'>THE ALL NEW ODYSSEY G6</div>
      <div className='w-screen bg-red'>
        <video style={{width:"100vw"}} autoPlay loop muted>
          <source src='G6.mp4' type='video/mp4'/>
        </video>
      </div>
      <div className='flex gap-2 items-center border-b-2 border-[#22282a] text-lg pt-4 lg:p-0'>
        <span className='font-semibold'>VIEW ALL SAMSUNG PRODUCTS</span>
        <span className='text-lg'><FaArrowRight/></span>
      </div>
        
    </div>
  )
}
