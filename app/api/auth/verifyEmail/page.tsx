"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";

const VerifyEmailContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    const urlEmail = searchParams.get("email");
    const urlCode = searchParams.get("code");

    if (urlEmail) setEmail(urlEmail);
    if (urlCode) setCode(urlCode);

    // Auto-verify if the user clicked a link with the code embedded
    if (urlEmail && urlCode) {
      verifyCode(urlEmail, urlCode);
    }
  }, [searchParams]);

  const verifyCode = async (emailToVerify: string, codeToVerify: string) => {
    setStatus("loading");
    setMessage("Verifying your email...");

    try {
      const res = await fetch("/api/auth/verify-email-action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailToVerify, code: codeToVerify }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.message || "Verification failed. Please try again.");
      } else {
        setStatus("success");
        setMessage("Email verified successfully! You can now sign in.");
        setTimeout(() => {
          router.push("/api/auth/signin");
        }, 3000);
      }
    } catch (error) {
      setStatus("error");
      setMessage("An error occurred during verification.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyCode(email, code);
  };

  const handleResendCode = async () => {
    if (!email) {
      setStatus("error");
      setMessage("Please enter an email address first.");
      return;
    }
    setIsResending(true);
    setStatus("loading");
    setMessage("Resending verification code...");

    try {
      const res = await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.message || "Failed to resend code. Please try again.");
      } else {
        setStatus("idle");
        setMessage("A new verification code has been sent to your email.");
      }
    } catch (error) {
      setStatus("error");
      setMessage("An error occurred while resending the code.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="w-screen h-screen bg-gray-100 flex justify-center items-center">
      <div className="w-full md:max-w-md bg-white shadow-md rounded-xl px-8 pt-6 pb-8 mb-4">
        <h2 className="text-2xl font-bold text-center mb-6">
          Enter verification code
        </h2>

        {status === "success" ? (
          <div className="text-center">
            The verification code has been verified, you will be redirected you
            to sign in
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {status === "error" && (
              <p className="text-red-500 text-sm text-center">{message}</p>
            )}
            {status === "idle" && message && (
              <p className="text-green-600 text-sm text-center">{message}</p>
            )}

            <div>
              <div className="bg-black text-white p-3 text-sm font-bold mb-2 rounded-lg">
                A verification code has been sent to your email, please enter
                the code below or click the link to verify your account.
              </div>
              <input
                id="code"
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                disabled={status === "loading"}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-black disabled:bg-gray-200"
                placeholder="123456"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading" || !email || !code}
              className="bg-black text-white flex items-center justify-center font-bold py-3 px-4 rounded-lg w-full mt-2 transition-colors disabled:bg-gray-400"
            >
              {status === "loading" ? (
                <Loader2 className="animate-spin size-7" />
              ) : (
                "Verify Code"
              )}
            </button>

            <button
              type="button"
              onClick={handleResendCode}
              disabled={isResending || !email}
              className="text-sm text-black font-bold text-center w-full mt-2 transition-colors disabled:text-gray-400 disabled:hover:text-gray-400"
            >
              {isResending ? "Resending..." : "Didn't receive a code? Resend"}
            </button>
          </form>
        )}

        <div className="mt-6 text-center">
          <Link
            href="/api/auth/signin"
            className="text-sm text-gray-600 hover:text-black hover:underline"
          >
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="w-screen h-screen flex justify-center items-center">
          <Loader2 className="animate-spin size-4" />
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
