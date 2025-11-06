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

export function NavbarProfile({ fullName, company, avatarFallback, avatarImage }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-3 rounded-md px-2 py-1 hover:bg-gray-200 transition cursor-pointer outline-none">
          <Avatar className="h-8 w-8">
            <AvatarImage src={avatarImage} alt="@john" />
            <AvatarFallback className={"bg-gray-800"}>{avatarFallback}</AvatarFallback>
          </Avatar>

          <div className="flex flex-col items-start leading-tight">
            <span className="text-sm font-medium text-black">{fullName}</span>
            <span className="text-xs text-gray-700">
              {company}
            </span>
          </div>

          <ChevronDown className="h-4 w-4 text-gray-700 ml-1" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-48">
        {/* <DropdownMenuLabel>My Account</DropdownMenuLabel> */}
        {/* <DropdownMenuSeparator /> */}
        <DropdownMenuItem className={"hover:!bg-gray-200 cursor-pointer"}>Profile</DropdownMenuItem>
        <DropdownMenuItem className={"hover:!bg-gray-200 cursor-pointer"}>Settings</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-red-500 bg-white hover:!bg-gray-200 hover:!text-red-500 cursor-pointer">Logout</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
