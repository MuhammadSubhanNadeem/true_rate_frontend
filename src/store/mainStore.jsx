"use client";
import { authMe } from "@/api/account";
import { useRouter } from "next/navigation";
import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
export const STORE = createContext();
export function MainStore({ children }) {
  let router = useRouter();
  const [user, setUser] = useState({
    id: "",
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    merchant_id: "",
    role: "",
    phone_number: "",
  });

  const storeObj = {
    user,
    setUser,
  };
  // useEffects for API Calls
  useEffect(() => {
    let access_token = JSON.parse(
      localStorage.getItem("tokens")
    )?.access_token?.trim();
    authMe(access_token)
      .then((res) => {
        if (res?.detail === "Invalid authentication token") {
          localStorage.removeItem("tokens");
          document.cookie =
            "isSignin=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
          router.push("/signin");
          toast.error("Session expired. Please sign in again.");
          return;
        }
        setUser({
          id: res?.user?.id,
          first_name: res?.user?.first_name,
          last_name: res?.user?.last_name,
          email: res?.user?.email,
          merchant_id: res?.user?.merchant_id,
          role: res?.user?.role,
        });
      })
      .catch((e) => {
        setUser({
          id: "",
          first_name: "",
          last_name: "",
          email: "",
          password: "",
          merchant_id: "",
          role: "",
        });
      });
  }, []);

  return (
    <>
      <STORE.Provider value={storeObj}>{children}</STORE.Provider>
    </>
  );
}
