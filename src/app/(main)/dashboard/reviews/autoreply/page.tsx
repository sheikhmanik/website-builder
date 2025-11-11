"use client";

import { useRestaurant } from "@/context/restaurant_context";
import { set } from "date-fns";
import { useEffect, useState } from "react";
import Loading from "../../components/loading";
import {
  getGoogleReviewSettings,
  updateGoogleReviewSSettings,
} from "../../api";
import { toast } from "react-toastify";

export default function ManageGoogleReviewsAutoReply() {
  const [loading, setLoading] = useState(false);
  const [isOn, setIsOn] = useState(false);
  const [pastReplyCount, setPastReplyCount] = useState(0);
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (!restaurant) return;
    getSettings();
  }, [restaurant]);

  const getSettings = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp = await getGoogleReviewSettings(restaurant.brand.businessId);
    if (resp) {
      setIsOn(resp.isOn);
      setPastReplyCount(resp.pastReplyCount);
    }
    setLoading(false);
  };

  const onUpdateSettings = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp = await updateGoogleReviewSSettings({
      businessId: restaurant.brand.businessId,
      isOn,
      pastReplyCount,
    });
    toast.success("Settings updated successfully");
    setLoading(false);
  };

  return (
    <div>
      <div className="flex flex-row gap-3 items-center">
        <h2 className="text-xl font-semibold flex-1">
          Google Reviews: Auto Reply Settings
        </h2>
      </div>
      <div className="mt-5">
        <div className="w-full max-w-[700px]">
          <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
            <div className="flex-[2]">
              <p className="text-base">
                Enable automated replies to new Google reviews
              </p>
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
                    onChange={(e) => {
                      setIsOn(e.target.checked);
                    }}
                    type="checkbox"
                    checked={isOn}
                  />
                  <span className="slider round"></span>
                </label>
                <p
                  className={`text-sm ${
                    !isOn ? "font-bold text-black" : "text-black/50"
                  }`}
                >
                  OFF
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
            <div className="flex-[2]">
              <p className="text-base">Reply to Past Reviews</p>
              <p className="text-xs">
                Choose how many of your previous Google reviews you'd like the
                system to reply to automatically. Replies will start from your
                most recent reviews.
              </p>
            </div>
            <div className="flex-1">
              <select
                value={pastReplyCount}
                onChange={(e) => {
                  setPastReplyCount(Number(e.target.value));
                }}
                className="w-full border-solid border-[1px] border-[#999] rounded-md text-xl font-medium p-3"
              >
                {[25, 50, 75, 100].map((key) => (
                  <option value={key} key={key}>
                    {key}
                  </option>
                ))}
              </select>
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
      <Loading loading={loading} />
    </div>
  );
}
