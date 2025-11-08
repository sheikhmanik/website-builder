"use client";
import { useEffect, useState } from "react";
import { useRestaurant } from "../context/restaurant_context";
import { getMarketingSettings, updateMarketingSettings } from "../api";
import { toast } from "react-toastify";
import LocationCard from "../components/location_card";

export default function AiChatbotSetup() {
  const [isOn, setIsOn] = useState(false);
  const [isOnOrder, setIsOnOrder] = useState(false);
  const [isOnBooking, setIsOnBooking] = useState(false);
  const [isOnReviews, setIsOnReviews] = useState(false);
  const { restaurant, setRestaurant } = useRestaurant();

  useEffect(() => {
    if (!restaurant) return;
    //loadMarketingSettings();
  }, [restaurant]);

  const onUpdateSettings = async () => {
    if (!restaurant) return;
  };

  return (
    <div className="flex min-h-screen flex-col py-2">
      <div className="flex flex-row">
        <h1 className="text-[25px] text-black font-bold flex-1">
          AI Chatbot Setup
        </h1>
        <LocationCard />
      </div>
      <div className="mt-5">
        <div className="w-full max-w-[700px] border-solid border-[1px] border-[#ccc] rounded-md px-5 mt-5">
          <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
            <div className="flex-[2]">
              <p className="text-base">Enable AI Chatbot in Website</p>
            </div>
            <div className="flex-1">
              <div className="flex flex-row items-center gap-2">
                <p
                  className={`text-sm ${
                    isOn ? "font-bold text-black" : "text-black/50"
                  }`}
                >
                  ON
                </p>
                <label className="switch">
                  <input
                    onChange={(e) => setIsOn(e.target.checked)}
                    type="checkbox"
                    checked={isOn}
                  />
                  <span className="slider round"></span>
                </label>
                <p
                  className={`text-sm ${
                    isOn ? "font-bold text-black" : "text-black/50"
                  }`}
                >
                  OFF
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-[700px] border-solid border-[1px] border-[#ccc] rounded-md px-5 mt-5">
          <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
            <div className="flex-[2]">
              <p className="text-base">Enable Online Ordering in AI Chatbot</p>
            </div>
            <div className="flex-1">
              <div className="flex flex-row items-center gap-2">
                <p
                  className={`text-sm ${
                    isOnOrder ? "font-bold text-black" : "text-black/50"
                  }`}
                >
                  ON
                </p>
                <label className="switch">
                  <input
                    onChange={(e) => setIsOnOrder(e.target.checked)}
                    type="checkbox"
                    checked={isOnOrder}
                  />
                  <span className="slider round"></span>
                </label>
                <p
                  className={`text-sm ${
                    isOnOrder ? "font-bold text-black" : "text-black/50"
                  }`}
                >
                  OFF
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-[700px] border-solid border-[1px] border-[#ccc] rounded-md px-5 mt-5">
          <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
            <div className="flex-[2]">
              <p className="text-base">
                Enable Table Reservation in AI Chatbot
              </p>
            </div>
            <div className="flex-1">
              <div className="flex flex-row items-center gap-2">
                <p
                  className={`text-sm ${
                    isOnBooking ? "font-bold text-black" : "text-black/50"
                  }`}
                >
                  ON
                </p>
                <label className="switch">
                  <input
                    onChange={(e) => setIsOnBooking(e.target.checked)}
                    type="checkbox"
                    checked={isOnBooking}
                  />
                  <span className="slider round"></span>
                </label>
                <p
                  className={`text-sm ${
                    isOnBooking ? "font-bold text-black" : "text-black/50"
                  }`}
                >
                  OFF
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full max-w-[700px] border-solid border-[1px] border-[#ccc] rounded-md px-5 mt-5">
          <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
            <div className="flex-[2]">
              <p className="text-base">
                Enable Collectiong Reviews in AI Chatbot
              </p>
            </div>
            <div className="flex-1">
              <div className="flex flex-row items-center gap-2">
                <p
                  className={`text-sm ${
                    isOnReviews ? "font-bold text-black" : "text-black/50"
                  }`}
                >
                  ON
                </p>
                <label className="switch">
                  <input
                    onChange={(e) => setIsOnReviews(e.target.checked)}
                    type="checkbox"
                    checked={isOnReviews}
                  />
                  <span className="slider round"></span>
                </label>
                <p
                  className={`text-sm ${
                    isOnReviews ? "font-bold text-black" : "text-black/50"
                  }`}
                >
                  OFF
                </p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => onUpdateSettings()}
          className="bg-fuviiblue text-base font-medium text-white px-10 py-3 rounded-md mt-5"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
