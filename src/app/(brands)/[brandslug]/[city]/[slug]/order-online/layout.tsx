import "./globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { UserContextProvider } from "./context/user_context";
import { AlertProvider } from "./context/alert_context";
import { FirebaseContextProvider } from "./context/firebase_context";
import { LocationContextProvider } from "./context/location_context";
import { DineinContextProvider } from "./context/dinein_order";
import { ToastContainer } from "react-toastify";

export default function OrderOnlineRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AlertProvider>
        <LocationContextProvider>
          <UserContextProvider>
            <FirebaseContextProvider>
              <DineinContextProvider>{children}</DineinContextProvider>
            </FirebaseContextProvider>
          </UserContextProvider>
        </LocationContextProvider>
      </AlertProvider>
      <ToastContainer />
    </>
  );
}
