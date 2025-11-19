"use client";
import { authMe } from "@/api/account";
import { createContext, useEffect, useState } from "react";
export const STORE = createContext();
export function MainStore({ children }) {
  const [user, setUser] = useState({
    id: "",
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    merchant_id: "",
    role: "",
  });

  const storeObj = {
    user,
    setUser,
  };
  // useEffects for API Calls
  useEffect(() => {
    // let access_token = JSON.parse(localStorage.getItem("tokens"))?.access_token?.trim();
    let access_token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIwNzU2M2YzYy1lOTA2LTQzYjYtYTUxOS04MzYzODRhYWRhNTkiLCJtZXJjaGFudF9pZCI6Ijg2MjU4ZmIxLWNmZTktNDZlYy1iYThlLTIwYTM1YjI1MWI3OCIsInJvbGVzIjpbIm1lcmNoYW50Il0sInNlc3Npb25faWQiOiI3Njc0YjBkNS00OWUyLTQ0MDktYjM2OS1jOTA2MDhkN2YyZGYiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwibWZhX2NvbXBsZXRlZCI6dHJ1ZSwiaWF0IjoxNzYzNTU5MDQ5LCJleHAiOjE3NjM1NTk5NDksImF1ZCI6InBvcnRhbCIsImlzcyI6ImlvZ3VhcmQiLCJ0cmFjZV9pZCI6ImIxZDUwMzE0ZDY1MjQzMWM5NWJlZGE0OWQ2ZGViYjk2In0.G2n1BGX2dkYFG6QzCdqlHoIlI2BG-qjBdc0UZuj2vRE";
    authMe(access_token)
      .then((res) => {
        setUser({
          id: res.id,
          firstName: res?.first_name,
          lastName: res?.last_name,
          email: res?.email,
          merchant_id: res?.merchant_id,
          role: res?.role,
        });
      })
      .catch((e) => {
        setUser({
          id: "",
          firstName: "",
          lastName: "",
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
