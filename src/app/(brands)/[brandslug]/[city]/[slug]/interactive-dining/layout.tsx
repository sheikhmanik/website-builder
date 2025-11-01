import { ToastContainer } from "react-toastify";
import { AlertProvider } from "../order-online/context/alert_context";
import { LocationContextProvider } from "../order-online/context/location_context";
import { UserContextProvider } from "../order-online/context/user_context";
import { FirebaseContextProvider } from "../order-online/context/firebase_context";
import { DineinContextProvider } from "../order-online/context/dinein_order";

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
