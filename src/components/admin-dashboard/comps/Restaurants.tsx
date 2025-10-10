"use client";

import { Calendar, Filter, Search, SquarePen } from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; // import default styles

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Restaurants() {

  const [isOpenCalender, setIsOpenCalendar] = useState(false);

  // 🟩 1️⃣ Chart 1 — Digital Foundation
  const data1 = {
    labels: ["Interactive Dining", "Takeout", "Table Reservations", "Delivery"],
    datasets: [
      {
        label: "Orders",
        data: [125, 125, 125, 125],
        backgroundColor: "#F1A82F", // orange
      },
      {
        label: "Revenue",
        data: [4100, 5300, 2650, 4100],
        backgroundColor: "#4ADE80", // green
      },
    ],
  };
  const options1 = {
    responsive: true,
    maintainAspectRatio: false,
    barThickness: 30, // 📱 smaller bars on mobile
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      title: {
        display: true,
        text: "Digital Foundation",
        align: "start",
        font: {
          size: 18,
          weight: "bold",
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const value = context.parsed.y;
            return value.toLocaleString("en-IN");
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: number) => value.toLocaleString("en-IN"),
        },
        grid: { color: "#eee" },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  // 🟦 2️⃣ Chart 2 — Reputation & SEO
  const options2 = {
    responsive: true,
    maintainAspectRatio: false,
    barThickness: 30, // 📱 smaller bars on mobile
    plugins: {
      legend: { position: "top" as const },
      title: {
        display: true,
        text: "Reputation & SEO",
        align: "start",
        font: {
          size: 18,
          weight: "bold",
        },
      },
    },
  };
  const data2 = {
    labels: ["Reviews Collected", "GBP Posts Made", "Auto Replies Sent"],
    datasets: [
      {
        label: "Reputation & SEO",
        data: [4100, 5300, 2659],
        backgroundColor: "rgba(34, 197, 94, 0.6)", // Tailwind green-500
      },
    ],
  };

  // 🟧 3️⃣ Chart 3 — Marketing & Retention
  const options3 = {
    responsive: true,
    maintainAspectRatio: false,
    barThickness: 30, // 📱 smaller bars on mobile
    plugins: {
      legend: { position: "top" as const },
      title: {
        display: true,
        text: "Marketing & Retention",
        align: "start",
        font: {
          size: 18,
          weight: "bold",
        },
      },
    },
  };
  const data3 = {
    labels: ["Retention messages sent", "Retention emails sent", "Retention whatsapp sent", "Social posts made", "Loyalty redemptions", "Referrals made"],
    datasets: [
      {
        label: "Marketing & Retention",
        data: [4100, 5300, 2650, 2650, 2650, 2650],
        backgroundColor: "rgba(245, 158, 11, 0.6)", // Tailwind amber-500
      },
    ],
  };

  const data = [
    {restaurantsName: "McDonalds", outlet: "Anna Nagar", orders: 5800, value: 15400, subscription: "Monthly", paymentStatus: "Paid" },
    {restaurantsName: "Resto Cafe", outlet: "Saidapet", orders: 5600, value: 15400, subscription: "Monthly", paymentStatus: "Yet to Pay" },
    {restaurantsName: "McDonalds", outlet: "Alwarpet", orders: 4350, value: 21000, subscription: "Yearly", paymentStatus: "Paid" },
    {restaurantsName: "Dingul Thalapakatti", outlet: "Pudhupet", orders: 3700, value: 15400, subscription: "Monthly", paymentStatus: "Paid" },
    {restaurantsName: "Haven Sampoorna", outlet: "Alandur", orders: 3400, value: 15400, subscription: "Monthly", paymentStatus: "Paid" },
    {restaurantsName: "KFC Anna Nagar", outlet: "Velachery", orders: 2990, value: 15400, subscription: "Monthly", paymentStatus: "Paid" },
    {restaurantsName: "McDonalds", outlet: "Royapuram", orders: 2500, value: 15400, subscription: "Free", paymentStatus: "Free" },
    {restaurantsName: "McDonalds", outlet: "Vadapalani", orders: 2450, value: 15400, subscription: "Free", paymentStatus: "Free" },
  ];

  return (
    <div className="flex flex-col items-start justify-start w-full h-full pt-5">
        
      <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-5">
        <div className="w-full lg:w-1/2 flex items-end justify-between">
          <div className="flex flex-col items-start justify-start">
            <p className="text-2xl font-semibold">Total Restaurants</p>
            <p className="text-lg font-medium">Today</p>
          </div>
          <div className="w-full lg:w-1/2 flex items-end justify-between">
            <div
              className="flex gap-1 items-center justify-center border rounded-md p-1 cursor-pointer"
              onClick={() => setIsOpenCalendar(!isOpenCalender)}
            >
              <Calendar size={14} />
              <p className="text-xs">21 Jun 2025  -  21 Dec 2025</p>
            </div>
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

      {isOpenCalender && (
        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-center justify-center w-full py-5 gap-2">
          <div>
            <DatePicker
              inline // shows the calendar inline instead of a popup
            />
          </div>
          <p className="text-xs">To</p>
          <div>
            <DatePicker
              inline // shows the calendar inline instead of a popup
            />
          </div>
        </div>
      )}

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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 pt-10 w-full">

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

      <div className="flex flex-col gap-5 sm:gap-7 lg:gap-10 pt-10 w-full">
        <div className="w-full h-[250px] sm:h-[350px] lg:h-[400px] flex items-center justify-center">
          <Bar options={options1} data={data1} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-5">
        <div className="lg:col-span-2 w-full h-[250px] sm:h-[350px] lg:h-[400px] flex items-center justify-center">
          <Bar options={options2} data={data2} />
        </div>
        <div className="lg:col-span-4 w-full h-[250px] sm:h-[350px] lg:h-[400px] flex items-center justify-center">
          <Bar options={options3} data={data3} />
        </div>
        </div>
      </div>

      <div className="w-full bg-white rounded-md p-3 shadow-sm border border-gray-200 overflow-hidden mt-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 gap-3">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-[#999999]">TOP RESTAURANTS LIST</h2>
            <button className="flex items-center gap-1 text-sm bg-gray-100 px-2.5 py-1.5 rounded-md hover:bg-gray-200">
              <Calendar className="w-4 h-4" /> Today
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="w-full sm:w-44 pl-8 pr-3 py-1.5 border rounded-md text-sm focus:ring-1 focus:ring-gray-300 outline-none"
              />
            </div>
            <button className="flex items-center gap-1 border rounded-md px-2.5 py-1.5 text-sm hover:bg-gray-50">
              <Filter className="w-4 h-4" /> Filter
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border-t">
            <thead className="text-gray-800">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Restaurant Name</th>
                <th className="text-left px-4 py-3 font-medium">Outlet</th>
                <th className="text-left px-4 py-3 font-medium">Today’s Orders</th>
                <th className="text-left px-4 py-3 font-medium">Order Value</th>
                <th className="text-left px-4 py-3 font-medium">Subscription</th>
                <th className="text-left px-4 py-3 font-medium">Payment Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr
                  key={i}
                  className="border-t hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 text-gray-700">{row.restaurantsName}</td>
                  <td className="px-4 py-3 text-gray-700">{row.outlet}</td>
                  <td className="px-4 py-3 text-gray-700">{row.orders.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-700">{row.value.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-700">{row.subscription}</td>
                  <td className={`${row.paymentStatus === "Paid" ? "text-[#09BB00]" : row.paymentStatus === "Free" ? "text-black" : "text-[#E40000]"} px-4 py-3`}>{row.paymentStatus}</td>
                  <td className="px-4 py-3 flex items-center justify-center gap-1 text-[#1E73E8]">
                    <SquarePen size={16} /> Edit
                  </td>
                  <td className="px-4 py-3 text-[#1E73E8]">Detailed Overview</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}