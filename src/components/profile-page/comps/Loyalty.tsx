"use client";

import { getAvailablePoints } from "@/app/(brands)/[brandslug]/[city]/[slug]/order-online/api";
import Loading from "@/app/(brands)/[brandslug]/[city]/[slug]/order-online/components/loading";
import { useUser } from "@/app/(brands)/[brandslug]/[city]/[slug]/order-online/context/user_context";
import { OrderHistoryItem } from "@/app/(brands)/[brandslug]/[city]/[slug]/order-online/types";
import { AvailableLoyalty } from "@/types";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function LoyaltyPoints({ brandId }: { brandId: string }) {
  const progress = 80; // Example: 80% progress toward gold level
  const [items, setItems] = useState<AvailableLoyalty[]>([]);
  const [loading, setLoading] = useState(false);
  const { userId, setPopupLogin } = useUser();

  useEffect(() => {
    if (userId) {
      loadAvailablePoints();
    }
  }, [userId]);

  const loadAvailablePoints = async () => {
    if (!userId) return;

    setLoading(true);
    const resp = await getAvailablePoints(userId, brandId);
    setItems(resp);
    setLoading(false);
  };

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className="flex items-center justify-center md:items-start md:justify-start">
          <div className="flex flex-col items-start justify-center max-w-lg gap-5">
            <p className="font-semibold text-2xl">Your Loyalty Points</p>
            <div className="flex flex-col gap-3">
              {items.length == 0 && (
                <p className="text-base">No items found at this moment.</p>
              )}
              {items.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-5 gap-5 border border-gray-200 p-5 rounded-xl"
                >
                  <div className="col-span-4 w-full flex flex-col items-start gap-3">
                    <div className="text-gray-600 text-sm">
                      Restaurant Name:{" "}
                      <span className="font-semibold text-black">
                        {item.restaurant.name}, {item.restaurant.location}
                      </span>
                    </div>

                    <div className="text-gray-600 text-sm">
                      Points Balance:{" "}
                      <span className="font-semibold text-black">
                        {item.points} points
                      </span>
                    </div>

                    {/* <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-[#7061F0] rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div> */}

                    <p className="text-gray-500 text-sm">
                      You’ve spent {item.spent ?? 0} till now
                    </p>

                    {/* <p className="text-black text-base font-medium">
                      You’re <span className="font-semibold">1000</span> away
                      for gold level
                    </p>

                    <button className="w-full border border-[#7061F0] text-[#7061F0] rounded-lg py-2 mt-2 hover:bg-[#7061F0] hover:text-white transition-colors">
                      Redeem Now
                    </button> */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
