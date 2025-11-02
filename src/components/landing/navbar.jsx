"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[72px] md:h-[80px]">
          {/* Logo */}
          <div className="flex items-center">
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

          {/* Desktop / Tablet Navigation */}
          <div className="hidden [@media(min-width:850px)]:flex items-center gap-5 lg:gap-8">
            {[
              "How it works",
              "CEDP Compliance",
              "Solutions",
              "Pricing",
              "FAQ",
              "Contact",
            ].map((item, i) => {
              // determine href based on item name
              const href =
                item === "Contact"
                  ? "/contact"
                  : item === "CEDP Compliance"
                  ? "/compliance"
                  : item === "Solutions"
                  ? "/solutions"
                  : item === "How it works"
                  ? "/"
                  : item === "Pricing"
                  ? "/pricing"
                  : item === "FAQ"
                  ? "/faq"
                  : "#";

              // check if current route matches href
              const isActive = pathname === href;

              return (
                <Link
                  key={i}
                  href={href}
                  className={`relative hover:text-accent text-[13px] md:text-sm font-medium transition ${
                    isActive ? "text-accent" : "text-gray-700"
                  }`}
                >
                  {item}
                </Link>
              );
            })}
          </div>

          {/* Right Section (Buttons + Menu icon) */}
          <div className="flex items-center gap-3">
            {/* Buttons visible until 850px */}
            <div className="hidden sm:flex items-center gap-5 [@media(min-width:850px)]:flex">
              <Link
                href="/signin"
                className="font-semibold common_button_style_to_r bg-clip-text text-transparent cursor-pointer"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="common_button_style_to_r px-5 cursor-pointer"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="flex items-center justify-center text-gray-800 [@media(min-width:850px)]:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`transition-all duration-300 overflow-hidden [@media(min-width:850px)]:hidden ${
            isOpen ? "max-h-[500px] opacity-100 pb-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-3 pt-3 border-t border-gray-200">
            {[
              "How it works",
              "CEDP Compliance",
              "Solutions",
              "Pricing",
              "FAQ",
              "Contact",
            ].map((item, i) => (
              <Link
                key={i}
                href={
                  item === "Contact"
                    ? "/contact"
                    : item === "CEDP Compliance"
                    ? "/compliance"
                    : item === "How it works"
                    ? "/"
                    : item === "Solutions"
                    ? "/solutions"
                    : item === "Pricing"
                    ? "/pricing"
                    : item === "FAQ"
                    ? "/faq"
                    : "#"
                }
                className="block text-gray-700 hover:text-orange-600 text-sm font-medium px-2 py-2 transition"
              >
                {item}
              </Link>
            ))}

            {/* Buttons for small screens */}
            <div className="flex flex-col sm:hidden gap-5 py-3 px-2">
              <Link
                href="/signin"
                className="font-semibold common_button_style_to_r bg-clip-text text-transparent cursor-pointer w-full text-center"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="common_button_style_to_r px-4 w-full"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
