import React, { useEffect, useRef, useState } from 'react';
import { FaHeadphones } from 'react-icons/fa';
import { FaBagShopping, FaMagnifyingGlass } from 'react-icons/fa6';

const Services = () => {
  const containerRef=useRef()
  const [distance,setScrollDistance]=useState(0)
   useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollY = window.scrollY;
      const offsetTop = container.offsetTop;
      const distance = scrollY - offsetTop;
      console.log("scrollY: ", scrollY);
      console.log("offsetTop: ",offsetTop);
      console.log("distance: ",distance);
  
      const maxScroll =
        container.scrollWidth - container.clientWidth;
      console.log(container.scrollWidth);
      
      if (distance >= 0 && distance <= 1210) {
        setScrollDistance(distance);
        console.log("yes");
        
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div className="relative w-full bg-[#b1c5ce] text-[#22282a]" style={{height:"250vh"}} ref={containerRef}>
      {/* Sticky Section */}
      <div className="sticky top-0 h-screen flex flex-col justify-center items-center z-10" >
        <h1 className="text-6xl font-bold text-[#22282a] text-center pb-20">
          HERE'S WHAT <span className="text-white">WE</span> DO
        </h1>

        <div className="relative w-full flex justify-center items-center mt-12 h-[280px]">
          {/* Card 1 */}
          <div className="absolute bg-cyan-300 brightness-[110%] h-60 w-80 rounded-lg flex flex-col justify-between p-8" style={distance>=800?{ transform: `rotate(${-40+((40/400)*(distance-800))}deg)`,translate:`${(300/400)*(distance-800)}px`,display:`${distance>=1180? "none" :"flex"}` }:{transform: 'rotate(-20deg)'}}>
            <span className="text-3xl"><FaHeadphones /></span>
            <div>
              <p className="font-bold text-lg w-3/4">Inbound & Outbound Call Center</p>
              <p>We offer customer support, telemarketing and lead generation.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="absolute bg-green-300 brightness-[110%] h-60 w-80 rounded-lg flex flex-col justify-between p-8" style={distance>=400?{ transform: `rotate(${10-((10/400)*(distance-400))}deg)`,translate:`${(300/400)*(distance-400)}px`,display:`${distance>=800? "none" :"flex"}` }:{transform: 'rotate(10deg)'}}>
            <span className="text-3xl"><FaBagShopping /></span>
            <div>
              <p className="font-bold text-lg w-3/4">Sales Consultation</p>
              <p>Expert advice on domestic, office and industrial devices.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="absolute bg-pink-300 brightness-[110%] h-60 w-80 rounded-lg flex flex-col justify-between p-8" style={{ transform: `rotate(${20-((20/400)*distance)}deg)`,translate:`${(300/400)*distance}px`,display:`${distance>=400? "none" :"flex"}` }}>
            <span className="text-3xl"><FaMagnifyingGlass /></span>
            <div>
              <p className="font-bold text-lg w-3/4">Market Research</p>
              <p>We provide consumer insights and statistics for top brands and startups.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
