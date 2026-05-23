"use client";
import { getUserSession } from "@/lib/utils/auth/session";
import { Package, ShoppingBag, ShoppingCart, User } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { BiSolidRightArrowAlt } from "react-icons/bi";

/**
 * Strictly professional navigation page.
 * Features: High contrast, zero animation, zero clutter.
 */
const SimpleLinkPage = () => {
  const [accountRole, setAccountRole] = useState<string>();
  const links = [
    { name: "Cart", href: "/panasonic/cart", icon: <ShoppingCart /> },
    { name: "Profile", href: "/panasonic/profile", icon: <User /> },
    { name: "Orders", href: "/panasonic/orders", icon: <Package /> },
  ];
  useEffect(() => {
    const getUserRole = async () => {
      const user = await getUserSession();
      if (user) setAccountRole(user.accountRole);
    };
    getUserRole();
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col md:grid grid-cols-2 gap-6 items-center md:items-start pt-28 px-6 md:px-10 lg:px-20 pb-20">
      <div className="flex flex-col items-center w-full rounded-xl p-6 md:p-10 drop-shadow-lg bg-white border border-gray-200 ">
        <h1 className="font-bold text-xl mb-4">My Account</h1>
        <nav className="w-full flex flex-col items-start  gap-2">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="w-full py-6 md:px-3 rounded-lg text-black 
                      border-gray-300 capitalize  text-lg
                       font-semibold hover:bg-gray-100 flex  justify-between items-center gap-4"
            >
              <span className="flex gap-4 items-center">
                <span>{link.icon}</span>
                <span>{link.name}</span>{" "}
              </span>
              <BiSolidRightArrowAlt />
            </Link>
          ))}
        </nav>
      </div>
      <div
        className={`flex bg-black text-white flex-col items-center w-full rounded-xl p-6 md:p-10 ${accountRole !== "admin" ? "hidden" : ""}`}
      >
        <h1 className="font-bold text-xl mb-4">Admin Panel</h1>
        <Link
          href={"/panasonic/admin/products"}
          className="w-full py-6 md:px-3 rounded-lg
                      border-gray-300 capitalize  text-lg
                       font-semibold flex  justify-between items-center gap-4"
        >
          <span className="flex gap-4 items-center">
            <span>
              <ShoppingBag />
            </span>
            <span>products</span>{" "}
          </span>
          <BiSolidRightArrowAlt />
        </Link>
        <Link
          href={"/panasonic/admin/orders"}
          className="w-full py-6 md:px-3 rounded-lg
                      border-gray-300 capitalize  text-lg
                       font-semibold flex  justify-between items-center gap-4"
        >
          <span className="flex gap-4 items-center">
            <span>
              <Package />
            </span>
            <span>Orders</span>{" "}
          </span>
          <BiSolidRightArrowAlt />
        </Link>
      </div>
    </div>
  );
};

export default SimpleLinkPage;
