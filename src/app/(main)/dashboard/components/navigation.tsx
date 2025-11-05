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
    <div className="bg-white px-5 py-3 overflow-auto sm:flex-1 sm:max-w-[250px]">
      <div className="flex flex-row items-center gap-3">
        {showMenu ? (
          <IoClose
            size={30}
            color="#000"
            className="block"
            onClick={() => setShowMenu((prev) => !prev)}
          />
        ) : (
          <IoIosMenu
            size={30}
            color="#000"
            className="block"
            onClick={() => setShowMenu((prev) => !prev)}
          />
        )}

        <Link href={"/"}>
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
          className="text-[15px] text-black font-medium hover:underline"
        >
          Dashboard
        </Link>
        <Link
          href={"/dashboard/setup"}
          onClick={() => setShowMenu(false)}
          className="text-[15px] text-black font-medium hover:underline"
        >
          Setup Your Restaurant
        </Link>
        <Link
          href={"/dashboard/business"}
          onClick={() => setShowMenu(false)}
          className="text-[15px] text-black font-medium hover:underline"
        >
          Manage Business
        </Link>
        <Link
          href={"/dashboard/keyword-analysis"}
          onClick={() => setShowMenu(false)}
          className="text-[15px] text-black font-medium hover:underline"
        >
          Keywords & Competition Analysis
        </Link>
        <Link
          href={"/dashboard/gbp"}
          onClick={() => setShowMenu(false)}
          className="text-[15px] text-black font-medium hover:underline"
        >
          Google Business Profile
        </Link>
        <Link
          href={"/dashboard/growth-measurement"}
          onClick={() => setShowMenu(false)}
          className="text-[15px] text-black font-medium hover:underline"
        >
          Growth Measurement
        </Link>
        <Link
          href={"/dashboard/website-builder"}
          onClick={() => setShowMenu(false)}
          className="text-[15px] text-black font-medium hover:underline"
        >
          Website Builder
        </Link>
        <div className="flex flex-col">
          <Link
            href={"#"}
            onClick={() => setShowMenu(false)}
            className="text-[15px] text-black font-medium hover:underline"
          >
            Online Ordering
          </Link>
          <div className="flex flex-col ml-3 mt-3 gap-3">
            <Link
              href={"/dashboard/onlineorder/manage"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Manage Orders
            </Link>
            <Link
              href={"/dashboard/onlineorder/ordertypes"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Manage Order Types
            </Link>
            <Link
              href={"/dashboard/onlineorder/settings"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Online Order Settings
            </Link>
            <Link
              href={"/dashboard/onlineorder/menu"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Manage Menu
            </Link>
            <Link
              href={"/dashboard/onlineorder/category"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Manage Categories
            </Link>
            <Link
              href={"/dashboard/onlineorder/staff"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Manage Your Drivers
            </Link>
          </div>
        </div>
        <div className="flex flex-col">
          <Link
            href={"#"}
            onClick={() => setShowMenu(false)}
            className="text-[15px] text-black font-medium hover:underline"
          >
            Table Booking
          </Link>
          <div className="flex flex-col ml-3 mt-3 gap-3">
            <Link
              href={"/dashboard/booking/floorview"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Floor View
            </Link>
            <Link
              href={"/dashboard/booking/tables"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Manage Floors & Tables
            </Link>
            <Link
              href={"/dashboard/booking/settings"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Booking Settings
            </Link>
          </div>
        </div>
        <div>
          <Link
            href={"/dashboard/interactive-dining"}
            onClick={() => setShowMenu(false)}
            className="text-[15px] text-black font-medium hover:underline"
          >
            Interactive Dining
          </Link>
          <div className="flex flex-col ml-3 mt-3 gap-3">
            <Link
              href={"/dashboard/interactive-dining/orders"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Interactive Orders
            </Link>
            <Link
              href={"/dashboard/interactive-dining/staff"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Manage Staff
            </Link>
            <Link
              href={"/dashboard/booking/tables"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Manage Floors & Tables
            </Link>
            <Link
              href={"/dashboard/interactive-dining/qrcodes"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Download Table QR Codes
            </Link>
            <Link
              href={"#"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Download Apps (Interactive dining captain apps)
            </Link>
          </div>
        </div>
        <div className="flex flex-col">
          <Link
            href={"/dashboard/marketing-automation"}
            onClick={() => setShowMenu(false)}
            className="text-[15px] text-black font-medium hover:underline"
          >
            Email, SMS & Whatsapp Marketing
          </Link>
        </div>
        <div className="flex flex-col">
          <Link
            href={"#"}
            onClick={() => setShowMenu(false)}
            className="text-[15px] text-black font-medium hover:underline"
          >
            Offer & Discounts
          </Link>
          <div className="flex flex-col ml-3 mt-3 gap-3">
            <Link
              href={"/dashboard/offers/amount-based-discount"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Order value based discounts
            </Link>
            <Link
              href={"/dashboard/offers/amount-based-complimentary"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Order value based complimentary
            </Link>
            <Link
              href={"/dashboard/offers/item-based-discount"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Menu item based discounts
            </Link>
            <Link
              href={"/dashboard/offers/item-based-complimentary"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Menu item based complimentary
            </Link>
          </div>
        </div>
        <div className="flex flex-col">
          <Link
            href={"/dashboard/smart-upsell"}
            onClick={() => setShowMenu(false)}
            className="text-[15px] text-black font-medium hover:underline"
          >
            Smart Upsell
          </Link>
        </div>
        <div className="flex flex-col">
          <Link
            href={"#"}
            onClick={() => setShowMenu(false)}
            className="text-[15px] text-black font-medium hover:underline"
          >
            Loyalty Program
          </Link>
          <div className="flex flex-col ml-3 mt-3 gap-3">
            <Link
              href={"/dashboard/loyalty/spendbased"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Spend Based Loyalty
            </Link>
            <Link
              href={"/dashboard/loyalty/tierbased"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Tier Based Loyalty
            </Link>
            <Link
              href={"/dashboard/loyalty/redemption"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Loyalty Redemption Setup
            </Link>
          </div>
        </div>
        <div className="flex flex-col">
          <Link
            href={"/dashboard/referral-rewards"}
            onClick={() => setShowMenu(false)}
            className="text-[15px] text-black font-medium hover:underline"
          >
            Referral & Rewards
          </Link>
        </div>
        <div>
          <Link
            href={"#"}
            onClick={() => setShowMenu(false)}
            className="text-[15px] text-black font-medium hover:underline"
          >
            Reviews & Feedback
          </Link>
          <div className="flex flex-col ml-3 mt-3 gap-3">
            <Link
              href={"/dashboard/googlereviews/rewards"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Setup Rewards for Feedback
            </Link>
            <Link
              href={"/dashboard/googlereviews"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Latest Reviews
            </Link>
            <Link
              href={"/dashboard/googlereviews/autoreply"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Auto Reply Settings
            </Link>
            {/* <Link
              href={"#"}
              onClick={() => setShowMenu(false)}
              className="text-sm text-black hover:font-semibold hover:underline"
            >
              Settings
            </Link> */}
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
          className="text-[15px] text-black font-medium hover:underline text-left cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
