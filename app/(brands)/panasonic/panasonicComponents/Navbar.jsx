"use client";
import { state } from "@/app/store";
import { Menu, ShoppingCart, CircleX } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSnapshot } from "valtio";
import { signIn, signOut } from "next-auth/react";

const Navbar = () => {
  const router = useRouter();
  const snap = useSnapshot(state);
  const [userId, setuserId] = useState("");

  useEffect(() => {
    const guestId = localStorage.getItem("guestId");
    const userId = localStorage.getItem("userId");
    setuserId(userId);
    if (guestId || userId) {
      const fetchCart = async () => {
        const params = new URLSearchParams();
        params.append("guestId", guestId);
        params.append("userId", userId);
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
    <div className="absolute md:fixed top-0 left-0 w-screen border-b border-[#66E8FA]/10 z-30">
      <div className="flex justify-between items-center py-4 pt-5 px-4 md:px-8 xl:px-20 text-black bg-white/10 border-b border-black/30 backdrop-blur-lg">
        <div className=" font-bold text-2xl flex items-center gap-2">
          <div
            className="flex items-center cursor-pointer"
            onClick={() => (state.showSideBar = !snap.showSideBar)}
          >
            {snap.showSideBar ? <CircleX size={35} /> : <Menu size={35} />}
          </div>
          <Link href={"/panasonic"}>Panasonic</Link>
        </div>
        {/* <div className="hidden md:flex gap-6">
          <div className="flex gap-2 items-center">
            <span>PRODUCTS</span> <span className="text-2xl ">+</span>
          </div>
          <div className="flex gap-2 items-center">
            <span>CHOOSE US</span>
          </div>
          <div className='flex gap-2 items-center'><span>RESOURCES</span> <span className='text-2xl text-[#66E8FA]'>+</span></div>
          <div className="flex gap-2 items-center">
            <span>SERVICES</span>{" "}
          </div>
        </div> */}
        <div className="flex gap-8 items-center">
          <Link
            href={"/panasonic/cart"}
            className=" w-fit justify-center hidden md:flex pr-6"
            // onClick={() => router.push("/panasonic/cart")}
          >
            <div className="flex justify-center text-center relative w-fit">
              <span className="absolute -top-3 -right-4 text-white font-bold px-2.5 py-0.5 flex justify-center items-center bg-black rounded-full">
                {snap.cartCount}
              </span>
              <ShoppingCart size={35} />
            </div>
          </Link>
          {/* <button className='text-cyan-100 px-4 py-2.5 rounded-xl border border-cyan-100/20'>GET IN TOUCH</button> */}
          {!userId && (
            <button
              onClick={() => signIn()}
              className="bg-[#1A1A1A] text-gray-100 px-4 py-2.5 rounded-xl font-semibold text-sm"
            >
              LOGIN
            </button>
          )}
          {userId && (
            <button
              onClick={() => {
                signOut();
                localStorage.removeItem("userId");
              }}
              className="bg-[#1A1A1A] text-gray-100 px-4 py-2.5 rounded-xl font-semibold text-sm"
            >
              LOGOUT
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
