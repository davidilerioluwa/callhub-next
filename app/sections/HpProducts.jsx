import React from 'react'

const HpProducts = ({setHovered}) => {
  return (
     <div className=' text-[#22282a] h-fit'  onMouseEnter={() => setHovered("right")} onMouseLeave={() => setHovered(null)}>
        <div className='relative'>
            <img className='  object-cover aspect-square md:aspect-auto w-full rounded-xl lg:h-[600px]' src='HPLaptop.jpeg'/>
            <div className='absolute bottom-0 w-full p-6'>
                {/* bg-[#b1c5ce]/90 */}
                <div className='  rounded-lg p-4 flex flex-col items-center text-white'>
                    <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold'>HP</h1>
                    <h2 className='w-full text-center md:text-xl lg:text-2xl'>  Powering your ideas, anywhere, anytime, every day.</h2>
                    <button className='bg-[#66E8FA] text-[#1B2123] py-2.5 rounded-lg mt-2 px-6 md:text-xl lg:text-2xl'>Explore Products</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default HpProducts