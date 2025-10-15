"use client";

import Image from "next/image";

export default function LoyaltyPoints() {
  const progress = 80; // Example: 80% progress toward gold level

  return (
    <div className="flex items-center justify-center md:items-start md:justify-start">
      <div className="flex flex-col items-start justify-center max-w-lg gap-5">
        <p className="font-semibold text-2xl">Your Loyalty Points</p>
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-5 gap-5 border border-gray-200 p-5 rounded-xl">
            {/* <div className="col-span-1 bg-[#EAEAEA] w-15 h-15 rounded-full flex items-center justify-center">
              <Image alt="" width={72} height={72} src="/images/haven-logo.png" className="w-10" />
            </div> */}
            <div className="col-span-4 w-full flex flex-col items-start gap-3">
              <div className="text-gray-600 text-sm">
                Restaurant Name:{" "}
                <span className="font-semibold text-black">
                  Haven Sampoorna
                </span>
              </div>

              <div className="text-gray-600 text-sm">
                Points Balance:{" "}
                <span className="font-semibold text-black">230 points</span>
              </div>

              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-[#7061F0] rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              <p className="text-gray-500 text-sm">
                You’ve spent 4000 till now
              </p>

              <p className="text-black text-base font-medium">
                You’re <span className="font-semibold">1000</span> away for gold
                level
              </p>

              <button className="w-full border border-[#7061F0] text-[#7061F0] rounded-lg py-2 mt-2 hover:bg-[#7061F0] hover:text-white transition-colors">
                Redeem Now
              </button>
            </div>
          </div>
          <div className="grid grid-cols-5 gap-5 border border-gray-200 p-5 rounded-xl">
            {/* <div className="col-span-1 bg-[#EAEAEA] w-15 h-15 rounded-full flex items-center justify-center">
              <Image
                alt=""
                width={72}
                height={72}
                src="/images/haven-logo.png"
                className="w-10"
              />
            </div> */}
            <div className="col-span-4 w-full flex flex-col items-start gap-3">
              <div className="text-gray-600 text-sm">
                Restaurant Name:{" "}
                <span className="font-semibold text-black">
                  Haven Sampoorna
                </span>
              </div>

              <div className="text-gray-600 text-sm">
                Points Balance:{" "}
                <span className="font-semibold text-black">230 points</span>
              </div>

              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-[#7061F0] rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              <p className="text-gray-500 text-sm">
                You’ve spent 4000 till now
              </p>

              <p className="text-black text-base font-medium">
                You’re <span className="font-semibold">1000</span> away for gold
                level
              </p>

              <button className="w-full border border-[#7061F0] text-[#7061F0] rounded-lg py-2 mt-2 hover:bg-[#7061F0] hover:text-white transition-colors">
                Redeem Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
