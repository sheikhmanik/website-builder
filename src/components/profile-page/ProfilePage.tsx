"use client";

import Image from "next/image";
import { use, useEffect, useState } from "react";
import Profile from "./comps/Profile";
import LoyaltyPoints from "./comps/Loyalty";
import OrderHistory from "./comps/Order";
import Bookings from "./comps/Bookings";
import { useUser } from "@/app/(brands)/[brandslug]/[city]/[slug]/order-online/context/user_context";
import axios from "axios";
import BookingHistory from "./comps/Bookings";

export default function ProfilePage({
  params,
}: {
  params: Promise<{ brandslug: string }>;
}) {
  const tabs = ["Profile", "LoyaltyPoints", "OrderHistory", "Bookings"];
  const [activeTab, setActiveTab] = useState("Profile");
  const [restaurants, setRestaurants] = useState<
    {
      id: string;
      name: string;
      area: string;
      city: string;
      slug: string;
      brandId: string;
    }[]
  >([]);
  const { logout } = useUser();
  const payload = use(params);

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    const { data } = await axios.post(
      "https://api.fuvii.com/brand/slug/restaurants",
      {
        slug: payload.brandslug.includes("demo-")
          ? "zwarma-brand"
          : payload.brandslug,
      }
    );
    setRestaurants(data);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-5 bg-white rounded-md border-solid border-[1px] border-[#ccc] py-5">
      <div className="grid grid-cols-1 md:grid-cols-7 gap-5 w-full">
        <div className="w-full md:col-span-2 h-full md:border-r-3 border-[#F1EFFF] pr-2 flex flex-col items-start justify-start">
          <div className="w-full flex flex-col items-start">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full py-4 rounded-lg text-start px-5 font-medium cursor-pointer ${
                  activeTab === tab
                    ? "bg-[#F1EFFF] text-[#7061F0]"
                    : "text-[#24242D]"
                }`}
              >
                {tab === "LoyaltyPoints"
                  ? "Loyalty Points"
                  : tab === "OrderHistory"
                  ? "Order History"
                  : tab}
              </button>
            ))}
            <button
              onClick={() => {
                const resp = confirm("Do you want to logout?");
                if (resp) {
                  logout(() => {
                    const loc = document.location.href;
                    document.location.href = loc.replace("/profile", "");
                  });
                }
              }}
              className="w-full py-4 rounded-lg text-start px-5 font-medium cursor-pointer text-[#24242D]"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="md:col-span-5 mt-5">
          {activeTab === "Profile" && <Profile />}
          {activeTab === "LoyaltyPoints" && (
            <LoyaltyPoints brandId={restaurants?.[0]?.brandId} />
          )}
          {activeTab === "OrderHistory" && (
            <OrderHistory brandId={restaurants?.[0]?.brandId} />
          )}
          {activeTab === "Bookings" && (
            <BookingHistory brandId={restaurants?.[0]?.brandId} />
          )}
        </div>
      </div>
    </div>
  );
}
