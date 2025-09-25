"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Plus, SquarePen, X } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; // import default styles
import { format } from "date-fns";

export default function GoogleBusinessPost() {

  const [isOnlineOrderingOpen, setIsOnlineOrderingOpen] = useState(true);
  const [isTableBookingOpen, setIsTableBookingOpen] = useState(false);
  const [postTime, setPostTime] = useState<"now" | "schedule">("now");
  const [profile, setProfile] = useState<"update" | "offers" | "events">("update");
  const [schedule, setSchedule] = useState(false);
  const [isChoosingItem, setIsChoosingItem] = useState(false);
  const [isAddingNewTopic, setIsAddingNewTopic] = useState(false);
  const [newTopic, setNewTopic] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [selectedDayForMiniSchedule, setSelectedDayForMiniSchedule] = useState<"Today" | "Tomorrow" | null>(null);
  const [selectedTimeForMiniSchedule, setSelectedTimeForMiniSchedule] = useState<"12AM" | "1AM" | null>(null);
  const [numberOfPosts, setNumberOfPosts] = useState<number>(2);

  const [selectedDayForQuickPost, setSelectedDayForQuickPost] = useState<Date | null>(null);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [selectedTimeForQuickPost, setSelectedTimeForQuickPost] = useState<string | null>(null);
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);
  const hourlyTimes = Array.from({ length: 24 }, (_, i) => {
    const hour = i % 12 === 0 ? 12 : i % 12;
    const period = i < 12 ? "AM" : "PM";
    return `${hour}:00 ${period}`;
  });

  const dayAndDate = ["Sept 22, Mon", "Sept 23, Tue", "Sept 24, Wed", "Sept 25, Thu", "Sept 26, Fri", "Sept 27, Sat", "Sept 28, Sun"];
  const [selectedDayAndDate, setSelectedDayAndDate] = useState<string>(dayAndDate[0]);

  type Item = "Mutton" | "Chicken" | "Panneer" | "Mushroom";
  const [selectedItem, setSelectedItem] = useState<Item>("Mushroom");
  const [items, setItems] = useState<Item[]>(["Mutton", "Chicken", "Panneer", "Mushroom"]);

  function addingNewTopic() {
    if (newTopic && newTopic.trim() !== "") {
      setItems((prev) => [...prev, newTopic as Item]); 
      setSelectedItem(newTopic as Item); 
      setNewTopic(null);
      setIsAddingNewTopic(false);
    }
  }

  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  return (
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row">
        <div className="w-full md:max-w-[300px] flex flex-col items-start shadow-lg px-5 py-7">
          <img src="/images/fuvii.png" alt="" className="w-16" />
          <div className="pt-5 w-full flex flex-col gap-2">
            <button className="text-[#7061F0] py-3 w-full rounded-xl bg-[#F1EFFF] text-start pl-5">
              Google Business Profile
            </button>
            <button className="text-[#24242D] py-3 w-full rounded-xl text-start pl-5">
              Website Builder
            </button>

            {/* Online Ordering Dropdown */}
            <div className="w-full flex flex-col items-start justify-start">
              <div className="flex items-start justify-start w-full pl-5">
                <div
                  className="flex items-center justify-between w-full rounded-xl"
                  onClick={() => setIsOnlineOrderingOpen(!isOnlineOrderingOpen)}
                >
                  <button className="text-[#24242D] py-3 rounded-xl">
                    Online Ordering
                  </button>
                  <div>
                    {isOnlineOrderingOpen ? <ChevronUp /> : <ChevronDown />}
                  </div>
                </div>
              </div>
              {isOnlineOrderingOpen && (
                <div className="pl-8 pt-1 flex flex-col items-start justify-center gap-3">
                  <button className="text-sm cursor-pointer">Manage Orders</button>
                  <button className="text-sm cursor-pointer">Manage Menu</button>
                  <button className="text-sm cursor-pointer">Manage Categories</button>
                  <button className="text-sm cursor-pointer">Manage Order Types</button>
                </div>
              )}
            </div>
            
            {/* Table Booking */}
            <div className="w-full flex flex-col items-center justify-center">
              <div
                className="flex items-center justify-between w-full rounded-xl pl-5"
                onClick={() => setIsTableBookingOpen(!isTableBookingOpen)}
              >
                <button className="text-[#24242D] py-3 rounded-xl">
                  Table Booking
                </button>
                <div>
                  {isTableBookingOpen ? <ChevronUp /> : <ChevronDown />}
                </div>
              </div>
            </div>

            <button className="text-[#24242D] py-3 w-full rounded-xl text-start pl-5">
              Interactive Dine-In
            </button>
            <button className="text-[#24242D] py-3 w-full rounded-xl text-start pl-5">
              Loyalty Program
            </button>
            <button className="text-[#24242D] py-3 w-full rounded-xl text-start pl-5">
              Reviews & Feedback
            </button>
            <button className="text-[#24242D] py-3 w-full rounded-xl text-start pl-5">
              Log Out
            </button>

          </div>
        </div>
        <div className="w-full">
          <div className="flex flex-col gap-6 border-b-1 border-[#D6D6D6] pb-7 pl-5 pt-5">
            <p className="text-2xl font-medium text-[#4A4D50]">Google Business Profile</p>
            <div className="flex flex-wrap gap-3 text-md md:text-lg">
              <button
                className={`${profile === "update" ? "bg-[#7061F0] text-white" : "bg-[#E9E9E9] text-[#4A4D50]"} py-2 px-10 rounded-lg font-semibold cursor-pointer`}
                onClick={() => setProfile("update")}
              >
                Update
              </button>
              <button
                className={`${profile === "offers" ? "bg-[#7061F0] text-white" : "bg-[#E9E9E9] text-[#4A4D50]"} py-2 px-10 rounded-lg font-semibold cursor-pointer`}
                onClick={() => setProfile("offers")}
              >
                Offers
              </button>
              <button
                className={`${profile === "events" ? "bg-[#7061F0] text-white" : "bg-[#E9E9E9] text-[#4A4D50]"} py-2 px-10 rounded-lg font-semibold cursor-pointer`}
                onClick={() => setProfile("events")}
              >
                Events
              </button>
            </div>
          </div>
          <div className="p-5">
            <p className="text-lg text-[#4A4D50]">Post Updates for your Business</p>
            <div className="space-y-5">
              <div className="pt-7">
                <div className="flex gap-5 md:gap-10 text-sm md:text-lg">
                  <button
                    className={`${postTime === "now" ? "text-[#1E73E8] border-[#1E73E8] border-b-2" : "text-[#4A4D50]"} font-semibold cursor-pointer pb-1`}
                    onClick={() => setPostTime("now")}
                  >
                    Post an update now
                  </button>
                  <button
                    className={`${postTime === "schedule" ? "text-[#1E73E8] border-[#1E73E8] border-b-2" : "text-[#4A4D50]"} font-semibold cursor-pointer pb-1`}
                    onClick={() => setPostTime("schedule")}
                  >
                    Schedule a post update
                  </button>
                </div>
              </div>
              {postTime === "now" ? (
                <div className="flex flex-col gap-5">
                  <div className="px-5 py-7 bg-[#F4F6F9] rounded-xl space-y-5">
                    <p className="text-[#4A4D50]">Our Ai Agent has drafted a post update for your business</p>
                    <div className="bg-white flex flex-col items-start w-full max-w-[315px] rounded-xl p-5 gap-3">
                      <div className="flex items-center justify-center gap-3">
                        <img src="/images/google.png" alt="Google Icon" className="w-7" />
                        <p className="text-[#3D3D3D] text-sm">Today, 11:30 AM</p>
                      </div>
                      <p className="text-sm">Introducing our Lotus Stem Manji 🥢 golden-crisp lotus stems tossed in a rich, spicy-tangy sauce that’s bursting with flavor. Come taste the crunch at Seb’s Café today!</p>
                      <p className="text-sm text-[#1E73E8]">#SebsCafe #LotusStemManchurian #LotusStemManji #CrispyDelights #FoodieLove #SpicyAndCrispy #Foodinspire</p>
                      <img src="/images/postfood.png" alt="" />
                    </div>
                    <div className="p-5 bg-white rounded-xl w-full max-w-[315px] flex items-center justify-center gap-5">
                      <p className="font-bold text-lg">Post is about <a href="#" className="underline">Lotus stem manji</a></p>
                      <div
                        className="flex items-center justify-center text-[#1E73E8] gap-1 text-xl cursor-pointer"
                        onClick={() => setIsChoosingItem(true)}
                      >
                        <SquarePen size={20}/>
                        <p>Edit</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-end">
                    <div className="flex gap-3 text-sm md:text-lg">
                      <button
                        className="py-2 px-10 rounded-lg bg-[#E9E9E9] text-[#4A4D50] font-semibold cursor-pointer"
                        onClick={() => setSchedule(true)}
                      >
                        Schedule later
                      </button>
                      <button className="py-2 px-10 rounded-lg bg-[#7061F0] text-white font-semibold cursor-pointer">Post now</button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col items-start w-full gap-10 bg-[#F4F6F9] px-3 md:px-7 py-10 rounded-xl">
                    <div className="bg-white p-3 rounded-xl flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                      <button className="bg-[#1E73E8] text-white px-4 py-3 sm:py-4 rounded-xl font-bold cursor-pointer w-full sm:w-auto">
                        Post Weekly
                      </button>
                      <button className="text-[#4A4D50] px-4 py-3 sm:py-4 rounded-xl font-bold cursor-pointer w-full sm:w-auto">
                        Post monthly
                      </button>
                    </div>
                    <div className="bg-white rounded-xl px-4 sm:px-5 py-5 sm:py-6 space-y-4 sm:space-y-5 flex flex-col items-start w-full sm:w-auto">
                      <p className="text-[#4A4D50] font-semibold text-sm sm:text-base md:text-lg">
                        Post between
                      </p>

                      <div className="flex flex-col sm:flex-row items-center justify-center p-3 sm:p-4 border border-[#D2D2D2] rounded-xl gap-3 sm:gap-7 w-full">
                        <p className="text-[#1E73E8] font-semibold text-sm sm:text-base md:text-lg">
                          Sept 22, Mon
                        </p>
                        <p className="text-[#4A4D50] font-semibold text-sm sm:text-base md:text-lg">
                          To
                        </p>
                        <p className="text-[#1E73E8] font-semibold text-sm sm:text-base md:text-lg">
                          Sept 28, Sun
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-start gap-4 sm:gap-5 bg-white rounded-xl p-5 sm:p-7 w-full sm:w-auto">
                      <p className="text-[#4A4D50] font-semibold text-sm sm:text-base md:text-lg">
                        Select number of posts per week
                      </p>
                      <div className="flex flex-wrap items-center md:items-start justify-center lg:justify-start gap-3 sm:gap-4">
                        {[1, 2, 3, 4, 5, 6, 7].map((number, idx) => (
                          <div
                            key={idx}
                            className={`${
                              numberOfPosts === number
                                ? "bg-[#1E73E8] text-white"
                                : "bg-[#E9E9E9] text-black"
                            } w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full font-bold flex items-center justify-center cursor-pointer text-sm sm:text-base md:text-lg`}
                            onClick={() => setNumberOfPosts(number)}
                          >
                            {number}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col items-start gap-5 bg-white rounded-xl px-2 md:px-5 py-10 w-full">
                      <p className="text-[#4A4D50] text-lg md:text-xl font-semibold text-center lg:text-start w-full">Our Ai Agent has drafted 2 post updates for your business</p>
                      <div className="space-y-10 w-full">
                        <div className="flex flex-col lg:flex-row items-center lg:items-start shadow-lg p-2 lg:p-7 rounded-2xl gap-10 w-full">
                          <div className="space-y-5 lg:min-w-[300px]">
                            <div className="bg-white flex flex-col items-start w-full max-w-[315px] rounded-xl p-5 gap-3 border border-[#D2D2D2]">
                              <div className="flex items-center justify-center gap-3">
                                <img src="/images/google.png" alt="Google Icon" className="w-7" />
                                <p className="text-[#3D3D3D] text-sm">Today, 11:30 AM</p>
                              </div>
                              <p className="text-sm">Introducing our Lotus Stem Manji 🥢 golden-crisp lotus stems tossed in a rich, spicy-tangy sauce that’s bursting with flavor. Come taste the crunch at Seb’s Café today!</p>
                              <p className="text-sm text-[#1E73E8]">#SebsCafe #LotusStemManchurian #LotusStemManji #CrispyDelights #FoodieLove #SpicyAndCrispy #Foodinspire</p>
                              <img src="/images/postfood.png" alt="" />
                            </div>
                            <div className="p-5 bg-white rounded-xl w-full max-w-[315px] flex items-center justify-center gap-5 border border-[#D2D2D2]">
                              <p className="font-bold text-lg">Post is about <a href="#" className="underline">Lotus stem manji</a></p>
                              <div
                                className="flex items-center justify-center text-[#1E73E8] gap-1 text-xl cursor-pointer"
                                onClick={() => setIsChoosingItem(true)}
                              >
                                <SquarePen size={20}/>
                                <p>Edit</p>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-start gap-8 sm:gap-10 w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-[350px] mx-auto">
                            <div className="space-y-4 sm:space-y-5 w-full">
                              <p className="text-[#4A4D50] font-semibold text-base sm:text-lg md:text-xl">
                                Post on Date
                              </p>
                              <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 w-full">
                                {dayAndDate.map((day, idx) => (
                                  <div key={idx}>
                                    <button
                                      className={`${
                                        selectedDayAndDate === day
                                          ? "bg-[#1E73E8] text-white"
                                          : "bg-[#F4F6F9] text-[#3D3D3D]"
                                      } px-4 sm:px-5 py-2.5 sm:py-3 font-semibold rounded-xl w-full text-sm sm:text-base`}
                                      onClick={() => setSelectedDayAndDate(day)}
                                    >
                                      {day}
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="space-y-4 sm:space-y-5 w-full">
                              <p className="text-[#4A4D50] font-semibold text-base sm:text-lg md:text-xl">
                                Post on Time
                              </p>
                              <div className="space-y-2 sm:space-y-3">
                                {/* Top button showing selected time */}
                                <button className="bg-[#1E73E8] text-white px-4 sm:px-5 py-2.5 sm:py-3 font-semibold rounded-xl w-full text-sm sm:text-base">
                                  {selectedTimeForQuickPost ?? "9:00 AM"}
                                </button>

                                {/* Button to open custom time picker */}
                                <div className="relative w-full">
                                  <button
                                    className="bg-[#F4F6F9] text-[#3D3D3D] px-4 sm:px-5 py-2.5 sm:py-3 font-medium rounded-xl w-full text-sm sm:text-base"
                                    onClick={() => setIsTimePickerOpen((prev) => !prev)}
                                  >
                                    Select custom time
                                  </button>

                                  {/* Dropdown */}
                                  {isTimePickerOpen && (
                                    <div className="absolute z-10 mt-2 max-h-60 overflow-y-auto bg-white border border-gray-300 rounded-xl shadow-lg w-full max-w-[200px]">
                                      {hourlyTimes.map((time) => (
                                        <button
                                          key={time}
                                          className={`w-full text-left px-4 py-2 rounded-lg ${
                                            selectedTimeForQuickPost === time
                                              ? "bg-[#1E73E8] text-white"
                                              : "bg-white text-gray-700 hover:bg-[#1E73E8] hover:text-white"
                                          }`}
                                          onClick={() => {
                                            setSelectedTimeForQuickPost(time); // update top button
                                            setIsTimePickerOpen(false); // close dropdown
                                          }}
                                        >
                                          {time}
                                        </button>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col lg:flex-row items-center lg:items-start shadow-lg p-2 lg:p-7 rounded-2xl gap-10 w-full">
                          <div className="space-y-5 lg:min-w-[300px]">
                            <div className="bg-white flex flex-col items-start w-full max-w-[315px] rounded-xl p-5 gap-3 border border-[#D2D2D2]">
                              <div className="flex items-center justify-center gap-3">
                                <img src="/images/google.png" alt="Google Icon" className="w-7" />
                                <p className="text-[#3D3D3D] text-sm">Today, 11:30 AM</p>
                              </div>
                              <p className="text-sm">Introducing our Lotus Stem Manji 🥢 golden-crisp lotus stems tossed in a rich, spicy-tangy sauce that’s bursting with flavor. Come taste the crunch at Seb’s Café today!</p>
                              <p className="text-sm text-[#1E73E8]">#SebsCafe #LotusStemManchurian #LotusStemManji #CrispyDelights #FoodieLove #SpicyAndCrispy #Foodinspire</p>
                              <img src="/images/postfood.png" alt="" />
                            </div>
                            <div className="p-5 bg-white rounded-xl w-full max-w-[315px] flex items-center justify-center gap-5 border border-[#D2D2D2]">
                              <p className="font-bold text-lg">Post is about <a href="#" className="underline">Lotus stem manji</a></p>
                              <div
                                className="flex items-center justify-center text-[#1E73E8] gap-1 text-xl cursor-pointer"
                                onClick={() => setIsChoosingItem(true)}
                              >
                                <SquarePen size={20}/>
                                <p>Edit</p>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-start gap-8 sm:gap-10 w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-[350px] mx-auto">
                            <div className="space-y-4 sm:space-y-5 w-full">
                              <p className="text-[#4A4D50] font-semibold text-base sm:text-lg md:text-xl">
                                Post on Date
                              </p>
                              <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 w-full">
                                {dayAndDate.map((day, idx) => (
                                  <div key={idx}>
                                    <button
                                      className={`${
                                        selectedDayAndDate === day
                                          ? "bg-[#1E73E8] text-white"
                                          : "bg-[#F4F6F9] text-[#3D3D3D]"
                                      } px-4 sm:px-5 py-2.5 sm:py-3 font-semibold rounded-xl w-full text-sm sm:text-base`}
                                      onClick={() => setSelectedDayAndDate(day)}
                                    >
                                      {day}
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="space-y-4 sm:space-y-5 w-full">
                              <p className="text-[#4A4D50] font-semibold text-base sm:text-lg md:text-xl">
                                Post on Time
                              </p>
                              <div className="space-y-2 sm:space-y-3">
                                {/* Top button showing selected time */}
                                <button className="bg-[#1E73E8] text-white px-4 sm:px-5 py-2.5 sm:py-3 font-semibold rounded-xl w-full text-sm sm:text-base">
                                  {selectedTimeForQuickPost ?? "9:00 AM"}
                                </button>

                                {/* Button to open custom time picker */}
                                <div className="relative w-full">
                                  <button
                                    className="bg-[#F4F6F9] text-[#3D3D3D] px-4 sm:px-5 py-2.5 sm:py-3 font-medium rounded-xl w-full text-sm sm:text-base"
                                    onClick={() => setIsTimePickerOpen((prev) => !prev)}
                                  >
                                    Select custom time
                                  </button>

                                  {/* Dropdown */}
                                  {isTimePickerOpen && (
                                    <div className="absolute z-10 mt-2 max-h-60 overflow-y-auto bg-white border border-gray-300 rounded-xl shadow-lg w-full max-w-[200px]">
                                      {hourlyTimes.map((time) => (
                                        <button
                                          key={time}
                                          className={`w-full text-left px-4 py-2 rounded-lg ${
                                            selectedTimeForQuickPost === time
                                              ? "bg-[#1E73E8] text-white"
                                              : "bg-white text-gray-700 hover:bg-[#1E73E8] hover:text-white"
                                          }`}
                                          onClick={() => {
                                            setSelectedTimeForQuickPost(time); // update top button
                                            setIsTimePickerOpen(false); // close dropdown
                                          }}
                                        >
                                          {time}
                                        </button>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-end">
                    <div className="flex gap-3 text-sm md:text-lg">
                      <button
                        className="py-2 px-10 rounded-lg bg-[#E9E9E9] text-[#4A4D50] font-semibold cursor-pointer"
                        onClick={() => setSchedule(true)}
                      >
                        Schedule later
                      </button>
                      <button className="py-2 px-10 rounded-lg bg-[#7061F0] text-white font-semibold cursor-pointer">Post now</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {schedule && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 p-4">
          <div className="bg-[#F4F6F9] rounded-xl shadow-lg p-4 sm:p-6 w-full max-w-lg space-y-5">
            <div className="flex flex-col items-start gap-3 sm:gap-4 bg-white p-4 sm:p-5 rounded-2xl">
              <p className="text-lg sm:text-xl font-medium">Select Date</p>
              <div className="flex flex-wrap gap-2 w-full">
                <button
                  className={`${selectedDayForMiniSchedule === "Today" ? "bg-[#1E73E8] text-white" : "border border-[#D2D2D2] text-[#979797]"} flex-1 sm:flex-none min-w-[90px] px-3 py-2 rounded-lg font-semibold`}
                  onClick={() => selectedDayForMiniSchedule ? setSelectedDayForMiniSchedule(null) : setSelectedDayForMiniSchedule("Today")}
                >
                  Today
                </button>
                <button
                  className={`${selectedDayForMiniSchedule === "Tomorrow" ? "bg-[#1E73E8] text-white" : "border border-[#D2D2D2] text-[#979797]"} flex-1 sm:flex-none min-w-[90px] px-3 py-2 rounded-lg font-semibold`}
                  onClick={() => selectedDayForMiniSchedule ? setSelectedDayForMiniSchedule(null) : setSelectedDayForMiniSchedule("Tomorrow")}
                >
                  Tomorrow
                </button>
                <div className="flex w-full sm:w-auto gap-2">
                  <button
                    className="flex-1 sm:flex-none min-w-[110px] px-3 py-2 rounded-lg border-2 border-[#1E73E8] text-[#1E73E8] font-semibold"
                    onClick={() => setIsDatePickerOpen((prev) => !prev)}
                  >
                    {selectedDayForQuickPost
                      ? format(selectedDayForQuickPost, "MMM dd, EEE") // Sept 25, Thu
                      : "Select date"}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-center w-full">
                {isDatePickerOpen && (
                  <DatePicker
                    selected={selectedDayForQuickPost}
                    onChange={(date: Date) => {
                      setSelectedDayForQuickPost(date);
                      setIsDatePickerOpen(false);
                    }}
                    inline // shows the calendar inline instead of a popup
                  />
                )}
              </div>
            </div>
            <div className="flex flex-col items-start gap-3 sm:gap-4 bg-white p-4 sm:p-5 rounded-2xl">
              <p className="text-lg sm:text-xl font-medium">Select Time</p>
              <div className="flex flex-wrap gap-2 w-full">
                <button
                  className={`${
                    selectedTime === "12:00 AM"
                      ? "bg-[#1E73E8] text-white"
                      : "border border-[#D2D2D2] text-[#979797]"
                  } flex-1 sm:flex-none min-w-[90px] px-3 py-2 rounded-lg font-semibold`}
                  onClick={() => setSelectedTime("12:00 AM")}
                >
                  12:00 AM
                </button>

                <button
                  className={`${
                    selectedTime === "1:00 AM"
                      ? "bg-[#1E73E8] text-white"
                      : "border border-[#D2D2D2] text-[#979797]"
                  } flex-1 sm:flex-none min-w-[90px] px-3 py-2 rounded-lg font-semibold`}
                  onClick={() => setSelectedTime("1:00 AM")}
                >
                  1:00 AM
                </button>
                <div className="relative flex flex-col w-full max-w-[150px]">
                  <div className="relative w-full sm:w-auto">
                    <button
                      className="flex-1 sm:flex-none min-w-[110px] px-3 py-2 rounded-lg border-2 border-[#1E73E8] text-[#1E73E8] font-semibold"
                      onClick={() => setIsTimePickerOpen((prev) => !prev)}
                    >
                      {(selectedTime === "12:00 AM" || selectedTime === "1:00 AM" || !selectedTime)
                        ? "Select time"
                        : selectedTime
                      }
                    </button>

                    {isTimePickerOpen && (
                      <div className="absolute top-full left-0 z-50 mt-1 w-full max-h-60 overflow-y-auto bg-white border border-gray-300 rounded-xl shadow-lg">
                        {hourlyTimes.map((time) => (
                          <button
                            key={time}
                            className={`w-full text-left px-4 py-2 rounded-lg ${
                              selectedTime === time
                                ? "bg-[#1E73E8] text-white"
                                : "bg-white text-gray-700 hover:bg-[#1E73E8] hover:text-white"
                            }`}
                            onClick={() => {
                              setSelectedTime(time);
                              setIsTimePickerOpen(false);
                            }}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-3">
              <button
                onClick={() => setSchedule(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 w-full sm:w-auto"
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded-lg bg-[#7061F0] text-white w-full sm:w-auto"
                onClick={() => setSchedule(false)}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
      {isChoosingItem && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
          <div className="bg-[#F4F6F9] rounded-xl shadow-lg p-6 w-[90%] max-w-md space-y-5">
            <p className="text-[#3D3D3D] text-xl font-semibold">Choose an item to re-generate</p>
            <div className="flex items-center justify-between w-full border-[#979797] border-b">
              <input
                type="text"
                className="w-full py-2 outline-0 font-semibold"
                placeholder={selectedItem}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button
                className="cursor-pointer"
                onClick={() => setInputValue("")}
              >
                <X />
              </button>
            </div>
            <div className="flex flex-wrap items-start gap-2">
              {items.map((item, idx) => (
                <button
                  className={`${item === selectedItem ? "bg-[#1E73E8] text-white" : "border-[#979797] border text-[#979797]"} px-6 py-2 rounded-full`}
                  onClick={() => setSelectedItem(item)}
                  key={idx}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="flex items-start w-full">
              {isAddingNewTopic ? (
                <div className="flex items-center justify-between w-full border-[#979797] border">
                  <input
                    type="text"
                    className="w-full p-2 outline-0"
                    placeholder="Add a fantastic item"
                    value={newTopic ?? ""}
                    onChange={(e) => setNewTopic(e.target.value)}
                  />
                  <button
                    className="px-4 py-2 bg-[#1E73E8] text-white cursor-pointer"
                    onClick={() => addingNewTopic()}
                  >
                    Add
                  </button>
                </div>
              ) : (
                <div
                  className="flex items-center justify-center text-[#1E73E8] font-bold gap-1 cursor-pointer"
                  onClick={() => setIsAddingNewTopic(true)}
                >
                  <Plus size={15} className="font-bold" />
                  <p>Add new topic</p>
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-3">
              <button
                onClick={() => setIsChoosingItem(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 w-full sm:w-auto"
              >
                Cancel
              </button>
              <button className="px-4 py-2 rounded-lg bg-[#7061F0] text-white w-full sm:w-auto">
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
