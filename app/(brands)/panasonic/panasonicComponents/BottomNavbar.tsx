"use client";
import { state } from "@/app/store";
import { HomeIcon, Search, ShoppingCart, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { useSnapshot } from "valtio";

const BottomNavbar = () => {
  const router = useRouter();
  const snap = useSnapshot(state);
  useEffect(() => {
    const guestId = localStorage.getItem("guestId");
    if (guestId) {
      const fetchCart = async () => {
        const params = new URLSearchParams();
        params.append("guestId", guestId);
        const response = await fetch(`/api/cart?${params.toString()}`);
        try {
          const data = await response.json();
          if (data.error) {
            toast.error("sorry something went wrong");
          } else {
            if (data.items) {
              state.cartCount = data.items.length;
            }
          }
        } catch (error) {}
      };
      fetchCart();
    }
  }, []);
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
      <Link className=" w-full flex justify-center" href="/panasonic/cart">
        <div className="flex justify-center text-center relative w-fit">
          {" "}
          <span className="absolute -top-3 -right-4 text-white font-bold px-2.5 py-0.5 flex justify-center items-center bg-black rounded-full">
            {snap.cartCount}
          </span>
          <ShoppingCart size={35} />
        </div>
      </Link>
      <Link
        href="/panasonic/account"
        className=" flex justify-center text-center"
      >
        <User size={35} />
      </Link>
    </div>
  );
};

export default BottomNavbar;
