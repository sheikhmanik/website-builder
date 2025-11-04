"use client";

import { useState } from "react";
import Auth from "../auth";

export default function Pricing() {
  const [showSignup, setShowSignup] = useState(false);

  const features = [
    {
      name: "Branded website",
      replaces: ["/images/replace-1.png", "/images/replace-2.png"],
    },
    {
      name: "Hosting & Security",
      replaces: ["/images/replace-3.png", "/images/replace-4.png"],
    },
    {
      name: "Built-In SEO & Ranking Boost",
      replaces: ["/images/replace-5.png", "/images/replace-6.png"],
    },
    {
      name: "Smart Online Ordering",
      replaces: ["/images/replace-7.png", "/images/replace-8.png"],
    },
    {
      name: "Interactive Dine-In",
      replaces: ["/images/replace-9.png", "/images/replace-10.png"],
    },
    {
      name: "Table Booking & Reservations",
      replaces: ["/images/replace-11.png", "/images/replace-12.png"],
    },
    {
      name: "Customer Loyalty & Rewards",
      replaces: ["/images/replace-13.png", "/images/replace-14.png"],
    },
    {
      name: "Referral Rewards",
      replaces: ["/images/replace-15.png", "/images/replace-16.png"],
    },
    {
      name: "Message & WhatsApp Campaigns",
      replaces: ["/images/replace-17.png", "/images/replace-18.png"],
    },
    {
      name: "AI Upselling + Bill Boosting",
      replaces: ["/images/replace-19.png", "/images/replace-20.png"],
    },
    {
      name: "Private Feedback + Reviews",
      replaces: ["/images/replace-21.png", "/images/replace-22.png"],
    },
    {
      name: "Tech Team / Maintenance",
      replaces: ["/images/replace-23.png", "/images/replace-24.png"],
    },
  ];

  return (
    <>
      <div className="container mx-auto px-4 py-10 flex flex-col items-center justify-center gap-10">
        <div className="flex flex-col items-center justify-center text-center gap-4 px-4 py-8">
          <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold">
            Simple Plans. Transparent Pricing
          </p>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl">
            {/* Start free, scale when you’re ready - with zero surprises. */}
            Fill More Seats, Drive Repeat Orders & Build Customer
            Loyalty—Automatically with Fuvii AI
          </p>
        </div>

        {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-15 md:gap-8 max-w-5xl w-full">
          <div className="relative flex flex-col border border-[#7061F0] p-6 md:p-8 rounded-2xl gap-8 shadow-md w-full">
            <div className="flex flex-col gap-2 pt-5">
              <div>
                <p className="text-4xl sm:text-5xl font-semibold">₹3,900</p>
                <p className="text-gray-500 font-semibold text-sm sm:text-base">
                  {" "}
                  per month/location
                </p>
              </div>
              <p className="text-gray-600">
                Billed half-yearly or annually (2 months free)
              </p>
            </div>

            <div
              onClick={() => setShowSignup(true)}
              className="bg-[#7061F0] py-3 w-full flex items-center justify-center rounded-2xl cursor-pointer hover:bg-indigo-600 transition"
            >
              <p className="text-xl sm:text-2xl font-semibold text-white">
                Get Started
              </p>
            </div>

            <div className="flex flex-col items-start gap-4">
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <p className="text-gray-600 font-bold text-sm sm:text-base">
                  AI Powered Website Builder
                </p>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col">
                  <p className="text-gray-600 font-bold text-sm sm:text-base">
                    AI Powered Website Builder
                  </p>
                  <p className="text-[#29AA22] font-bold text-sm">
                    (Unlimited orders)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col">
                  <p className="text-gray-600 font-bold text-sm sm:text-base">
                    Table Reservation System
                  </p>
                  <p className="text-[#29AA22] font-bold text-sm">
                    (Unlimited bookings)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col">
                  <p className="text-gray-600 font-bold text-sm sm:text-base">
                    QR Interactive Dining
                  </p>
                  <p className="text-[#29AA22] font-bold text-sm">
                    (Unlimited QR orders)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col">
                  <p className="text-gray-600 font-bold text-sm sm:text-base">
                    Advance Setup & Training
                  </p>
                  <p className="text-[#29AA22] font-bold text-sm">(Included)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col">
                  <p className="text-gray-600 font-bold text-sm sm:text-base">
                    AI Review Collection & Routing
                  </p>
                  <p className="text-[#29AA22] font-bold text-sm">(Included)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col">
                  <p className="text-gray-600 font-bold text-sm sm:text-base">
                    AI Google Business Profile Posts
                  </p>
                  <p className="text-[#29AA22] font-bold text-sm">
                    (Unlimited posts)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col">
                  <p className="text-gray-600 font-bold text-sm sm:text-base">
                    AI Review Response Agent
                  </p>
                  <p className="text-[#29AA22] font-bold text-sm">
                    (Unlimited replies)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col">
                  <p className="text-gray-600 font-bold text-sm sm:text-base">
                    AI Retention Marketing Agent
                  </p>
                  <p className="text-[#29AA22] font-bold text-sm">
                    (20,000 Emails, 3000 SMS, 1000 WhatsApp/month overage
                    billed)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col">
                  <p className="text-gray-600 font-bold text-sm sm:text-base">
                    AI Social Media Manager
                  </p>
                  <p className="text-[#29AA22] font-bold text-sm">(Included)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col">
                  <p className="text-gray-600 font-bold text-sm sm:text-base">
                    Loyalty Program
                  </p>
                  <p className="text-[#29AA22] font-bold text-sm">(Included)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col">
                  <p className="text-gray-600 font-bold text-sm sm:text-base">
                    Referral Program
                  </p>
                  <p className="text-[#29AA22] font-bold text-sm">(Included)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col">
                  <p className="text-gray-600 font-bold text-sm sm:text-base">
                    AI Order Boost Agent
                  </p>
                  <p className="text-[#29AA22] font-bold text-sm">
                    (Integrated - At no extra cost)
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 text-lg sm:text-xl font-semibold px-4 py-2 bg-white border border-[#7061F0] rounded-full flex items-center justify-center gap-2">
              <p>Growth Plan</p>
              <img
                src="/images/pro-plan.png"
                alt="Pro Plan"
                className="w-6 h-6"
              />
            </div>
          </div>

          <div className="relative flex flex-col items-start border border-[#A2A2A2] p-6 md:p-8 rounded-2xl gap-8 shadow-md w-full">
            <div className="flex flex-col gap-2 pt-5">
              <div>
                <p className="text-3xl sm:text-4xl font-semibold">
                  Pay-as-you-go
                </p>
                <p className="text-gray-500 font-semibold text-sm sm:text-base mt-1">
                  Free to start
                </p>
              </div>
              <p className="text-gray-600">Perfect for getting started</p>
            </div>

            <div
              onClick={() => setShowSignup(true)}
              className="bg-gray-600 py-3 w-full flex items-center justify-center rounded-2xl cursor-pointer hover:bg-gray-700 transition"
            >
              <p className="text-xl sm:text-2xl font-semibold text-white">
                Sign Up
              </p>
            </div>

            <div className="flex flex-col items-start gap-4">
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <p className="text-[#7A7A7A] font-bold text-sm sm:text-base">
                  AI Powered Website Builder
                </p>
              </div>
            </div>
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col text-[#7A7A7A]">
                  <p className="font-bold text-sm sm:text-base">
                    Online Ordering System
                  </p>
                  <p className="font-bold text-sm">(first 20 orders free)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col text-[#7A7A7A]">
                  <p className="font-bold text-sm sm:text-base">
                    Table Reservation System
                  </p>
                  <p className="font-bold text-sm">(first 20 bookings free)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col text-[#7A7A7A]">
                  <p className="font-bold text-sm sm:text-base">
                    QR Interactive Dining
                  </p>
                  <p className="font-bold text-sm">(first 20 QR orders free)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col text-[#7A7A7A]">
                  <p className="font-bold text-sm sm:text-base">
                    Advance Setup & Training
                  </p>
                  <p className="font-bold text-sm">
                    (one time fee: ₹1000 or DIY option)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col text-[#7A7A7A]">
                  <p className="font-bold text-sm sm:text-base">
                    AI Review Collection & Routing
                  </p>
                  <p className="font-bold text-sm">
                    (first 10 collections free)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col text-[#7A7A7A]">
                  <p className="font-bold text-sm sm:text-base">
                    AI Google Business Profile Posts
                  </p>
                  <p className="font-bold text-sm">(first 10 posts free)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col text-[#7A7A7A]">
                  <p className="font-bold text-sm sm:text-base">
                    AI Review Response Agent
                  </p>
                  <p className="font-bold text-sm">(first 10 replies free)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col text-[#7A7A7A]">
                  <p className="font-bold text-sm sm:text-base">
                    AI Retention Marketing Agent
                  </p>
                  <p className="font-bold text-sm">(first 100 messages free)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col text-[#7A7A7A]">
                  <p className="font-bold text-sm sm:text-base">
                    AI Social Media Manager
                  </p>
                  <p className="font-bold text-sm">(first 10 posts free)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col text-[#7A7A7A]">
                  <p className="font-bold text-sm sm:text-base">
                    Loyalty Program
                  </p>
                  <p className="font-bold text-sm">
                    (first 10 loyalty redemptions free)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col text-[#7A7A7A]">
                  <p className="font-bold text-sm sm:text-base">
                    Referral Program
                  </p>
                  <p className="font-bold text-sm">(first 10 referrals free)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img
                  src="/images/simple-tick.png"
                  alt="tick"
                  className="w-4 relative top-2"
                />
                <div className="flex flex-col text-[#7A7A7A]">
                  <p className="font-bold text-sm sm:text-base">
                    AI Order Boost Agent
                  </p>
                  <p className="font-bold text-sm">
                    (Integrated - At no extra cost)
                  </p>
                </div>
              </div>
            </div>

            <button className="absolute -top-7 left-1/2 transform -translate-x-1/2 text-lg sm:text-xl font-semibold px-4 py-2 bg-white border border-[#A2A2A2] rounded-full">
              Pay-as-you-go
            </button>
          </div>
        </div> */}

        {/* <div className="flex flex-col items-center justify-center text-center gap-4 px-4 py-8">
          <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold max-w-4xl leading-tight">
            Plan Comparison
          </p>
        </div> */}

        <div className="w-full sm:max-w-[75%] mx-auto">
          <div className="w-full">
            <div className="w-full grid grid-cols-2 gap-3 sm:gap-5">
              <div className="col-span-1 flex items-center">
                <p className="font-semibold text-xl sm:text-2xl md:text-3xl">
                  Features
                </p>
              </div>
              <div className="col-span-1 flex flex-col justify-between gap-2 h-full border-solid border-[1px] border-[#7061F0] rounded-2xl p-3">
                <div className="space-y-2">
                  <p className="font-semibold text-xl sm:text-2xl md:text-3xl">
                    Growth Plan
                  </p>
                  <div className="flex flex-col gap-2">
                    <div>
                      <p className="text-sm sm:text-lg font-semibold">
                        <span className="line-through text-black/30 inline-block mr-2">
                          ₹5,000
                        </span>
                        ₹2,000
                      </p>
                      <p className="text-gray-500 font-semibold text-sm sm:text-base">
                        {" "}
                        per month/location
                      </p>
                    </div>
                    <p className="text-gray-600">Billed annually (₹24,000)</p>
                    <p className="text-gray-600">
                      <strong>November Signup Offer!</strong> Restaurants get
                      special rates — only till November 30, 2025.
                    </p>
                    <p className="text-xs">including GST</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSignup(true)}
                  className="bg-[#7061F0] text-white text-md sm:text-lg font-semibold py-2 sm:py-3 w-full flex items-center justify-center rounded-xl sm:rounded-2xl cursor-pointer hover:bg-[#949393]"
                >
                  Sign Up
                </button>
              </div>
              {/* <div className="col-span-1 flex flex-col justify-between gap-2 h-full border-solid border-[1px] border-[#999999] rounded-2xl p-3">
                <div className="space-y-2">
                  <p className="font-semibold text-xl sm:text-2xl md:text-3xl">
                    Pay-as-you-go
                  </p>
                  <div className="flex flex-col gap-2">
                    <div>
                      <p className="text-sm sm:text-lg font-semibold">
                        Free to start
                      </p>
                      <p className="text-gray-500 font-semibold text-sm sm:text-base">
                        per month/location
                      </p>
                    </div>
                    <p className="text-gray-600">Pay Only for Outcomes</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSignup(true)}
                  className="bg-[#999999] text-white text-md sm:text-lg font-semibold py-2 sm:py-3 w-full flex items-center justify-center rounded-xl sm:rounded-2xl cursor-pointer hover:bg-indigo-600 transition"
                >
                  Sign Up
                </button>
              </div> */}
            </div>

            {/* <div className="overflow-x-auto">
                <table className="w-full md:w-[700px] border-separate border-spacing-y-4 text-sm md:text-base">
                    <thead>
                        <tr>
                            <th className="py-2 text-left text-[16px] md:text-xl font-semibold">Features</th>
                            <th className="py-2 text-left text-[16px] md:text-xl font-semibold">Replaces</th>
                            <th className="py-2 text-left text-[16px] md:text-xl font-semibold text-[#7061F0]">Fuvii plan</th>
                        </tr>
                    </thead>
                    <tbody>
                        {features.map((feature, index) => (
                            <tr key={index}>
                                <td className="py-2 font-semibold">{feature.name}</td>
                                <td className="py-2">
                                    {feature.replaces.map((imgSrc, imgIndex) => (
                                        <img
                                            key={imgIndex}
                                            src={imgSrc}
                                            alt="Replaces"
                                            className="inline w-5 h-5 md:w-6 md:h-6 mr-2"
                                        />
                                    ))}
                                </td>
                                <td className="pl-6">
                                    <img src="/images/tick.png" alt="Tick" className="w-5 h-5 md:w-6 md:h-6" />
                                </td>
                            </tr>
                        ))}
                        <tr>
                            <td className="py-2 font-semibold">Custom Feature Example</td>
                            <td className="py-2">
                                <p className="font-semibold">$1,868/month</p>
                            </td>
                            <td className="pl-3">
                                <p className="font-semibold text-[#7061F0]">$99/month</p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div> */}

            <div className="flex flex-col items-start justify-start w-full">
              <p className="text-black/60 font-medium text-base pb-3 border-b border-gray-300 w-full mb-6">
                Your Digital Foundation
              </p>

              <div className="w-full flex border-b border-gray-300 pb-4 mb-4 gap-3 sm:gap-5">
                <div className="w-1/2">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-sm sm:text-md">
                      AI-Powered Website Builder
                    </p>
                    <p className="text-sm sm:text-sm">
                      Get a professional, SEO-optimized website instantly
                      Mobile-friendly design that ranks higher on Google
                    </p>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <img
                      src="/images/simple-tick.png"
                      alt="tick"
                      className="w-4 mt-[2px]"
                    />
                    <p className="text-sm">Included</p>
                  </div>
                </div>
                {/* <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <img
                      src="/images/simple-tick.png"
                      alt="tick"
                      className="w-4 mt-[2px]"
                    />
                    <p className="text-sm">Included</p>
                  </div>
                </div> */}
              </div>
              <div className="w-full flex border-b border-gray-300 pb-4 mb-4 gap-3 sm:gap-5">
                <div className="w-1/2">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-sm sm:text-md">
                      Online Ordering System
                    </p>
                    <p className="text-sm sm:text-sm">
                      Manage all takeaways and delivery orders in one place
                      Integrated with payment processing and order tracking
                    </p>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <img
                      src="/images/simple-tick.png"
                      alt="tick"
                      className="w-4 mt-[2px]"
                    />
                    <p className="text-sm">Unlimited Orders</p>
                  </div>
                </div>
                {/* <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <p className="text-sm">
                      First 20 orders free Then ₹2 per order
                    </p>
                  </div>
                </div> */}
              </div>
              <div className="w-full flex border-b border-gray-300 pb-4 mb-4 gap-3 sm:gap-5">
                <div className="w-1/2">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-sm sm:text-md">
                      Table Reservation System
                    </p>
                    <p className="text-sm sm:text-sm">
                      Automated booking management for your dining space Reduces
                      no-shows with smart reminders
                    </p>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <img
                      src="/images/simple-tick.png"
                      alt="tick"
                      className="w-4 mt-[2px]"
                    />
                    <p className="text-sm">Unlimited Bookings</p>
                  </div>
                </div>
                {/* <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <p className="text-sm">
                      First 20 bookings free, Then ₹2 per booking
                    </p>
                  </div>
                </div> */}
              </div>
              <div className="w-full flex border-b border-gray-300 pb-4 mb-4 gap-3 sm:gap-5">
                <div className="w-1/2">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-sm sm:text-md">
                      QR Interactive Dining
                    </p>
                    <p className="text-sm sm:text-sm">
                      Contactless menu browsing and ordering system Increases
                      table turnover and order accuracy
                    </p>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <img
                      src="/images/simple-tick.png"
                      alt="tick"
                      className="w-4 mt-[2px]"
                    />
                    <p className="text-sm">Unlimited QR Orders</p>
                  </div>
                </div>
                {/* <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <p className="text-sm">
                      First 20 QR orders free, Then ₹2 per order
                    </p>
                  </div>
                </div> */}
              </div>
              <div className="w-full flex pb-4 mb-4 gap-3 sm:gap-5">
                <div className="w-1/2">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-sm sm:text-md">
                      Advance Setup & Training
                    </p>
                    <p className="text-sm sm:text-sm">
                      Complete implementation support and staff training Menu
                      digitization and system configuration
                    </p>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <img
                      src="/images/simple-tick.png"
                      alt="tick"
                      className="w-4 mt-[2px]"
                    />
                    <p className="text-sm">Included</p>
                  </div>
                </div>
                {/* <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <p className="text-sm">
                      One-time fee: ₹1000 (or DIY option)
                    </p>
                  </div>
                </div> */}
              </div>
              <p className="text-black/60 font-medium text-base pb-3 border-b border-gray-300 w-full mb-6">
                Reputation & SEO
              </p>
              <div className="w-full flex border-b border-gray-300 pb-4 mb-4 gap-3 sm:gap-5">
                <div className="w-1/2">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-sm sm:text-md">
                      AI Review Collection & Routing
                    </p>
                    <p className="text-sm sm:text-sm">
                      Automatically requests feedback via QR codes and messages
                      Channels 5-star reviews to Google, keeps others private
                    </p>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <img
                      src="/images/simple-tick.png"
                      alt="tick"
                      className="w-4 mt-[2px]"
                    />
                    <p className="text-sm">Included</p>
                  </div>
                </div>
                {/* <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <p className="text-sm">
                      First 10 Review collections free Then ₹2 / each
                    </p>
                  </div>
                </div> */}
              </div>
              <div className="w-full flex border-b border-gray-300 pb-4 mb-4 gap-3 sm:gap-5">
                <div className="w-1/2">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-sm sm:text-md">
                      AI Google Business Profile Posts
                    </p>
                    <p className="text-sm sm:text-sm">
                      Creates engaging posts for offers and events automatically
                      Boosts local SEO with keyword-optimized content
                    </p>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <img
                      src="/images/simple-tick.png"
                      alt="tick"
                      className="w-4 mt-[2px]"
                    />
                    <p className="text-sm">Unlimited</p>
                  </div>
                </div>
                {/* <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <p className="text-sm">
                      First 10 posts free Then ₹2 / each
                    </p>
                  </div>
                </div> */}
              </div>
              <div className="w-full flex pb-4 mb-4 gap-3 sm:gap-5">
                <div className="w-1/2">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-sm sm:text-md">
                      AI Review Response Agent
                    </p>
                    <p className="text-sm sm:text-sm">
                      Instantly generates professional replies to all reviews
                      Uses local keywords to improve search ranking
                    </p>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <img
                      src="/images/simple-tick.png"
                      alt="tick"
                      className="w-4 mt-[2px]"
                    />
                    <p className="text-sm">Unlimited</p>
                  </div>
                </div>
                {/* <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <p className="text-sm">
                      First 10 replies free Then ₹2 each
                    </p>
                  </div>
                </div> */}
              </div>
              <p className="text-black/60 font-medium text-base pb-3 border-b border-gray-300 w-full mb-6">
                Marketing & Retention
              </p>
              <div className="w-full flex border-b border-gray-300 pb-4 mb-4 gap-3 sm:gap-5">
                <div className="w-1/2">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-sm sm:text-md">
                      AI Retention Marketing Agent
                    </p>
                    <p className="text-sm sm:text-sm">
                      Sends personalized messages based on customer behavior.
                      Builds loyalty with birthday offers and repeat reminders
                    </p>
                    <p className="text-sm sm:text-sm mt-2">
                      Message Sending via Fuvii or Your Service Providers
                    </p>
                    <div className="flex flex-col text-sm sm:text-sm">
                      <p>
                        • Default Sender: Messages are sent from Fuvii's
                        platform.
                      </p>
                      <p>
                        • Your Branding: Your Restaurant Name is clearly
                        identified within the message content.
                      </p>
                      <p>
                        • You can Use Your Own Provider: You can integrate your
                        own SMS, WhatsApp, or email system in Fuvii
                      </p>
                    </div>
                    {/* <div className="flex flex-col text-sm sm:text-sm">
                  <p>• 20,000 Emails</p>
                  <p>• 3,000 SMS</p>
                  <p>• 1,000 WhatsApp</p>
                </div>
                <p className="text-sm sm:text-sm">
                  Overage Rates Post Monthly Quota:
                </p>
                <div className="flex flex-col text-sm sm:text-sm">
                  <p>• Email: 29 paise / $0.001</p>
                  <p>• SMS: 29 paise / $0.02</p>
                  <p>• WhatsApp: 89 paise / $0.03</p>
                </div>*/}
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <img
                      src="/images/simple-tick.png"
                      alt="tick"
                      className="w-4 mt-[2px]"
                    />
                    <p className="text-sm">Included</p>
                  </div>
                  <p className="text-sm mt-2">Monthly Plan Quota & Overage</p>
                  <table
                    cellPadding={0}
                    cellSpacing={0}
                    className="w-[90%] data-table text-xs"
                  >
                    <tbody className="text-xs">
                      <tr>
                        <td>Channel</td>
                        <td>Monthly Quota</td>
                      </tr>
                      <tr>
                        <td>Email</td>
                        <td>3,000</td>
                      </tr>
                      <tr>
                        <td colSpan={2}>
                          Overage Cost after monthly quota: ₹ 0.19 / email
                        </td>
                      </tr>
                      <tr>
                        <td>SMS</td>
                        <td>1,000</td>
                      </tr>
                      <tr>
                        <td colSpan={2}>
                          Overage Cost after monthly quota: ₹ 0.19 / sms
                        </td>
                      </tr>
                      <tr>
                        <td>WhatsApp</td>
                        <td>500</td>
                      </tr>
                      <tr>
                        <td colSpan={2}>
                          Overage Cost after monthly quota: ₹ 0.89 / msg
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                {/* <div className="w-1/2">
                  <div className="flex flex-col items-start justify-start gap-2 text-sm sm:text-sm">
                    <p className="">First 100 messages free. Then:</p>
                    <div className="flex flex-col">
                      <p>• Email: 29 paise / msg</p>
                      <p>• SMS: 29 paise / msg</p>
                      <p>• WhatsApp: ₹1 / msg</p>
                    </div>
                  </div>
                </div> */}
              </div>
              <div className="w-full flex pb-4 mb-4 gap-3 sm:gap-5 border-b border-gray-300">
                <div className="w-1/2">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-sm sm:text-md">
                      AI Social Media Manager
                    </p>
                    <p className="text-sm sm:text-sm">
                      Automatically creates and schedules engaging content
                      Maintains consistent brand voice across all platforms
                    </p>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="flex flex-col items-start justify-start gap-2">
                    <div className="flex flex-row gap-2">
                      <img
                        src="/images/simple-tick.png"
                        alt="tick"
                        className="w-4 mt-[2px]"
                      />
                      <p className="text-sm">Included</p>
                    </div>
                    <div className="flex flex-col text-sm">
                      <p>• Unlimited text post</p>
                      <p>• 50 Free Image post</p>
                      <p>• 10 Free 10 sec video post</p>
                    </div>
                    <p className="text-sm mt-2">Post that overage:</p>
                    <div className="flex flex-col text-sm">
                      <p>• ₹5 / per image and text post</p>
                      <p>• ₹40 / per 10 sec video post</p>
                    </div>
                  </div>
                </div>
                {/* <div className="w-1/2">
                  <div className="flex flex-col items-start justify-start gap-2">
                    <p className="text-sm">First 10 posts free Then</p>
                    <div className="flex flex-col text-sm">
                      <p>• ₹2 / per text post</p>
                      <p>• ₹5 / per image and text post</p>
                      <p>• ₹40 / per 10 sec video post</p>
                    </div>
                  </div>
                </div> */}
              </div>
              <div className="w-full flex pb-4 mb-4 gap-3 sm:gap-5 border-b border-gray-300">
                <div className="w-1/2">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-sm sm:text-md">
                      Loyalty Program
                    </p>
                    <p className="text-sm sm:text-sm">
                      Reward repeat customers with points and discounts
                      Encourage higher spending and repeat visits
                    </p>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <img
                      src="/images/simple-tick.png"
                      alt="tick"
                      className="w-4 mt-[2px]"
                    />
                    <p className="text-sm">Included</p>
                  </div>
                </div>
                {/* <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <p className="text-sm">
                      First 10 loyalty redemptions free Then ₹2 / redemption
                    </p>
                  </div>
                </div> */}
              </div>
              <div className="w-full flex pb-4 mb-4 gap-3 sm:gap-5">
                <div className="w-1/2">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-sm sm:text-md">
                      Referral Program
                    </p>
                    <p className="text-sm sm:text-sm">
                      Encourage existing customers to refer friends. Automated
                      tracking and reward distribution.
                    </p>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <img
                      src="/images/simple-tick.png"
                      alt="tick"
                      className="w-4 mt-[2px]"
                    />
                    <p className="text-sm">Included</p>
                  </div>
                </div>
                {/* <div className="w-1/2">
                  <div className="flex items-start justify-start gap-2">
                    <p className="text-sm">
                      First 10 referrals free Then ₹2 / per referral
                    </p>
                  </div>
                </div> */}
              </div>
              <p className="text-black/60 font-medium text-base pb-3 border-b border-gray-300 w-full mb-6">
                Sales Booster
              </p>
              <div className="w-full flex pb-4 mb-4 gap-3 sm:gap-5">
                <div className="w-1/2">
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-sm sm:text-md">
                      AI Order Boost Agent
                    </p>
                    <p className="text-sm sm:text-sm">
                      Suggests complementary items and popular dishes. Increases
                      average order value through smart upselling, Integrated
                      with Online Ordering and QR interactive dining
                    </p>
                  </div>
                </div>
                <div className="w-1/2">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-row items-start justify-start gap-2">
                      <img
                        src="/images/simple-tick.png"
                        alt="tick"
                        className="w-4 mt-[2px]"
                      />
                      <p className="text-sm">
                        Included with Online order and Interactive dining. At no
                        extra cost
                      </p>
                    </div>
                  </div>
                </div>
                {/* <div className="w-1/2">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-row items-start justify-start gap-2">
                      <img
                        src="/images/simple-tick.png"
                        alt="tick"
                        className="w-4 mt-[2px]"
                      />
                      <p className="text-sm">
                        Included with Online order and Interactive dining. At no
                        extra cost
                      </p>
                    </div>                    
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>

        {/* <div className="flex flex-col items-start justify-start gap-5 w-full">
          <p className="font-semibold text-2xl sm:text-3xl md:text-4xl text-center w-full">
            Which Plan is Right For You?
          </p>
          <div className="w-full flex flex-col items-start justify-start gap-2">
            <p className="font-semibold text-lg sm:text-xl md:text-2xl">
              Choose Growth Plan if:
            </p>
            <div className="flex flex-col items-start justify-start text-[#7A7A7A] pl-3 sm:pl-5">
              <p className="text-md sm:text-lg md:text-xl">
                • You want predictable monthly pricing
              </p>
              <p className="text-md sm:text-lg md:text-xl">
                • You have high volume of orders and customer interactions
              </p>
              <p className="text-md sm:text-lg md:text-xl">
                • You're focused on aggressive growth and want unlimited
                features
              </p>
            </div>
          </div>
          <div className="w-full flex flex-col items-start justify-start gap-2">
            <p className="font-semibold text-lg sm:text-xl md:text-2xl">
              Choose Pay-as-you-go Plan if:
            </p>
            <div className="flex flex-col items-start justify-start text-[#7A7A7A] pl-3 sm:pl-5">
              <p className="text-md sm:text-lg md:text-xl">
                • You prefer to pay only for what you use
              </p>
              <p className="text-md sm:text-lg md:text-xl">
                • You're testing the platform or have lower volume
              </p>
              <p className="text-md sm:text-lg md:text-xl">
                • You want to start with zero upfront investment
              </p>
            </div>
          </div>
          <p className="font-semibold text-lg sm:text-xl md:text-2xl">
            Both plans include all AI features - you only pay for usage!
          </p>
        </div> */}

        <div className="flex flex-col items-center justify-center">
          <div className="flex flex-col items-center justify-center text-center gap-4 px-4 py-4">
            <p className="font-semibold text-2xl sm:text-3xl md:text-4xl">
              Transparent Pricing
            </p>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl">
              All the tools you need to grow - in one powerful platform.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5">
            <div className="flex flex-col items-center justify-center gap-5 shadow-xl p-5 rounded-2xl w-full max-w-md">
              <div>
                <div className="flex flex-wrap items-center justify-center text-center gap-1">
                  <p className="font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl">
                    <span className="line-through text-black/30 inline-block mr-2">
                      ₹5,000
                    </span>
                    ₹2,000
                  </p>
                  <span className="font-semibold text-sm sm:text-base md:text-lg">
                    per month / location
                  </span>
                </div>
                <p className="text-gray-600 text-sm mt-2 text-center">
                  Billed annually (₹24,000)
                </p>
                <p className="text-gray-600 text-sm text-center w-full sm:w-[80%] mx-auto mt-2">
                  <strong>November Signup Offer!</strong> Restaurants get
                  special rates — only till November 30, 2025.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/square-tick.png"
                    alt=""
                    className="w-6 h-6 sm:w-5 sm:h-5"
                  />
                  <p className="text-base sm:text-lg">No hidden fees</p>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src="/images/square-tick.png"
                    alt=""
                    className="w-6 h-6 sm:w-5 sm:h-5"
                  />
                  <p className="text-base sm:text-lg">
                    Go live in hours - not days
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowSignup(true)}
                className="bg-[#7061F0] py-3 w-full flex items-center justify-center rounded-2xl cursor-pointer transition text-lg sm:text-xl md:text-2xl font-semibold text-white"
              >
                Get Started
              </button>
            </div>
            {/* <div className="flex flex-col items-center justify-center gap-5 shadow-xl p-5 rounded-2xl w-full max-w-md">
              <div className="flex">
                <p className="font-bold text-xl sm:text-2xl md:text-3xl text-center">
                  Pay-as-you-go
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/square-tick.png"
                    alt=""
                    className="w-6 h-6 sm:w-5 sm:h-5"
                  />
                  <p className="text-base sm:text-lg">No hidden fees</p>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src="/images/square-tick.png"
                    alt=""
                    className="w-6 h-6 sm:w-5 sm:h-5"
                  />
                  <p className="text-base sm:text-lg">
                    Go live in hours - not days
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowSignup(true)}
                className="bg-[#999999] py-3 w-full flex items-center justify-center rounded-2xl cursor-pointer transition text-lg sm:text-xl md:text-2xl font-semibold text-white"
              >
                Get Started
              </button>
            </div> */}
          </div>
        </div>
        {showSignup && <Auth onClose={() => setShowSignup(false)} />}
      </div>
    </>
  );
}
