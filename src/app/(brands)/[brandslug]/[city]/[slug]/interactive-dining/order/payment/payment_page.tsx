"use client";

import {
  followRestaurant,
  getMerchants,
  getRestaurantMenu,
  sendOrderToMerchant,
} from "../../../order-online/api";
import { RestaurantItem, RestaurantMenu } from "../../../order-online/types";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import useStateProvider from "../../../order-online/store/state_provider";
import { useUser } from "../../../order-online/context/user_context";
import { useFirebase } from "../../../order-online/context/firebase_context";
import { getMatchingString } from "../../../order-online/utils";
import moment from "moment";
import { toast } from "react-toastify";
import MenuPageFooter from "../menu_page_footer";
//import AmountBasedDiscountCard from '@/components/amount_base_discount_card';
import { IoArrowBackOutline } from "react-icons/io5";
import CartItemCard from "../cart/cart_item_card";
import MakePayment from "../cart/make_payment";

export default function CartPaymentPage() {
  const [restaurant, setRestaurant] = useState<RestaurantItem | null>(null);
  // const [items, setItems] = useState<RestaurantMenu[]>([]);
  const router = useSearchParams();
  const restaurantId = router.get("restaurantId");
  const brandId = router.get("brandId");
  const [showDetails, setShowDetails] = useState(false);
  const cartItems = useStateProvider((state) => state.items);
  const groupOrderItems = useStateProvider((state) => state.groupOrderItems);
  const cartTotal = useStateProvider((state) => state.total);
  const cartItemCount = useStateProvider((state) => state.itemCount);
  const orderType = useStateProvider((state) => state.orderType);
  const groupId = useStateProvider((state) => state.groupId);
  const kotQueue = useStateProvider((state) => state.kotQueue);
  const tableName = useStateProvider((state) => state.tableName);
  const isGroupOrdering = useStateProvider((state) => state.isGroupOrdering);
  const isHostUser = useStateProvider((state) => state.isHostUser);
  const setRestaurantOffers = useStateProvider(
    (state) => state.setRestaurantOffers
  );
  const finaltotal = useStateProvider(
    (state) =>
      state.total +
      (state.kotQueue?.reduce((acc, kot) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.total;
        }
        return acc;
      }, 0) || 0)
  );
  const finalSubtotal = useStateProvider(
    (state) =>
      state.subTotal +
      (state.kotQueue?.reduce((acc, kot) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.subTotal;
        }
        return acc;
      }, 0) || 0)
  );
  const finalDiscounts = useStateProvider(
    (state) =>
      state.discount +
      (state.kotQueue?.reduce((acc, kot) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.discount;
        }
        return acc;
      }, 0) || 0)
  );
  const finalTaxes = useStateProvider(
    (state) =>
      state.taxes +
      (state.kotQueue?.reduce((acc, kot) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.taxes;
        }
        return acc;
      }, 0) || 0)
  );
  const deliveryCharges = useStateProvider((state) => state.deliveryCharges);
  const [makePayment, setMakePayment] = useState(false);
  const { userId, setPopupLogin } = useUser();
  const { requestCheckout, requestWaiter, requestCancelOrder, updatePayment } =
    useFirebase();
  const { back } = useRouter();

  useEffect(() => {
    if (restaurantId && brandId) {
      loadMenu();
    }
  }, [restaurantId, brandId]);

  const showCheckout = useMemo(() => {
    let show = false;
    if (cartItemCount == 0) {
      if ((kotQueue?.length ?? 0) > 0) {
        show = true;
      }
      kotQueue?.forEach((kot) => {
        if (kot.status != "approved") {
          show = false;
        }
      });
    }
    return show;
  }, [cartItemCount, kotQueue]);

  const loadMenu = async () => {
    if (restaurantId && brandId) {
      const resp = await getRestaurantMenu(restaurantId, brandId);
      setRestaurant(resp.restaurant);
      // setItems(resp.items);
      setRestaurantOffers(resp.restaurant.offers);
    }
  };

  const handleCheckout = async () => {
    // if (!isHostUser) {
    //   alert("Only the host can send the order to captain/waiter.");
    //   return;
    // }
    if (orderType === "dinein" && groupId >= 0 && userId) {
      if (tableName == "NA") {
        alert("Please wait until the captain/waiter assign a table for you.");
        return;
      }
      const resp = await sendOrderToMerchant(groupId, userId);
      requestCheckout(resp);
    } else {
      // Takeout / delivery order
      // Redirect to payment gateway
      setMakePayment(true);
    }
  };

  const doCancelOrder = async () => {
    // if (!isHostUser) {
    //   alert("Only the host can cancel order");
    //   return;
    // }
    const resp = confirm("Are you sure you want to cancel the order?");
    if (resp) {
      requestCancelOrder();
    }
  };

  return (
    <Suspense>
      <div className="h-dvh flex flex-col">
        <div className="flex-1 flex flex-col w-full sm:max-w-[75%] mx-auto overflow-auto">
          <div className="flex flex-row gap-3 items-center bg-black py-3 px-4">
            <IoArrowBackOutline size={22} color="#fff" onClick={() => back()} />
            <div className="flex-1">
              <h2 className="text-sm font-semibold text-white">
                {restaurant?.name}
              </h2>
              <p className="text-xs text-white">{restaurant?.location}</p>
            </div>
            <button
              className="flex flex-row items-center whitespace-nowrap bg-transparent gap-2 border-solid border-[1px] border-white rounded-full px-4 py-2"
              onClick={async () => {
                if (!userId) {
                  setPopupLogin({ popLogin: true });
                  return;
                }
                if (restaurant && userId) {
                  await followRestaurant(restaurant.id, userId);
                  loadMenu();
                }
                //setShowGroupOrder(true);
              }}
            >
              {(restaurant?.Follow?.length ?? 0) > 0 ? (
                <p className="text-xs text-white">Following</p>
              ) : (
                <p className="text-xs text-white">Follow</p>
              )}
            </button>
          </div>
          <div className="flex flex-col gap-3 p-3">
            {orderType == "dinein" && groupId > 0 && (
              <div className="w-full bg-white p-3 rounded-md border-solid border-[1px] border-[#bbb] flex flex-row items-center">
                <p className="text-sm font-normal flex-1">
                  Assigned Table: <strong>{tableName}</strong>
                </p>
                <button
                  className="text-xs font-normal underline"
                  onClick={() => doCancelOrder()}
                >
                  Cancel Order
                </button>
              </div>
            )}
            {Object.values(cartItems).length == 0 &&
              (kotQueue?.length ?? 0) == 0 && (
                <div className="flex flex-col items-center justify-center pt-10">
                  <p className="text-base font-semibold text-black">
                    Your cart is empty
                  </p>
                  <button
                    onClick={() => back()}
                    className="w-full mt-2 text-fuviiblue underline text-sm"
                  >
                    Add items to your cart
                  </button>
                </div>
              )}
            {Object.values(cartItems).length > 0 && (
              <div>
                <div className="flex flex-row items-center bg-white p-3">
                  <h4 className="text-sm font-semibold text-black underline flex-1">
                    Currently Ordering Items
                  </h4>
                  <button
                    onClick={() => back()}
                    className="text-fuviiblue underline text-sm"
                  >
                    Add more items
                  </button>
                </div>
                {isGroupOrdering ? (
                  <>
                    {userId && groupOrderItems[userId] && (
                      <div className="bg-white px-3">
                        <h3 className="text-base font-bold text-fuviiblue">
                          Items ordered by you
                        </h3>
                        <div className="mt-3">
                          {Object.values(groupOrderItems[userId].items).map(
                            (item) => (
                              <div key={item.ref}>
                                <CartItemCard
                                  key={item.ref}
                                  {...{
                                    item: item,
                                    restaurantId: restaurant?.id ?? "",
                                    restaurantName: restaurant?.name ?? "",
                                    brandId: restaurant?.brandId ?? "",
                                    location: restaurant?.location ?? "",
                                  }}
                                />
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                    {Object.keys(groupOrderItems)
                      .filter((key) => key != userId)
                      .map((key) => (
                        <div key={key} className="bg-white p-3">
                          <h3 className="text-base font-semibold text-fuviiblue">
                            Items ordered by {groupOrderItems[key].name} (
                            {groupOrderItems[key].role})
                          </h3>
                          <div className="mt-3">
                            {Object.values(groupOrderItems[key].items).map(
                              (item) => (
                                <div key={item.ref}>
                                  <CartItemCard
                                    key={item.ref}
                                    {...{
                                      item: item,
                                      viewOnly: !isHostUser,
                                      groupUserId: key,
                                      restaurantId: restaurant?.id ?? "",
                                      restaurantName: restaurant?.name ?? "",
                                      brandId: restaurant?.brandId ?? "",
                                      location: restaurant?.location ?? "",
                                    }}
                                  />
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      ))}
                    <div className="bg-white p-3 mt-3">
                      <h3 className="text-base font-semibold text-fuviiblue">
                        Consolidated Order
                      </h3>
                      <div className="mt-3">
                        {Object.values(cartItems).map((item) => (
                          <div className="bg-white" key={item.ref}>
                            <CartItemCard
                              key={item.ref}
                              {...{
                                item: item,
                                viewOnly: true,
                                restaurantId: restaurant?.id ?? "",
                                restaurantName: restaurant?.name ?? "",
                                brandId: restaurant?.brandId ?? "",
                                location: restaurant?.location ?? "",
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {Object.values(cartItems).map((item) => (
                      <div className="bg-white px-3" key={item.ref}>
                        <CartItemCard
                          key={item.ref}
                          {...{
                            item: item,
                            restaurantId: restaurant?.id ?? "",
                            restaurantName: restaurant?.name ?? "",
                            brandId: restaurant?.brandId ?? "",
                            location: restaurant?.location ?? "",
                          }}
                        />
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}
            {(kotQueue?.length ?? 0) > 0 && (
              <div className="flex flex-row items-center">
                <h4 className="text-sm font-semibold text-black underline flex-1">
                  Previously Ordered Items
                </h4>
                <button
                  onClick={() => back()}
                  className="text-fuviiblue underline text-sm"
                >
                  Add more items
                </button>
              </div>
            )}
            {[...(kotQueue ?? [])].reverse().map((kot, idx) => (
              <div
                key={kot.kotId}
                className="border-solid bg-white border-[1px] border-[#999] rounded-md p-4"
              >
                <h3 className="text-sm font-semibold text-black">
                  {getMatchingString(kotQueue.length - idx)} set of ordered
                  items
                </h3>
                <p className="text-base font-semibold">₹{kot.total}</p>
                <p className="text-xs">
                  {moment(new Date(kot.createdAt)).format("DD-MM-yyyy hh:mm a")}
                </p>
                {kot.status == "pendingcheckout" && (
                  <p className="text-sm font-semibold text-fuviired mt-2">
                    Waiting for merchant approval
                  </p>
                )}
                <div className="flex flex-col mt-3">
                  {Object.values(kot.cart).map((item) => (
                    <div
                      key={kot.kotId + item.ref}
                      className="border-solid border-b-[1px] border-b-[#ccc] py-1"
                    >
                      <p className="text-base font-normal">
                        {item.item.name} x {item.quantity}
                      </p>
                      {item.modifierText && (
                        <p className="text-xs">{item.modifierText}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className=" w-full sm:max-w-[75%] mx-auto">
          {finaltotal > 0 && (
            <div className="mx-4 bg-white border-solid border-[1px] border-black/30 rounded-md py-2 px-3">
              <div className="flex flex-row items-center">
                <div className="flex-1">
                  <p className="text-sm font-semibold flex-1">
                    Order Total{" "}
                    <button
                      className="text-fuviiblue underline text-xs inline-block ml-2"
                      onClick={() => setShowDetails((prev) => !prev)}
                    >
                      {showDetails ? "Hide Details" : "View Details"}
                    </button>
                  </p>
                </div>
                <p className="text-lg font-bold">₹{finaltotal}</p>
              </div>
              {showDetails && (
                <>
                  <div className="flex flex-row items-center">
                    <p className="text-sm font-normal flex-1">Subtotal</p>
                    <p>₹{finalSubtotal.toFixed(2)}</p>
                  </div>
                  <div className="flex flex-row items-center">
                    <p className="text-sm font-normal flex-1">Discounts</p>
                    <p>₹{finalDiscounts.toFixed(2)}</p>
                  </div>
                  <div className="flex flex-row items-center">
                    <p className="text-sm font-normal flex-1">Taxes</p>
                    <p>₹{finalTaxes.toFixed(2)}</p>
                  </div>
                  {deliveryCharges > 0 && (
                    <div className="flex flex-row items-center">
                      <p className="text-sm font-normal flex-1">
                        Delivery Charges
                      </p>
                      <p>₹{deliveryCharges.toFixed(2)}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {orderType === "dinein" && cartItemCount == 0 && (
            <div className="mx-4 my-2">
              <div className="flex flex-row gap-2">
                {/* <button
                onClick={() => {
                  requestWaiter();
                  toast.success('Your request has been sent to the waiter.');
                }}
                className="flex-1 bg-black py-3 rounded-md text-xs font-semibold text-white"
              >
                Request Waiter
              </button> */}
                {showCheckout && (
                  <button
                    onClick={() => setMakePayment(true)}
                    className="flex-[2] bg-fuviigreen py-3 rounded-md text-sm font-semibold text-white"
                  >
                    Make Payment
                  </button>
                )}
              </div>
            </div>
          )}
          {cartItemCount > 0 && cartTotal > 0 && (
            <div className="bg-white">
              <div className="px-4 py-1 flex flex-col gap-1 border-solid border-t-[1px] border-t-black/50">
                <div className="flex flex-row items-center">
                  <p className="text-xs font-normal flex-1">Subtotal</p>
                  <p className="text-xs">₹{finalSubtotal.toFixed(2)}</p>
                </div>
                {finalDiscounts > 0 && (
                  <div className="flex flex-row items-center">
                    <p className="text-xs font-normal flex-1">Discounts</p>
                    <p className="text-xs">₹{finalDiscounts.toFixed(2)}</p>
                  </div>
                )}
                <div className="flex flex-row items-center">
                  <p className="text-xs font-normal flex-1">Taxes</p>
                  <p className="text-xs">₹{finalTaxes.toFixed(2)}</p>
                </div>
                {deliveryCharges > 0 && (
                  <div className="flex flex-row items-center">
                    <p className="text-sx font-normal flex-1">
                      Delivery Charges
                    </p>
                    <p className="text-xs">₹{deliveryCharges.toFixed(2)}</p>
                  </div>
                )}
              </div>
              <button
                onClick={() => handleCheckout()}
                className="w-full flex flex-row bg-fuviigreen text-left items-center py-2 px-3"
              >
                <div className="flex flex-col flex-1">
                  <p className="text-xs font-normal text-white">
                    {cartItemCount} Item(s)
                  </p>
                  <p className="text-sm font-semibold text-white">
                    ₹{cartTotal}
                  </p>
                </div>
                {orderType === "dinein" ? (
                  <p className="text-base text-white font-semibold">
                    Send to Waiter
                  </p>
                ) : (
                  <p className="text-base text-white font-semibold">
                    Make Payment
                  </p>
                )}
              </button>
            </div>
          )}
          {/** Menu page action button */}
          <MenuPageFooter activeTab={"payment"} />
        </div>
        {/** payment window */}
        {makePayment && (
          <MakePayment
            onClose={() => setMakePayment(false)}
            onPaymentSuccess={async (
              paymentId: string,
              deliveryAddress?: string
            ) => {
              if (!restaurant || !userId) return;
              // Update payment
              updatePayment(paymentId, deliveryAddress);
              // Send order to kitchen
              if (orderType != "dinein") {
                const resp = await sendOrderToMerchant(groupId, userId);
                // Send merchant notification
                requestCheckout(resp);
              }
              // Close popup
              setMakePayment(false);
            }}
            onPaymentFailed={() => {
              setMakePayment(false);
            }}
          />
        )}
      </div>
    </Suspense>
  );
}
