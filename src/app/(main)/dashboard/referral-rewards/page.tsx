"use client";
import { useEffect, useRef, useState } from "react";
import { useRestaurant } from "../context/restaurant_context";
import { LoyaltyData, ReferralProgramData } from "../types";
import { RestaurantMenu } from "@/types";
import { getRestaurantMenu, listReferralProgram } from "../api";
import ReferralProgramItem from "./referral_item";

export default function ReferralRewardSetup() {
  const [loading, setLoading] = useState(false);
  const [referRewards, setReferRewards] = useState<
    {
      referrer: LoyaltyData;
    }[]
  >([]);
  const [menuItems, setMenuItems] = useState<RestaurantMenu[]>([]);
  const { restaurant, setRestaurant } = useRestaurant();
  const dataFetched = useRef(false);

  useEffect(() => {
    if (!restaurant || dataFetched.current) return;
    dataFetched.current = true;

    (async () => {
      const menu = await getRestaurantMenu(restaurant.brandId, restaurant.id);
      setMenuItems(menu.items);
    })();

    loadOffers();
  }, [restaurant]);

  const loadOffers = async () => {
    if (!restaurant) return;

    const resp: ReferralProgramData[] = await listReferralProgram({
      restaurantId: restaurant.id,
    });

    if (resp && (resp?.length ?? 0) > 0) {
      const tmpOffers: { referrer: LoyaltyData }[] = [];
      resp?.forEach((referral) => {
        if (referral && !referral.offerId) {
          tmpOffers.push({
            referrer: {
              id: referral.id,
              offerId: referral.offerId,
              title: referral.title,
              targetAmount: referral.targetAmount,
              discountType: referral.discountType || "flat",
              discountValue: referral.discountValue,
              cashbackType: referral.cashbackType || "flat",
              cashbackValue: referral.cashbackValue,
              loyalty: {
                spendAmount: referral.spendAmount || 0,
                loyaltyPoints: referral.loyaltyPoints || 0,
              },
              rewardType: referral.rewardType || null,
              freeItem: referral.item ? [referral.item] : [],
              showItems: false,
            },
          });
        }
      });
      setReferRewards(tmpOffers);
    } else {
      // Add default one
      setReferRewards([
        {
          referrer: {
            discountType: "percentage",
            cashbackType: "percentage",
            loyalty: {
              spendAmount: 0,
              loyaltyPoints: 0,
            },
            rewardType: null,
            showItems: false,
          },
        },
      ]);
    }
  };

  return (
    <div className="flex min-h-screen flex-col py-2">
      <div className="flex flex-row">
        <div className="flex-1">
          <h1 className="text-[25px] text-black font-bold">
            Setup Restaurant Referral Program
          </h1>
          <button
            onClick={() => {
              setReferRewards([
                ...referRewards,
                {
                  referrer: {
                    discountType: "percentage",
                    cashbackType: "percentage",
                    loyalty: {
                      spendAmount: 0,
                      loyaltyPoints: 0,
                    },
                    rewardType: null,
                    showItems: false,
                  },
                },
              ]);
            }}
            className="bg-fuviiblue text-xs text-white rounded-md px-5 py-3 mt-2"
          >
            Add new / more referral reward setup
          </button>
        </div>
        <div>
          <div className="flex flex-row items-center gap-3">
            <p className="text-xs flex-1">Current Location:</p>
            <button
              onClick={() => setRestaurant(null)}
              className="text-xs text-fuviiblue underline"
            >
              Change
            </button>
          </div>
          <p className="text-sm font-medium">
            {restaurant?.name}, {restaurant?.area}{" "}
          </p>
        </div>
      </div>
      <div className="mt-5">
        <p>
          Reward customers who spread the word! Let your customers bring you
          more sales.
          <br />
          Create slabs like:
          <br />
          Slab 1 — Generate ₹1000 in your restaurant sales via their referral
          link, they get a free Milkshake or 100 loyalty points or 5% cashback.
          <br />
          Slab 2 — Generate ₹3000 in your restaurant sales, they get a free
          chicken biryani or 200 loyalty points or 10% cashback.
          <br />
          More referrals = More sales for you!
        </p>

        <div className="flex flex-row flex-wrap gap-7 mt-3">
          {referRewards.map((item, idx) => (
            <div key={item?.referrer?.id ?? idx} className="w-[360px] mt-5">
              {/* <h2 className="text-base font-bold mb-1">Slab {idx + 1}</h2> */}
              <ReferralProgramItem
                {...{ item: item.referrer, menuItems, index: idx }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
