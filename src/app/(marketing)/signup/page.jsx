"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { SvgIllustrationSignup } from "@/components/signup/svgIllustration";
import { registerProfile } from "@/api/account";
import toast from "react-hot-toast";
import PasswordRequirements from "@/components/signup/passwordRequirements";
import { validatePassword } from "@/helper/validatePassword.helper";
import { loader } from "@/lib/loader";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();

  // Set page title
  useEffect(() => {
    document.title = "TrueRate | Sign Up";
  }, []);

  const [password, setPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showRequirements, setShowRequirements] = useState(false);
  async function registerFormHandler(e) {
    e.preventDefault();
    loader.show();
    let registerFormData = new FormData(e.target);
    let registerData = Object.fromEntries(registerFormData);
    let passwordValidation = validatePassword(registerData.password);
    if (!passwordValidation?.isValid) {
      toast.error("Invalid Password Pattern!");
      loader.hide();
      return;
    }
    if (!agreeTerms) {
      toast.error("Agree to terms to signup");
      loader.hide();
      return;
    }
    if (registerData.password !== registerData.confirm_password) {
      toast.error("Confirm Password not matched!");
      loader.hide();
      return;
    }
    delete registerData.confirm_password;
    let response = await registerProfile(registerData);
    // console.log(response);

    if (response?.status === 409) {
      toast.error(response?.detail);
      loader.hide();
      return;
    }
    if (response?.user_id) {
      localStorage.setItem("signup_details", JSON.stringify(response));
      toast.success(
        "Email Sent Successfully! Please verify your email to Login."
      );
      loader.hide();
      router.push("/signin");
      return;
    }
  }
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
        <form className="space-y-4 mb-8" onSubmit={registerFormHandler}>
          {/* First Name */}
          <div>
            <input
              type="text"
              placeholder="First Name"
              name="first_name"
              required={true}
              className="w-full px-4 py-3 border text-gray-700 font-semibold border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:bg-white focus:border-accent transition shadow-md"
            />
          </div>

          {/* Last Name */}
          <div>
            <input
              type="text"
              placeholder="Last Name"
              name="last_name"
              required={true}
              className="w-full px-4 py-3 border text-gray-700 font-semibold border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:bg-white focus:border-accent transition shadow-md"
            />
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              required={true}
              className="w-full px-4 py-3 border text-gray-700 font-semibold border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:bg-white focus:border-accent transition shadow-md"
            />
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              placeholder="Password"
              name="password"
              required={true}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setShowRequirements(true)}
              onBlur={() => setShowRequirements(false)}
              className="w-full px-4 py-3 border text-gray-700 font-semibold border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:bg-white focus:border-accent transition shadow-md"
            />
            {showRequirements || password.length > 0 ? (
              <PasswordRequirements password={password} />
            ) : null}
          </div>

          {/* Confirm Password */}
          <div>
            <input
              type="password"
              placeholder="Confirm Password"
              name="confirm_password"
              className="w-full px-4 py-3 border text-gray-700 font-semibold border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:bg-white focus:border-accent transition shadow-md"
            />
          </div>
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
