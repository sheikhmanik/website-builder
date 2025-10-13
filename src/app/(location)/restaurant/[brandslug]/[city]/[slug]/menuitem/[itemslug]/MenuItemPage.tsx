"use client";

import Image from "next/image";
import { FC, useState } from "react";
import { Menu, X } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; // import default styles
import { RestaurantItem } from "@/types";

type Props = {
  logo: string;
  restaurant: RestaurantItem;
  jsonData: any;
  itemslug: string;
};

const MenuItemPage: FC<Props> = ({ logo, restaurant, jsonData, itemslug }) => {
  const [isOpen, setIsOpen] = useState(false);

  //console.log(jsonData.dishProfiles, itemslug);
  const menuItem = jsonData.dishProfiles.find(
    (item: any) => item.slug == itemslug
  );
  //console.log(menuItem);

  const [isDateTimeOpen, setIsDateTimeOpen] = useState(false);
  const hourlyTimes = Array.from({ length: 24 }, (_, i) => {
    const hour = i % 12 === 0 ? 12 : i % 12;
    const period = i < 12 ? "AM" : "PM";
    return `${hour}:00 ${period}`;
  });

  return (
    <div className="space-y-5">
      <nav className="w-full bg-white">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <Image
            alt="Logo"
            width={500}
            height={500}
            src={logo}
            className="w-28"
          />

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 text-[#2A514E]">
            <button className="text-lg font-medium hover:text-[#1b3634]">
              Home
            </button>
            <button className="text-lg font-medium hover:text-[#1b3634]">
              Order Online
            </button>
            <button className="text-lg font-medium hover:text-[#1b3634]">
              Table Reservation
            </button>
            <button className="text-lg font-medium hover:text-[#1b3634]">
              About Us
            </button>
            <button className="text-lg font-medium hover:text-[#1b3634]">
              Location
            </button>
          </div>

          {/* Hamburger Icon (Mobile) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#2A514E] focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden flex flex-col items-center gap-4 pb-4 text-[#2A514E] animate-slideDown">
            <button className="text-lg font-medium">Home</button>
            <button className="text-lg font-medium">Order Online</button>
            <button className="text-lg font-medium">Table Reservation</button>
            <button className="text-lg font-medium">About Us</button>
            <button className="text-lg font-medium">Location</button>
          </div>
        )}
      </nav>

      <div className="relative w-full h-auto overflow-hidden bg-[#FFF9D6]">
        <Image
          alt=""
          width={1000}
          height={500}
          src="/images/paper.png"
          className="absolute w-full h-full"
        />
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between py-10">
          <div className="flex flex-col w-full sm:w-1/2 p-8 gap-5 z-10">
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold">
              {menuItem?.dishName}
            </p>
            <p className="text-lg sm:text-xl md:text-2xl">
              {menuItem?.overview}
            </p>
          </div>
          <div className="w-full sm:w-1/2 flex items-center justify-center">
            <Image
              alt=""
              width={500}
              height={500}
              src={
                menuItem.images?.[0]
                  ? `${menuItem.images[0]}`
                  : "/images/malai-broccoli.png"
              }
              className="w-3/4 z-10"
            />
          </div>
        </div>
      </div>

      <div className="px-5 pt-10">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between bg-[#FFF9D6]">
          <div className="relative w-full md:w-1/2 py-5 md:py-0 md:h-[350px] lg:h-[400px] overflow-hidden shadow-md">
            <Image
              alt="Paper Background"
              width={1000}
              height={500}
              src="/images/paper.png"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-10 flex flex-col justify-center h-full p-5 sm:p-8">
              {[
                [
                  "Category:",
                  menuItem?.additionalInfo?.Category ?? "Main Course",
                ],
                [
                  "Cuisine:",
                  menuItem?.additionalInfo?.Cuisine ?? "Hyderabadi, Indian",
                ],
                [
                  "Spice Level:",
                  menuItem?.additionalInfo?.["Spice Level"] ?? "Medium",
                ],
                [
                  "Preparation Time:",
                  menuItem?.additionalInfo?.["Preparation Time"] ??
                    "20 minutes",
                ],
                //["Price:", "₹470"],
                ["Availability:", "Dine-in, Takeaway, Delivery"],
              ].map(([label, value], index) => (
                <div
                  key={index}
                  className="flex flex-wrap items-center gap-2 sm:gap-4 mb-1"
                >
                  <p className="text-base sm:text-lg md:text-xl font-bold text-gray-800">
                    {label}
                  </p>
                  <p className="text-sm sm:text-base md:text-lg font-medium text-gray-700">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative w-full md:w-1/2 h-[300px] md:h-[350px] lg:h-[400px] overflow-hidden shadow-md">
            <Image
              alt="Broccoli Cuisine"
              width={1000}
              height={500}
              src={
                menuItem.images?.[1]
                  ? `${menuItem.images[1]}`
                  : "/images/broccoli-cuisine.png"
              }
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto flex flex-col items-center justify-center gap-3 px-5 pt-10">
        <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2A514E]">
          Top Rated Dish in {restaurant.city}
        </p>
        <p className="text-lg sm:text-xl md:text-2xl">
          Rated 4.8/5 based on 256 reviews
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-5 gap-8">
          {jsonData?.reviews
            .filter((i: any, idx: number) => idx <= 2)
            .map((review: any, i: number) => (
              <div
                key={i}
                className="relative flex flex-col items-center justify-center text-white bg-[#2A514E] p-8 pt-20 pb-10 w-full gap-5  shadow-md mt-16"
              >
                <div className="absolute -top-16 md:-top-18 flex justify-center w-full">
                  <Image
                    alt=""
                    width={700}
                    height={700}
                    src="/images/male-user.png"
                    className="w-32 md:w-36 rounded-full border-4 border-white shadow-md"
                  />
                </div>
                <p className="text-sm sm:text-lg md:text-xl text-center">
                  {review.review.toString().substr(0, 200)}...
                </p>
                <div className="flex items-center justify-center gap-2">
                  {[...Array(5)].map((_, idx) => (
                    <Image
                      key={idx}
                      alt="star"
                      width={100}
                      height={100}
                      src="/images/star4.png"
                      className="w-6 sm:w-7"
                    />
                  ))}
                </div>
                <p className="text-lg sm:text-xl md:text-xl font-bold">
                  {review.title}
                </p>
              </div>
            ))}
        </div>
      </div>

      {menuItem.images?.length > 0 && (
        <div className="flex flex-col gap-10 pt-10">
          <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-center">
            {menuItem?.dishName} served at {restaurant.name}, {restaurant.area}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {menuItem.images.map((image: string, idx: number) => (
              <div key={idx} className="relative w-full h-[400px]">
                <Image
                  alt=""
                  width={500}
                  height={500}
                  src={`${image}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {/* <div className="relative w-full h-[400px]">
              <Image
                alt=""
                width={500}
                height={500}
                src="/images/gallery-2.png"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative w-full h-[400px]">
              <Image
                alt=""
                width={500}
                height={500}
                src="/images/gallery-3.png"
                className="w-full h-full object-cover"
              />
            </div> */}
          </div>
        </div>
      )}

      <div className="px-5">
        <div className="container mx-auto relative w-full h-auto overflow-hidden bg-[#FFF9D6]">
          <Image
            alt=""
            width={1000}
            height={1000}
            src="/images/paper.png"
            className="absolute w-full h-full"
          />
          <div className="flex flex-col items-center justify-center p-15 gap-10">
            <div className="flex flex-col items-start justify-start z-10 gap-3">
              <p className="text-xl md:text-2xl font-medium">Ingredients:</p>
              <p className="text-sm sm:text-base font-light">
                {menuItem?.ingredients}
              </p>
            </div>
            <div className="flex flex-col items-start justify-start z-10 gap-3">
              <p className="text-xl md:text-2xl font-medium">
                Cooking Style & Uniqueness:
              </p>
              <p className="text-sm sm:text-base font-light">
                {menuItem?.cookingStyleAndUniqueness}
              </p>
            </div>
            <div className="flex flex-col items-start justify-start z-10 gap-3">
              <p className="text-xl md:text-2xl font-medium">
                Pairing Suggestions:
              </p>
              <p className="text-sm sm:text-base font-light">
                {menuItem?.pairingSuggestions}
              </p>
            </div>
            <div className="flex flex-col items-start justify-start z-10 gap-3">
              <p className="text-xl md:text-2xl font-medium">
                Customer Favorites & Recognition:
              </p>
              <p className="text-sm sm:text-base font-light">
                {menuItem?.customerFavoritesAndRecognition}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5">
        <div className="container mx-auto relative w-full h-auto overflow-hidden bg-[#FFF9D6]">
          <Image
            alt=""
            width={1000}
            height={1000}
            src="/images/paper.png"
            className="absolute w-full h-full"
          />
          <div className="flex flex-col items-center justify-center p-15">
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold z-10 text-[#2A514E]">
              Available at {restaurant.name}, {restaurant.area}
            </p>
            <div className="z-10 flex flex-col md:flex-row items-center justify-center py-10 gap-10">
              <div className="flex flex-col items-start justify-start gap-5 text-md sm:text-lg md:text-xl">
                <p className="">
                  Available fresh daily at {restaurant.name}, {restaurant.area}.
                  A favorite dish among food lovers.
                </p>
                <p>
                  You can <a className="text-[#1E73E8]">order online</a>,{" "}
                  <a className="text-[#1E73E8]">reserve a table</a>, or find us
                  easily on <a className="text-[#1E73E8]">Google Maps</a>.
                </p>
              </div>
              <Image
                alt=""
                width={1000}
                height={1000}
                src="/images/haven-map.png"
                className=""
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-3 pt-10 pb-20 px-5">
        <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#2A514E] text-center">
          Goes great with these popular picks from our menu
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 w-full max-w-7xl">
          {[
            { name: "Butter Naan", img: "/images/Naan.png" },
            { name: "Mexican Casserole", img: "/images/Casserole.png" },
            { name: "Lotus Stem Manji", img: "/images/Manji.png" },
          ].map((item, i) => (
            <div
              key={i}
              className="relative w-full flex flex-col items-center justify-center gap-3"
            >
              <p className="font-semibold text-base sm:text-lg pt-5">
                {item.name}
              </p>
              <div className="relative w-full h-[300px] overflow-hidden shadow-md">
                <Image
                  alt={item.name}
                  width={500}
                  height={500}
                  src={item.img}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <p className="absolute px-3 py-1 bg-[#2A514E] text-white bottom-4 left-1/2 transform -translate-x-1/2">
                  Order Online
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* <button className="text-[#2A514E] underline font-light">
          View More Dishes
        </button> */}
      </div>

      <div className="px-5">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-[#2A514E] flex flex-col items-center justify-center py-10 px-5  xl:px-15 text-white">
            <p className="font-bold text-white text-xl sm:text-2xl md:text-3xl">
              Make a Reservation
            </p>
            <div className="flex flex-col items-start justify-start w-full gap-1 pt-5">
              <label className="font-medium pl-1">Choose outlet</label>
              <select className="w-full px-4 py-[14px] rounded-lg bg-gray-200 text-black">
                <option value="Select outlet" disabled>
                  Select outlet
                </option>
                <option value="Anna Nagar">Anna Nagar</option>
                <option value="XYZ outlet">XYZ outlet</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Your name"
              className="px-4 py-3 bg-gray-200 text-black rounded-lg w-full mt-4"
            />
            <input
              type="text"
              placeholder="Your mobile number"
              className="px-4 py-3 bg-gray-200 text-black rounded-lg w-full mt-4"
            />
            <select className="w-full px-4 py-[14px] rounded-lg bg-gray-200 text-black mt-4">
              <option value="Select outlet" disabled>
                No. of guests
              </option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
            <button
              onClick={() => setIsDateTimeOpen(!isDateTimeOpen)}
              className="bg-gray-200 text-black font-medium px-6 py-3 rounded-lg mt-6 w-full"
            >
              Select Date & Time
            </button>
            {isDateTimeOpen && (
              <div className="flex flex-col pt-5 w-full gap-3">
                <div className="grid grid-cols-1 lg:grid-cols-2 w-full">
                  <div className="">
                    <DatePicker
                      inline // shows the calendar inline instead of a popup
                    />
                  </div>
                  <div className="w-full overflow-y-auto bg-white max-h-[238px] rounded-sm">
                    {hourlyTimes.map((time) => (
                      <button
                        key={time}
                        className="w-full text-left px-4 py-2 bg-white text-gray-700 hover:bg-[#1E73E8] hover:text-white"
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="w-full flex items-end justify-end gap-3">
                  <button
                    onClick={() => setIsDateTimeOpen(false)}
                    className="bg-gray-500 text-white font-semibold text-lg px-4 py-2 rounded-md cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setIsDateTimeOpen(false)}
                    className="bg-blue-500 text-white font-semibold text-lg px-4 py-2 rounded-md cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="flex flex-col items-center justify-center gap-5">
            <button className="bg-[#2A514E] text-white w-full md:w-auto px-8 py-2 text-2xl font-bold">
              Order Online
            </button>
            <div className="flex items-center justify-center gap-2 max-w-[400px]">
              <Image
                alt=""
                width={72}
                height={72}
                src="/images/map-pin.png"
                className="w-8"
              />
              <p className="text-sm sm:text-base font-medium">
                97, 3rd Ave, Block Q, Anna Nagar, Chennai, Tamil Nadu 600040
              </p>
            </div>
            <Image
              alt=""
              width={500}
              height={500}
              src="/images/haven-map.png"
              className="w-full max-w-[400px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuItemPage;
