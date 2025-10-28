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

export default function LoyaltyRedemptionSettings() {
  const [loading, setLoading] = useState(false);
  const [menuItems, setMenuItems] = useState<RestaurantMenu[]>([]);
  const [redemptionSlots, setRedemptionSlots] = useState<RedemptionSlot[]>([
    {
      loyaltyPoints: 0,
      discountValue: 0,
      isOn: true,
      redeemType: null,
    },
  ]);
  const { restaurant } = useRestaurant();
  const dataFetched = useRef(false);

  useEffect(() => {
    if (!restaurant || dataFetched.current) return;
    dataFetched.current = true;

    (async () => {
      setLoading(true);
      const resp = await getRestaurantMenu(restaurant.brandId, restaurant.id);
      setMenuItems(resp.items);
      //setLoading(false);
      loadExistingSettings();
    })();
  }, [restaurant]);

  const loadExistingSettings = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp: {
      id: string;
      loyaltyPoints: number;
      redeemType: RedemptionSlot["redeemType"];
      discountValue?: number;
      capping?: number;
      item?: RestaurantMenuItem;
      isOn: boolean;
    }[] = await getRedemptionsList(restaurant.id);
    if (resp && resp.length > 0) {
      const cashback = resp.filter((item) => item.redeemType == "cashback");

      setRedemptionSlots(
        resp
          .filter((item) => item.redeemType != "cashback")
          .map((item) => ({
            id: item.id,
            loyaltyPoints: item.loyaltyPoints,
            redeemType: item.redeemType,
            discountValue: item.discountValue,
            capping: item.capping,
            isOn: item.isOn,
            freeItem: item.item ? [item.item] : [],
          }))
      );
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col">
      <button
        onClick={() => {
          setRedemptionSlots([
            ...redemptionSlots,
            {
              loyaltyPoints: 0,
              redeemType: null,
              isOn: true,
            },
          ]);
        }}
        className="text-sm cursor-pointer text-blue-600 underline text-left"
      >
        Add one more redemption setup
      </button>
      <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
        {redemptionSlots.map((item, idx) => (
          <RedemptionItem
            key={idx}
            {...{
              menuItems,
              index: idx,
              redemptionSlot: item,
              setRedemptionSlots,
            }}
          />
        ))}
      </div>
      <Loading loading={loading} />
    </div>
  );
}
