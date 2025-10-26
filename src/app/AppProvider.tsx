"use client";
import { createContext, useContext, useState } from "react";

export const AppContext = createContext({
  sessionToken: '',
  setSessionToken: (token: string) => {},
});

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};

export default function AppProvider({
  children,
  inittalSessionToken = "",
}: {
  children: React.ReactNode;
  inittalSessionToken?: string;
}) {
  const [sessionToken, setSessionToken] = useState(inittalSessionToken);
  return (
    <AppContext.Provider value={{ sessionToken, setSessionToken }}>
      {children}
    </AppContext.Provider>
  );
}
