"use client";

import Image from "next/image";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useWebsiteData } from "../../store/WebsiteDataContext";
import { useFont } from "../../store/FontContext";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
  buttonStyle: "filled" | "bordered";
};

export default function TableReservation() {

  const { secondaryFont } = useFont();

  const fallbackTableReserveData = {
    layout: 1,
    address: "97, 3rd Ave, Block Q, Anna Nagar, Chennai, Tamil Nadu 600040",
    image: "/images/haven-map.png"
  }

  const { data, loading } = useWebsiteData();
  
  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const tableReservationData = homepage?.data?.tableReservation;

  const { layout, address, image, buttons } = { ...fallbackTableReserveData, ...tableReservationData };

  const [isDateTimeOpen, setIsDateTimeOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [finalDateTime, setFinalDateTime] = useState<Date | null>(null);

  const hourlyTimes = Array.from({ length: 24 }, (_, i) => {
    const hour = i % 12 === 0 ? 12 : i % 12;
    const period = i < 12 ? "AM" : "PM";
    return `${hour}:00 ${period}`;
  });

  const handleSave = () => {
    if (selectedDate && selectedTime) {
      const [hourString, meridian] = selectedTime.split(" ");
      const [hour] = hourString.split(":").map(Number);
      let hours = hour;
      if (meridian === "PM" && hour < 12) hours += 12;
      if (meridian === "AM" && hour === 12) hours = 0;

      const newDate = new Date(selectedDate);
      newDate.setHours(hours, 0, 0, 0);
      setFinalDateTime(newDate);
    }
    setIsDateTimeOpen(false);
  };

  return (
    <div className="relative container mx-auto px-5">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* LEFT SIDE */}
        <div className="bg-[#2A514E] flex flex-col items-center justify-center py-10 px-7 text-white gap-5">
          <p className="font-bold text-white text-xl sm:text-2xl md:text-3xl">
            Make a Reservation
          </p>
  
          {/* Outlet */}
          <div className="flex flex-col items-start justify-start w-full gap-1 pt-5">
            <label className="font-medium pl-1">Choose outlet</label>
            <select className="w-full px-4 py-[14px] rounded-lg bg-[#417f79]">
              <option value="Select outlet" disabled>
                Select outlet
              </option>
              <option value="Anna Nagar">Anna Nagar</option>
              <option value="XYZ outlet">XYZ outlet</option>
            </select>
          </div>
  
          {/* Name */}
          <input
            type="text"
            placeholder="Your name"
            className="px-4 py-3 bg-[#417f79] rounded-lg w-full mt-4"
          />
  
          {/* Mobile */}
          <input
            type="text"
            placeholder="Your mobile number"
            className="px-4 py-3 bg-[#417f79] rounded-lg w-full mt-4"
          />
  
          {/* Guests */}
          <select className="w-full px-4 py-[14px] rounded-lg bg-[#417f79] mt-4">
            <option value="Select outlet" disabled>
              No. of guests
            </option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
  
          {/* Date & Time Picker */}
          <div className="relative w-full mt-4">
            <button
              onClick={() => setIsDateTimeOpen(!isDateTimeOpen)}
              className="bg-[#417f79] font-medium px-6 py-3 rounded-lg w-full"
            >
              {finalDateTime
                ? `${finalDateTime.toLocaleString()}`
                : "Select Date & Time"}
            </button>
  
            {isDateTimeOpen && (
              <div className="absolute z-10 flex flex-col top-13 w-full gap-3 bg-[#417f79] p-5 rounded-lg">
                <div className="flex flex-col sm:flex-row items-stretch justify-between w-full gap-2">
                  {/* Date */}
                  <div className="w-auto sm:h-[275px] bg-white rounded-sm self-center p-1 flex items-center justify-center">
                    <DatePicker
                      selected={selectedDate}
                      onChange={(date) => setSelectedDate(date)}
                      inline
                    />
                  </div>
  
                  {/* Time */}
                  <div className="w-full overflow-y-auto bg-white h-[275px] rounded-sm">
                    {hourlyTimes.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`w-full text-left px-4 py-2 ${
                          selectedTime === time
                            ? "bg-[#1E73E8] text-white"
                            : "bg-white text-gray-700 hover:bg-[#1E73E8] hover:text-white"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
  
                {/* Buttons */}
                <div className="w-full flex items-end justify-end gap-3">
                  <button
                    onClick={() => setIsDateTimeOpen(false)}
                    className="bg-gray-500 text-white font-semibold text-lg px-4 py-2 rounded-md cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="bg-blue-500 text-white font-semibold text-lg px-4 py-2 rounded-md cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </div>
            )}
          </div>
  
          {/* Reserve Table */}
          <button className="bg-white text-black px-6 py-3 rounded-lg w-full font-bold text-xl mt-4">
            Reserve Table
          </button>
        </div>
  
        {/* RIGHT SIDE */}
        <div className="flex flex-col items-center justify-end gap-5">
          <button className="bg-[#2A514E] text-white rounded-lg px-8 py-2 text-2xl font-bold">
            Order Online
          </button>
  
          <div className="flex items-center justify-center gap-2 max-w-[400px]">
            <Image
              alt=""
              width={72}
              height={72}
              src="/images/map-pin.png"
              className="w-8"
            />
            <div className="relative group">
              <p
                className="text-sm sm:text-base font-medium border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                dangerouslySetInnerHTML={{ __html: address }}
              />
            </div>
          </div>
  
          <div className="relative group w-full max-w-[400px]">
            <Image
              alt=""
              width={500}
              height={500}
              src={image}
              className="object-cover rounded-xl"
            />
          </div>
        </div>
      </div>
  
      {/* Bottom Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
        {buttons?.map((button: CustomButton) => (
          <div key={button.id} className={`${secondaryFont.className} relative`}>
            <a
              style={{
                backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                color: button.textColor,
                border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
              }}
              className="px-4 py-2 rounded-md font-medium shadow hover:opacity-90 transition cursor-pointer"
              href={
                button.url.startsWith("http://") ||
                button.url.startsWith("https://")
                  ? button.url
                  : `https://${button.url}`
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              {button.text}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
