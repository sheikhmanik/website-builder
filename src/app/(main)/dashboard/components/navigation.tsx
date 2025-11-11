"use client";
import { useUser } from "@/context/user_context";
//import Logo from "@/assets/images/logo.svg";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IoIosMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";

export default function AdminNavigation() {
  const [showMenu, setShowMenu] = useState(false);
  const { logout } = useUser();
  const { replace } = useRouter();

  return (
    <div className="bg-white px-2.5 py-3 overflow-auto sm:flex-1 sm:max-w-[250px]">
      <div className="flex flex-row items-center gap-3">
        {showMenu ? (
          <IoClose
            size={30}
            color="#000"
            className="block sm:hidden"
            onClick={() => setShowMenu((prev) => !prev)}
          />
        ) : (
          <IoIosMenu
            size={30}
            color="#000"
            className="block sm:hidden"
            onClick={() => setShowMenu((prev) => !prev)}
          />
        )}

        <Link href={"/dashboard"}>
          <img
            src="/images/fuvii.png"
            alt="Fuvii"
            width={100}
            height={100}
            className="w-[60px] h-auto"
          />
        </Link>
      </div>
      <div
        className={`${
          showMenu ? "flex" : "hidden"
        } sm:flex flex-col gap-3 mt-6`}
      >
        <Link
          href={"/dashboard/"}
          onClick={() => setShowMenu(false)}
          className="text-[14px] text-black font-medium hover:underline bg-[#eee] rounded-md px-2 py-1.5"
        >
          Dashboard
        </Link>
        <Link
          href={"/dashboard/setup"}
          onClick={() => setShowMenu(false)}
          className="text-[14px] text-black font-medium hover:underline bg-[#eee] rounded-md px-2 py-1.5"
        >
          Setup Your Restaurant
        </Link>
        {/* <Link
          href={"/dashboard/business"}
          onClick={() => setShowMenu(false)}
          className="text-[14px] text-black font-medium hover:underline"
        >
          Manage Business
        </Link> */}
        <div className="flex flex-col bg-[#eee] rounded-md px-2 py-1.5">
          <Link
            href={"#"}
            onClick={() => setShowMenu(false)}
            className="text-[14px] text-black font-medium hover:underline"
          >
            AI Agents
          </Link>
          <div className="flex flex-col ml-3 mt-3 gap-3">
            <div className="flex flex-col">
              <Link
                href={"#"}
                onClick={() => setShowMenu(false)}
                className="text-[14px] text-black font-medium hover:underline"
              >
                Visibility Agent
              </Link>
              <div className="flex flex-col ml-3 mt-3 gap-3">
                <Link
                  href={"/dashboard/keyword-analysis"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black font-normal hover:underline"
                >
                  Keywords & Competition Analysis
                </Link>
                <Link
                  href={"/dashboard/keyword-analysis/growth"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black font-normal hover:underline"
                >
                  Targetted Keywords Growth
                </Link>
              </div>
            </div>
            <div className="flex flex-col">
              <Link
                href={"#"}
                onClick={() => setShowMenu(false)}
                className="text-[14px] text-black font-medium hover:underline"
              >
                Retention Agent
              </Link>
              <div className="flex flex-col ml-3 mt-3 gap-3">
                <Link
                  href={"/dashboard/marketing-automation"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black font-normal hover:underline"
                >
                  Email, SMS & Whatsapp Retention Setup
                </Link>

                <Link
                  href={"/dashboard/referral-rewards"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black font-normal hover:underline"
                >
                  Referral & Rewards
                </Link>
              </div>
            </div>
            <div className="flex flex-col">
              <Link
                href={"#"}
                onClick={() => setShowMenu(false)}
                className="text-[14px] text-black font-medium hover:underline"
              >
                Website + Chatbot Agent
              </Link>
              <div className="flex flex-col ml-3 mt-3 gap-3">
                <Link
                  href={"/dashboard/website-builder"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black font-normal hover:underline"
                >
                  AI Website Builder
                </Link>
                <Link
                  href={"/dashboard/ai-chatbot"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black font-normal hover:underline"
                >
                  AI Chatbot Setup
                </Link>
              </div>
            </div>
            <div className="flex flex-col">
              <Link
                href={"#"}
                onClick={() => setShowMenu(false)}
                className="text-[14px] text-black font-medium hover:underline"
              >
                GBP Agent
              </Link>
              <div className="flex flex-col ml-3 mt-3 gap-3">
                <Link
                  href={"/dashboard/gbp"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black font-normal hover:underline"
                >
                  GBP Posts Setup
                </Link>
              </div>
            </div>
            <div className="flex flex-col">
              <Link
                href={"#"}
                onClick={() => setShowMenu(false)}
                className="text-[14px] text-black font-medium hover:underline"
              >
                Review Boost Agent
              </Link>
              <div className="flex flex-col ml-3 mt-3 gap-3">
                <Link
                  href={"/dashboard/reviews/autoreply"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Auto Reply Settings
                </Link>
                <Link
                  href={"/dashboard/reviews/rewards"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Setup Rewards for Collecting Reviews
                </Link>
                <Link
                  href={"/dashboard/reviews/rewards/google"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Setup Rewards for Posting to Google Reviews
                </Link>
                <Link
                  href={"/dashboard/reviews"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Reviews Growth Measurement
                </Link>
              </div>
            </div>
            <div className="flex flex-col">
              <Link
                href={"#"}
                onClick={() => setShowMenu(false)}
                className="text-[14px] text-black font-medium hover:underline"
              >
                Social Reach Agent
              </Link>
              {/* <div className="flex flex-col ml-3 mt-3 gap-3"></div> */}
            </div>
            <div className="flex flex-col">
              <Link
                href={"#"}
                onClick={() => setShowMenu(false)}
                className="text-[14px] text-black font-medium hover:underline"
              >
                Upsell Agent
              </Link>
              <div className="flex flex-col ml-3 mt-3 gap-3">
                <Link
                  href={"/dashboard/smart-upsell"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black font-normal hover:underline"
                >
                  Smart Upsell Setup
                </Link>
              </div>
            </div>
            <div className="flex flex-col">
              <Link
                href={"#"}
                onClick={() => setShowMenu(false)}
                className="text-[14px] text-black font-medium hover:underline"
              >
                AI Receptionist
              </Link>
              {/* <div className="flex flex-col ml-3 mt-3 gap-3"></div> */}
            </div>
          </div>
        </div>
        <Link
          href={"/dashboard/growth-measurement"}
          onClick={() => setShowMenu(false)}
          className="text-[14px] text-black font-medium hover:underline bg-[#eee] rounded-md px-2 py-1.5"
        >
          Growth Measurement
        </Link>
        <div className="flex flex-col bg-[#eee] rounded-md px-2 py-1.5">
          <Link
            href={"#"}
            onClick={() => setShowMenu(false)}
            className="text-[14px] text-black font-medium hover:underline"
          >
            Growth Tools
          </Link>
          <div className="flex flex-col ml-3 mt-3 gap-3">
            <div className="flex flex-col">
              <Link
                href={"#"}
                onClick={() => setShowMenu(false)}
                className="text-[12px] text-black font-medium hover:underline"
              >
                Online Ordering
              </Link>
              <div className="flex flex-col ml-3 mt-3 gap-3">
                <Link
                  href={"/dashboard/onlineorder/manage"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Manage Orders
                </Link>
                <Link
                  href={"/dashboard/onlineorder/ordertypes"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Manage Order Types
                </Link>
                <Link
                  href={"/dashboard/onlineorder/settings"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Online Order Settings
                </Link>
                <Link
                  href={"/dashboard/onlineorder/menu"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Manage Menu
                </Link>
                <Link
                  href={"/dashboard/onlineorder/category"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Manage Categories
                </Link>
                <Link
                  href={"/dashboard/onlineorder/staff"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Manage Your Drivers
                </Link>
              </div>
            </div>
            <div className="flex flex-col">
              <Link
                href={"#"}
                onClick={() => setShowMenu(false)}
                className="text-[12px] text-black font-medium hover:underline"
              >
                Table Booking
              </Link>
              <div className="flex flex-col ml-3 mt-3 gap-3">
                <Link
                  href={"/dashboard/booking/floorview"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Floor View
                </Link>
                <Link
                  href={"/dashboard/booking/tables"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Manage Floors & Tables
                </Link>
                <Link
                  href={"/dashboard/booking/settings"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Booking Settings
                </Link>
              </div>
            </div>
            <div>
              <Link
                href={"/dashboard/interactive-dining"}
                onClick={() => setShowMenu(false)}
                className="text-[12px] text-black font-medium hover:underline"
              >
                Interactive Dining
              </Link>
              <div className="flex flex-col ml-3 mt-3 gap-3">
                <Link
                  href={"/dashboard/interactive-dining/orders"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Interactive Orders
                </Link>
                <Link
                  href={"/dashboard/interactive-dining/staff"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Manage Staff
                </Link>
                <Link
                  href={"/dashboard/booking/tables"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Manage Floors & Tables
                </Link>
                <Link
                  href={"/dashboard/interactive-dining/qrcodes"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Download Table QR Codes
                </Link>
                <Link
                  href={"#"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Download Apps (Interactive dining captain apps)
                </Link>
              </div>
            </div>
            <div className="flex flex-col">
              <Link
                href={"#"}
                onClick={() => setShowMenu(false)}
                className="text-[12px] text-black font-medium hover:underline"
              >
                Loyalty Program
              </Link>
              <div className="flex flex-col ml-3 mt-3 gap-3">
                <Link
                  href={"/dashboard/loyalty/spendbased"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Spend Based Loyalty
                </Link>
                <Link
                  href={"/dashboard/loyalty/tierbased"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Tier Based Loyalty
                </Link>
                <Link
                  href={"/dashboard/loyalty/redemption"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Loyalty Redemption Setup
                </Link>
              </div>
            </div>
            <div className="flex flex-col">
              <Link
                href={"#"}
                onClick={() => setShowMenu(false)}
                className="text-[12px] text-black font-medium hover:underline"
              >
                Offer & Discounts
              </Link>
              <div className="flex flex-col ml-3 mt-3 gap-3">
                <Link
                  href={"/dashboard/offers/amount-based-discount"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Order value based discounts
                </Link>
                <Link
                  href={"/dashboard/offers/amount-based-complimentary"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Order value based complimentary
                </Link>
                <Link
                  href={"/dashboard/offers/item-based-discount"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Menu item based discounts
                </Link>
                <Link
                  href={"/dashboard/offers/item-based-complimentary"}
                  onClick={() => setShowMenu(false)}
                  className="text-[12px] text-black hover:font-semibold hover:underline"
                >
                  Menu item based complimentary
                </Link>
              </div>
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            setShowMenu(false);
            const resp = confirm("Do you want to logout?");
            if (resp) {
              logout(() => {
                replace("/");
              });
            }
          }}
          className="text-[14px] text-black font-medium hover:underline text-left cursor-pointer bg-[#eee] rounded-md px-2 py-1.5"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
