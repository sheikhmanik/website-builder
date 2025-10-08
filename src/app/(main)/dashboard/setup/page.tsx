"use client";
import Link from "next/link";
import { useRestaurant } from "../context/restaurant_context";
import { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";

export default function SetupTools() {
  const { restaurant, setRestaurant } = useRestaurant();
  const [slugName, setSlugName] = useState<string | null>(null);
  const [showDemo, setShowDemo] = useState(false);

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

  const generatedSlug = (name: string) => {
    const trash = /[^0-9a-z]/gi;
    return name.replace(trash, " ").trim().replace(/\s+/g, "-").toLowerCase();
  };

  useEffect(() => {
    let slug = window.localStorage.getItem("website_slug");
    // if (!slug && restaurant?.brand.name) {
    //   slug = generatedSlug(restaurant.brand.name);
    //   window.localStorage.setItem("website_slug", slug);
    // }
    if (slug) {
      setSlugName(slug);
    }
  }, []);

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
            className="flex flex-col w-full border border-[#999999] rounded-md p-5 gap-3"
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex-1">
                <p>{outlet.label}</p>
                {outlet.id == "website_builder" && slugName && (
                  <button
                    onClick={() => setShowDemo(true)}
                    className="text-sm text-fuviiblue underline"
                  >
                    Edit / Complete Your Website
                  </button>
                )}
              </div>
              <Link
                href={
                  restaurant?.tools?.includes(outlet.id) ? outlet.link : "#"
                }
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
          </div>
        ))}
      </div>

      {showDemo && (
        <div className="fixed w-full h-dvh bg-black/30 left-0 top-0 z-50">
          <div className="w-full h-full flex flex-col bg-white">
            <div className="flex flex-row items-center bg-black rounded-md px-5 py-3.5">
              <div className="flex flex-row items-center flex-1">
                <p className="text-lg font-medium text-white">
                  Edit and save your page content instantly
                </p>
              </div>
              <IoClose
                size={27}
                color="#fff"
                className="ml-5"
                onClick={() => setShowDemo(false)}
              />
            </div>
            <div className="flex-1">
              <iframe
                className="w-full h-full"
                src="/website-builder/demo"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
