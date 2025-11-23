"use client";
import Image from "next/image";
import { NotificationBell } from "../ui_components/notificationBellIcon";
import { NavbarProfile } from "../ui_components/navbarProfile";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useRouter } from "next/navigation";

export default function DashboardNavbar() {
  let router = useRouter();
  return (
    <>
      <nav className="sticky top-0 z-40 w-full border-b border-border bg-background h-20">
        <div className="w-full h-full px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            {/* Mobile sidebar trigger */}

            <div
              onClick={() => {
                router.push("/dashboard");
              }}
              className="h-fit w-16 sm:w-[85px] md:w-[90px] cursor-pointer"
            >
              <Image
                src="/true_rate_assets/logo.png"
                width={200}
                height={200}
                alt="TrueRate"
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-5">
            <NotificationBell
              count={15}
              className="cursor-pointer text-gray-700 hover:bg-gray-200 transition-all duration-150 h-6 w-6 sm:h-8 sm:w-8"
            />
            <NavbarProfile
              fullName="John Smith"
              company="Acme Corporation"
              avatarFallback="JS"
              avatarImage="#"
            />
          </div>
        </div>
      </nav>
    </>
  );
}
