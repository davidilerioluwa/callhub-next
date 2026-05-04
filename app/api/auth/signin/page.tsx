"use client";
import React from "react";
import { FaGoogle } from "react-icons/fa";
import { signIn } from "next-auth/react";

const page = () => {
  return (
    <div className="w-screen h-screen bg-gray-100 flex justify-center items-center">
      <form className="w-full md:max-w-md bg-white shadow-md rounded-xl px-8 pt-6 pb-8 mb-4">
        <button
          onClick={() => signIn("google", { redirectTo: "/panasonic/welcome" })}
          type="button"
          className="bg-black text-white font-bold py-3 cursor-pointer px-4 rounded-lg w-full flex text-center items-center justify-center gap-2"
        >
          <span>
            <FaGoogle />
          </span>
          <span className="text-lg">Sign in with Google</span>
        </button>
      </form>
    </div>
  );
};

export default page;
