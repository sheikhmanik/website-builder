"use client";

import { useState } from "react";

export default function HomepageDesign() {

  const features = [
    {
      title: "Website Builder",
      desc: "Launch a restaurant site built to convert visitors.",
      img: "/images/platform-1.png", // Replace with actual path or image import
    },
    {
      title: "SEO Agent",
      desc: "Rank higher on Google & Maps with smart, local optimization.",
      img: "/images/platform-2.png",
    },
    {
      title: "Online Ordering",
      desc: "Drive direct orders without commissions.",
      img: "/images/platform-3.png",
    },
    {
      title: "Table Reservations",
      desc: "Fill more seats with effortless booking.",
      img: "/images/platform-4.png",
    },
    {
      title: "Interactive Dining",
      desc: "Enhance the in-restaurant experience with digital tools.",
      img: "/images/platform-5.png",
    },
  ];

  const tabs = [
    "Website Builder",
    "Online Ordering",
    "Table Booking",
    "Interactive Dine-In",
    "Loyalty Program",
    "Review Management",
    "Feedback"
  ];
  
  const [active, setActive] = useState("Website Builder");

  return (
    <div className="container mx-auto flex flex-col items-center justify-center py-10 gap-15 px-5">
      
      {/* Ai Agent section */}
      <div className="container mx-auto w-full flex flex-col items-center justify-center gap-6 sm:gap-8 md:gap-10 px-4 sm:px-8 md:px-12 lg:px-20">
        <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-[90%] sm:max-w-[80%] md:max-w-[70%]">
          Meet the AI Agents Behind Fuvii
        </p>
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-14">
          {[
            { img: "/images/star.png", label: "Reviews Agent", stars: true },
            { img: "/images/visibility-agent.png", label: "Visibility Agent", w: "w-12 sm:w-14 md:w-16" },
            { img: "/images/retention-agent.png", label: "Retention Agent", w: "w-14 sm:w-16 md:w-20" },
            { img: "/images/upsell-agent.png", label: "Upsell Agent", w: "w-12 sm:w-14 md:w-16" },
            { img: "/images/seo-agent.png", label: "Content/SEO Agent", w: "w-8 sm:w-10 md:w-12" },
            { img: "/images/social-agent.png", label: "Social Agent", w: "w-8 sm:w-10 md:w-12" },
          ].map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center gap-2 sm:gap-3 text-center"
            >
              {/* Icon Container */}
              <div className="bg-white shadow-md sm:shadow-lg rounded-full w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 flex items-center justify-center">
                {item.stars ? (
                  <div className="flex gap-[1.5px] sm:gap-[2px]">
                    {[...Array(5)].map((_, i) => (
                      <img
                        key={i}
                        src={item.img}
                        alt=""
                        className="w-[8px] sm:w-[10px] md:w-[12px]"
                      />
                    ))}
                  </div>
                ) : (
                  <img
                    src={item.img}
                    alt={item.label}
                    className={`${item.w || "w-10 sm:w-12 md:w-14"} object-contain`}
                  />
                )}
              </div>
              <p className="text-xs sm:text-sm md:text-base lg:text-lg text-[#7061F0] font-semibold leading-tight">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* How fuvii ai would help */}
      <div className="flex flex-col items-center justify-center pt-5 md:pt-10">
        <div className="flex flex-col items-center justify-center text-center gap-3">
          <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-2xl"> How Fuvii AI Agents Will Help Your Restaurant</p>
          <p className="text-[#999999] max-w-4xl">Fuvii’s AI Agents work 24/7 to grow your restaurant’s visibility, boost orders, and keep customers coming back for more. Each AI Agent is designed to handle a specific part of your business so you can focus on serving great food while AI takes care of growth.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-start justify-between w-full pt-7">
          <img src="/images/how-fuvii-agents.png" alt="" className="w-full md:w-1/2" />
          <div className="w-full md:w-1/2 md:pt-5">
            
            <div className="flex flex-col items-start justify-start">
              {/* Reviews Agent Section */}
              <div className="container mx-auto w-full flex flex-col items-start justify-start gap-4 sm:gap-6 px-4 sm:px-8 md:px-12 lg:px-20 pt-5">
                <p className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug max-w-2xl">
                  Reviews Agent
                </p>
                <p className="text-base sm:text-lg md:text-xl text-[#999999] max-w-xl font-medium mb-2">
                  Turn every happy customer into a powerful marketing tool.
                </p>
                <div className="flex flex-col gap-3 w-full max-w-lg mt-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-1">
                      <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                    <span className="text-gray-900 text-base sm:text-lg">
                      Collects customer feedback automatically via Email, SMS, and WhatsApp.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1">
                      <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                    <span className="text-gray-900 text-base sm:text-lg">
                      Filters out negative reviews and pushes 5-star reviews directly to your Google Business Profile to improve your rankings.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1">
                      <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                    <span className="text-gray-900 text-base sm:text-lg">
                      Generates smart auto-replies to reviews, saving you time while building trust.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visibility agent */}
      <div className="flex flex-col-reverse sm:flex-row-reverse items-start justify-between w-full pt-7 gap-5">
        <img src="/images/visibility-agent-big.png" alt="" className="w-full md:w-1/2" />
        <div className="w-full md:w-1/2 md:pt-5">
          <div className="flex flex-col items-start justify-start">
            {/* Reviews Agent Section */}
            <div className="container mx-auto w-full flex flex-col items-start justify-start gap-4 sm:gap-6 px-4 sm:px-8 md:px-12 lg:px-20 pt-5">
              <p className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug max-w-2xl">
                Visibility Agent
              </p>
              <p className="text-base sm:text-lg md:text-xl text-[#999999] max-w-xl font-medium mb-2">
                Dominate local search and attract more hungry customers.
              </p>
              <div className="flex flex-col gap-3 w-full max-w-lg mt-4">
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Optimizes your Google Business Profile with localized keywords.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Posts updates, engages with customers, and replies automatically.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Helps your restaurant rank higher in local
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Retention agent */}
      <div className="flex flex-col sm:flex-row items-start justify-between w-full pt-7 gap-5">
        <img src="/images/retention-agent-big.png" alt="" className="w-full md:w-1/2" />
        <div className="w-full md:w-1/2 md:pt-5">
          <div className="flex flex-col items-start justify-start">
            {/* Reviews Agent Section */}
            <div className="container mx-auto w-full flex flex-col items-start justify-start gap-4 sm:gap-6 px-4 sm:px-8 md:px-12 lg:px-20 pt-5">
              <p className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug max-w-2xl">
                Retention Agent
              </p>
              <p className="text-base sm:text-lg md:text-xl text-[#999999] max-w-xl font-medium mb-2">
                Turn first-time diners into loyal regulars.
              </p>
              <div className="flex flex-col gap-3 w-full max-w-lg mt-4">
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Sends personalized offers and rebooking reminders.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Rewards customers with loyalty points, gifts, and special occasion discounts.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Reaches them via Email, Message and WhatsApp to maximize conversions.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upsell Order agent */}
      <div className="flex flex-col-reverse sm:flex-row-reverse items-start justify-between w-full pt-7 gap-5">
        <img src="/images/upsell-agent-big.png" alt="" className="w-full md:w-1/2" />
        <div className="w-full md:w-1/2 md:pt-5">
          <div className="flex flex-col items-start justify-start">
            {/* Reviews Agent Section */}
            <div className="container mx-auto w-full flex flex-col items-start justify-start gap-4 sm:gap-6 px-4 sm:px-8 md:px-12 lg:px-20 pt-5">
              <p className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug max-w-2xl">
                Upsell Order Agent
              </p>
              <p className="text-base sm:text-lg md:text-xl text-[#999999] max-w-xl font-medium mb-2">
                Boost your average order value instantly.
              </p>
              <div className="flex flex-col gap-3 w-full max-w-lg mt-4">
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Suggests relevant add-ons, drinks, and desserts during checkout.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Uses customer’s recent order history to recommend what they’re most likely to buy.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Increases revenue per customer without feeling pushy.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content/SEO Agent */}
      <div className="flex flex-col sm:flex-row items-start justify-between w-full pt-7 gap-5">
        <img src="/images/seo-agent-big.png" alt="" className="w-full md:w-1/2" />
        <div className="w-full md:w-1/2 md:pt-5">
          <div className="flex flex-col items-start justify-start">
            {/* Reviews Agent Section */}
            <div className="container mx-auto w-full flex flex-col items-start justify-start gap-4 sm:gap-6 px-4 sm:px-8 md:px-12 lg:px-20 pt-5">
              <p className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug max-w-2xl">
                Content/SEO Agent
              </p>
              <p className="text-base sm:text-lg md:text-xl text-[#999999] max-w-xl font-medium mb-2">
                Never worry about “what to post” again.
              </p>
              <div className="flex flex-col gap-3 w-full max-w-lg mt-4">
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Creates blog posts, website content, and promotional updates automatically
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Keeps your audience engaged with AI-powered content ideas.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Auto-schedules posts to keep your brand active and fresh.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Agent */}
      <div className="flex flex-col-reverse sm:flex-row-reverse items-start justify-between w-full pt-7 gap-5">
        <img src="/images/social-agent-big.png" alt="" className="w-full md:w-1/2" />
        <div className="w-full md:w-1/2 md:pt-5">
          <div className="flex flex-col items-start justify-start">
            {/* Reviews Agent Section */}
            <div className="container mx-auto w-full flex flex-col items-start justify-start gap-4 sm:gap-6 px-4 sm:px-8 md:px-12 lg:px-20 pt-5">
              <p className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug max-w-2xl">
                Social Agent
              </p>
              <p className="text-base sm:text-lg md:text-xl text-[#999999] max-w-xl font-medium mb-2">
                Keep your restaurant always visible on social media.
              </p>
              <div className="flex flex-col gap-3 w-full max-w-lg mt-4">
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Creates engaging, keyword-rich posts tailored to your local audience.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Schedules content automatically to keep your profiles active.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <svg width="20" height="20" fill="none"><circle cx="10" cy="10" r="10" fill="#41D77A"/><path d="M6 10.5L9 13.5L14 8.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="text-gray-900 text-base sm:text-lg">
                    Increases visibility, followers, and engagement while you focus on food.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* One Platform to power */}
      <div className="flex flex-col items-center justify-center pt-5 md:pt-10">
        <div className="flex flex-col items-center justify-center text-center gap-3">
          <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-2xl"> One platform to power all customer touchpoints:</p>
          <p className="text-black max-w-4xl">with fuvii you don’t only get ai agent you also get the best tools to run your restaurant successfully</p>
        </div>
        <div className="w-full flex flex-col items-center justify-center py-10 bg-white">
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-8">
            {/* Top row cards */}
            {features.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
                <div className="flex items-center w-full gap-2 mb-2">
                  {/* Icon */}
                  <span className="inline-flex items-center mr-2">
                    <svg width="24" height="24" fill="none">
                      <circle cx="12" cy="12" r="12" fill="#41D77A"/>
                      <path d="M8 13L11 16L16 11" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <span className="font-bold text-lg md:text-xl text-[#191919]">{item.title}</span>
                </div>
                <p className="text-base text-[#979797] mb-5 w-full">{item.desc}</p>
                <img src={item.img} alt="" className="w-full h-40 object-contain rounded-lg" />
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-5 justify-center items-center py-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-7 py-3 rounded-xl font-semibold text-lg
                ${
                  active === tab
                    ? "bg-[#8163e5] text-white shadow-md"
                    : "bg-white border-2 border-[#8163e5] text-[#8163e5] hover:bg-[#f6f2fe]"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="w-full border-b border-[#999999] pt-10"></div>
      </div>

      {/* Fuvii offers */}
      <div className="flex flex-col w-full gap-10">
        <div className="flex items-center justify-center">
          <button
            className="bg-gradient-to-r from-[#1CFF8B] to-[#1CB78B] text-black font-semibold text-base sm:text-lg md:text-xl lg:text-2xl px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-full shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            “Fuvii Offers Results Not Just Tools”
          </button>
        </div>

        <div className="flex flex-col items-center justify-center pt-5 md:pt-10 w-full shadow-2xl rounded-4xl py-10">
          <div className="flex flex-col items-center justify-center text-center gap-3">
            <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-2xl">AI Powered Website Builder</p>
            <p className="text-black max-w-4xl">Launch a stunning restaurant website within 5minutes - powered by AI. Our Website Builder automatically creates, optimizes, and updates your site to rank higher, load faster, and convert more visitors into paying customers.</p>
          </div>
        </div>

      </div>

    </div>
  )
}
