"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RxCaretDown } from "react-icons/rx";
import Auth from "./auth";
import { useUser } from "@/context/user_context";
import { FaRegUser } from "react-icons/fa";

export default function WebsiteHeader() {
  const [showMenu, setShowMenu] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const { userId, userName } = useUser();
  const menuRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    }

    if (showMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMenu]);

  return (
    <div
      className="flex flex-col p-5 w-full sticky top-0 z-50"
      style={{
        //background: '#D5C0FF',
        background: "#fff",
      }}
    >
      <div className="w-full mx-auto flex flex-col sm:flex-row items-center bg-fuviiblue rounded-lg py-3 px-5">
        <div className="w-full flex flex-row items-center">
          <div className="flex-1">
            <Link href={"/"}>
              <img
                src="/images/logo_white.svg"
                alt="Fuvii"
                className="h-[32px] w-auto"
              />
            </Link>
          </div>
          <div className="hidden sm:flex  flex-row items-center gap-8 flex-[1.5]">
            <div className="text-base text-white font-semibold hover:underline py-2.5 relative group">
              Products
              <RxCaretDown
                size={25}
                color="#fff"
                className="inline-block ml-1"
              />
              <div className="absolute left-0 mt-2 rounded-md bg-white shadow-lg opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transform translate-y-2 transition-all duration-200 z-50 pointer-events-none group-hover:pointer-events-auto w-[550px] p-4">
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href={"/website-builder"}
                    className="text-base text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Fuvii Restaurant Website Builder
                  </Link>
                  <Link
                    href={"/sms-whatsapp-marketing"}
                    className="text-base text-fuviiblue font-semibold hover:underline relative group"
                  >
                    SMS & Whatsapp Marketing
                  </Link>
                  <Link
                    href={"/online-ordering"}
                    className="text-base text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Online Ordering
                  </Link>
                  <Link
                    href={"/ai-smart-upsell-and-bill-boost"}
                    className="text-base text-fuviiblue font-semibold hover:underline relative group"
                  >
                    AI Smart Upsell & Bill Boost
                  </Link>
                  <Link
                    href={"/interactive-dining"}
                    className="text-base text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Interactive Dining
                  </Link>
                  <Link
                    href={"/table-reservation"}
                    className="text-base text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Table Reservation
                  </Link>
                  <Link
                    href={"/reviews-feedback-management"}
                    className="text-base text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Feedback Management
                  </Link>
                  <Link
                    href={"/loyalty-program"}
                    className="text-base text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Loyalty Program
                  </Link>
                  <Link
                    href={"/reviews-feedback-management"}
                    className="text-base text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Customer Reviews
                  </Link>
                  <Link
                    href={"/referral-rewards"}
                    className="text-base text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Referral Rewards
                  </Link>
                </div>
              </div>
            </div>
            {/* <Link
              href={"/#whyfuvii"}
              className="text-base text-white font-semibold hover:underline"
            >
              Why Fuvii?
            </Link> */}
            <Link
              href={"/pricing"}
              className="text-base text-white font-semibold hover:underline"
            >
              Pricing
            </Link>
            <Link
              href={"/live-demo"}
              className="text-base text-white font-semibold hover:underline"
            >
              Live Demo
            </Link>
          </div>
          {userId ? (
            <Link
              href={"/dashboard"}
              className="text-base text-white font-semibold border-solid border-[1px] border-[#fff] rounded-md px-5 py-2.5 flex flex-row items-center gap-2"
            >
              <FaRegUser size={16} color="#fff" />
              <p>Dashboard</p>
              {/* <p className="text-xs font-normal">{userName}</p> */}
            </Link>
          ) : (
            <button
              //href={"https://fuvii.com/merchant/signup"}
              //target="_blank"
              onClick={() => setShowSignup(true)}
              className="text-base text-white font-semibold border-solid border-[1px] border-[#fff] rounded-md px-5 py-2.5"
            >
              Signup
            </button>
          )}
        </div>
        <div className="flex sm:hidden flex-row items-center gap-8 mt-3.5">
          <div
            onClick={() => setShowMenu((prev) => !prev)}
            className="text-xs text-white font-semibold hover:underline relative"
          >
            Products
            <RxCaretDown size={25} color="#fff" className="inline-block ml-1" />
            {showMenu && (
              <div
                className={`fixed left-[5%] mt-2 rounded-md bg-white w-[90%] p-4 border-solid border-[1px] border-fuviiblue/50`}
              >
                <div className="grid grid-cols-2 gap-3" ref={menuRef}>
                  <Link
                    href={"/website-builder"}
                    className="text-xs text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Fuvii Restaurant Website Builder
                  </Link>
                  <Link
                    href={"/sms-whatsapp-marketing"}
                    className="text-xs text-fuviiblue font-semibold hover:underline relative group"
                  >
                    SMS & Whatsapp Marketing
                  </Link>
                  <Link
                    href={"/online-ordering"}
                    className="text-xs text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Online Ordering
                  </Link>
                  <Link
                    href={"/ai-smart-upsell-and-bill-boost"}
                    className="text-xs text-fuviiblue font-semibold hover:underline relative group"
                  >
                    AI Smart Upsell & Bill Boost
                  </Link>
                  <Link
                    href={"/interactive-dining"}
                    className="text-xs text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Interactive Dining
                  </Link>
                  <Link
                    href={"/table-reservation"}
                    className="text-xs text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Table Reservation
                  </Link>
                  <Link
                    href={"/reviews-feedback-management"}
                    className="text-xs text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Feedback Management
                  </Link>
                  <Link
                    href={"/loyalty-program"}
                    className="text-xs text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Loyalty Program
                  </Link>
                  <Link
                    href={"/reviews-feedback-management"}
                    className="text-xs text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Customer Reviews
                  </Link>
                  <Link
                    href={"/referral-rewards"}
                    className="text-xs text-fuviiblue font-semibold hover:underline relative group"
                  >
                    Referral Rewards
                  </Link>
                </div>
              </div>
            )}
          </div>
          {/* <Link
            href={"#whyfuvii"}
            className="text-xs text-white font-semibold hover:underline"
          >
            Why Fuvii?
          </Link> */}
          <Link
            href={"/pricing"}
            className="text-xs text-white font-semibold hover:underline"
          >
            Pricing
          </Link>
          <Link
            href={"/live-demo"}
            className="text-xs text-white font-semibold hover:underline"
          >
            Live Demo
          </Link>
        </div>
      </div>

      {showSignup && <Auth onClose={() => setShowSignup(false)} />}
    </div>
  );
}
