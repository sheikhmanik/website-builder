"use client";

import { getUserProfile } from "@/app/(brands)/[brandslug]/[city]/[slug]/order-online/api";
import Loading from "@/app/(brands)/[brandslug]/[city]/[slug]/order-online/components/loading";
import { useUser } from "@/app/(brands)/[brandslug]/[city]/[slug]/order-online/context/user_context";
import { format } from "date-fns";
import { SquarePen } from "lucide-react";
import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; // import default styles

export default function Profile() {
  const [loading, setLoading] = useState(false);
  const [userProfile, setUserProfile] = useState<{
    id: string;
    name: string;
    mobile: string;
    email: string;
    channelName?: string;
    posts: number;
    followers: number;
    following: number;
    walletBalance?: number;
    points: number;
  } | null>(null);
  const [isOpenCalender, setIsOpenCalendar] = useState(false);
  const [dob, setDob] = useState<Date | null>(null);
  const [dietaryPreference, setDietaryPreference] = useState("veg");
  const { userId, setPopupLogin } = useUser();

  useEffect(() => {
    if (userId) {
      // Get user profile details
      (async () => {
        setLoading(true);
        const resp = await getUserProfile(userId);
        if (resp && resp.item) {
          setUserProfile({
            id: resp.item.id,
            name: resp.item.name,
            email: resp.email,
            mobile: resp.mobile,
            channelName: resp.item.channelName,
            posts: resp.item._count.Post,
            followers: resp.item._count.followingUser,
            following: resp.item._count.Follower,
            walletBalance: resp.item.walletBalance,
            points: resp.item.points,
          });
        }
        setLoading(false);
      })();
    }
  }, [userId]);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className="flex items-center justify-center md:items-start md:justify-start">
          <div className="flex flex-col items-center justify-center md:items-start w-full max-w-md gap-5 sm:gap-7">
            <div className="flex flex-col gap-2 w-full text-[#999999]">
              <p className="pl-3 text-xl font-semibold text-[#444444]">Name</p>
              <div className="w-full flex items-center justify-between gap-3 pr-3 border border-[#DDDDDD] rounded-lg">
                <input
                  type="text"
                  placeholder="Name"
                  value={userProfile?.name}
                  className="py-3 border-solid border-[1px] border-[#ccc] rounded-md outline-0 w-full pl-3 text-black"
                />
                {/* <SquarePen size={18} /> */}
              </div>
            </div>

            <div className="flex flex-col gap-2 w-full text-[#999999]">
              <p className="pl-3 text-xl font-semibold text-[#444444]">
                Gender
              </p>
              <div className="w-full flex items-center justify-between gap-3 pr-3 border border-[#DDDDDD] rounded-lg">
                <select className="appearance-none outline-0 w-full py-3 pl-3 border-solid border-[1px] border-[#ccc] rounded-md">
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
                {/* <SquarePen size={18} /> */}
              </div>
            </div>

            <div className="flex flex-col gap-2 w-full text-[#999999]">
              <p className="pl-3 text-xl font-semibold text-[#444444]">
                Date of Birth
              </p>
              <div
                className="w-full flex items-center justify-between gap-3 pr-3 border border-[#DDDDDD] rounded-lg"
                onClick={() => setIsOpenCalendar(!isOpenCalender)}
              >
                <button className="w-full py-3 pl-3 text-black">
                  {dob ? format(dob, "dd MMMM, yyyy") : "Select date"}
                </button>
                {/* <SquarePen size={18} /> */}
              </div>
              {isOpenCalender && (
                <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-center justify-center w-full gap-2">
                  <div>
                    <DatePicker
                      selected={dob}
                      onChange={(date: Date | null) => {
                        if (date) {
                          setDob(date);
                          setIsOpenCalendar(false);
                        }
                      }}
                      inline // shows the calendar inline instead of a popup
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2 w-full text-[#999999]">
              <p className="pl-3 text-xl font-semibold text-[#444444]">
                Dietary Preference
              </p>
              <div className="w-full flex items-center justify-between border border-[#DDDDDD] rounded-lg font-medium">
                <button
                  onClick={() => setDietaryPreference("veg")}
                  className={`${
                    dietaryPreference === "veg"
                      ? "bg-[#7061F0] text-white"
                      : "text-[#999999]"
                  } w-1/2 py-3 pl-3 rounded-tl-lg rounded-bl-lg`}
                >
                  Vegetarian
                </button>
                <button
                  onClick={() => setDietaryPreference("nonVeg")}
                  className={`${
                    dietaryPreference === "nonVeg"
                      ? "bg-[#7061F0] text-white"
                      : "text-[#999999]"
                  } w-1/2 py-3 pl-3 rounded-tr-lg rounded-br-lg`}
                >
                  Non Vegetarian
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2 w-full text-[#999999]">
              <p className="pl-3 text-xl font-semibold text-[#444444]">
                Mobile Number
              </p>
              <div className="w-full flex items-center justify-between gap-3 pr-3 border border-[#DDDDDD] rounded-lg">
                <input
                  type="text"
                  placeholder="9876543210"
                  value={userProfile?.mobile}
                  className="py-3 border-solid border-[1px] border-[#ccc] rounded-md outline-0 w-full pl-3 text-black"
                />
                {/* <SquarePen size={18} /> */}
              </div>
            </div>

            <div className="flex flex-col gap-2 w-full text-[#999999]">
              <p className="pl-3 text-xl font-semibold text-[#444444]">
                Email ID
              </p>
              <div className="w-full flex items-center justify-between gap-3 pr-3 border border-[#DDDDDD] rounded-lg">
                <input
                  type="text"
                  value={userProfile?.email}
                  placeholder="abcd@gmail.com"
                  className="py-3 border-solid border-[1px] border-[#ccc] rounded-md outline-0 w-full pl-3 text-black"
                />
                {/* <SquarePen size={18} /> */}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
