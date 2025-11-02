"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { SvgIllustrationSignup } from "@/components/signup/svgIllustration";

export default function SignUpPage() {
  const [userType, setUserType] = useState("individual");
  const [agreeTerms, setAgreeTerms] = useState(false);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-hidden">
      {/* Left Section - Illustration */}
      <div className="hidden lg:flex w-[50%] min-h-screen items-center justify-center">
        <div className="hidden lg:flex w-full h-[150%] bg-linear-to-br from-[#f16d1b] to-accent flex-col items-center justify-between p-8 relative overflow-hidden rotate-[15deg] origin-top translate-x-12">
          <div className="absolute top-0 right-0 w-[820px] h-[820px] bg-linear-to-b from-white/30 to-accent/50 rounded-full -mr-32 -mt-32 -rotate-[15deg]"></div>
          <SvgIllustrationSignup />
        </div>
      </div>

      {/* Right Section - Form */}
      <div className="w-full lg:w-[50%] bg-white flex flex-col justify-center px-6 sm:px-8 md:px-12 pt-8 sm:pt-12">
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
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 text-shadow-sm">
          SIGN UP
        </h1>

        {/* Form */}
        <form className="space-y-4 mb-8">
          {/* First Name */}
          <div>
            <input
              type="text"
              placeholder="First Name"
              className="w-full px-4 py-3 border text-gray-700 font-semibold border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:bg-white focus:border-accent transition shadow-md"
            />
          </div>

          {/* Last Name */}
          <div>
            <input
              type="text"
              placeholder="Last Name"
              className="w-full px-4 py-3 border text-gray-700 font-semibold border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:bg-white focus:border-accent transition shadow-md"
            />
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 border text-gray-700 font-semibold border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:bg-white focus:border-accent transition shadow-md"
            />
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 border text-gray-700 font-semibold border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:bg-white focus:border-accent transition shadow-md"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full px-4 py-3 border text-gray-700 font-semibold border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:bg-white focus:border-accent transition shadow-md"
            />
          </div>

          {/* User Type Dropdown */}
          {/* <div className="relative">
            <select
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
              className="w-full px-4 py-3 border text-gray-700 font-semibold border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:bg-white focus:border-accent transition shadow-md appearance-none cursor-pointer"
            >
              <option value="individual">User Type</option>
              <option value="individual">Individual</option>
              <option value="business">Business</option>
              <option value="enterprise">Enterprise</option>
            </select>
            <ChevronDown
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              size={20}
            />
          </div> */}

          {/* Terms & Conditions */}
          <div className="flex items-start gap-3 py-2">
            <input
              type="checkbox"
              id="terms"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="w-5 h-5 border accent-accent border-gray-300 cursor-pointer mt-0.5 flex-shrink-0 rounded-full"
            />
            <label
              htmlFor="terms"
              className="text-sm text-gray-600 cursor-pointer"
            >
              Hereby, I agree to the{" "}
              <Link
                href="/terms-of-service"
                className="text-accent hover:text-accent font-medium hover:underline"
              >
                Terms & Condition
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy-policy"
                className="text-accent hover:text-accent font-medium hover:underline"
              >
                Privacy Policy
              </Link>
            </label>
          </div>

          {/* Sign Up Button */}
          <div className="relative w-full flex items-center justify-center">
            <button
              type="submit"
              className="common_button_style_to_b max-w-[480px] w-full text-white font-semibold py-3 rounded-md transition duration-100 mt-6 cursor-pointer"
            >
              Sign up
            </button>
          </div>
        </form>

        {/* Login Link */}
        <div className="flex items-center justify-center gap-2 flex-col mb-5">
          <p className="text-gray-600 text-sm">Already have an account? </p>
          <Link
            href="/signin"
            className="text-accent hover:text-accent font-semibold"
          >
            Login now
          </Link>
        </div>
        <div className="w-full hidden h-20 sm:h-8 bg-white min-[320px]:flex flex-col justify-center relative mt-auto">
          {/* ... form content ... */}

          {/* Bottom images fixed inside container */}
          <Image
            src="/true_rate_assets/signup_bottom_right.svg"
            width={150}
            height={150}
            alt="TrueRate Signup Right"
            className="absolute bottom-0 left-0 select-none pointer-events-none"
          />
          <Image
            src="/true_rate_assets/signup_bottom_left.svg"
            width={150}
            height={150}
            alt="TrueRate Signup Left"
            className="absolute bottom-0 right-0 select-none pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}
