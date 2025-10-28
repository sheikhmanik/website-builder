"use client";
import { useEffect, useRef, useState } from "react";
import LocationCard from "../../components/location_card";
import {
  RedemptionSlot,
  RestaurantMenu,
  RestaurantMenuItem,
} from "../../types";
import { useRestaurant } from "../../context/restaurant_context";
import { getRedemptionsList, getRestaurantMenu } from "../../api";
import RedemptionItem from "./redemption_item";
import Loading from "../../components/loading";
import LoyaltyRedemptionSettings from "./redemption_settings";

export default function LoyaltyRedemptionSetup() {
  return (
    <div className="flex min-h-screen flex-col py-2">
      <div className="flex flex-row">
        <div className="flex-1">
          <h1 className="text-[25px] text-black font-bold">
            Redemption Settings for Loyalty Points
          </h1>
        </div>
        <LocationCard />
      </div>
      <div className="mt-5">
        <LoyaltyRedemptionSettings />
      </div>
    </div>
  );
}
