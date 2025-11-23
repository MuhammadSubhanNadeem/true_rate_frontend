"use client";

import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect, useState } from "react";
import { useStore } from "@/hooks/useStore";
import { useRouter } from "next/navigation";

export function NavbarProfile({
  fullName,
  company,
  avatarFallback,
  avatarImage,
}) {
  const { user, setUser } = useStore();
  const router = useRouter();
  function logoutHandler() {
    localStorage.removeItem("tokens");
    setUser(null);
    document.cookie =
      "isSignin=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push("/signin");
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-3 rounded-md px-2 py-1 hover:bg-gray-200 transition cursor-pointer outline-none">
          <Avatar className="h-8 w-8">
            <AvatarImage src={avatarImage} alt="@john" />
            {user?.first_name && user?.last_name ? (
              <AvatarFallback className={"bg-gray-800"}>
                {user?.first_name.charAt(0)}
                {user?.last_name?.charAt(0)}
              </AvatarFallback>
            ) : null}
          </Avatar>

          <div className="flex flex-col items-start leading-tight">
            {/* <span className="text-sm font-medium text-black">{fullName}</span> */}
            <span className="text-sm font-medium text-black">
              {user?.first_name} {user?.last_name}
            </span>
            {user?.company ? (
              <span className="text-xs text-gray-700">{user?.company}</span>
            ) : null}
          </div>

          <ChevronDown className="h-4 w-4 text-gray-700 ml-1" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-48">
        {/* <DropdownMenuLabel>My Account</DropdownMenuLabel> */}
        {/* <DropdownMenuSeparator /> */}
        <DropdownMenuItem className={"hover:!bg-gray-200 cursor-pointer"}>
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem className={"hover:!bg-gray-200 cursor-pointer"}>
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={logoutHandler}
          className="text-red-500 bg-white hover:!bg-gray-200 hover:!text-red-500 cursor-pointer"
        >
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
