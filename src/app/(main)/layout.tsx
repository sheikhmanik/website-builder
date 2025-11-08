"use client";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import WebsiteFooter from "@/components/footer";
import WebsiteHeader from "@/components/header";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import { ToastContainer } from "react-toastify";
import { UserContextProvider } from "@/context/user_context";
import { AlertProvider } from "@/context/alert_context";
import { FirebaseContextProvider } from "@/context/firebase_context";
import { LocationContextProvider } from "@/context/location_context";
import { DineinContextProvider } from "@/context/dinein_order";
// import { ThemeProvider } from "./website-builder/demo/components/store/ThemeContext";
import { ModalProvider } from "./website-builder/demo/components/store/Modal";
import { RestaurantContextProvider } from "@/context/restaurant_context";
import { CustomerContextProvider } from "@/context/customer_auth_context";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// export const metadata: Metadata = {
//   title: "Fuvii",
//   description:
//     "Fuvii helps restaurants grow with AI agents for SEO, online orders, reservations & reviews. Build your restaurant website, Boost Google rankings & attract more customers.",
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isSiteBuildeDemo =
    pathname.indexOf("/website-builder/demo") >= 0 ||
    pathname.indexOf("/gbp/setup") >= 0 ||
    pathname.indexOf("/dashboard") >= 0;

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* <Navbar /> */}
        <SessionProvider>
          <AlertProvider>
            <LocationContextProvider>
              <UserContextProvider>
                <CustomerContextProvider>
                  <RestaurantContextProvider>
                    <FirebaseContextProvider>
                      <DineinContextProvider>
                        <ModalProvider>
                          {/* <ThemeProvider> */}
                          {!isSiteBuildeDemo && <WebsiteHeader />}
                          <div className="w-full">{children}</div>
                          {!isSiteBuildeDemo && <WebsiteFooter />}
                          {/* </ThemeProvider> */}
                        </ModalProvider>
                      </DineinContextProvider>
                    </FirebaseContextProvider>
                  </RestaurantContextProvider>
                </CustomerContextProvider>
              </UserContextProvider>
            </LocationContextProvider>
          </AlertProvider>
        </SessionProvider>
        <ToastContainer />

        {process.env.NODE_ENV === "production" && (
          <Script
            id="microsoft-clarity"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
              (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "u2wg7xrvm8");
            `,
            }}
          />
        )}
      </body>
    </html>
  );
}
