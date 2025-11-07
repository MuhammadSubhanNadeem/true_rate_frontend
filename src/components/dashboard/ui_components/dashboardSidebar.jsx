"use client";

import { useState } from "react";
import {
  Menu,
  X,
  Home,
  FileText,
  Activity,
  Upload,
  User,
  CreditCard,
  HelpCircle,
  ArrowBigDownDash,
  ArrowBigRightDash,
  ArrowBigLeftDash,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardSideBar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const menuItems = [
    {
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
          <path
            fillRule="evenodd"
            d="M0 0h2v14h14v2H0V0zm14.817 3.113a1 1 0 0 1 .14 1.408l-4.5 5.5a1 1 0 0 1-1.478.074L7.06 6.767 3.2 12a1 1 0 1 1-1.586-1.18l4-5.5a1 1 0 0 1 1.514-.12l2.61 2.61 4.15-5.073a1 1 0 0 1 1.429-.074z"
          />
        </svg>
      ),
      label: "Overview",
      href: "/dashboard/overview",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
          <path d="M9.293 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.707A1 1 0 0 0 13.707 4L10 .293A1 1 0 0 0 9.293 0M9.5 3.5v-2l3 3h-2a1 1 0 0 1-1-1M4.5 9a.5.5 0 0 1 0-1h7a.5.5 0 0 1 0 1zM4 10.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 1 0-1h4a.5.5 0 0 1 0 1z" />
        </svg>
      ),
      label: "Reports",
      href: "/dashboard/reports",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 -960 960 960">
          <path d="M120-120v-80l80-80v160h-80Zm160 0v-240l80-80v320h-80Zm160 0v-320l80 81v239h-80Zm160 0v-239l80-80v319h-80Zm160 0v-400l80-80v480h-80ZM120-327v-113l280-280 160 160 280-280v113L560-447 400-607 120-327Z" />
        </svg>
      ),
      label: "Monitoring",
      href: "/dashboard/monitoring",
    },
    {
      icon: (
        <svg
          className="w-5.5 h-5.5"
          fill="currentColor"
          viewBox="0 -960 960 960"
        >
          <path d="M440-320v-326L336-542l-56-58 200-200 200 200-56 58-104-104v326h-80ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z" />
        </svg>
      ),
      label: "Upload New",
      href: "/dashboard/upload-new-scan",
    },
  ];

  const bottomItems = [
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
          <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
        </svg>
      ),
      label: "Account",
      href: "/dashboard/account/setting",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
          <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1H0zm0 3v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zm3 2h1a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1" />
        </svg>
      ),
      label: "Billing",
      href: "/dashboard/billing",
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 -960 960 960">
          <path d="M440-120v-80h320v-284q0-117-81.5-198.5T480-764q-117 0-198.5 81.5T200-484v244h-40q-33 0-56.5-23.5T80-320v-80q0-21 10.5-39.5T120-469l3-53q8-68 39.5-126t79-101q47.5-43 109-67T480-840q68 0 129 24t109 66.5Q766-707 797-649t40 126l3 52q19 9 29.5 27t10.5 38v92q0 20-10.5 38T840-249v49q0 33-23.5 56.5T760-120H440Zm-80-280q-17 0-28.5-11.5T320-440q0-17 11.5-28.5T360-480q17 0 28.5 11.5T400-440q0 17-11.5 28.5T360-400Zm240 0q-17 0-28.5-11.5T560-440q0-17 11.5-28.5T600-480q17 0 28.5 11.5T640-440q0 17-11.5 28.5T600-400Zm-359-62q-7-106 64-182t177-76q89 0 156.5 56.5T720-519q-91-1-167.5-49T435-698q-16 80-67.5 142.5T241-462Z" />
        </svg>
      ),
      label: "Support",
      href: "/dashboard/support",
    },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className="hidden md:inline-block min-w-64 w-64"></div>
      <aside
        className={`fixed top-20 left-0 z-40 h-screen w-64 md:fixed border-r border-border bg-background transition-transform duration-300 ease-in-out md:translate-x-0 flex flex-col ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile Menu Button */}
        <button
          onClick={toggleSidebar}
          className="fixed top-6 -right-8 z-50 md:hidden flex items-center justify-center h-8 w-8 rounded-r-lg bg-linear-to-r from-white to-gray-400 hover:to-gray-600 py-2.5 text-white transition-colors cursor-pointer"
        >
          {isOpen ? (
            <ArrowBigLeftDash className="h-4 w-4 text-black" />
          ) : (
            <ArrowBigRightDash className="h-4 w-4 text-black" />
          )}
        </button>

        {/* Main Menu */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <div className="space-y-1">
            {menuItems.map((item) => {
              let isActive = pathname === item.href;
              if (
                pathname.startsWith("/dashboard/report/") &&
                item.href === "/dashboard/reports"
              ) {
                isActive = true;
              }
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-colors group hover:text-accent hover:bg-gray-200 ${
                    isActive
                      ? "bg-gray-200 border-l-5 border-accent text-accent font-bold"
                      : "text-gray-700 font-medium"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {Icon}
                  <span className="text-sm">{item.label}</span>
                </Link>
              );
            })}
          </div>
          <hr className="my-8" />
          <div className="space-y-1">
            {bottomItems.map((item) => {
              let isActive = pathname === item.href;
              if (
                (pathname === "/dashboard/billing/invoice/download" &&
                  item.href === "/dashboard/billing") ||
                (pathname === "/dashboard/billing/subscription" &&
                  item.href === "/dashboard/billing")
              ) {
                isActive = true;
              }
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-colors group hover:text-accent hover:bg-gray-200 ${
                    isActive
                      ? "bg-gray-200 border-l-4 border-accent text-accent font-bold"
                      : "text-gray-700 font-medium"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.icon}
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </aside>
    </>
  );
}
