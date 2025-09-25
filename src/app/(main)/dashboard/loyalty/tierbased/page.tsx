"use client";
import { FC, useEffect, useRef, useState } from "react";
import { OfferData, RestaurantMenu, TierSetupData } from "../../types";
import { useRestaurant } from "../../context/restaurant_context";
import Loading from "../../components/loading";
import { getRestaurantMenu, listOffers } from "../../api";
import TierLoyaltyItem from "./tier_loyalty_item";

type Props = object;

const TierBasedLoyalty: FC<Props> = () => {
  const [loading, setLoading] = useState(false);
  const [nthVisitSlots, setNthVisitSlots] = useState<TierSetupData[]>([]);
  const [menuItems, setMenuItems] = useState<RestaurantMenu[]>([]);

  const { restaurant } = useRestaurant();
  const dataFetched = useRef(false);

  useEffect(() => {
    if (!restaurant || dataFetched.current) return;
    dataFetched.current = true;

    (async () => {
      setLoading(true);
      const resp = await getRestaurantMenu(restaurant.brandId, restaurant.id);
      setMenuItems(resp.items);
      setLoading(false);

      // Load visit based offer
      loadOffers();
    })();
  }, [restaurant]);

  const loadOffers = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp: { item: { offers: OfferData[] } } = await listOffers({
      restaurantId: restaurant.id,
      groupDiscount: false,
      offerType: "tierBasedLoyalty",
    });

    const nthVisitData: TierSetupData[] = [];
    if (resp?.item?.offers?.length > 0) {
      resp.item.offers.forEach((item) => {
        if (item.offer.offerType == "tierBasedLoyalty") {
          item.offer.TierBasedLoyalty?.forEach((lyItem) => {
            nthVisitData.push({
              offerId: item.offer.id,
              id: lyItem.id,
              name: lyItem.name,
              minOrderValue: lyItem.minOrderValue,
              rewardType: lyItem.rewardType ?? null,
              discountType: lyItem.discountType,
              discountValue: lyItem.discountValue,
              cashbackType: lyItem.cashbackType,
              cashbackValue: lyItem.cashbackValue,
              freeItem: lyItem.item ? [lyItem.item] : [],
            });
          });
        }
      });
    }

    console.log("len == " + nthVisitData.length);
    if (nthVisitData.length > 0) {
      setNthVisitSlots(nthVisitData);
    } else {
      setNthVisitSlots([
        {
          name: "",
          rewardType: null,
          discountType: "percentage",
          cashbackType: "percentage",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <div>
      <div className="flex flex-col">
        <h2 className="text-base font-bold flex-1">
          <span>Tier-based Loyalty Setup</span>
        </h2>
        <p className="font-normal text-xs mt-1">
          Give rewards to customers on rate based tiers defined by their overall
          spends at your restaurant.
        </p>
        <button
          onClick={() => {
            setNthVisitSlots([
              ...nthVisitSlots,
              {
                name: "",
                rewardType: null,
                discountType: "percentage",
                cashbackType: "percentage",
              },
            ]);
          }}
          className="w-fit bg-fuviiblue text-xs text-white rounded-md mt-3 px-4 py-2"
        >
          Add a New Tier
        </button>
      </div>
      <div className="mt-5 flex flex-row flex-wrap gap-7">
        {nthVisitSlots.map((item, idx) => (
          <TierLoyaltyItem
            key={idx}
            {...{
              data: item,
              index: idx,
              setNthVisitSlots,
              menuItems,
            }}
          />
        ))}
      </div>
      <Loading loading={loading} />
    </div>
  );
};

export default TierBasedLoyalty;
