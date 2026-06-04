"use client";
import { FormEvent, useState } from "react";

import { useRouter, useSearchParams } from "next/navigation";

import { getErrorMessage } from "@/hooks/getErrorMessage";
import { useResetPasswordMutation } from "@/redux/api/auth/authApi";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [passwordError, setPasswordError] = useState("");
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [reset, { isLoading }] = useResetPasswordMutation();

  const router = useRouter();

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [backendErrors, setBackendErrors] = useState<Record<string, string>>(
    {},
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setPasswordError("");

    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      return;
    }

    if (!token) {
      toast.error("Invalid or expired reset link");
      return;
    }

    try {
      await reset({
        token,
        password: newPassword,
      }).unwrap();

      toast.success("Password reset successfully! Redirecting to login...");

      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err: unknown) {
      console.error("❌ Analysis Error:", err);
      const msg = getErrorMessage(err);
      setPasswordError(msg);
      toast.error(msg);
    }
  };

  return (
    <div>
      <div className="md:h-[calc(84vh-1rem)] flex items-center justify-center p-4">
        <div className="w-full gap-2 max-w-2xl overflow-hidden">
          <div className="p-6 md:mx-24 my-12 flex flex-col shadow-[#b7dffa] shadow-xl rounded-2xl justify-center">
            <div className="mb-6 ">
              <h1 className="text-3xl font-bold text-black">
                Enter new password{" "}
              </h1>
              <p className="mt-4 text-sm text-black">
                Please create a new password to continue.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* New Password */}
              <div>
                <label className="block mb-2 text-xl font-medium text-gray-700">
                  New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <svg
                      className="w-5 h-5 text-gray-700"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="block w-full py-3 pl-12 pr-12 text-gray-700 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute text-sm right-4 top-6"
                  >
                    {showPassword ? (
                      <Eye className="w-5 h-5 text-black" />
                    ) : (
                      <EyeOff className="w-5 h-5 text-black" />
                    )}
                  </button>
                </div>
                {backendErrors.password && (
                  <p className="mt-1 text-sm text-red-600">
                    {backendErrors.password}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block mb-2 text-xl font-medium text-gray-700">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <svg
                      className="w-5 h-5 text-black"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="block w-full py-3 pl-12 pr-12 text-gray-700 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                {backendErrors.confirmPassword && (
                  <p className="mt-1 text-sm text-red-600">
                    {backendErrors.confirmPassword}
                  </p>
                )}
                {newPassword &&
                  confirmPassword &&
                  newPassword !== confirmPassword && (
                    <p className="mt-1 text-sm text-red-600">
                      Passwords do not match
                    </p>
                  )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-8 bg-[#006CF9] cursor-pointer  text-white font-semibold rounded-full gap-4 flex justify-center items-center py-3 px-4 transition disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? "Resetting..." : "Reset Password"}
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
