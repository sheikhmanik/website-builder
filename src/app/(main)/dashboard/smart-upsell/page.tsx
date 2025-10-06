"use client";
import { useEffect, useRef, useState } from "react";
import { useRestaurant } from "../context/restaurant_context";
import { BillBoostUpsellData, OfferData, RestaurantMenu } from "../types";
import { getRestaurantMenu, listOffers } from "../api";
import BillBoostUpsellItem from "./bill_boost_upsell_item";
import Loading from "../components/loading";

export default function SmartUpsellModule() {
  const [loading, setLoading] = useState(false);
  const [setupItems, setSetupItems] = useState<BillBoostUpsellData[]>([]);
  const [menuItems, setMenuItems] = useState<RestaurantMenu[]>([]);
  const [offers, setOffers] = useState<OfferData[]>([]);
  const { restaurant, setRestaurant } = useRestaurant();
  const dataFetched = useRef(false);

  useEffect(() => {
    if (!restaurant || dataFetched.current) return;
    dataFetched.current = true;

    (async () => {
      setLoading(true);
      const resp = await getRestaurantMenu(restaurant.brandId, restaurant.id);
      setMenuItems(resp.items);
      //setLoading(false);
      loadOffers();
    })();
  }, [restaurant]);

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

  useEffect(() => {
    if (offers.length > 0) {
      const existingOffers: BillBoostUpsellData[] = [];
      offers.forEach((offer) => {
        if (offer.offer.groupDiscount == true) {
          if (offer.offer.offerType == "itemBasedDiscount") {
            const item = offer.offer.itemBasedDiscount?.[0];
            existingOffers.push({
              offerId: offer.offer.id,
              id: item?.id,
              isOn: offer.offer.isOn,
              guestCount: item?.AmountBasedGroupDiscount?.[0]?.guestCount || 0,
              minOrderValue:
                item?.AmountBasedGroupDiscount?.[0]?.minOrderValue || 0,
              discountType: item?.discountType,
              discountValue: item?.discountValue,
              capping: item?.capping,
              items: item?.baseItems?.map((mi) => mi.item!) || [],
            });
          }
        }
      });
      setSetupItems(existingOffers);
    }
  }, [offers]);

  return (
    <div className="flex min-h-screen flex-col py-2">
      <div className="flex flex-row">
        <div className="flex-1">
          <h1 className="text-[25px] text-black font-bold">
            Setup Smart Upsell
          </h1>
          <button
            onClick={() =>
              setSetupItems([
                ...setupItems,
                {
                  guestCount: 1,
                  minOrderValue: 0,
                  isOn: true,
                  items: [],
                },
              ])
            }
            className="bg-fuviiblue text-xs text-white rounded-md px-5 py-3 mt-2"
          >
            Add new / more smart upsell setup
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
            <BillBoostUpsellItem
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
