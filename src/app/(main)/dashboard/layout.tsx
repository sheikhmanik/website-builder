import type { Metadata } from "next";
import { AuthContextProvider } from "./context/auth_context";
import { RestaurantContextProvider } from "./context/restaurant_context";
// import { ToastContainer } from "react-toastify";
import AdminNavigation from "./components/navigation";
import { SupabaseContextProvider } from "./context/supabase_context";

export const metadata: Metadata = {
  title: "Fuvii | Admin Dashboard",
  description: "Fuvii | Admin Dashboard",
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthContextProvider>
      <RestaurantContextProvider>
        <SupabaseContextProvider>
          <div className="w-full h-dvh flex flex-col sm:flex-row">
            <AdminNavigation />
            <div className="flex-1 w-full h-full overflow-auto px-3.5 sm:px-8 py-5">
              {children}
            </div>
          </div>
        </SupabaseContextProvider>
      </RestaurantContextProvider>
    </AuthContextProvider>
  );
}
