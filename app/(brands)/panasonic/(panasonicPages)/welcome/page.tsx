"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { mergeAccount } from "@/lib/utils/auth/mergeAccount";
import { getUserSession } from "@/lib/utils/auth/session";
import type { User } from "next-auth";

const page = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>();
  console.log(user);

  useEffect(() => {
    const getUser = async () => {
      const user = await getUserSession();
      setUser(user);
      const guestId = localStorage.getItem("guestId");
      if (user) {
        if (!guestId) {
          localStorage.setItem("userId", String(user.userId));
          toast.success("Your Sign In has been completed successfully");
          router.push("/panasonic");
        } else {
          console.log("guestId exists, merging");

          const result = await mergeAccount(guestId);
          console.log(result);
          if (result.success) {
            router.push("/panasonic");
            localStorage.removeItem("guestId");
            localStorage.setItem("userId", String(result.data?.userId));
          } else {
            toast.error(result.error);
          }
        }
      }
    };
    getUser();
  }, []);
  return (
    <div className="w-full h-dvh flex justify-center items-center">
      <Loader2 className="animate-spin" />
    </div>
  );
};

export default page;
