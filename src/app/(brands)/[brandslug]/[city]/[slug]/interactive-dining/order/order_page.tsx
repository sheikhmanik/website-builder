"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import MenuItemCard from "./menu_item_card";
import Link from "next/link";
import { MdOutlineRestaurantMenu } from "react-icons/md";
import MenuPageFooter from "./menu_page_footer";
//import OrderTypeCard from '@/components/order_type_card';
import { IoClose } from "react-icons/io5";
import { toast } from "react-toastify";
import {
  OrderTypeSetting,
  RestaurantItem,
  RestaurantMenu,
} from "../../order-online/types";
import useStateProvider from "../../order-online/store/state_provider";
import { useUser } from "../../order-online/context/user_context";
import { useFirebase } from "../../order-online/context/firebase_context";
import { useAlert } from "../../order-online/context/alert_context";
import { useDineinOrder } from "../../order-online/context/dinein_order";
import { getDeliverySettings, getRestaurantMenu } from "../../order-online/api";
import Loading from "../../order-online/components/loading";
//import { useJoinGroup } from "@/context/join_group_context";

export default function OrderPage() {
  const [loading, setLoading] = useState(false);
  const [restaurant, setRestaurant] = useState<RestaurantItem | null>(null);
  const [items, setItems] = useState<RestaurantMenu[]>([]);
  const [filtered, setFiltered] = useState<RestaurantMenu[]>([]);
  const [showCategories, setShowCategories] = useState(false);
  const [showOrderTypeCard, setShowOrderTypeCard] = useState(false);
  const [showGroupOrder, setShowGroupOrder] = useState(false);
  const [isMenuAvailable, setMenuAvailable] = useState(false);
  const [takeoutEnabled, setTakeoutEnabled] = useState(false);
  const [dineinEnabled, setDineinEnabled] = useState(false);
  const [deliveryEnabled, setDeliveryEnabled] = useState(false);
  const [query, setQuery] = useState("");
  const router = useSearchParams();
  const restaurantId = router.get("restaurantId");
  const brandId = router.get("brandId");
  const orderTypeId = router.get("orderTypeId") ?? router.get("orderType");
  const qrGroupId = router.get("groupId");
  const host = router.get("host");
  const qrTableName = router.get("tableName");
  const groupId = useStateProvider((state) => state.groupId);
  const cartTotal = useStateProvider((state) => state.total);
  const cartItemCount = useStateProvider((state) => state.itemCount);
  const tableName = useStateProvider((state) => state.tableName);
  const orderType = useStateProvider((state) => state.orderType);
  const isHostUser = useStateProvider((state) => state.isHostUser);
  const kotQueue = useStateProvider((state) => state.kotQueue);
  const setOrderType = useStateProvider((state) => state.setOrderType);
  const setRestaurantOffers = useStateProvider(
    (state) => state.setRestaurantOffers
  );
  const { userId, userName, setPopupLogin } = useUser();
  const { back, replace, push } = useRouter();
  const {
    createNewConnection,
    requestCancelOrder,
    requestCancelToMerchant,
    joinForGroupOrdering,
    joinForInteractiveOrdering,
  } = useFirebase();
  const { showAlert } = useAlert();
  //const { showJoinGroup } = useJoinGroup();
  const { setDineinOptions } = useDineinOrder();

  useEffect(() => {
    if (restaurantId && brandId) {
      loadMenu();
    }
  }, [restaurantId, brandId, userId]);

  useEffect(() => {
    //console.log(restaurantId, brandId, groupId, qrGroupId, qrTableName);
    if (restaurantId && brandId) {
      if (groupId > 0) return;

      if (qrGroupId) {
        // showJoinGroup({
        //   qrGroupId,
        //   onCancel: (message: string) => {
        //     showAlert({
        //       title: "Join Group Failed",
        //       message,
        //       buttons: [
        //         {
        //           label: "Okay",
        //           onClick: () => {
        //             showJoinGroup(null);
        //             replace("/");
        //           },
        //         },
        //       ],
        //     });
        //   },
        //   onComplete: () => {
        //     showJoinGroup(null);
        //     replace(`/order?restaurantId=${restaurantId}&brandId=${brandId}`);
        //   },
        // });
      } else if (qrTableName) {
        setDineinOptions({
          showPopup: true,
          tableName: qrTableName,
          tableId: "",
          restaurantId,
          brandId,
          onComplete: async () => {
            // Create a new dine-in order connection
            // redirect to order page with tableName
            window.localStorage.setItem("startOrder", "yes");
            replace(`/order/?restaurantId=${restaurantId}&brandId=${brandId}`);
          },
        });
      }
    }
  }, [qrGroupId, restaurantId, brandId, qrTableName, groupId]);

  const loadMenu = async () => {
    setLoading(true);
    if (restaurantId && brandId) {
      const resp = await getRestaurantMenu(
        restaurantId,
        brandId,
        userId ?? undefined
      );
      if (resp?.items?.length) {
        setMenuAvailable(true);
      }
      setRestaurant(resp.restaurant);
      setItems(resp.items);
      setFiltered(resp.items);
      setRestaurantOffers(resp.restaurant.offers);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!orderType && orderTypeId) {
      setOrderType(orderTypeId);
    }

    if (restaurant && groupId < 0 && userId && orderType) {
      const startOrder = window.localStorage.getItem("startOrder");
      if (startOrder == "yes") {
        window.localStorage.removeItem("startOrder");
        createNewConnection(
          userId,
          restaurant.id,
          restaurant.brandId,
          restaurant.name,
          restaurant.location,
          orderType
        );
      }
    }
  }, [restaurant, orderType]);

  useEffect(() => {
    if (!restaurant) return;
    if (isMenuAvailable) {
      (async () => {
        //const resp = await getDineInSettings(restaurant.id);
        const resp: OrderTypeSetting[] = await getDeliverySettings(
          restaurant.id
        );
        if (resp && resp.length > 0) {
          resp.forEach((item) => {
            if (item.orderType?.attribute == "dinein") {
              if (!item.isOn) {
                setDineinEnabled(false);
              } else {
                setDineinEnabled(true);
              }
            }
            if (item.orderType?.attribute == "delivery") {
              if (!item.isOn) {
                setDeliveryEnabled(false);
              } else {
                setDeliveryEnabled(true);
              }
            }
            if (item.orderType?.attribute == "takeout") {
              if (!item.isOn) {
                setTakeoutEnabled(false);
              } else {
                setTakeoutEnabled(true);
              }
            }
          });
        } else {
          setDineinEnabled(false);
          setDeliveryEnabled(false);
        }
      })();
    }
  }, [isMenuAvailable, restaurant]);

  useEffect(() => {
    if (query.length >= 2) {
      const searchQuery = query.toLowerCase();
      const filteredItems = items
        .map((item) => ({
          ...item,
          items: item.items.filter((mi) =>
            mi.name.toLowerCase().includes(searchQuery)
          ),
        }))
        .filter((item) => item.items.length > 0);
      setFiltered(filteredItems);
    } else {
      setFiltered(items);
    }
  }, [query]);

  const doCancelOrder = async () => {
    // if (!isHostUser) {
    //   alert("Only the host can cancel order");
    //   return;
    // }

    if ((kotQueue?.length ?? 0) > 0) {
      //alert("Since order sent to the merchant you cannot cancel this order. We ");
      showAlert({
        title: "Alert",
        message:
          "You cannot cancel this order as it is already sent to the merchant. You can request the merchant to cancel this order.",
        buttons: [
          {
            label: "Send Cancel Request",
            onClick: async () => {
              showAlert(null);
              await requestCancelToMerchant();
              toast.success("Request has been sent");
            },
          },
          {
            label: "Close",
            onClick: () => {
              showAlert(null);
            },
            style: "bg-[#ddd] text-black",
          },
        ],
      });
      return;
    }
    const resp = confirm("Are you sure you want to cancel the order?");
    if (resp) {
      requestCancelOrder();
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <>
      {/* <MetaTags /> */}
      <div className="flex flex-col h-dvh">
        <div className="flex-1 flex flex-col sm:max-w-[75%] mx-auto  overflow-auto">
          {loading ? (
            <div />
          ) : (
            <>
              {/* <div className="flex flex-row gap-3 items-center bg-black py-3 px-4">
                <IoArrowBackOutline
                  size={22}
                  color="#fff"
                  onClick={() => back()}
                />
                <div className="flex-1">
                  <h2 className="text-sm font-semibold text-white">
                    {restaurant?.name}
                  </h2>
                  <p className="text-xs text-white">{restaurant?.location}</p>
                </div>
                {orderType == "dinein" ? (
                  <button
                    className="flex flex-row items-center whitespace-nowrap bg-transparent gap-2 border-solid border-[1px] border-white rounded-full px-3 py-1.5"
                    onClick={() => {
                      if (!userId) {
                        setPopupLogin({ popLogin: true });
                        return;
                      }
                      setShowGroupOrder(true);
                    }}
                  >
                    <IoPersonOutline size={15} color="#fff" />
                    <p className="text-xs text-white">Group Order</p>
                  </button>
                ) : (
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
                )}
              </div> */}
              <div className="flex flex-col gap-3 p-3">
                {/* {orderType != 'dinein' && (
                  <div className="flex flex-row items-center border-solid border-[1px] border-black/20 rounded-md overflow-hidden">
                    {dineinEnabled && (
                      <button
                        className={`flex-1 py-3 text-xs font-semibold ${orderType == 'dinein' ? 'bg-fuviiblue text-white' : 'bg-white text-black/50'}`}
                      >
                        Dine-in
                      </button>
                    )}
                    {takeoutEnabled && (
                      <button
                        className={`flex-1 py-3 text-xs font-semibold ${orderType == 'takeout' ? 'bg-fuviiblue text-white' : 'bg-white text-black/50'}`}
                      >
                        Takeout / Pickup
                      </button>
                    )}
                    {deliveryEnabled && (
                      <button
                        className={`flex-1 py-3 text-xs font-semibold ${orderType == 'delivery' ? 'bg-fuviiblue text-white' : 'bg-white text-black/50'}`}
                        onClick={() => {
                          alert(
                            'home delivery is not available for this restaurant at this moment.'
                          );
                        }}
                      >
                        Home Delivery
                      </button>
                    )}
                  </div>
                )} */}
                {/* {restaurant && <OrderTypeCard restaurant={restaurant} fullButtonStyle={true} />} */}
                {orderType == "dinein" && groupId > 0 && (
                  <div className="w-full flex flex-row items-center">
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
                {orderType != "dinein" && groupId > 0 && (
                  <div className="w-full flex flex-row items-center">
                    <p className="text-sm font-normal flex-1">
                      {orderType.toUpperCase()}
                    </p>
                    <button
                      className="text-xs font-normal underline"
                      onClick={() => doCancelOrder()}
                    >
                      Cancel Order
                    </button>
                  </div>
                )}
                <input
                  type="text"
                  placeholder="Search Menu"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full p-3 text-sm border border-black/30 rounded-md ticky top-0 z-10 bg-white"
                />
                {filtered.map((item) => (
                  <div
                    className="bg-white p-3 rounded-md"
                    key={item.id}
                    id={item.id}
                  >
                    <h2 className="text-xl font-semibold capitalize">
                      {item.name.toLowerCase()}
                    </h2>
                    {item.items.map((mi) => (
                      <MenuItemCard
                        key={mi.id}
                        {...{
                          item: mi,
                          restaurantId: restaurant?.id ?? "",
                          restaurantName: restaurant?.name ?? "",
                          brandId: restaurant?.brandId ?? "",
                          location: restaurant?.location ?? "",
                          onChooseOrderType: () => {
                            setShowOrderTypeCard(true);
                          },
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        <div className="w-full sm:max-w-[75%] mx-auto">
          {cartItemCount > 0 && cartTotal > 0 && (
            <button
              //href={`cart?restaurantId=${restaurantId}&brandId=${brandId}`}
              onClick={() => {
                const loc = document.location.href;
                push(loc.replace("/order", "/order/cart"));
              }}
              className="w-full flex flex-row bg-fuviigreen text-left items-center py-2 px-3"
            >
              <div className="flex flex-col flex-1">
                <p className="text-xs font-normal text-white">
                  {cartItemCount} Item(s)
                </p>
                <p className="text-sm font-semibold text-white">₹{cartTotal}</p>
              </div>
              <p className="text-base text-white font-semibold">View Cart</p>
            </button>
          )}

          {/** Menu page action button */}
          <MenuPageFooter activeTab={"menu"} />
        </div>

        <div
          className={`flex flex-row fixed w-fit left-1/2 -translate-x-1/2 ${
            cartItemCount > 0 ? "bottom-36" : "bottom-20"
          }`}
        >
          <button
            onClick={() => setShowCategories((prev) => !prev)}
            className="bg-black rounded-md px-5 py-3 flex flex-row items-center gap-2"
          >
            <MdOutlineRestaurantMenu size={20} color="#fff" />
            <p className="text-sm font-semibold text-white">Menu</p>
          </button>
        </div>

        {showCategories && (
          <div
            className="fixed w-full h-full bg-black/30 left-0 top-0"
            onClick={() => setShowCategories(false)}
          >
            <div className="absolute bottom-5 w-full flex flex-row justify-center">
              <div className="w-[65%] bg-white rounded-md p-4 max-h-[450px] overflow-auto flex flex-col">
                {items.map((mi) => (
                  <button
                    className="bg-transparent w-full border-solid border-b-[1px] border-b-[#ccc] capitalize text-base text-black py-3"
                    key={mi.id}
                    onClick={() => {
                      const el = document.getElementById(mi.id);
                      if (el) {
                        el.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                  >
                    {mi.name.toLowerCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        {showOrderTypeCard && restaurant && (
          <div className="fixed w-full h-dvh left-0 bottom-0 bg-black/50">
            <div className="bg-white absolute left-0 bottom-0 w-full p-5">
              <div className="flex flex-row items-center">
                <h3 className="flex-1 text-base font-semibold">
                  Choose an Ordertype
                </h3>
                <IoClose
                  size={25}
                  color="#000"
                  onClick={() => setShowOrderTypeCard(false)}
                />
              </div>
              {/* <div className="mt-5">
                <OrderTypeCard restaurant={restaurant} />
              </div> */}
            </div>
          </div>
        )}
        {/* {showGroupOrder && (
          <GroupOrderPopup onClose={() => setShowGroupOrder(false)} />
        )} */}
      </div>
    </>
  );
}
