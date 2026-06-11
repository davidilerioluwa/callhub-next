"use client";
import { state } from "@/app/store";
import { Menu, ShoppingCart, CircleX, ChevronDown, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSnapshot } from "valtio";
import { signIn, signOut, useSession } from "next-auth/react";
import { updateCartState } from "@/app/lib/utils/updateCartState";
import { getUserSession } from "@/lib/utils/auth/session";

const Navbar = () => {
  const router = useRouter();
  const snap = useSnapshot(state);
  const { data: session, status } = useSession();
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    updateCartState();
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
          {status !== "authenticated" && (
            <button
              onClick={() => signIn()}
              className="bg-[#1A1A1A] text-gray-100 px-4 py-2.5 rounded-xl font-semibold text-sm"
            >
              LOGIN
            </button>
          )}
          {status === "authenticated" && (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 bg-[#1A1A1A] text-gray-100 px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-black transition"
              >
                <User size={18} />
                <span className="hidden md:block">
                  {session?.user?.name?.split(" ")[0] || "Profile"}
                </span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${showDropdown ? "rotate-180" : ""}`}
                />
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-zinc-200 rounded-2xl shadow-xl py-2 flex flex-col z-50">
                  <div className="px-4 py-3 border-b border-zinc-100">
                    <p className="text-sm font-bold text-black">
                      {session?.user?.name}
                    </p>
                    <p className="text-xs text-zinc-500 truncate">
                      {session?.user?.email}
                    </p>
                  </div>
                  <div className="flex flex-col py-2">
                    <Link
                      href="/panasonic/account"
                      onClick={() => setShowDropdown(false)}
                      className="px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50 hover:text-black transition"
                    >
                      My Account
                    </Link>
                    <Link
                      href="/panasonic/orders"
                      onClick={() => setShowDropdown(false)}
                      className="px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50 hover:text-black transition"
                    >
                      Orders
                    </Link>
                    {/* Feel free to add/adjust the hrefs here to match exactly what is in your account/page.tsx */}
                  </div>
                  <div className="border-t border-zinc-100 pt-2">
                    <button
                      onClick={() => {
                        signOut();
                        localStorage.removeItem("userId");
                        setShowDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 font-medium hover:bg-red-50 transition"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
