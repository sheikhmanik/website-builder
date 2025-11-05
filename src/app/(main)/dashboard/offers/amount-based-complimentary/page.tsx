"use client";
import { useEffect, useRef, useState } from "react";
import LocationCard from "../../components/location_card";
import { useRestaurant } from "../../context/restaurant_context";
import { OfferData } from "../../types";
import { listOffers } from "../../api";
import Loading from "../../components/loading";
import Link from "next/link";

export default function AmountBasedComplimentary() {
  const [loading, setLoading] = useState(false);
  const [offers, setOffers] = useState<OfferData[]>([]);
  const { restaurant } = useRestaurant();
  const dataFetched = useRef(false);

  useEffect(() => {
    if (!restaurant || dataFetched.current) return;
    dataFetched.current = true;
    loadOffers();
  }, [restaurant]);

  const loadOffers = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp = await listOffers({
      restaurantId: restaurant?.id,
      groupDiscount: false,
    });
    setOffers(resp.item.offers);
    setLoading(false);
  };

  return (
    <div>
      <div className="flex flex-row gap-3 items-center">
        <h2 className="text-xl font-bold flex-1">
          <span>Order Value based Complimentary Offers</span>
        </h2>
        <LocationCard />
      </div>

      <div className="mt-5 flex flex-row items-center">
        <h2 className="text-base font-medium flex-1">Manage Existing Offers</h2>
        <Link
          href="/dashboard/offers/amount-based-complimentary/create"
          className="bg-transparent border-solid border-[1px] border-fuviiblue rounded-md text-base font-medium text-fuviiblue px-5 py-2.5"
        >
          Create New Offer
        </Link>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-5">
        {offers
          ?.filter((item) =>
            [
              //"amountBasedDiscount",
              "amountBasedComplimentary",
              //"itemBasedComplimentary",
              //"itemBasedDiscount",
            ].includes(item.offer.offerType)
          )
          .map((item) => (
            <div
              key={item.offer.id}
              className="p-3 border border-[#999] rounded-md flex flex-col gap-1"
            >
              <div className="flex flex-row">
                <h3 className="flex-1 text-sm font-semibold">
                  {item.offer.name}
                </h3>
              </div>
              {item.offer.offerType == "amountBasedComplimentary" && (
                <>
                  <p className="text-xs font-normal">
                    Minimum order value:{" "}
                    <strong>
                      {item.offer.amountBasedComplimentary?.[0]?.minOrderValue}
                    </strong>
                  </p>
                  <p className="text-xs font-normal">
                    Complimentary Menu Item(s):{" "}
                    <strong>
                      {item.offer.amountBasedComplimentary?.[0]?.complimentaryItems
                        .map((mi) => mi.item?.name)
                        .join(", ")}
                    </strong>
                  </p>
                </>
              )}
              {item.offer.offerType == "amountBasedDiscount" && (
                <>
                  <p className="text-xs font-normal">
                    Minimum order value:{" "}
                    <strong>
                      {item.offer.amountBasedDiscount?.[0]?.minOrderValue}
                    </strong>
                  </p>
                  <p className="text-xs font-normal">
                    Discount Value:{" "}
                    <strong>
                      {item.offer.amountBasedDiscount?.[0]?.discountType ==
                        "flat" && "Rs."}
                      {item.offer.amountBasedDiscount?.[0]?.discountValue}
                      {item.offer.amountBasedDiscount?.[0]?.discountType ==
                        "percentage" && "%"}
                    </strong>
                  </p>
                </>
              )}
              {item.offer.offerType == "itemBasedDiscount" && (
                <>
                  <p className="text-xs font-normal">
                    Menu Item(s):{" "}
                    <strong>
                      {item.offer.itemBasedDiscount?.[0]?.baseItems
                        ?.map((mi) => mi.item?.name)
                        .join(", ")}
                    </strong>
                  </p>
                  <p className="text-xs font-normal">
                    Discount Value:{" "}
                    <strong>
                      {item.offer.amountBasedDiscount?.[0]?.discountType ==
                        "flat" && "Rs."}
                      {item.offer.amountBasedDiscount?.[0]?.discountValue}
                      {item.offer.amountBasedDiscount?.[0]?.discountType ==
                        "percentage" && "%"}
                    </strong>
                  </p>
                </>
              )}
              {item.offer.offerType == "itemBasedComplimentary" &&
                item.offer.itemBasedComplimentary?.[0]?.complimentType ==
                  "buy_one_get_one" && (
                  <>
                    <p className="text-xs font-normal">
                      Menu Item(s):{" "}
                      <strong>
                        {item.offer.itemBasedComplimentary?.[0]?.baseItems
                          ?.map((mi) => mi.item?.name)
                          .join(", ")}
                      </strong>
                    </p>
                    <p className="text-xs font-normal">
                      Menu item quantity required:{" "}
                      <strong>
                        {item.offer.itemBasedComplimentary?.[0]?.applyOnQty}
                      </strong>
                    </p>
                    <p className="text-xs font-normal">
                      Compliment item quantity:{" "}
                      <strong>
                        {item.offer.itemBasedComplimentary?.[0]?.complimentQty}
                      </strong>
                    </p>
                  </>
                )}
              {item.offer.offerType == "itemBasedComplimentary" &&
                item.offer.itemBasedComplimentary?.[0]?.complimentType ==
                  "buy_x_qty_get_y_qty" && (
                  <>
                    <p className="text-xs font-normal">
                      Menu Item(s):{" "}
                      <strong>
                        {item.offer.itemBasedComplimentary?.[0]?.baseItems
                          ?.map((mi) => mi.item?.name)
                          .join(", ")}
                      </strong>
                    </p>
                  </>
                )}
              {item.offer.offerType == "itemBasedComplimentary" &&
                item.offer.itemBasedComplimentary?.[0]?.complimentType ==
                  "buy_x_get_y" && (
                  <>
                    <p className="text-xs font-normal">
                      Menu Item(s):{" "}
                      <strong>
                        {item.offer.itemBasedComplimentary?.[0]?.baseItems
                          ?.map((mi) => mi.item?.name)
                          .join(", ")}
                      </strong>
                    </p>
                    <p className="text-xs font-normal">
                      Menu item quantity required:{" "}
                      <strong>
                        {item.offer.itemBasedComplimentary?.[0]?.applyOnQty}
                      </strong>
                    </p>
                    <p className="text-xs font-normal">
                      Compliment Item(s):{" "}
                      <strong>
                        {item.offer.itemBasedComplimentary?.[0]?.complimentaryItems
                          ?.map((mi) => mi.item?.name)
                          .join(", ")}
                      </strong>
                    </p>
                    <p className="text-xs font-normal">
                      Compliment item quantity:{" "}
                      <strong>
                        {item.offer.itemBasedComplimentary?.[0]?.complimentQty}
                      </strong>
                    </p>
                  </>
                )}
              <Link
                href={`/dashboard/offers/amount-based-complimentary/create?id=${item.offer.id}`}
                className="text-sm font-normal text-white bg-fuviiblue w-full rounded-md py-2 mt-2 text-center
                "
              >
                Edit Offer
              </Link>
            </div>
          ))}
      </div>
      <Loading loading={loading} />
    </div>
  );
}
