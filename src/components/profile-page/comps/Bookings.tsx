"use client";

import Image from "next/image";

export default function Bookings() {
  return (
    <div className="flex items-center justify-center md:items-start md:justify-start">
      <div className="flex flex-col items-start justify-center max-w-lg gap-5">
        <p className="font-semibold text-2xl">Your Loyalty Points</p>

        <div className="grid grid-cols-5 gap-5 border border-gray-200 p-5 rounded-xl w-full">
          {/* <div className="col-span-1 bg-[#EAEAEA] w-12 h-12 sm:w-15 sm:h-15 rounded-full flex items-center justify-center">
            <Image alt="" width={72} height={72} src="/images/haven-logo.png" className="w-7 sm:w-10" />
          </div> */}
          <div className="col-span-4 w-full flex flex-col items-start gap-3">
            <div className="text-gray-600 text-sm">
              Restaurant Name:{" "}
              <span className="font-semibold text-[#444444]">
                Haven Sampoorna
              </span>
            </div>

            <div className="text-gray-600 text-sm">
              Booking Date & Time:{" "}
              <span className="font-semibold text-[#444444]">
                Oct 12, 2025, 8:00 PM
              </span>
            </div>

            <div className="text-gray-600 text-sm">
              Guests:{" "}
              <span className="font-semibold text-[#444444]">4 People</span>
            </div>

            <button className="w-full border bg-[#7061F0] text-white rounded-lg py-2 mt-2">
              Confirmed
            </button>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-5 border border-gray-200 p-5 rounded-xl w-full">
          {/* <div className="col-span-1 bg-[#EAEAEA] w-12 h-12 sm:w-15 sm:h-15 rounded-full flex items-center justify-center">
            <Image alt="" width={72} height={72} src="/images/haven-logo.png" className="w-7 sm:w-10" />
          </div> */}
          <div className="col-span-4 w-full flex flex-col items-start gap-3">
            <div className="text-gray-600 text-sm">
              Restaurant Name:{" "}
              <span className="font-semibold text-[#444444]">
                Haven Sampoorna
              </span>
            </div>

            <div className="text-gray-600 text-sm">
              Booking Date & Time:{" "}
              <span className="font-semibold text-[#444444]">
                Oct 12, 2025, 8:00 PM
              </span>
            </div>

            <div className="text-gray-600 text-sm">
              Guests:{" "}
              <span className="font-semibold text-[#444444]">4 People</span>
            </div>

            <button className="w-full border text-[#7061F0] bg-white rounded-lg py-2 mt-2">
              Cancelled
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
