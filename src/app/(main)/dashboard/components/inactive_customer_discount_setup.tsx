"use client";
import { useEffect, useRef, useState } from "react";
import { useRestaurant } from "../context/restaurant_context";
import Loading from "../components/loading";
import LocationCard from "../components/location_card";
import { OfferData } from "../types";
import AmountBasedDiscountTemplate from "./amount_based_discount_template";
import AmountBasedComplimentaryTemplate from "./amount_based_complimentary_template";
import ItemBasedDiscountTemplate from "./item_based_discount_template";
import ItemBasedComplimentaryTemplate from "./item_based_complimentary_template";

export default function SetupInactiveCustomerOffers() {
  const { restaurant } = useRestaurant();
  const [offers, setOffers] = useState<OfferData[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (restaurant) {
      setOffers([
        {
          offer: {
            id: "",
            offerId: "",
            isOn: true,
            name: "10% Flat Discount",
            description: "10% Flat Discount",
            offerType: "amountBasedDiscount",
            allDays: true,
            allowMultiDiscount: false,
            groupDiscount: false,
            isForNewCustomers: false,
            isForRepeatedCustomers: false,
            isForInactiveCustomers: true,
            inactiveFor: 7,
            restaurants: [
              {
                restaurantId: restaurant.id,
              },
            ],
            brandId: restaurant?.brandId,
            neverExpire: true,
            orderTypes: [],
            maxOrderLimit: 0,
            amountBasedDiscount: [
              {
                id: "",
                capping: 100,
                discountType: "percentage",
                discountValue: 10,
                minOrderValue: 0,
              },
            ],
          },
        },
        {
          offer: {
            id: "",
            offerId: "",
            isOn: true,
            name: "Rs.75/- Flat Discount",
            description: "Rs.75/- Flat Discount",
            offerType: "amountBasedDiscount",
            allDays: true,
            allowMultiDiscount: false,
            groupDiscount: false,
            isForNewCustomers: false,
            isForRepeatedCustomers: false,
            isForInactiveCustomers: true,
            inactiveFor: 14,
            restaurants: [
              {
                restaurantId: restaurant.id,
              },
            ],
            brandId: restaurant?.brandId,
            neverExpire: true,
            orderTypes: [],
            maxOrderLimit: 0,
            amountBasedDiscount: [
              {
                id: "",
                capping: 75,
                discountType: "flat",
                discountValue: 75,
                minOrderValue: 500,
              },
            ],
          },
        },
        {
          offer: {
            id: "",
            offerId: "",
            isOn: true,
            name: "Get Complimentary menu item for orders above Rs.500/-",
            description:
              "Get Complimentary menu item for orders above Rs.500/-",
            offerType: "amountBasedComplimentary",
            allDays: true,
            allowMultiDiscount: false,
            groupDiscount: false,
            isForNewCustomers: false,
            isForRepeatedCustomers: false,
            isForInactiveCustomers: true,
            inactiveFor: 7,
            restaurants: [
              {
                restaurantId: restaurant.id,
              },
            ],
            brandId: restaurant?.brandId,
            neverExpire: true,
            orderTypes: [],
            maxOrderLimit: 0,
            amountBasedComplimentary: [
              {
                id: "",
                minOrderValue: 500,
                maxComplimentsQuantity: 1,
                complimentaryItems: [],
              },
            ],
          },
        },
        {
          offer: {
            id: "",
            offerId: "",
            isOn: true,
            name: "Get 15% Flat discount on Menu Items",
            description: "Get 15% Flat discount on Menu Items",
            offerType: "itemBasedDiscount",
            allDays: true,
            allowMultiDiscount: false,
            groupDiscount: false,
            isForNewCustomers: false,
            isForRepeatedCustomers: false,
            isForInactiveCustomers: true,
            inactiveFor: 14,
            restaurants: [
              {
                restaurantId: restaurant.id,
              },
            ],
            brandId: restaurant?.brandId,
            neverExpire: true,
            orderTypes: [],
            maxOrderLimit: 0,
            itemBasedDiscount: [
              {
                id: "",
                discountType: "percentage",
                discountValue: 15,
                applyOnQty: 1,
                baseItems: [],
              },
            ],
          },
        },
        {
          offer: {
            id: "",
            offerId: "",
            isOn: true,
            name: "Buy One Get One Offer",
            description: "Buy One Get One Offer",
            offerType: "itemBasedComplimentary",
            allDays: true,
            allowMultiDiscount: false,
            groupDiscount: false,
            isForNewCustomers: false,
            isForRepeatedCustomers: false,
            isForInactiveCustomers: true,
            inactiveFor: 7,
            restaurants: [
              {
                restaurantId: restaurant.id,
              },
            ],
            brandId: restaurant?.brandId,
            neverExpire: true,
            orderTypes: [],
            maxOrderLimit: 0,
            itemBasedComplimentary: [
              {
                id: "",
                complimentaryItems: [],
                complimentType: "buy_one_get_one",
                applyOnQty: 1,
                baseItems: [],
                complimentQty: 1,
                maxComplimentsQuantity: 1,
              },
            ],
          },
        },
      ]);
    }
  }, [restaurant]);

  return (
    <div>
      <div className="flex flex-row gap-3 items-center">
        <div className="flex-1">
          <h2 className="text-xl font-bold">
            Setup Offers for Inactive Customers
          </h2>
        </div>
        <LocationCard />
      </div>
      <div className="mt-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
          {offers.map((offer, idx) => (
            <div key={idx}>
              {offer.offer.offerType == "amountBasedDiscount" && (
                <AmountBasedDiscountTemplate
                  item={offer}
                  index={idx}
                  onDuplicateOffer={(index: number) => {
                    setOffers([
                      ...offers,
                      {
                        ...offers[index],
                        offer: { ...offers[index].offer, id: "" },
                      },
                    ]);
                  }}
                />
              )}
              {offer.offer.offerType == "amountBasedComplimentary" && (
                <AmountBasedComplimentaryTemplate
                  item={offer}
                  index={idx}
                  onDuplicateOffer={(index: number) => {
                    setOffers([
                      ...offers,
                      {
                        ...offers[index],
                        offer: { ...offers[index].offer, id: "" },
                      },
                    ]);
                  }}
                />
              )}
              {offer.offer.offerType == "itemBasedDiscount" && (
                <ItemBasedDiscountTemplate
                  item={offer}
                  index={idx}
                  onDuplicateOffer={(index: number) => {
                    setOffers([
                      ...offers,
                      {
                        ...offers[index],
                        offer: { ...offers[index].offer, id: "" },
                      },
                    ]);
                  }}
                />
              )}
              {offer.offer.offerType == "itemBasedComplimentary" && (
                <ItemBasedComplimentaryTemplate
                  item={offer}
                  index={idx}
                  onDuplicateOffer={(index: number) => {
                    setOffers([
                      ...offers,
                      {
                        ...offers[index],
                        offer: { ...offers[index].offer, id: "" },
                      },
                    ]);
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
      <Loading loading={loading} />
    </div>
  );
}
