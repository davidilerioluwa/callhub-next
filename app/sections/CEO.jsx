import React from 'react'

const CEO = () => {
  return (
    <div className='bg-[#1B2123] w-full md:min-h-screen flex flex-col md:grid grid-cols-2 items-start md:items-center gap-8 md:gap-0 px-6 py-10 md:p-10 lg:p-20 py-20'>
        <div className='h-full hidden md:flex flex-col  md:justify-between text-cyan-100 text-xl'>
            <div className=''>Hear From Our CEO</div>
            <div className='flex gap-3 items-center'>
                <div className='bg-cyan-100 rounded-full w-20 h-20'></div>
                <div>
                    <div className='font-bold'>Kayode Tade Toyin</div>
                    <div className='text-md text-cyan-200'>CEO</div>
                </div>
            </div>
        </div>
        <div className='md:hidden text-cyan-100 text-xl'>Hear From Our CEO</div>
        <div className='text-cyan-100 text-sm md:text-xl lg:text-2xl pl-12 xs:pl-20 sm:pl-40 md:pl-0 '>Welcome to Call Hub Nigeria, your trusted partner in customer engagement and sales support.  We specialize in inbound/outbound call services, product consultation, and reliable after-sales support for electronics and appliances.

Whether you're a brand seeking to enhance customer experience or a buyer in need of expert guidance, our trained agents are ready to assist—via phone, email, or in-store. We also offer market research solutions to help businesses understand consumer behavior.

At Call Hub, customer satisfaction drives everything we do. Let’s build lasting value through exceptional service and support
        </div>
        <div className='flex gap-3 items-center md:hidden text-cyan-100 text-xl'>
                <div className='bg-cyan-100 rounded-full w-20 h-20'></div>
                <div>
                    <div className='font-bold'>Kayode Tade Toyin</div>
                    <div className='text-md text-cyan-200'>CEO</div>
                </div>
        </div>
    </div>
    
  )
}

export default CEO