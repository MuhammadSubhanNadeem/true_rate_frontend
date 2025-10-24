"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[80px]">
          {/* Logo */}
          <div className="h-full w-[75px] flex items-center justify-center">
            <Image
              src="/true_rate_assets/logo.png"
              width={500}
              height={400}
              alt="Interchange Optimization Engine"
              className="w-full max-w-md h-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#"
              className="text-gray-700 hover:text-orange-600 text-sm font-medium transition"
            >
              How it works
            </Link>
            <Link
              href="#"
              className="text-gray-700 hover:text-orange-600 text-sm font-medium transition"
            >
              CEDP Compliance
            </Link>
            <Link
              href="#"
              className="text-gray-700 hover:text-orange-600 text-sm font-medium transition"
            >
              Solutions
            </Link>
            <Link
              href="#"
              className="text-gray-700 hover:text-orange-600 text-sm font-medium transition"
            >
              Pricing
            </Link>
            <Link
              href="#"
              className="text-gray-700 hover:text-orange-600 text-sm font-medium transition"
            >
              FAQ
            </Link>
            <Link
              href="#"
              className="text-gray-700 hover:text-orange-600 text-sm font-medium transition"
            >
              Contact
            </Link>
          </div>

          {/* CTA Button */}
          <div className="flex items-center justify-center gap-7">
            <button className="font-semibold common_button_style_to_r bg-clip-text text-transparent cursor-pointer">Sign In</button>
            <button className="common_button_style_to_r px-6 cursor-pointer">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="#"
              className="block text-gray-700 hover:text-orange-600 py-2 text-sm font-medium"
            >
              How it works
            </Link>
            <Link
              href="#"
              className="block text-gray-700 hover:text-orange-600 py-2 text-sm font-medium"
            >
              CEDP Compliance
            </Link>
            <Link
              href="#"
              className="block text-gray-700 hover:text-orange-600 py-2 text-sm font-medium"
            >
              Solutions
            </Link>
            <Link
              href="#"
              className="block text-gray-700 hover:text-orange-600 py-2 text-sm font-medium"
            >
              Pricing
            </Link>
            <Link
              href="#"
              className="block text-gray-700 hover:text-orange-600 py-2 text-sm font-medium"
            >
              FAQ
            </Link>
            <Link
              href="#"
              className="block text-gray-700 hover:text-orange-600 py-2 text-sm font-medium"
            >
              Contact
            </Link>
            <div>
              <button className="font-semibold common_button_style_to_r bg-clip-text text-transparent cursor-pointer">Sign In</button>
              <button className="common_button_style_to_r px-3">
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
