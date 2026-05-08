import { mergeAccount } from "@/lib/utils/auth/mergeAccount";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";

const MergePermission = ({ userId }: { userId: string }) => {
  const router = useRouter();
  const guestId = localStorage.getItem("guestId");
  const merge = async () => {
    if (guestId) {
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
  };
  const dontMerge = () => {
    localStorage.setItem("userId", String(userId));
    toast.success("Your Sign In has been completed successfully");
    router.push("/panasonic");
  };
  return (
    <div className="w-full h-dvh flex justify-center items-center p-6 bg-gray-100">
      <div className="w-full md:max-w-md bg-white rounded-xl shadow-md h-fit p-8 flex flex-col gap-4">
        <p>
          We noticed you have items or progress from your guest session; would
          you like to sync them with your new account or start fresh?
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            className="text-white bg-black py-3 px-2 rounded-lg"
            onClick={merge}
          >
            Merge My Activity
          </button>
          <button
            className="border-2 bg-white py-3 px-2 rounded-lg"
            onClick={dontMerge}
          >
            Start Fresh
          </button>
        </div>
      </div>
    </div>
  );
};

export default MergePermission;
