"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { SvgIllustration } from "@/components/login/svgIllustration";
import { loginProfile } from "@/api/account";
import { loader } from "@/lib/loader";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useStore } from "@/hooks/useStore";

import MfaLoginDialog from "@/components/auth/mfa-login-dialog";
import ForgotPasswordDialog from "@/components/auth/forgot-password-dialog";

export default function SignInPage() {
  const { setUser } = useStore();

  // Set page title
  useEffect(() => {
    document.title = "TrueRate | Sign In";
    // Reset loader state to ensure no stuck loaders from auth failures
    loader.reset();
  }, []);

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showMfaDialog, setShowMfaDialog] = useState(false);
  const [showForgotPasswordDialog, setShowForgotPasswordDialog] =
    useState(false);
  const [tempLoginData, setTempLoginData] = useState(null);
  const router = useRouter();

  async function handleLoginSuccess(response) {
    localStorage.setItem("tokens", JSON.stringify(response?.tokens));
    setUser({
      id: response?.user?.id,
      first_name: response?.user?.first_name,
      last_name: response?.user?.last_name,
      email: response?.user?.email,
      merchant_id: response?.user?.merchant_id,
      role: response?.user?.role,
    });
    document.cookie = "isSignin=true; path=/";
    loader.hide();
    toast.success("Login Successfully");
    router.push("/dashboard");
  }

  async function loginFormHandler(e) {
    e.preventDefault();
    loader.show();
    let loginFormData = new FormData(e.target);
    let loginData = Object.fromEntries(loginFormData);
    loginData.remember_me = rememberMe;

    let response = await loginProfile(loginData);

    if (
      response?.status === 403 &&
      response?.type === "/errors/auth/mfa_required"
    ) {
      setTempLoginData(loginData);
      setShowMfaDialog(true);
      loader.hide();
      return;
    }

    if (response?.detail && typeof response?.detail === "string") {
      toast.error(response?.detail);
      loader.hide();
      return;
    } else if (response?.detail && typeof response?.detail === "array") {
      toast.error(response?.detail[0]?.msg);
      loader.hide();
      return;
    } else if (response?.user?.id && response?.tokens?.access_token) {
      await handleLoginSuccess(response);
      e.target.reset();
      return;
    } else {
      toast.error("Something went wrong");
      loader.hide();
      return;
    }
  }

  async function handleMfaSubmit(otpCode) {
    if (!tempLoginData) return;

    const loginDataWithMfa = {
      ...tempLoginData,
      otp_code: otpCode,
    };

    let response = await loginProfile(loginDataWithMfa);

    if (response?.detail && typeof response?.detail === "string") {
      toast.error(response?.detail);
      return;
    } else if (response?.user?.id && response?.tokens?.access_token) {
      setShowMfaDialog(false);
      setTempLoginData(null);
      await handleLoginSuccess(response);
      return;
    } else {
      toast.error("Invalid verification code");
    }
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
          Sign in
        </h1>
        <p className="text-gray-600 mb-8">
          Don't have an account?{" "}
          <Link
            href="/signup"
            className="text-accent hover:text-accent/80 font-medium underline"
          >
            Create now
          </Link>
        </p>
        <form className="space-y-5 mb-8" onSubmit={loginFormHandler}>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              E-mail
            </label>
            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              className="w-full px-4 py-3 border text-gray-700 font-semibold border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:bg-white focus:border-accent transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Password
            </label>
            <div className="relative group">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="@#*%"
                name="password"
                className="w-full px-4 py-3 text-gray-700 font-semibold border border-gray-200 rounded-lg bg-gray-50 
               focus:outline-none focus:bg-white focus:border-accent transition overflow-hidden"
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

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 border border-gray-300 rounded cursor-pointer accent-accent"
              />
              <span className="text-sm text-gray-600">Remember me</span>
            </label>
            <button
              type="button"
              onClick={() => setShowForgotPasswordDialog(true)}
              className="text-sm text-accent hover:text-accent/80 font-medium underline bg-transparent border-none cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>

          {/* Sign In Button */}
          <div className="relative w-full flex items-center justify-center">
            <button
              type="submit"
              className="common_button_style_to_b max-w-[480px] w-full text-white font-semibold py-3 rounded-md transition duration-100 mt-6 cursor-pointer"
            >
              Sign in
            </button>
          </div>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-[3px] bg-gray-200"></div>
          <span className="text-sm text-gray-500 font-medium">OR</span>
          <div className="flex-1 h-[3px] bg-gray-200"></div>
        </div>

        {/* Social Buttons */}
        <div className="space-y-3 w-full flex flex-col items-center">
          <button className="relative w-full flex items-center justify-center gap-3 px-6 sm:px-8 py-3 border border-gray-300 rounded-full hover:bg-gray-50 transition cursor-pointer">
            <svg
              className="absolute left-4 sm:left-5 w-5 h-5"
              viewBox="0 0 48 48"
            >
              <path
                fill="#EA4335"
                d="M24 9.5c3.94 0 7.06 1.62 9.19 3.05l6.77-6.77C36.31 2.23 30.6 0 24 0 14.64 0 6.47 5.4 2.53 13.2l7.89 6.13C11.97 13.72 17.46 9.5 24 9.5z"
              />
              <path
                fill="#34A853"
                d="M46.15 24.47c0-1.57-.14-3.09-.4-4.47H24v8.46h12.5c-.54 2.77-2.13 5.1-4.52 6.67l7.09 5.51c4.15-3.83 7.08-9.49 7.08-16.17z"
              />
              <path
                fill="#4A90E2"
                d="M24 48c6.12 0 11.25-2.02 15-5.48l-7.09-5.51c-1.97 1.32-4.51 2.11-7.91 2.11-6.08 0-11.23-4.09-13.07-9.61l-7.93 6.12C6.55 43.28 14.65 48 24 48z"
              />
              <path
                fill="#FBBC05"
                d="M10.93 29.52A14.49 14.49 0 0 1 9.5 24c0-1.91.34-3.75.93-5.47l-7.89-6.13A23.89 23.89 0 0 0 0 24c0 3.86.93 7.52 2.53 10.6l8.4-6.08z"
              />
            </svg>
            <span className="text-gray-700 text-sm sm:text-base font-medium text-center">
              Continue with Google
            </span>
          </button>

          <button className="relative w-full flex items-center justify-center gap-3 px-6 sm:px-8 py-3 border border-gray-300 rounded-full hover:bg-gray-50 transition cursor-pointer">
            <svg
              className="absolute left-4 sm:left-5 w-5 h-5"
              viewBox="0 0 24 24"
              fill="#1877F2"
            >
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <span className="text-gray-700 text-sm sm:text-base font-medium text-center">
              Continue with Facebook
            </span>
          </button>
        </div>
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
      <MfaLoginDialog
        open={showMfaDialog}
        onOpenChange={setShowMfaDialog}
        onSubmit={handleMfaSubmit}
      />
      <ForgotPasswordDialog
        open={showForgotPasswordDialog}
        onOpenChange={setShowForgotPasswordDialog}
      />
    </div>
  );
}
