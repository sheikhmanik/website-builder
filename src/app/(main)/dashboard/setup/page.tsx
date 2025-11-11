"use client";
import Link from "next/link";
import { useRestaurant } from "../context/restaurant_context";
import { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import LocationCard from "../components/location_card";
import CreateKeywordAnalysis from "../keyword-analysis/create/create";
import ConnectGBP from "../gbp/connect_gbp";
import SpendBasedLoyalty from "../loyalty/spendbased/page";
import ReferralRewardSetup from "../referral-rewards/page";
import MarketingAutomation from "../marketing-automation/page";
import GoogleReviewRewards from "../reviews/rewards/page";
import ExtraGoogleReviewRewards from "../reviews/rewards/google/page";
import ManageGoogleReviewsAutoReply from "../reviews/autoreply/page";
import AiChatbotSetup from "../ai-chatbot/page";
import GbpSchedulePostSetup from "../gbp/gbp_schedule_setup";
import OnlineOrderSettings from "../onlineorder/settings/page";
import SmartUpsellModule from "../smart-upsell/page";
import DiningTables from "../booking/tables/page";
import BookingSettings from "../booking/settings/page";
import ManageStaff from "../interactive-dining/staff/page";
import DiningTableQRCodes from "../interactive-dining/qrcodes/page";
import UploadExcelMenu from "../onlineorder/menu/excel/page";
import UploadSalesHistoryExcel from "../smart-upsell/upload_sales_history";
import UploadCustomerData from "../components/upload_customer_data";
import SetupNewCustomerOffers from "../components/new_customer_offers";
import SetupOrderValueBasedOffers from "../components/order_value_based_discount_setup";
import SetupItemBasedOffers from "../components/item_based_discount_setup";
import SetupRepeatCustomerOffers from "../components/repeat_customer_discounts";
import SetupInactiveCustomerOffers from "../components/inactive_customer_discount_setup";

export default function SetupTools() {
  const { restaurant, setRestaurant } = useRestaurant();
  const [activeMenu, setActiveMenu] = useState<string | null>("set_keywords");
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
    <div className="fixed w-full h-dvh left-0 top-0 bg-white flex flex-row">
      <div className="flex flex-col flex-1 p-3 gap-3 h-full overflow-auto">
        <div className="bg-[#eee] p-3 rounded-md">
          <h2 className="text-base font-medium">Visibility Agent</h2>
          <div className="px-2 flex flex-col">
            <button
              onClick={() => setActiveMenu("set_keywords")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "set_keywords" && "text-orange-600"
              }`}
            >
              Setup Target Keywords for Your Restaurant
            </button>
          </div>
        </div>
        <div className="bg-[#eee] p-3 rounded-md">
          <h2 className="text-base font-medium">GBP Agent</h2>
          <div className="px-2 flex flex-col">
            <button
              onClick={() => setActiveMenu("connect_gbp")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "connect_gbp" && "text-orange-600"
              }`}
            >
              Connect Your GBP Account
            </button>
            <button
              onClick={() => setActiveMenu("setup_gbp_post")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_gbp_post" && "text-orange-600"
              }`}
            >
              Setup / Schedule GBP Posts
            </button>
          </div>
        </div>
        <div className="bg-[#eee] p-3 rounded-md">
          <h2 className="text-base font-medium">General Marketing Offers</h2>
          <div className="px-2 flex flex-col">
            <button
              onClick={() => setActiveMenu("new_customer_offers")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "new_customer_offers" && "text-orange-600"
              }`}
            >
              Setup Offers for New Customers
            </button>
            <button
              onClick={() => setActiveMenu("setup_order_value_offers")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_order_value_offers" && "text-orange-600"
              }`}
            >
              Setup Offers based on Order Value
            </button>
            <button
              onClick={() => setActiveMenu("setup_item_offers")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_item_offers" && "text-orange-600"
              }`}
            >
              Setup Offers based on Menu Items
            </button>
          </div>
        </div>
        <div className="bg-[#eee] p-3 rounded-md">
          <h2 className="text-base font-medium">Retention Agent</h2>
          <div className="px-2 flex flex-col">
            <button
              onClick={() => setActiveMenu("upload_customer_data")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "upload_customer_data" && "text-orange-600"
              }`}
            >
              Upload Your Existing Customer Data
            </button>

            <button
              onClick={() => setActiveMenu("existing_customer_offers")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "existing_customer_offers" && "text-orange-600"
              }`}
            >
              Setup Offers for Repeated Customers
            </button>
            <button
              onClick={() => setActiveMenu("inactive_customer_offers")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "inactive_customer_offers" && "text-orange-600"
              }`}
            >
              Setup Offers for Inactive Customers
            </button>
            <button
              onClick={() => setActiveMenu("setup_loyalty")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_loyalty" && "text-orange-600"
              }`}
            >
              Setup Loyalty Program
            </button>
            <button
              onClick={() => setActiveMenu("setup_referral")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_referral" && "text-orange-600"
              }`}
            >
              Setup Rewards for Referrals
            </button>
            <button
              onClick={() => setActiveMenu("setup_retention_channel")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_retention_channel" && "text-orange-600"
              }`}
            >
              Setup Email, SMS & Whatsapp for Retention
            </button>
          </div>
        </div>
        <div className="bg-[#eee] p-3 rounded-md">
          <h2 className="text-base font-medium">Review Boost Agent</h2>
          <div className="px-2 flex flex-col">
            <button
              onClick={() => setActiveMenu("setup_review_offers")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_review_offers" && "text-orange-600"
              }`}
            >
              Setup Rewards for Collecting Reviews
            </button>
            <button
              onClick={() => setActiveMenu("setup_google_review_offers")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_google_review_offers" && "text-orange-600"
              }`}
            >
              Setup Rewards for Posting Google Reviews
            </button>
            <button
              onClick={() => setActiveMenu("setup_auto_reply")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_auto_reply" && "text-orange-600"
              }`}
            >
              Setup AI Auto Reply for Google Reviews
            </button>
          </div>
        </div>
        <div className="bg-[#eee] p-3 rounded-md">
          <h2 className="text-base font-medium">Website + Chatbot Agent</h2>
          <div className="px-2 flex flex-col">
            <button
              onClick={() => setActiveMenu("setup_website")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_website" && "text-orange-600"
              }`}
            >
              Setup Your AI Website
            </button>
            <button
              onClick={() => setActiveMenu("setup_chatbot")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_chatbot" && "text-orange-600"
              }`}
            >
              Setup Your AI Chatbot
            </button>
          </div>
        </div>
        <div className="bg-[#eee] p-3 rounded-md">
          <h2 className="text-base font-medium">Online Ordering</h2>
          <div className="px-2 flex flex-col">
            <button
              onClick={() => setActiveMenu("upload_menu")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "upload_menu" && "text-orange-600"
              }`}
            >
              Setup / Upload Restaurant Menu
            </button>
            <button
              onClick={() => setActiveMenu("setup_order_timings")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_order_timings" && "text-orange-600"
              }`}
            >
              Setup Ordering Timings
            </button>
          </div>
        </div>
        <div className="bg-[#eee] p-3 rounded-md">
          <h2 className="text-base font-medium">Smart Upsell</h2>
          <div className="px-2 flex flex-col">
            <button
              onClick={() => setActiveMenu("upload_sales")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "upload_sales" && "text-orange-600"
              }`}
            >
              Upload Your Prevoius Sales History
            </button>
            <button
              onClick={() => setActiveMenu("setup_upsell")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_upsell" && "text-orange-600"
              }`}
            >
              Setup Upsell Menu Items
            </button>
          </div>
        </div>
        <div className="bg-[#eee] p-3 rounded-md">
          <h2 className="text-base font-medium">Table Reservation</h2>
          <div className="px-2 flex flex-col">
            <button
              onClick={() => setActiveMenu("setup_tables")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_tables" && "text-orange-600"
              }`}
            >
              Setup Floors & Dining Tables
            </button>
            <button
              onClick={() => setActiveMenu("setup_booking_timings")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_booking_timings" && "text-orange-600"
              }`}
            >
              Setup Reservation Timings
            </button>
          </div>
        </div>
        <div className="bg-[#eee] p-3 rounded-md">
          <h2 className="text-base font-medium">Interactive Dining</h2>
          <div className="px-2 flex flex-col">
            <button
              onClick={() => setActiveMenu("setup_tables")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_tables" && "text-orange-600"
              }`}
            >
              Setup Floors & Dining Tables
            </button>
            <button
              onClick={() => setActiveMenu("setup_staff")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "setup_staff" && "text-orange-600"
              }`}
            >
              Setup Order Taking Staff
            </button>
            <button
              onClick={() => setActiveMenu("download_table_qr")}
              className={`text-sm cursor-pointer hover:underline text-left py-1.5 border-solid border-b-[1px] border-b-[#ccc] ${
                activeMenu == "download_table_qr" && "text-orange-600"
              }`}
            >
              Download Table QR Codes for Print
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col flex-[4] p-5 w-full h-full overflow-auto">
        {activeMenu == "set_keywords" && <CreateKeywordAnalysis />}
        {activeMenu == "connect_gbp" && <ConnectGBP />}
        {activeMenu == "setup_gbp_post" && <GbpSchedulePostSetup />}
        {activeMenu == "setup_loyalty" && <SpendBasedLoyalty />}
        {activeMenu == "setup_referral" && <ReferralRewardSetup />}
        {activeMenu == "setup_retention_channel" && <MarketingAutomation />}
        {activeMenu == "setup_review_offers" && <GoogleReviewRewards />}
        {activeMenu == "setup_google_review_offers" && (
          <ExtraGoogleReviewRewards />
        )}
        {activeMenu == "setup_auto_reply" && <ManageGoogleReviewsAutoReply />}
        {activeMenu == "setup_chatbot" && <AiChatbotSetup />}
        {activeMenu == "setup_order_timings" && <OnlineOrderSettings />}
        {activeMenu == "setup_upsell" && <SmartUpsellModule />}
        {activeMenu == "setup_tables" && <DiningTables />}
        {activeMenu == "setup_booking_timings" && <BookingSettings />}
        {activeMenu == "setup_staff" && <ManageStaff />}
        {activeMenu == "download_table_qr" && <DiningTableQRCodes />}
        {activeMenu == "upload_menu" && <UploadExcelMenu />}
        {activeMenu == "upload_sales" && <UploadSalesHistoryExcel />}
        {activeMenu == "upload_customer_data" && <UploadCustomerData />}
        {activeMenu == "new_customer_offers" && <SetupNewCustomerOffers />}
        {activeMenu == "setup_order_value_offers" && (
          <SetupOrderValueBasedOffers />
        )}
        {activeMenu == "setup_item_offers" && <SetupItemBasedOffers />}
        {activeMenu == "existing_customer_offers" && (
          <SetupRepeatCustomerOffers />
        )}
        {activeMenu == "inactive_customer_offers" && (
          <SetupInactiveCustomerOffers />
        )}

        {/* <div className="flex flex-row">
          <h1 className="text-[25px] text-black font-bold flex-1">
            Restaurant / Outlet Setup
          </h1>
          <LocationCard />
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
        </div> */}
      </div>

      {/* {showDemo && (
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
      )} */}
    </div>
  );
}
