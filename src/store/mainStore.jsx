import { createContext } from "react";
export const STORE = createContext();
function MainStore({ children }) {
  let storeObj = {
    user: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
  };
  return (
    <>
      <STORE.Provider></STORE.Provider>
    </>
  );
}
