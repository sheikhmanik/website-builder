"use client";

import { useState, useEffect, useRef, use } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { format } from "date-fns";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Marquee from "react-fast-marquee";
import Image from "next/image";
import Link from "next/link";
import { useWebsiteData } from "../../../components/WebsiteDataContext";
import { RestaurantItem } from "@/types";
import { getRestaurantBySlug } from "@/app/(brands)/[brandslug]/[city]/[slug]/order-online/api";
import Loading from "@/components/shimmer_loading";
import axios from "axios";

interface FaqItem {
  Question: string;
  Answer: string;
}

export default function RestaurantPage({
  params,
}: {
  params: Promise<{ brandslug: string; city: string; slug: string }>;
}) {
  const { brandslug, slug } = use(params);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [selectedOutlet, setSelectedOutlet] = useState("");
  const [name, setName] = useState<string>("");
  const [number, setNumber] = useState<string>("");
  const [guest, setGuest] = useState<string>("");
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [restaurant, setRestaurant] = useState<RestaurantItem | null>(null);
  const [jsonData, setJsonData] = useState<any>();
  const [restaurants, setRestaurants] = useState<
    {
      id: string;
      name: string;
      area: string;
      city: string;
      slug: string;
    }[]
  >([]);

  useEffect(() => {
    loadRestaurant();
  }, [slug]);

  const loadRestaurant = async () => {
    const resp = await getRestaurantBySlug(slug);
    setRestaurant(resp);
    setJsonData(JSON.parse(resp.jsonData));

    const { data } = await axios.post(
      "https://api.fuvii.com/brand/slug/restaurants",
      {
        slug: brandslug,
      }
    );
    setRestaurants(data);
  };

  const generatedSlug = (name: string) => {
    const trash = /[^0-9a-z]/gi;
    return name.replace(trash, " ").trim().replace(/\s+/g, "-").toLowerCase();
  };

  const hourlyTimes = Array.from({ length: 24 }, (_, i) => {
    const hour = i % 12 === 0 ? 12 : i % 12;
    const period = i < 12 ? "AM" : "PM";
    return `${hour}:00 ${period}`;
  });

  const { data } = useWebsiteData();
  const navbarSection = data.find((s: any) => s.sectionName === "navbar")?.data
    ?.navbarData;
  const { layout, logo, callUs, navbarItems = [] } = navbarSection;

  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // const stories = [
  //   {
  //     name: "Sarah, Owner, Maple & Co. Bistro",
  //     text: "Our guests started bringing friends within days. It feels like free marketing.",
  //     img: "/images/female-user.png",
  //     bg: "bg-[#FFFFF0]",
  //   },
  //   {
  //     name: "David, Manager, The Harvest Table",
  //     text: "Referrals now bring 20% of our new customers. Setup was super easy.",
  //     img: "/images/male-user.png",
  //     bg: "bg-[#F0F1FF]",
  //   },
  //   {
  //     name: "Anthony, Owner, Oceanview Grill",
  //     text: "We love how guests share links on WhatsApp. New diners arrive already trusting us.",
  //     img: "/images/male-user.png",
  //     bg: "bg-[#F3FFF6]",
  //   },
  //   {
  //     name: "Rachel, Owner, The Rustic Spoon",
  //     text: "Referral Rewards cut our ad spend. Happy customers are our best promoters now.",
  //     img: "/images/female-user.png",
  //     bg: "bg-[#FFEEEE]",
  //   },
  // ];

  // const faq: FaqItem[] = [
  //   {
  //     Question: "What is Dindigul Thalapakatti Anna Nagar famous for?",
  //     Answer:
  //       " The restaurant is renowned for its authentic Seeraga Samba Biryani, prepared with traditional Dindigul spices.",
  //   },
  //   {
  //     Question: "Do you offer vegetarian options?",
  //     Answer:
  //       "Yes, we have a range of vegetarian dishes, including vegetable biryani and South Indian specialties.",
  //   },
  //   {
  //     Question: "What are your opening hours?",
  //     Answer: "We are open daily from 10:00 AM to 10:00 PM.",
  //   },
  //   {
  //     Question: "Is there parking available?",
  //     Answer: "Yes, we have parking facilities for both cars and two-wheelers.",
  //   },
  //   {
  //     Question: "Is the restaurant family-friendly?",
  //     Answer:
  //       "Absolutely, the ambience is warm, comfortable, and suitable for families and groups.",
  //   },
  //   {
  //     Question: "Do you have outdoor seating?",
  //     Answer:
  //       "Currently, we have indoor seating only, with a traditional decor and cozy environment.",
  //   },
  //   {
  //     Question: "Is the biryani spicy?",
  //     Answer:
  //       "Our Seeraga Samba Biryani has a balanced spice level, flavorful but not overly hot.",
  //   },
  // ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggleAnswer(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  if (!restaurant) {
    return <Loading />;
  }

  return (
    <div className="bg-[var(--background)] w-full mx-auto space-y-15 sm:space-y-20 pb-10">
      {/* hero section */}
      <div className="max-w-7xl mx-auto flex flex-col w-full gap-1 sm:gap-2 p-1 sm:p-2 relative">
        <div className="flex relative items-center justify-center w-full rounded-md max-h-[500px] overflow-hidden">
          <img
            src={jsonData?.banner}
            alt=""
            className="bg-cover w-full object-cover"
          />
          <div className="absolute w-full h-full bg-black/20"></div>
        </div>
        {jsonData?.otherImages?.length > 0 && (
          <div className="grid grid-cols-3 gap-1 sm:gap-2 max-h-[250px] overflow-hidden rounded-md">
            {jsonData.otherImages.map((imgUrl: string, idx: number) => (
              <img
                key={idx}
                src={imgUrl}
                alt=""
                className="w-full h-full object-cover object-center"
              />
            ))}
          </div>
        )}

        <div className="absolute w-full flex flex-col pl-3 sm:pl-5 lg:pl-10 pr-5 sm:pr-10 lg:pr-15 py-3 sm:py-6 lg:py-10">
          <div className="flex items-center justify-between w-full">
            <img src={logo} alt="" className="w-10 sm:w-20 lg:w-28" />

            <div className="hidden md:flex items-center justify-center gap-2 sm:gap-3 md:gap-5 text-white font-bold md:text-md lg:text-xl">
              <button>HOME</button>
              <button>ORDER ONLINE</button>
              <button>TABLE RESERVATIONS</button>
              <button>ABOUT US</button>
              <button>LOCATION</button>
            </div>

            <div className="md:hidden relative" ref={dropdownRef}>
              <button onClick={() => setOpen((prev) => !prev)}>
                {open ? (
                  <X className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                ) : (
                  <Menu className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                )}
              </button>
              {open && (
                <div className="absolute right-0 bg-white text-black rounded-lg shadow-lg w-40 sm:w-48 flex flex-col z-50 text-sm sm:text-base">
                  <button className="px-3 py-1.5 sm:px-4 sm:py-2 text-left hover:bg-gray-100 border-b border-b-gray-300">
                    HOME
                  </button>
                  <button className="px-3 py-1.5 sm:px-4 sm:py-2 text-left hover:bg-gray-100 border-b border-b-gray-300">
                    ORDER ONLINE
                  </button>
                  <button className="px-3 py-1.5 sm:px-4 sm:py-2 text-left hover:bg-gray-100 border-b border-b-gray-300">
                    TABLE RESERVATIONS
                  </button>
                  <button className="px-3 py-1.5 sm:px-4 sm:py-2 text-left hover:bg-gray-100 border-b border-b-gray-300">
                    ABOUT US
                  </button>
                  <button className="px-3 py-1.5 sm:px-4 sm:py-2 text-left hover:bg-gray-100 border-b border-b-gray-300">
                    LOCATION
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-end justify-end w-full">
            <div className="bg-white px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 flex items-center justify-center gap-2 sm:gap-3 rounded-md text-xs sm:text-sm md:text-base">
              <p className="font-bold">Outlet:</p>
              <div className="flex items-center justify-center gap-1 sm:gap-2">
                <select
                  className="font-semibold text-gray-700 bg-white outline-none"
                  value={restaurant.id}
                  onChange={(e) => setSelectedOutlet(e.target.value)}
                >
                  {restaurants.map((r) => (
                    <option value={r.id} key={r.id}>
                      {r.area}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full px-14 text-center absolute left-0 bottom-[60%]">
          <h1 className="text-2xl text-white font-bold">
            Welcome to {restaurant.name}, {restaurant.area}!
          </h1>
          <h3 className="text-lg font-medium text-white mt-3">
            {jsonData?.subHeader}
          </h3>
        </div>
      </div>

      {/* location */}
      <div className="mx-auto w-full flex items-center justify-center px-5">
        <div className="max-w-5xl flex flex-col md:flex-row items-center justify-between gap-5 bg-white rounded-2xl px-4 sm:px-5 md:px-10 py-4 sm:py-5">
          <div className="flex-1 flex flex-col items-start justify-around gap-3 sm:gap-4 md:gap-5">
            <div className="flex gap-2 sm:gap-4 md:gap-5">
              <p className="font-bold text-sm sm:text-base md:text-lg lg:text-xl">
                Address:
              </p>
              <p className="font-medium text-xs sm:text-sm md:text-base lg:text-lg">
                {jsonData?.contactus.address}
              </p>
            </div>

            <div className="flex gap-2 sm:gap-4 md:gap-5">
              <p className="font-bold text-sm sm:text-base md:text-lg lg:text-xl">
                Contact info:
              </p>
              <p className="font-medium text-xs sm:text-sm md:text-base lg:text-lg">
                {jsonData?.contactus.number}
              </p>
            </div>

            <div className="flex gap-2 sm:gap-4 md:gap-5">
              <p className="font-bold text-sm sm:text-base md:text-lg lg:text-xl">
                Store timings:
              </p>
              <div className="flex items-center justify-center gap-1 sm:gap-2">
                <p className="font-medium text-xs sm:text-sm md:text-base lg:text-lg">
                  Mon 10AM - 10PM
                </p>
                <a className="font-bold">
                  <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 md:w-[18px] md:h-[18px]" />
                </a>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full relative">
            <img
              src="/images/mapImg.png"
              alt=""
              className="w-full object-cover max-h-[250px] sm:max-h-[350px] md:max-h-full"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 sm:gap-2">
              <p className="p-1 sm:p-2 md:p-3 rounded-md bg-white text-sm md:text-base font-semibold text-center">
                {restaurant.name}, {restaurant.area}
              </p>
              <img
                src="/images/locator.png"
                alt=""
                className="w-10 md:w-14 lg:w-16"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Overview section */}
      <div className="mx-auto w-full flex flex-col sm:flex-row items-center justify-center px-5 lg:px-0 gap-5 max-w-5xl">
        <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-start justify-between gap-3 sm:gap-4 md:gap-5">
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-[var(--text)]">
            Overview of {restaurant.name}, {restaurant.area}
          </p>
          <p className="text-sm sm:text-base md:text-lg font-semibold text-[var(--text)] leading-relaxed">
            {jsonData?.aboutus}
          </p>
        </div>
        <div className="flex-1 h-full">
          <img
            alt=""
            src="/images/overviewImg.png"
            className="rounded-2xl h-full object-cover max-h-[300px] sm:max-h-[400px] md:max-h-full"
          />
        </div>
      </div>

      {/* Highlights */}
      <div className="mx-auto w-full flex flex-col items-center justify-center px-5 lg:px-0 gap-5 max-w-5xl">
        <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--text)]">
          Menu Highlights of {restaurant.name}, {restaurant.area}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {jsonData.dishProfiles.map((item: any, idx: number) => (
            <div className="flex flex-col items-center justify-center gap-2">
              <Link href={`${document.location.href}/menuitem/${item.slug}`}>
                <img
                  src={`${item.images?.[0] ?? "/images/foodImage-2.png"}`}
                  alt=""
                />
              </Link>
              <p className="text-xl font-semibold text-[var(--text)]">
                {item.dishName}
              </p>
              <button className="font-bold bg-[var(--button-bg)] text-[var(--button-text)] w-full rounded-md py-2">
                Order Online
              </button>
            </div>
          ))}

          {/* <div className="flex flex-col items-center justify-center gap-2">
            <Link href={`${document.location.href}/menuitem/chicken-tikke`}>
              <img src="/images/foodImage-3.png" alt="" />
            </Link>
            <p className="text-xl font-light text-[var(--text)]">
              Chicken Tikka
            </p>
            <button className="font-bold bg-[var(--button-bg)] text-[var(--button-text)] w-full rounded-md py-2">
              Order Online
            </button>
          </div>
          <div className="flex flex-col items-center justify-center gap-1">
            <Link href={`${document.location.href}/menuitem/chicken-tikke`}>
              <img src="/images/foodImage-4.png" alt="" />
            </Link>
            <p className="text-xl font-light text-[var(--text)]">
              Chicken Tikka
            </p>
            <button className="font-bold bg-[var(--button-bg)] text-[var(--button-text)] w-full rounded-md py-2">
              Order Online
            </button>
          </div> */}
        </div>
      </div>

      {/* Events & Offers */}
      {/* <div className="mx-auto w-full flex flex-col items-center justify-center px-5 lg:px-0 gap-5 max-w-5xl">
        <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--text)]">
          Events & Offers of Anna Nagar Outlet
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          <div className="flex flex-col items-center justify-center gap-2">
            <img src="/images/foodImage-2.png" alt="" />
          </div>
          <div className="flex flex-col items-center justify-center gap-2">
            <img src="/images/foodImage-3.png" alt="" />
          </div>
          <div className="flex flex-col items-center justify-center gap-1">
            <img src="/images/foodImage-4.png" alt="" />
          </div>
        </div>
        <button className="bg-white py-2 rounded-md font-bold w-full sm:w-1/3">
          Contact us
        </button>
      </div> */}

      {/* Reservation */}
      <div className="px-5">
        <div className="flex flex-col items-center justify-center bg-[var(--button-bg)] rounded-2xl p-5 sm:p-10 max-w-md mx-auto gap-5">
          <p className="text-2xl font-bold text-[var(--button-text)]">
            Make a Reservation
          </p>
          <div className="flex flex-col gap-3 w-full mx-auto">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="outlet-select"
                className="font-semibold text-sm text-[var(--button-text)]"
              >
                Choose outlet
              </label>
              <select
                id="outlet-select"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm sm:text-base md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-[var(--button-text)]"
                value={selectedOutlet}
                onChange={(e) => setSelectedOutlet(e.target.value)}
              >
                <option value="" disabled>
                  Select an outlet
                </option>
                <option value="anna-nagar">Anna Nagar</option>
                <option value="t-nagar">T. Nagar</option>
                <option value="adyar">Adyar</option>
                <option value="velachery">Velachery</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Your Name"
              className="rounded-md p-2 bg-white/20 text-white outline-0"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Mobile Number"
              className="rounded-md p-2 bg-white/20 text-white outline-0"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
            />
            <input
              type="text"
              placeholder="No. of Guest"
              className="rounded-md p-2 bg-white/20 text-white outline-0"
              value={guest}
              onChange={(e) => setGuest(e.target.value)}
            />

            <div className="flex flex-col gap-3 w-full">
              <div className="flex w-full sm:w-auto gap-2">
                <button
                  className="flex-1 sm:flex-none min-w-[110px] px-3 py-2 rounded-lg border border-white w-full text-white font-semibold"
                  onClick={() => setIsDatePickerOpen((prev) => !prev)}
                >
                  {selectedDate
                    ? format(selectedDate, "MMM dd, EEE")
                    : "Select date"}
                </button>
              </div>
              {isDatePickerOpen && (
                <div className="flex items-center justify-center w-full">
                  <DatePicker
                    selected={selectedDate}
                    onChange={(date: Date | null) => {
                      setSelectedDate(date);
                      setIsDatePickerOpen(false); // closes the calendar after selection
                    }}
                    inline
                    minDate={new Date()} // optional: disable past dates
                  />
                </div>
              )}
            </div>

            <div className="relative w-full sm:w-auto">
              <button
                className="flex-1 sm:flex-none min-w-[110px] px-3 py-2 rounded-lg border w-full text-white font-semibold"
                onClick={() => setIsTimePickerOpen((prev) => !prev)}
              >
                {!selectedTime ? "Select time" : selectedTime}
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

            <button className="bg-white py-2 rounded-md font-bold w-full">
              Reserve Table
            </button>
          </div>
        </div>
      </div>

      {/* Branches */}
      <div className="mx-auto w-full flex flex-col items-center justify-center px-5 lg:px-0 gap-5 max-w-5xl">
        <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--text)]">
          Checkout our other branches
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {restaurants
            .filter((r) => r.id != restaurant.id)
            .map((r) => (
              <div
                className="flex flex-col items-center justify-center gap-2"
                key={r.id}
              >
                <img src="/images/foodImage-2.png" alt="" />
                <p className="text-xl capitalize font-semibold text-[var(--text)]">
                  {r.area.toLowerCase()}
                </p>
                <button className="font-bold bg-[var(--button-bg)] text-[var(--button-text)] w-full rounded-md py-2">
                  Visit Now
                </button>
              </div>
            ))}

          {/* <div className="flex flex-col items-center justify-center gap-2">
            <img src="/images/foodImage-3.png" alt="" />
            <p className="text-xl font-semibold text-[var(--text)]">
              Ashok Nagar
            </p>
            <button className="font-bold bg-[var(--button-bg)] text-[var(--button-text)] w-full rounded-md py-2">
              Visit Now
            </button>
          </div>
          <div className="flex flex-col items-center justify-center gap-1">
            <img src="/images/foodImage-4.png" alt="" />
            <p className="text-xl font-semibold text-[var(--text)]">
              Vadapalani
            </p>
            <button className="font-bold bg-[var(--button-bg)] text-[var(--button-text)] w-full rounded-md py-2">
              Visit Now
            </button>
          </div> */}
        </div>
      </div>

      {/* Reviews */}
      <div className="container mx-auto flex flex-col items-center justify-center gap-10">
        <p className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight text-center text-[var(--text)]">
          Reviews from our customers
        </p>
        <div className="max-w-screen">
          <Marquee
            gradient={false}
            speed={40}
            direction="left"
            className="py-10"
          >
            {jsonData?.reviews.map((story: any, index: number) => (
              <div
                key={index}
                className={`flex items-start justify-center gap-5 min-w-[22rem] max-w-[32rem] ${story.bg} p-7 rounded-4xl shadow-xl mx-3`}
              >
                <Image
                  src="/images/male-user.png"
                  alt={story.title}
                  width={300}
                  height={300}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div className="flex flex-col gap-2">
                  <p className="font-semibold text-lg">{story.title}</p>
                  <p>"{story.review.toString().substr(0, 200)}..."</p>
                </div>
              </div>
            ))}
          </Marquee>
          {/* <Marquee
            gradient={false}
            speed={40}
            direction="right"
            className="pb-10"
          >
            {[...stories, ...stories].map((story, index) => (
              <div
                key={index}
                className={`flex items-start justify-center gap-5 min-w-[22rem] max-w-[32rem] ${story.bg} p-7 rounded-4xl shadow-xl mx-3`}
              >
                <Image
                  src={story.img}
                  alt={story.name}
                  width={300}
                  height={300}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div className="flex flex-col gap-2">
                  <p className="font-semibold text-lg">{story.name}</p>
                  <p>"{story.text}"</p>
                </div>
              </div>
            ))}
          </Marquee> */}
        </div>
      </div>

      {/* FAQ */}
      <div className="container mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-center gap-7 px-5">
        <p className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight text-center lg:text-start lg:w-2/5 text-[var(--text)]">
          Frequently Asked Questions
        </p>
        <div className="flex flex-col gap-5 lg:gap-7 w-full lg:w-3/5">
          {jsonData?.faqs.map((item: any, index: number) => (
            <div
              key={index}
              className="p-5 border-b border border-[#7061F0] bg-white rounded-xl"
            >
              <div
                className="flex items-start justify-between py-2 cursor-pointer gap-2"
                onClick={() => toggleAnswer(index)}
              >
                <p className="font-semibold text-lg mb-2">{item.question}</p>
                <button className="text-2xl font-bold text-gray-500 focus:outline-none cursor-pointer">
                  {openIndex === index ? "-" : "+"}
                </button>
              </div>
              {openIndex === index && (
                <p className="text-gray-700 py-2 border-t border-gray-300">
                  {item.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
