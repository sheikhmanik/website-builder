"use client";

import { format } from "date-fns";
import { SquarePen } from "lucide-react";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; // import default styles

export default function Profile() {
  const [isOpenCalender, setIsOpenCalendar] = useState(false);
  const [dob, setDob] = useState<Date | null>(null);
  const [dietaryPreference, setDietaryPreference] = useState("veg");

  return (
    <div className="flex items-center justify-center md:items-start md:justify-start">
      <div className="flex flex-col items-center justify-center md:items-start w-full max-w-md gap-5 sm:gap-7">
        <div className="flex flex-col gap-2 w-full text-[#999999]">
          <p className="pl-3 text-xl font-semibold text-[#444444]">Name</p>
          <div className="w-full flex items-center justify-between gap-3 pr-3 border border-[#DDDDDD] rounded-lg">
            <input
              type="text"
              placeholder="Akashkumar"
              className="py-3 border-solid border-[1px] border-[#ccc] rounded-md outline-0 w-full pl-3"
            />
            {/* <SquarePen size={18} /> */}
          </div>
        </div>

        <div className="flex flex-col gap-2 w-full text-[#999999]">
          <p className="pl-3 text-xl font-semibold text-[#444444]">Gender</p>
          <div className="w-full flex items-center justify-between gap-3 pr-3 border border-[#DDDDDD] rounded-lg">
            <select className="appearance-none outline-0 w-full py-3 pl-3 border-solid border-[1px] border-[#ccc] rounded-md">
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            {/* <SquarePen size={18} /> */}
          </div>
        </div>

        <div className="flex flex-col gap-2 w-full text-[#999999]">
          <p className="pl-3 text-xl font-semibold text-[#444444]">
            Date of Birth
          </p>
          <div
            className="w-full flex items-center justify-between gap-3 pr-3 border border-[#DDDDDD] rounded-lg"
            onClick={() => setIsOpenCalendar(!isOpenCalender)}
          >
            <button className="w-full py-3 pl-3">
              {dob ? format(dob, "dd MMMM, yyyy") : "Select date"}
            </button>
            {/* <SquarePen size={18} /> */}
          </div>
          {isOpenCalender && (
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-center justify-center w-full gap-2">
              <div>
                <DatePicker
                  selected={dob}
                  onChange={(date: Date | null) => {
                    if (date) {
                      setDob(date);
                      setIsOpenCalendar(false);
                    }
                  }}
                  inline // shows the calendar inline instead of a popup
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2 w-full text-[#999999]">
          <p className="pl-3 text-xl font-semibold text-[#444444]">
            Dietary Preference
          </p>
          <div className="w-full flex items-center justify-between border border-[#DDDDDD] rounded-lg font-medium">
            <button
              onClick={() => setDietaryPreference("veg")}
              className={`${
                dietaryPreference === "veg"
                  ? "bg-[#7061F0] text-white"
                  : "text-[#999999]"
              } w-1/2 py-3 pl-3 rounded-tl-lg rounded-bl-lg`}
            >
              Vegetarian
            </button>
            <button
              onClick={() => setDietaryPreference("nonVeg")}
              className={`${
                dietaryPreference === "nonVeg"
                  ? "bg-[#7061F0] text-white"
                  : "text-[#999999]"
              } w-1/2 py-3 pl-3 rounded-tr-lg rounded-br-lg`}
            >
              Non Vegetarian
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2 w-full text-[#999999]">
          <p className="pl-3 text-xl font-semibold text-[#444444]">
            Mobile Number
          </p>
          <div className="w-full flex items-center justify-between gap-3 pr-3 border border-[#DDDDDD] rounded-lg">
            <input
              type="text"
              placeholder="9876543210"
              className="py-3 border-solid border-[1px] border-[#ccc] rounded-md outline-0 w-full pl-3"
            />
            {/* <SquarePen size={18} /> */}
          </div>
        </div>

        <div className="flex flex-col gap-2 w-full text-[#999999]">
          <p className="pl-3 text-xl font-semibold text-[#444444]">Email ID</p>
          <div className="w-full flex items-center justify-between gap-3 pr-3 border border-[#DDDDDD] rounded-lg">
            <input
              type="text"
              placeholder="abcd@gmail.com"
              className="py-3 border-solid border-[1px] border-[#ccc] rounded-md outline-0 w-full pl-3"
            />
            {/* <SquarePen size={18} /> */}
          </div>
        </div>
      </div>
    </div>
  );
}
