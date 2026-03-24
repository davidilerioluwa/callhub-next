"use client";
import { useRouter } from "next/navigation";
import React from "react";
import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaMailBulk,
  FaTwitter,
} from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";

const Footer = () => {
  const navigate = useRouter();
  return (
    <div className=" bg-[#2d3538] text-cyan-100 w-full flex  flex-col-reverse lg:grid grid-cols-2 p-6 md:p-10 lg:p-20 gap-6">
      <div className=" grid grid-cols-2 gap-6">
        <div
          className=" bg-[#22282a] rounded-xl flex flex-col justify-between p-6 gap-4"
          onClick={() =>
            navigate("https://x.com/callhubng?t=I9mUfuvsGQQyAqxWBH4JTA&s=09")
          }
        >
          <span className="bg-[#2d3538] p-4 text-xl w-fit rounded-full">
            <FaTwitter />
          </span>
          <span className="text-2xl md:text-4xl">Twitter</span>
        </div>
        <div className="bg-[#22282a] rounded-xl flex flex-col justify-between p-6 gap-4">
          <span className="bg-[#2d3538] p-4 text-xl w-fit rounded-full">
            <FaFacebook />
          </span>
          <span className="text-2xl md:text-4xl">Facebook</span>
        </div>
        <div className="bg-[#22282a] rounded-xl flex flex-col justify-between p-6 gap-4">
          <span className="bg-[#2d3538] p-4 text-xl w-fit rounded-full">
            <FaInstagram />
          </span>
          <span className="text-2xl md:text-4xl">Instagram</span>
        </div>
        <div className="bg-[#22282a] rounded-xl flex flex-col justify-between p-6 gap-4">
          <span className="bg-[#2d3538] p-4 text-xl w-fit rounded-full">
            <FaEnvelope />
          </span>
          <span className="text-2xl md:text-4xl">Email</span>
        </div>
      </div>
      <div className="bg-[#22282a] rounded-xl p-8">
        <h1 className="text-3xl lg:text-4xl w-64 font-bold pb-8">
          We Want To Hear From You
        </h1>
        <form className="flex flex-col gap-4">
          <div className="flex flex-col lg:grid grid-cols-2 gap-4">
            <input
              placeholder="Name"
              className="bg-[#2d3538] p-4 rounded-xl focus:outline-none focus:border-2 border-[#b1c5ce] "
            />
            <input
              placeholder="Email Address"
              className="bg-[#2d3538] p-4 rounded-xl focus:outline-none focus:border-2 border-[#b1c5ce]"
            />
          </div>
          <textarea
            className="bg-[#2d3538] resize-none  p-4 rounded-xl w-full h-80 focus:outline-none focus:border-2 border-[#b1c5ce]"
            placeholder="Your Message"
          />
          <button className="bg-[#66E8FA] text-[#1B2123] p-4 rounded-xl font-semibold">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Footer;
