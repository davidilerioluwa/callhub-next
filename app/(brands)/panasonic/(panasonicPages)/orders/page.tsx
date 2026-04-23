"use client";

import { fetchUserDetails } from "@/app/lib/utils/fetchUserDetails";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import AdminOrdersPage from "./components/AdminOrders";
import UserOrdersPage from "./components/UserOrders";

const page = () => {
  const [accountRole, setAccountRole] = useState("");
  const [loading, setLoading] = useState(true);
  console.log(accountRole);
  useEffect(() => {
    const getAccountRole = async () => {
      const guestId = localStorage.getItem("guestId");
      const userId = localStorage.getItem("userId");
      fetchUserDetails(
        guestId ? { guestId: guestId } : userId ? { userId: userId } : {},
      ).then((userDetails) => {
        if (userDetails) {
          setAccountRole(userDetails.role);
          setLoading(false);
        } else {
          setLoading(false);
        }
      });
    };
    getAccountRole();
  }, []);

  if (loading)
    return (
      <div className="w-full h-dvh flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    );

  if (accountRole === "superAdmin") {
    return <AdminOrdersPage />;
  }
  return <UserOrdersPage />;
};
export default page;
