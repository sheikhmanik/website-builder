"use client";

import Image from "next/image";
import { useState } from "react";
import Profile from "./comps/Profile";
import LoyaltyPoints from "./comps/Loyalty";
import OrderHistory from "./comps/Order";
import Bookings from "./comps/Bookings";

export default function ProfilePage() {

  const tabs = [
    "Profile",
    "LoyaltyPoints",
    "OrderHistory",
    "Bookings",
  ];
  const [activeTab, setActiveTab] = useState("Profile");

  return (
    <div className="w-full max-w-7xl mx-auto px-5">
      <div className="grid grid-cols-1 md:grid-cols-7 gap-5 w-full">
        
        <div className="w-full md:col-span-2 h-full md:border-r-3 border-[#F1EFFF] pr-2 flex flex-col items-start justify-start">
          <Image
            alt="" 
            width={500} 
            height={500} 
            src="/images/fuvii.png" 
            className="w-16"
          />
          <div className="w-full flex flex-col items-start mt-7">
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
                {tab === "LoyaltyPoints" ? "Loyalty Points" :
                tab === "OrderHistory" ? "Order History" :
                tab}
              </button>
            ))}
            <button className="w-full py-4 rounded-lg text-start px-5 font-medium cursor-pointer text-[#24242D]">
              Log Out
            </button>
          </div>
        </div>

        <div className="md:col-span-5 mt-5">
          {activeTab === "Profile" && (
            <Profile/>
          )}
          {activeTab === "LoyaltyPoints" && (
            <LoyaltyPoints/>
          )}
          {activeTab === "OrderHistory" && (
            <OrderHistory/>
          )}
          {activeTab === "Bookings" && (
            <Bookings/>
          )}
        </div>
        
      </div>
    </div>
  )
}