"use client";
import { AlertProvider } from "@/context/alert_context";
import { CustomerContextProvider } from "@/context/customer_auth_context";
import { FirebaseContextProvider } from "@/context/firebase_context";
import Chatbot from "./Chatbot";
import { usePathname } from "next/navigation";

export default function ChatbotWindow() {
  const pathname = usePathname();

  if (pathname.includes("apollos-cafe")) {
    return null;
  }

  return (
    <AlertProvider>
      <CustomerContextProvider>
        <FirebaseContextProvider>
          <Chatbot />
        </FirebaseContextProvider>
      </CustomerContextProvider>
    </AlertProvider>
  );
}
