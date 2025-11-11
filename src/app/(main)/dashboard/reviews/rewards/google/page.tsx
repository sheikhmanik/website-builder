"use client";
import { useEffect, useRef, useState } from "react";
import LocationCard from "../../../components/location_card";
import { FeedbackRewardData, RestaurantMenu } from "../../../types";
import { useRestaurant } from "../../../context/restaurant_context";
import { getRestaurantMenu, listFeedbackRewards } from "../../../api";
import FeedbackRewardItem from "../feedback_reward_item";

export default function ExtraGoogleReviewRewards() {
  const [loading, setLoading] = useState(false);
  const [referRewards, setReferRewards] = useState<FeedbackRewardData[]>([]);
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

    const resp: FeedbackRewardData[] = await listFeedbackRewards({
      restaurantId: restaurant.id,
    });

    if (resp && (resp?.length ?? 0) > 0) {
      const tmpOffers: FeedbackRewardData[] = [];
      resp?.forEach((referral) => {
        if (referral && !referral.offerId) {
          tmpOffers.push({
            id: referral.id,
            offerId: referral.offerId,
            discountType: referral.discountType || "flat",
            discountValue: referral.discountValue,
            loyaltyFor: referral.loyaltyFor,
            loyaltyPoints: referral.loyaltyPoints || 0,
            rewardType: referral.rewardType || null,
            freeItem: referral.item ? [referral.item] : [],
            showItems: false,
          });
        }
      });

      const idx1 = tmpOffers.findIndex((t) => t.loyaltyFor == "feedback");
      if (idx1 < 0) {
        tmpOffers.push({
          loyaltyFor: "feedback",
          discountType: "percentage",
          loyaltyPoints: 0,
          rewardType: null,
          showItems: false,
        });
      }
      const idx2 = tmpOffers.findIndex((t) => t.loyaltyFor == "googlereview");
      if (idx2 < 0) {
        tmpOffers.push({
          loyaltyFor: "googlereview",
          discountType: "percentage",
          loyaltyPoints: 0,
          rewardType: null,
          showItems: false,
        });
      }
      setReferRewards(tmpOffers);
    } else {
      // Add default one
      setReferRewards([
        {
          loyaltyFor: "feedback",
          discountType: "percentage",
          loyaltyPoints: 0,
          rewardType: null,
          showItems: false,
        },
        {
          loyaltyFor: "googlereview",
          discountType: "percentage",
          loyaltyPoints: 0,
          rewardType: null,
          showItems: false,
        },
      ]);
    }
  };

  return (
    <div className="flex min-h-screen flex-col py-2">
      <div className="flex flex-row">
        <div className="flex-1">
          <h1 className="text-[25px] text-black font-bold">
            Setup Rewards for Posting to Google Reviews
          </h1>
        </div>
        <LocationCard />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 mt-3">
        {referRewards
          .filter((item) => item.loyaltyFor == "googlereview")
          .map((item, idx) => (
            <div key={item?.id ?? idx}>
              {/* <h2 className="text-base font-bold mb-1">Slab {idx + 1}</h2> */}
              <FeedbackRewardItem {...{ item: item, menuItems, index: idx }} />
            </div>
          ))}
      </div>
    </div>
  );
}
