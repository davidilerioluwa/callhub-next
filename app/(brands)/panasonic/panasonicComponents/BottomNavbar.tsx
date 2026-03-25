import { HomeIcon, Search, ShoppingCart, User } from "lucide-react";
import React from "react";
import { BiCart } from "react-icons/bi";

const BottomNavbar = () => {
  return (
    <div className="grid w-full fixed bottom-0 bg-white/50 backdrop-blur-lg p-4 border-t md:hidden grid-cols-3 justify-center text-center">
      <button className=" flex justify-center text-center">
        <HomeIcon size={35} />
      </button>
      {/* <button className=" flex justify-center text-center">
        <Search size={35} />
      </button> */}
      <button className=" flex justify-center text-center">
        <ShoppingCart size={35} />
      </button>
      <button className=" flex justify-center text-center">
        <User size={35} />
      </button>
    </div>
  );
};

export default BottomNavbar;
