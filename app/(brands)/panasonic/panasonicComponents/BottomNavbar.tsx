"use client";
import { HomeIcon, Search, ShoppingCart, User } from "lucide-react";
import { useRouter } from "next/navigation";

const BottomNavbar = () => {
  const router = useRouter();
  return (
    <div className="grid w-full fixed bottom-0 bg-white/50 backdrop-blur-lg p-4 border-t md:hidden grid-cols-3 justify-center text-center z-30">
      <button
        className=" flex justify-center text-center"
        onClick={() => {
          window.scrollTo(0, window.innerHeight);
          router.push("/panasonic");
        }}
      >
        <HomeIcon size={35} />
      </button>
      {/* <button className=" flex justify-center text-center">
        <Search size={35} />
      </button> */}
      <button
        className=" w-full flex justify-center"
        onClick={() => router.push("/panasonic/cart")}
      >
        <div className="flex justify-center text-center relative w-fit">
          {" "}
          <span className="absolute -top-3 -right-4 text-white font-bold px-2.5 py-0.5 flex justify-center items-center bg-black rounded-full">
            0
          </span>
          <ShoppingCart size={35} />
        </div>
      </button>
      <button className=" flex justify-center text-center">
        <User size={35} />
      </button>
    </div>
  );
};

export default BottomNavbar;
