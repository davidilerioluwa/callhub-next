"use client";
import { HomeIcon, Search, ShoppingCart, User } from "lucide-react";
import { useRouter } from "next/navigation";

const BottomNavbar = () => {
  const router = useRouter();
  return (
    <div className="grid w-full fixed bottom-0 bg-white/50 backdrop-blur-lg p-4 border-t md:hidden grid-cols-3 justify-center text-center">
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
        className=" flex justify-center text-center"
        onClick={() => router.push("/panasonic/cart")}
      >
        <ShoppingCart size={35} />
      </button>
      <button className=" flex justify-center text-center">
        <User size={35} />
      </button>
    </div>
  );
};

export default BottomNavbar;
