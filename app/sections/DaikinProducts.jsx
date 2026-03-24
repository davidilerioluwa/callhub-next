import React from 'react'

const DaikinProducts = ({setHovered}) => {
  return (
    <div className=' text-[#22282a] h-fit'  onMouseEnter={() => setHovered("left")} onMouseLeave={() => setHovered(null)}>
        <div className='relative rounded-xl'>
            <img className='  object-cover aspect-square md:aspect-auto rounded-xl  lg:h-[600px]' src='daikinHome.jpeg'/>
            <div className='absolute bottom-0 w-full p-6'>
                {/* bg-[#b1c5ce]/90 */}
                <div className='  rounded-lg p-4 flex flex-col items-center text-white'>
                    <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold'>DAIKIN</h1>
                    <h2 className='w-full text-center md:text-xl lg:text-2xl'> Enjoy clean air and comfort with DAIKIN</h2>
                    <button className='bg-[#66E8FA] text-[#1B2123] px-6 py-2.5 mt-2 rounded-lg  md:text-xl lg:text-2xl'>Explore Products</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default DaikinProducts