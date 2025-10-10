"use client";

import { Calendar, Filter, Search } from "lucide-react";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; // import default styles

export default function NewSignups() {

  const [isOpenCalender, setIsOpenCalendar] = useState(false);

  const data = [
    { name: "Haven Sampoorna", mobileNumber: "+91 9876543210", email: "admin@havens.com", stepsCompleted: "All", plan: "Pro", conversionStatus: "Converted" },
    { name: "Haven Sampoorna", mobileNumber: "+91 9876543210", email: "admin@havens.com", stepsCompleted: "All", plan: "Free", conversionStatus: "Yet to Conver" },
    { name: "Haven Sampoorna", mobileNumber: "+91 9876543210", email: "admin@havens.com", stepsCompleted: "All", plan: "Pro", conversionStatus: "Converted" },
    { name: "Haven Sampoorna", mobileNumber: "+91 9876543210", email: "admin@havens.com", stepsCompleted: "3", plan: "Free", conversionStatus: "Converted" },
    { name: "Haven Sampoorna", mobileNumber: "+91 9876543210", email: "admin@havens.com", stepsCompleted: "7", plan: "Free", conversionStatus: "Converted" },
    { name: "Haven Sampoorna", mobileNumber: "+91 9876543210", email: "admin@havens.com", stepsCompleted: "8", plan: "Free", conversionStatus: "Converted" },
    { name: "Haven Sampoorna", mobileNumber: "+91 9876543210", email: "admin@havens.com", stepsCompleted: "2", plan: "Pro", conversionStatus: "Converted" },
    { name: "Haven Sampoorna", mobileNumber: "+91 9876543210", email: "admin@havens.com", stepsCompleted: "5", plan: "Pro", conversionStatus: "Converted" },
  ];

  return (
    <div className="flex flex-col items-start justify-start w-full h-full pt-5">
        
      <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-5">
        <div className="w-full lg:w-1/2 flex items-end justify-between">
          <div className="flex flex-col items-start justify-start">
            <p className="text-2xl font-semibold">New Signups</p>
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
          <p className="">Total Signups</p>
          <p className="text-2xl font-semibold">7000</p>
        </div>
        
        <div className="flex flex-col text-start items-start min-h-24 justify-center bg-[#1CC0CB] p-3 text-white rounded-md">
          <p className="">New Signups (Today)</p>
          <p className="text-2xl font-semibold">350</p>
        </div>
        
        <div className="flex flex-col text-start items-start min-h-24 justify-center bg-[#46D822] p-3 text-white rounded-md">
          <p className="">Conversions (Pro)</p>
          <div className="text-2xl font-semibold flex items-end gap-[2px]">
            <p>6500</p>
          </div>
        </div>

        <div className="flex flex-col text-start items-start min-h-24 justify-center bg-[#F1A82F] p-3 text-white rounded-md">
          <p className="">Pending Onboarding Yet to complete setup</p>
          <p className="text-2xl font-semibold">7500</p>
        </div>
        
      </div>

      <div className="w-full bg-white rounded-md p-3 shadow-sm border border-gray-200 overflow-hidden mt-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 gap-3">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-[#999999]">New Signups</h2>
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
            <thead className="bg-gray-50 text-gray-800">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Name</th>
                <th className="text-left px-4 py-3 font-medium">Mobile Number</th>
                <th className="text-left px-4 py-3 font-medium">Email</th>
                <th className="text-left px-4 py-3 font-medium">Steps Completed</th>
                <th className="text-left px-4 py-3 font-medium">Plan</th>
                <th className="text-left px-4 py-3 font-medium">Conversion Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr
                  key={i}
                  className="border-t hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 text-gray-700">{row.name}</td>
                  <td className="px-4 py-3 text-gray-700">{row.mobileNumber}</td>
                  <td className="px-4 py-3 text-gray-700">{row.email}</td>
                  <td className="px-4 py-3 text-gray-700">{row.stepsCompleted}</td>
                  <td className="px-4 py-3 text-gray-700">{row.plan}</td>
                  <td className={`${row.conversionStatus === "Converted" ? "text-[#09BB00]" : "text-[#E40000]"} px-4 py-3`}>{row.conversionStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <button className="bg-[#1E73E8] text-white px-5 py-2 mt-4 font-bold rounded-md text-sm">Download Report</button>

    </div>
  )
}