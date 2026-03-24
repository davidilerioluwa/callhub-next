import React from 'react'

const WhyChooseUs = () => {
  return (
    <div className='bg-[#b1c5ce] text-[#22282a] w-full grid grid-cols-3 md:grid-cols-2 px-8 py-10 sm:p-12  md:p-20 lg:p-40'>
        <div className='text-xl md:text-3xl'>Why Us?</div>
        <div className='flex flex-col col-span-2 md:col-span-1'>
            <div className='border-t border-[#22282a] py-6 flex flex-col gap-4'>
                <p className='text-2xl md:text-4xl font-bold'>Omni-Channel Support</p>
                <span>We offer seamless customer service across diverse channels be it phone calls, emails, Whatsapp, website chat or text messaging. We offer consistent response across every touchpoint.</span>
            </div>
            <div className='border-t border-[#22282a] py-6 flex flex-col gap-4'>
                <p className='text-2xl md:text-4xl font-bold'>Customer Focused Approach</p>
                <span>We put our customers first in everything we do, offering personalized support, clear communication, and timely solutions. Every interaction is handled with care, ensuring that your needs are understood.

</span>
            </div>
            <div className='border-t border-b border-[#22282a] py-6 flex flex-col gap-4'>
                <p className='text-2xl md:text-4xl font-bold'>Electronics and IT expertise</p>
                <span>We specialize in electronics and offering IT support, sales support, and technical guidance. Our trained agents understand the products inside out, helping customers make informed choices.</span>
            </div>
        </div>
    </div>
  )
}

export default WhyChooseUs