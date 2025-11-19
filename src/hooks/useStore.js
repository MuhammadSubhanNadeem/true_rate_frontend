"use client";
import { STORE } from "@/store/mainStore";
import { useContext } from "react";

export function useStore() {
  let store = useContext(STORE);
  return store;
}
