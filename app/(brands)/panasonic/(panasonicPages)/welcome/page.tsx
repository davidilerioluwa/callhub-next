"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { getUserSession } from "@/lib/utils/auth/session";
import type { User } from "next-auth";
import MergePermission from "./MergePermission";

const page = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>();
  const [loading, setLoading] = useState(true);
  console.log(user);

  useEffect(() => {
    const getUser = async () => {
      const user = await getUserSession();
      setUser(user);
      const guestId = localStorage.getItem("guestId");
      if (user) {
        if (!guestId) {
          setLoading(false);
          localStorage.setItem("userId", String(user.userId));
          toast.success("Your Sign In has been completed successfully");
          router.push("/panasonic");
        } else {
          setLoading(false);
        }
      }
    };
    getUser();
  }, []);
  if (loading) {
    return (
      <div className="w-full h-dvh flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    )
  } else {

    return (
      <div>
        <MergePermission userId={String(user?.userId)} />
      </div>
    );
  }
};

export default page;
