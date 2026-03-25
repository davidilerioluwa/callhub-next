import Link from "next/link";
import { BiCart } from "react-icons/bi";

const Navbar = () => {
  return (
    <div className="absolute top-0 left-0 w-screen border-b border-[#66E8FA]/10 z-30">
      <div className="flex justify-between items-center py-3 px-4 md:px-8 xl:px-20 text-black bg-white/10 border-b border-black/30 backdrop-blur-lg">
        <div className=" font-bold text-2xl flex items-center gap-4">
          {/* <div className="h-10 w-10 bg-[#66E8FA] rounded-lg"></div> */}
          <Link href={"/panasonic"}>Panasonic</Link>
        </div>
        <div className="hidden md:flex gap-6">
          <div className="flex gap-2 items-center">
            <span>PRODUCTS</span> <span className="text-2xl ">+</span>
          </div>
          <div className="flex gap-2 items-center">
            <span>CHOOSE US</span>
          </div>
          {/* <div className='flex gap-2 items-center'><span>RESOURCES</span> <span className='text-2xl text-[#66E8FA]'>+</span></div> */}
          <div className="flex gap-2 items-center">
            <span>SERVICES</span>{" "}
          </div>
        </div>
        <div className="flex gap-4 items-center">
          <Link href={"/panasonic/cart"} className="text-3xl">
            <BiCart />
          </Link>
          {/* <button className='text-cyan-100 px-4 py-2.5 rounded-xl border border-cyan-100/20'>GET IN TOUCH</button> */}
          <button className="bg-[#1A1A1A] text-gray-100 px-4 py-2.5 rounded-xl font-semibold">
            GET IN TOUCH
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
