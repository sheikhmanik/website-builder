import type { Metadata } from "next";
import "./globals.css";
import { UserContextProvider } from "./context/user_context";
import { ToastContainer } from "react-toastify";

export const metadata: Metadata = {
  title: "Book a Table",
  description: "Book a Table",
};

export default function BookTableRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <UserContextProvider>{children}</UserContextProvider>
      <ToastContainer />
    </>
  );
}
