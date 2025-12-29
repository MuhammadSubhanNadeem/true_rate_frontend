"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { SvgIllustration } from "@/components/login/svgIllustration";
import { forgotPasswordConfirm, forgotPasswordVerify } from "@/api/account";
import { loader } from "@/lib/loader";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";

function ResetPasswordContent() {
  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [isValidToken, setIsValidToken] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  // Set page title
  useEffect(() => {
    document.title = "TrueRate | Reset Password";
  }, []);

  useEffect(() => {
    const verifyToken = async () => {
      if (!token) {
        toast.error("Invalid request: Missing token");
        router.push("/signin");
        return;
      }

      try {
        loader.show();
        const response = await forgotPasswordVerify(token);
        loader.hide();

        if (response?.valid === true) {
          setIsValidToken(true);
        } else {
          toast.error("Invalid or expired token");
          router.push("/signin");
        }
      } catch (error) {
        loader.hide();
        console.error("Token verification failed:", error);
        toast.error("Invalid request!");
        router.push("/signin");
      }
    };

    verifyToken();
  }, [token, router]);

  async function handleResetPassword(e) {
    e.preventDefault();
    if (!newPassword) return;

    loader.show();
    try {
      const response = await forgotPasswordConfirm({
        token: token,
        new_password: newPassword,
      });

      loader.hide();

      if (response?.detail) {
        toast.error(
          typeof response.detail === "string"
            ? response.detail
            : response.detail[0]?.msg || "Failed to reset password"
        );
      } else {
        // Assuming success if no error detail (response might be null/empty for 204)
        toast.success("Password reset successfully");
        router.push("/signin");
      }
    } catch (error) {
      loader.hide();
      console.error("Reset password failed:", error);
      toast.error("Something went wrong");
    }
  }

  if (!isValidToken) {
    return null; // Or a loading spinner while verifying
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Section - Form */}
      <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center px-6 sm:px-8 md:px-12 py-8 sm:py-12">
        {/* Logo */}
        <div className="mb-7 sm:mb-8 flex items-center justify-center">
          <div className="h-fit w-[85px] sm:w-[90px]">
            <Image
              src="/true_rate_assets/logo.png"
              width={500}
              height={400}
              alt="TrueRate"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-8 text-shadow-sm">
          Reset Password
        </h1>
        <p className="text-gray-600 mb-8">Enter your new password below.</p>

        <form className="space-y-5 mb-8" onSubmit={handleResetPassword}>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              New Password
            </label>
            <div className="relative group">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="@#*%"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-3 text-gray-700 font-semibold border border-gray-200 rounded-lg bg-gray-50 
               focus:outline-none focus:bg-white focus:border-accent transition overflow-hidden"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer 
               border w-12 h-full flex items-center justify-center rounded-r-[10px] 
               group-focus-within:border-accent transition"
              >
                {showPassword ? (
                  <AiFillEyeInvisible size={20} />
                ) : (
                  <AiFillEye size={20} />
                )}
              </button>
            </div>
          </div>

          {/* Reset Button */}
          <div className="relative w-full flex items-center justify-center">
            <button
              type="submit"
              className="common_button_style_to_b max-w-[480px] w-full text-white font-semibold py-3 rounded-md transition duration-100 mt-6 cursor-pointer"
            >
              Reset Password
            </button>
          </div>
        </form>
      </div>

      {/* Right Section - Illustration */}
      <div className="relative hidden lg:flex w-1/2 bg-linear-to-br from-[#f16d1b] to-accent flex-col items-center justify-center p-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-[620px] h-[620px] bg-linear-to-b from-white/30 to-accent/50 rounded-full -mr-48 -mt-48"></div>
        <div className="absolute top-8 left-2/4 -translate-x-2/4 flex items-center gap-2.5 bg-opacity-20 px-4 py-2 rounded-full">
          <span className="text-white text-sm">
            <svg viewBox="0 -960 960 960" fill="white" className="w-6 h-6">
              <path d="M440-120v-80h320v-284q0-117-81.5-198.5T480-764q-117 0-198.5 81.5T200-484v244h-40q-33 0-56.5-23.5T80-320v-80q0-21 10.5-39.5T120-469l3-53q8-68 39.5-126t79-101q47.5-43 109-67T480-840q68 0 129 24t109 66.5Q766-707 797-649t40 126l3 52q19 9 29.5 27t10.5 38v92q0 20-10.5 38T840-249v49q0 33-23.5 56.5T760-120H440Zm-80-280q-17 0-28.5-11.5T320-440q0-17 11.5-28.5T360-480q17 0 28.5 11.5T400-440q0 17-11.5 28.5T360-400Zm240 0q-17 0-28.5-11.5T560-440q0-17 11.5-28.5T600-480q17 0 28.5 11.5T640-440q0 17-11.5 28.5T600-400Zm-359-62q-7-106 64-182t177-76q89 0 156.5 56.5T720-519q-91-1-167.5-49T435-698q-16 80-67.5 142.5T241-462Z" />
            </svg>
          </span>
          <span className="text-white font-normal">Support</span>
        </div>
        <div className="relative z-10 text-center max-w-md flex flex-col items-center space-y-6">
          {/* Image Container */}
          <div className="relative xl:w-[420px] xl:h-[420px] w-[280px] h-[280px] sm:w-[500px] sm:h-[500px] flex justify-center items-center">
            <SvgIllustration />
          </div>

          {/* Text Content */}
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Introducing new features
          </h2>
          <p className="text-white text-opacity-90 text-sm sm:text-base leading-relaxed">
            Analyzing previous trends ensures that businesses always make the
            right decision. And as the scale of the decision and its impact
            magnifies...
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResetPasswordContent />
    </Suspense>
  );
}
