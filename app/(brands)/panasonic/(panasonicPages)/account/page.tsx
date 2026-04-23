"use client";
import { Package, ShoppingCart, User } from "lucide-react";
import Link from "next/link";
import React from "react";
import { BiSolidRightArrowAlt } from "react-icons/bi";

/**
 * Strictly professional navigation page.
 * Features: High contrast, zero animation, zero clutter.
 */
const SimpleLinkPage = () => {
  const links = [
    { name: "Cart", href: "/panasonic/cart", icon: <ShoppingCart /> },
    { name: "Profile", href: "/panasonic/profile", icon: <User /> },
    { name: "Orders", href: "/panasonic/orders", icon: <Package /> },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-28 px-6">
      <h1 className="font-bold text-xl mb-4">My Account</h1>
      <nav className="w-full max-w-xs flex flex-col items-start  gap-2">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="w-full py-6 md:px-3 rounded-lg text-black 
                      border-gray-300 capitalize  text-lg
                       font-semibold hover:bg-gray-100 flex  justify-between items-center gap-4 md:justify-start"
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
  );
};

export default SimpleLinkPage;
