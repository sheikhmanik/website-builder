"use client";
import { AlertProvider } from "@/context/alert_context";
import { CustomerContextProvider } from "@/context/customer_auth_context";
import { FirebaseContextProvider } from "@/context/firebase_context";
import Chatbot from "./Chatbot";

export default function ChatbotWindow() {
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
