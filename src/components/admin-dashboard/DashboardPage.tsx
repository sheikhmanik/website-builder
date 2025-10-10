"use client";

import Image from "next/image";
import { useState } from "react";
import Dashboard from "./comps/Dashboard";
import Activity from "./comps/Activity";
import Restaurants from "./comps/Restaurants";
import NewSignups from "./comps/Signups";

export default function DashboardPage() {

  const tabs = [
    "Dashboard",
    "Activity",
    "TotalRestaurants",
    "NewSignups",
  ];
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div className="w-full max-w-7xl mx-auto px-5">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-5 w-full">
        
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
                {tab === "TotalRestaurants" ? "Total Restaurants" :
                tab === "NewSignups" ? "New Signups" :
                tab}
              </button>
            ))}
            <button className="w-full py-4 rounded-lg text-start px-5 font-medium cursor-pointer text-[#24242D]">
              Log Out
            </button>
          </div>
        </div>

        <div className="md:col-span-4">
          {activeTab === "Dashboard" && (
            <Dashboard/>
          )}
          {activeTab === "Activity" && (
            <Activity/>
          )}
          {activeTab === "TotalRestaurants" && (
            <Restaurants/>
          )}
          {activeTab === "NewSignups" && (
            <NewSignups/>
          )}
        </div>
        
      </div>
    </div>
  )
}
