import type { Metadata } from "next";
import Navbar from "./panasonicComponents/Navbar";
import BottomNavbar from "./panasonicComponents/BottomNavbar";
import TopSideBar from "./panasonicComponents/TopSideBar";
export const metadata: Metadata = {
  title: "Panasonic Callhub store",
  description: "An Ecommerce Store that contains everything you need",
};

export default function PanasonicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <Navbar />
      <TopSideBar />
      {children}
      <BottomNavbar />
    </div>
  );
}
