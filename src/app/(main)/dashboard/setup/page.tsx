"use client";
import Link from "next/link";
import { useRestaurant } from "../context/restaurant_context";

export default function SetupTools() {
  const { restaurant, setRestaurant } = useRestaurant();
  // 5th DESIGN's JS
  const tools = [
    {
      id: "website_builder",
      label: "Website for this outlet",
      link: "/website-builder",
    },
    {
      id: "online_ordering",
      label: "Online Ordering",
      link: "/dashboard/onlineorder/menu",
    },
    {
      id: "table_booking",
      label: "Table Reservations",
      link: "/dashboard/booking/settings",
    },
    {
      id: "interactive_dinein",
      label: "Interactive Dine-In",
      link: "/dashboard/booking/tables",
    },
    {
      id: "loyalty_program",
      label: "Loyalty Program",
      link: "/dashboard/loyalty/spendbased",
    },
    {
      id: "referral_rewards",
      label: "Referral Rewards",
      link: "/dashboard/referral-rewards",
    },
    {
      id: "marketing",
      label: "SMS & Whatsapp Marketing",
      link: "/dashboard/marketing",
    },
    {
      id: "smart_upsell",
      label: "AI Smart Upsell",
      link: "/dashboard/smart-upsell",
    },
    {
      id: "bill_boost",
      label: "Bill Boost Module",
      link: "/dashboard/bill-boost",
    },
    {
      id: "feedbacks",
      label: "Reviews & Feedback Management",
      link: "/dashboard/googlereviews",
    },
    {
      id: "gbp_profile",
      label: "Google Business Profile",
      link: "/dashboard/gbp",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col py-2">
      <div className="flex flex-row">
        <h1 className="text-[25px] text-black font-bold flex-1">
          Restaurant / Outlet Setup
        </h1>
        <div>
          <div className="flex flex-row items-center gap-3">
            <p className="text-xs flex-1">Current Location:</p>
            <button
              onClick={() => setRestaurant(null)}
              className="text-xs text-fuviiblue underline"
            >
              Change
            </button>
          </div>
          <p className="text-sm font-medium">
            {restaurant?.name}, {restaurant?.area}{" "}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 w-full mt-5">
        {tools.map((outlet) => (
          <div
            key={outlet.id}
            className="flex items-center justify-between w-full border border-[#999999] rounded-md p-5 gap-3"
          >
            <p>{outlet.label}</p>
            <Link
              href={restaurant?.tools?.includes(outlet.id) ? outlet.link : "#"}
              //disabled={!restaurant?.tools?.includes(outlet.id)}
              className={`border ${
                restaurant?.tools?.includes(outlet.id)
                  ? "border-[#7061F0] font-medium text-black"
                  : "border-black/30 text-black/50"
              } px-5 py-2 rounded-md`}
            >
              Setup
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
