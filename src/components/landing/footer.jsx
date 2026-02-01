"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  return (
    <footer className="bg-white text-gray-700 py-10 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="h-fit w-[120px] mb-4">
              <Image
                src="/true_rate_assets/logo.png"
                width={500}
                height={400}
                alt="TrueRate"
                className="w-full h-auto"
              />
            </div>
            <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
              TrueRate analyzes every transaction to reveal missed data, late
              captures, and compliance gaps that drive up your card fees.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                "How it works",
                "Pricing Plans",
                "CEDP Compliance",
                "FAQ",
                "Solutions",
              ].map((item, i) => {
                const href =
                  item === "CEDP Compliance"
                    ? "/compliance"
                    : item === "How it works"
                      ? "/"
                      : item === "Solutions"
                        ? "/solutions"
                        : item === "Pricing Plans"
                          ? "/pricing"
                          : item === "FAQ"
                            ? "/faq"
                            : "#";

                const isActive = pathname === href;

                return (
                  <li key={i}>
                    <Link
                      href={href}
                      className={`hover:text-accent transition ${
                        isActive ? "text-accent" : ""
                      }`}
                    >
                      {item}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              {["Help Center", "Documentation"].map((item, i) => {
                const href =
                  item === "Help Center"
                    ? "/faq#help-center"
                    : item === "Documentation"
                      ? "/scan"
                      : "#";
                const isActive = pathname === href;
                return (
                  <li key={i}>
                    <Link
                      href={href}
                      className={`hover:text-accent transition ${
                        isActive ? "text-accent" : ""
                      }`}
                    >
                      {item}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              {[
                "About Us",
                "Terms & Conditions",
                "Contact Us",
                "Privacy Policy",
              ].map((item, i) => {
                const href =
                  item === "Contact Us"
                    ? "/contact"
                    : item === "Terms & Conditions"
                      ? "/terms-of-service"
                      : item === "Privacy Policy"
                        ? "/privacy-policy"
                        : item === "About Us"
                          ? "/solutions"
                          : "#";
                const isActive = pathname === href;

                return (
                  <li key={i}>
                    <Link
                      href={href}
                      className={`hover:text-accent transition ${
                        isActive ? "text-accent" : ""
                      }`}
                    >
                      {item}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 pt-6 text-center md:text-left">
          <p className="text-sm text-gray-500">
            © TrueNorth Analytics, LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
