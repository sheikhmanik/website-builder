"use client";

import { getOrderHistory } from "@/app/(brands)/[brandslug]/[city]/[slug]/order-online/api";
import Loading from "@/app/(brands)/[brandslug]/[city]/[slug]/order-online/components/loading";
import { useUser } from "@/app/(brands)/[brandslug]/[city]/[slug]/order-online/context/user_context";
import { OrderHistoryItem } from "@/types";
import { format } from "date-fns";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function OrderHistory({ brandId }: { brandId: string }) {
  const [items, setItems] = useState<OrderHistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { userId, setPopupLogin } = useUser();

  useEffect(() => {
    if (userId) {
      // Get user profile details
      (async () => {
        setLoading(true);
        const resp = await getOrderHistory(userId, brandId);
        if (resp && resp.items) {
          setItems(resp.items);
        }
        setLoading(false);
      })();
    }
  }, [userId]);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className="flex items-center justify-center md:items-start md:justify-start">
          <div className="flex flex-col items-start justify-center max-w-lg gap-5">
            <p className="font-semibold text-2xl">Order History</p>
            {items.length == 0 && (
              <p className="text-base">No items found at this moment.</p>
            )}
            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-5 gap-5 border border-black/30 p-5 rounded-xl w-full"
              >
                <div className="col-span-4 w-full flex flex-col items-start gap-3">
                  <div className="text-gray-600 text-sm">
                    Restaurant Name:{" "}
                    <span className="font-semibold text-[#444444]">
                      {item.restaurant.name}, {item.restaurant.location}
                    </span>
                  </div>

                  <div className="text-gray-600 text-sm">
                    Order Total:{" "}
                    <span className="font-semibold text-[#444444]">
                      ₹${item.total}
                    </span>
                  </div>

                  <div className="text-gray-600 text-sm">
                    Order Date & Time:{" "}
                    <span className="font-semibold text-[#444444]">
                      {format(item.createdAt, "dd-MM-yyyy hh:mm a")}
                    </span>
                  </div>

                  <div className="text-gray-600 text-sm">
                    Payment Method:{" "}
                    <span className="font-semibold text-[#444444]">Online</span>
                  </div>

                  <div className="text-gray-600 text-sm">
                    Order Type:{" "}
                    <span className="font-semibold text-[#444444]">
                      {item.orderType.name}
                    </span>
                  </div>

                  <button className="w-full border text-[#7061F0] bg-white rounded-lg py-2 mt-2">
                    {item.status.toUpperCase()}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
