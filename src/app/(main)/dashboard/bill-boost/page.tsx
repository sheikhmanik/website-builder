"use client";
import { useEffect, useRef, useState } from "react";
import { useRestaurant } from "../context/restaurant_context";
import { BillBoostSetupData, OfferData, RestaurantMenu } from "../types";
import { getRestaurantMenu, listOffers } from "../api";
import Loading from "../components/loading";
import BillBoostSetupItem from "./bill_boost_item";

export default function BillBoostModule() {
  const [loading, setLoading] = useState(false);
  // const [getDiscountProps, setGetDicountProps] = useState(false);
  const [offers, setOffers] = useState<OfferData[]>([]);
  const [setupItems, setSetupItems] = useState<BillBoostSetupData[]>([]);
  const [menuItems, setMenuItems] = useState<RestaurantMenu[]>([]);
  const { restaurant, setRestaurant } = useRestaurant();
  const dataFetched = useRef(false);

  useEffect(() => {
    if (!restaurant || dataFetched.current) return;
    dataFetched.current = true;

    (async () => {
      setLoading(true);
      const resp = await getRestaurantMenu(restaurant.brandId, restaurant.id);
      setMenuItems(resp.items);
      setLoading(false);

      loadOffers();
    })();
  }, [restaurant]);

  useEffect(() => {
    if (offers.length > 0) {
      const existingOffers: BillBoostSetupData[] = [];
      offers.forEach((offer) => {
        if (offer.offer.groupDiscount == true) {
          if (
            offer.offer.offerType == "amountBasedDiscount" ||
            offer.offer.offerType == "amountBasedComplimentary"
          ) {
            if (offer.offer.offerType == "amountBasedDiscount") {
              const item = offer.offer.amountBasedDiscount?.[0];
              existingOffers.push({
                offerId: offer.offer.id,
                id: item?.id,
                isOn: offer.offer.isOn,
                guestCount:
                  item?.AmountBasedGroupDiscount?.[0]?.guestCount || 0,
                minOrderValue:
                  item?.AmountBasedGroupDiscount?.[0]?.minOrderValue || 0,
                offerType: "amount",
                discountType: item?.discountType,
                discountValue: item?.discountValue,
                capping: item?.capping,
              });
            } else {
              const item = offer.offer.amountBasedComplimentary?.[0];
              existingOffers.push({
                offerId: offer.offer.id,
                id: item?.id,
                isOn: offer.offer.isOn,
                guestCount:
                  item?.AmountBasedGroupDiscount?.[0]?.guestCount || 0,
                minOrderValue:
                  item?.AmountBasedGroupDiscount?.[0]?.minOrderValue || 0,
                offerType: "item",
                discountType: "percentage",
                discountValue: 0,
                capping: 0,
                freeItems:
                  item?.complimentaryItems?.map((mi) => mi.item!) || [],
              });
            }
          }
        }
      });
      setSetupItems(existingOffers);
    }
  }, [offers]);

  const loadOffers = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp: { item?: { offers?: OfferData[] } } = await listOffers({
      restaurantId: restaurant.id,
      groupDiscount: true,
    });

    if (resp.item?.offers) {
      setOffers(resp.item.offers);
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen flex-col py-2">
      <div className="flex flex-row">
        <div className="flex-1">
          <h1 className="text-[25px] text-black font-bold">
            Boost Your Bill Values
          </h1>
          <button
            onClick={() =>
              setSetupItems([
                ...setupItems,
                {
                  guestCount: 1,
                  minOrderValue: 0,
                  isOn: true,
                  offerType: null,
                },
              ])
            }
            className="bg-fuviiblue text-xs text-white rounded-md px-5 py-3 mt-2"
          >
            Add new / more bill boost setup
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
        <div className="flex flex-row flex-wrap gap-7">
          {setupItems.map((item, idx) => (
            <BillBoostSetupItem
              key={idx}
              {...{ item, menuItems, setSetupItems, index: idx }}
            />
          ))}
        </div>
      </div>
      <Loading loading={loading} />
    </div>
  );
}
