"use client";

import { useRestaurant } from "../context/restaurant_context";
import { IoMdArrowDropdown } from "react-icons/io";

export default function LocationCard() {
  const { restaurant, setRestaurant } = useRestaurant();

  return (
    <div
      onClick={() => setRestaurant(null)}
      className="relative border-solid border-[1px] border-[#ccc] rounded-md px-5 py-2.5 flex flex-row items-start gap-1"
    >
      <div className="flex-1">
        <h3 className="text-base font-semibold">
          {restaurant?.name},{" "}
          <span className="text-xs">{restaurant?.area}</span>
        </h3>
      </div>
      <IoMdArrowDropdown size={25} className="text-black relative top-[3px]" />
      <p className="bg-white text-xs absolute left-3 -top-2.5 px-2">
        Current Location
      </p>
    </div>
  );
}
