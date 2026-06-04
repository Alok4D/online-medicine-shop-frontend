"use client";

import { useForgotPasswordMutation } from "@/redux/api/auth/authApi";
import { ArrowRight } from "lucide-react";
import { FormEvent, useState } from "react";
import { toast } from "sonner";



export default function ForgetPasswordPage() {
  const [email, setEmail] = useState("");
  const [sendLink, { isLoading }] = useForgotPasswordMutation();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;

    try {
      const response = await sendLink({ email }).unwrap();
      if (response.success) {
        toast.success("Reset password link sent! Check your email.");
      } else {
        toast.error(response.message || "Something went wrong.");
      }

      // Navigate to OTP verification page with email
      // router.push(`/verify-otp?email=${encodeURIComponent(email)}`);
    } catch (err: unknown) {
      const error = err as { data?: { message?: string } };
      toast.error(error.data?.message || "Failed to send OTP");
    }
  };

  return (
    <div>
    

      <div className="md:min-h-[calc(89vh-4rem)] flex items-center justify-center p-4">
        <div className=" w-full gap-2 overflow-hidden max-w-2xl ">
         

          {/* Right - Form */}
          <div className="p-6 md:mx-24 my-12 flex flex-col shadow-[#b7dffa] shadow-xl rounded-2xl justify-center">
            <h2 className="mb-2 text-3xl font-bold text-gray-900">
              Forgot Your Password?
            </h2>
            <p className="mb-8 text-gray-600">
              Enter your email address, and we’ll send you a one-time password
              (OTP) to reset your password.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-xl font-medium text-gray-700"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <svg
                      className="w-5 h-5 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="block w-full py-3 pl-12 pr-4 text-gray-700 transition border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#006CF9] text-white font-semibold  py-3 px-4 rounded-full  cursor-pointer transition flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      />
                    </svg>
                    Sending...
                  </>
                ) : (
                  "Send Link"
                )}
                <span>
                  <ArrowRight />
                </span>
              </button>
            </form>

            <div className="mt-8 text-center ">
              <p className="mt-8 text-center text-gray-600">
                Remember your password?
                <a href="/login" className="ml-2 font-semibold ">
                  Login
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
