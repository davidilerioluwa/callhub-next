import type { Metadata } from "next";
import Navbar from "./panasonicComponents/Navbar";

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
      {children}
    </div>
  );
}
