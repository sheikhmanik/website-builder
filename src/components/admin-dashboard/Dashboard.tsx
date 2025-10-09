"use client";

import { Calendar, Filter } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Dashboard() {

  const tabs = [
    "Dashboard",
    "Activity",
    "TotalRestaurants",
    "NewSignups",
    "LogOut",
  ];
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div className="w-full max-w-7xl mx-auto px-5">
      <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-10 w-full h-full">
        
        <div className="w-full md:max-w-[300px] h-full md:border-r-3 border-[#F1EFFF] pr-2 flex flex-col items-start justify-start">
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
                tab === "LogOut" ? "Log Out" :
                tab}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col items-start justify-start w-full h-full pt-5">
          
          <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-5">
            <div className="w-full lg:w-1/2 flex items-end justify-between">
              <div className="flex flex-col items-start justify-start">
                <p className="text-2xl font-semibold">Admin Dashboard</p>
                <p className="text-lg font-medium">Today</p>
              </div>
              <div className="flex gap-1 items-center justify-center">
                <Calendar size={16} />
                <p className="text-sm">21 Jun 2025  -  21 Dec 2025</p>
              </div>
            </div>
            <div className="w-full lg:w-1/2 flex items-end justify-between gap-3">
              <div className="flex flex-col items-start justify-start w-2/3 gap-1 pt-5 text-[#999999]">
                <label className="pl-1 text-black">Choose Restaurant</label>
                <select className="w-full px-4 py-[14px] rounded-lg border border-[#999999] text-black">
                  <option value="Select outlet" disabled>Select outlet</option>
                  <option value="Anna Nagar">Anna Nagar</option>
                  <option value="XYZ outlet">XYZ outlet</option>
                </select>
              </div>
              <div className="flex items-center justify-center w-1/3 px-4 py-[12px] rounded-lg border border-[#999999] gap-2">
                <Filter size={16} />
                <p>Filter</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 pt-10 w-full">
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center bg-[#405FF0] p-3 text-white rounded-md">
              <p className="">Total Businesses</p>
              <p className="text-2xl font-semibold">50</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center bg-[#1CC0CB] p-3 text-white rounded-md">
              <p className="">Total Outlets</p>
              <p className="text-2xl font-semibold">200</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center bg-[#46D822] p-3 text-white rounded-md">
              <p className="">Today’s Orders</p>
              <div className="text-2xl font-semibold flex items-end gap-[2px]">
                <p>7500</p>
                <span className="text-xs pb-[2px]">Orders</span>
              </div>
              <p className="text-2xl font-semibold">₹2,11,23,500</p>
            </div>

            <div className="flex flex-col text-start items-start min-h-24 justify-center bg-[#F1A82F] p-3 text-white rounded-md">
              <p className="">New Signups</p>
              <p className="text-2xl font-semibold">125</p>
            </div>

            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Table Reservations</p>
              <div className="text-2xl font-semibold flex items-end gap-[2px]">
                <p>650</p>
                <span className="text-xs pb-[2px]">Orders</span>
              </div>
              <p className="text-2xl font-semibold">₹2,50,000</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Interactive Dining Orders</p>
              <div className="text-2xl font-semibold flex items-end gap-[2px]">
                <p>780</p>
                <span className="text-xs pb-[2px]">Orders</span>
              </div>
              <p className="text-2xl font-semibold">₹2,50,000</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Takeout Orders</p>
              <div className="text-2xl font-semibold flex items-end gap-[2px]">
                <p>5000</p>
                <span className="text-xs pb-[2px]">Orders</span>
              </div>
              <p className="text-2xl font-semibold">₹2,50,000</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Delivery Orders</p>
              <div className="text-2xl font-semibold flex items-end gap-[2px]">
                <p>3000</p>
                <span className="text-xs pb-[2px]">Orders</span>
              </div>
              <p className="text-2xl font-semibold">₹2,50,000</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Reviews Collected</p>
              <p className="text-2xl font-semibold">10250</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">GBP Posts Made</p>
              <p className="text-2xl font-semibold">760</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Auto Replies Sent</p>
              <p className="text-2xl font-semibold">9500</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Smart Upsell Added</p>
              <p className="text-2xl font-semibold">750</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Retention Messages Sent</p>
              <p className="text-2xl font-semibold">7500</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Retention Emails Sent</p>
              <p className="text-2xl font-semibold">120</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Retention Whatsapp Sent</p>
              <p className="text-2xl font-semibold">120</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Referrals Made</p>
              <p className="text-2xl font-semibold">120</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Social Posts Made</p>
              <p className="text-2xl font-semibold">2350</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Loyalty Redemptions</p>
              <p className="text-2xl font-semibold">370</p>
            </div>
            
            <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
              <p className="text-[#999999]">Website’s Live</p>
              <p className="text-2xl font-semibold">120</p>
            </div>
            
          </div>

        </div>
      </div>
    </div>
  )
}
