"use client";
import { getDeliverySettings, getOrderTypes, getRestaurantMenu } from "@/api";
import Loading from "../components/loading";
import MenuItemCard from "../components/menu_item_card";
import OrderTypeCard from "../components/order_type_card";
import useStateProvider from "../store/state_provider";
import {
  OrderTypeData,
  OrderTypeSetting,
  RestaurantItem,
  RestaurantMenu,
} from "../types";
import { FC, useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { MdOutlineRestaurantMenu } from "react-icons/md";
//import Logo from "@/assets/images/logo.png";
import Image from "next/image";
import ModalWindow from "@/app/(main)/dashboard/components/modal_window";
import UpsellItemCard from "./upsell_item_card";

type Props = {
  restaurantId: string;
  brandId: string;
  orderTypeId?: string;
};

const HomePage: FC<Props> = ({ restaurantId, brandId, orderTypeId }) => {
  //const Home: FC<Props> = () => {
  const [loading, setLoading] = useState(false);
  const [restaurant, setRestaurant] = useState<RestaurantItem | null>(null);
  const [items, setItems] = useState<RestaurantMenu[]>([]);
  const [filtered, setFiltered] = useState<RestaurantMenu[]>([]);
  const [isMenuAvailable, setMenuAvailable] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [showOrderTypeCard, setShowOrderTypeCard] = useState(false);
  const [orderTypeError, setOrderTypeError] = useState(false);
  const [query, setQuery] = useState("");
  const [showUpsell, setShowUpsell] = useState(false);
  const [upsellItems, setUpsellItems] = useState<
    (RestaurantMenu["items"][0] & {
      offerId?: string;
      discountType: string;
      discountValue: number;
      minOrderValue: number;
    })[]
  >([]);
  const cartItems = useStateProvider((state) => state.items);
  const cartTotal = useStateProvider((state) => state.total);
  const cartItemCount = useStateProvider((state) => state.itemCount);
  const [takeoutEnabled, setTakeoutEnabled] = useState(false);
  const [dineinEnabled, setDineinEnabled] = useState(false);
  const [deliveryEnabled, setDeliveryEnabled] = useState(false);
  const tableName = useStateProvider((state) => state.tableName);
  const orderType = useStateProvider((state) => state.orderType);
  const isHostUser = useStateProvider((state) => state.isHostUser);
  const kotQueue = useStateProvider((state) => state.kotQueue);
  const setOrderType = useStateProvider((state) => state.setOrderType);
  const restaurantOffers = useStateProvider((state) => state.restaurantOffers);
  const setRestaurantOffers = useStateProvider(
    (state) => state.setRestaurantOffers
  );

  // const restaurantId = "cm2yr7k0b05lzu078hao7ngxv";
  // const brandId = "cm1wdlft100a5u0j8w7dke35y";
  // const orderTypeId = "takeout";

  useEffect(() => {
    if (restaurantId && brandId) {
      loadMenu();
    }
  }, [restaurantId, brandId]);

  useEffect(() => {
    if (orderType) {
      setOrderTypeError(false);
    }
  }, [orderType]);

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

  useEffect(() => {
    if (!restaurant) return;
    if (isMenuAvailable) {
      (async () => {
        //const resp = await getDineInSettings(restaurant.id);
        // const resp: OrderTypeSetting[] = await getDeliverySettings(
        //   restaurant.id
        // );
        // if (resp && resp.length > 0) {
        //   resp.forEach((item) => {
        //     if (item.orderType.attribute == "dinein") {
        //       if (!item.isOn) {
        //         setDineinEnabled(false);
        //       } else {
        //         setDineinEnabled(true);
        //       }
        //     }
        //     if (item.orderType.attribute == "delivery") {
        //       if (!item.isOn) {
        //         setDeliveryEnabled(false);
        //       } else {
        //         setDeliveryEnabled(true);
        //       }
        //     }
        //     if (item.orderType.attribute == "takeout") {
        //       if (!item.isOn) {
        //         setTakeoutEnabled(false);
        //       } else {
        //         setTakeoutEnabled(true);
        //       }
        //     }
        //   });
        // } else {
        //   setDineinEnabled(false);
        //   setDeliveryEnabled(false);
        // }

        setDineinEnabled(false);
        setDeliveryEnabled(false);
        setTakeoutEnabled(false);
        const resp: OrderTypeData[] = await getOrderTypes(restaurant.brandId);
        resp?.forEach((t) => {
          if (t.attribute == "takeout" && t.isOn) {
            setTakeoutEnabled(true);
          }
          if (t.attribute == "delivery" && t.isOn) {
            setDeliveryEnabled(true);
          }
        });
      })();
    }
  }, [isMenuAvailable, restaurant]);

  const loadMenu = async () => {
    setLoading(true);
    if (restaurantId && brandId) {
      const resp = await getRestaurantMenu(restaurantId, brandId);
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
    if (cartTotal > 0 && restaurantOffers.length > 0) {
      restaurantOffers.forEach((off) => {
        if (off.offer.offerType == "itemBasedDiscount" && off.offer.isOn) {
          // Upsell offer found
          if (
            (off.offer.itemBasedDiscount?.[0]?.AmountBasedGroupDiscount?.[0]
              ?.minOrderValue ?? 99999999) <= cartTotal
          ) {
            // time to apply offer
            const offerItems: (RestaurantMenu["items"][0] & {
              offerId?: string;
              discountType: string;
              discountValue: number;
              minOrderValue: number;
            })[] = [];
            off.offer.itemBasedDiscount?.[0]?.baseItems?.forEach((bi) => {
              items.forEach((cat) => {
                cat.items.forEach((mi) => {
                  if (mi.id == bi.itemId) {
                    const idx = Object.values(cartItems).findIndex(
                      (ci) => ci.item.id == mi.id && !ci.offerId
                    );

                    if (idx < 0) {
                      offerItems.push({
                        ...mi,
                        offerId: off.offer.id,
                        minOrderValue:
                          off.offer.itemBasedDiscount?.[0]
                            ?.AmountBasedGroupDiscount?.[0]?.minOrderValue ?? 0,
                        discountType:
                          off.offer.itemBasedDiscount?.[0]?.discountType ??
                          "percentage",
                        discountValue:
                          off.offer.itemBasedDiscount?.[0]?.discountValue ?? 0,
                      });
                    }
                  }
                });
              });
            });

            // Is offer already applied
            const offerIdx = Object.values(cartItems).findIndex(
              (ci) => ci.offerId == off.offer.id
            );

            if (offerItems.length > 0 && offerIdx < 0) {
              setUpsellItems(offerItems);
              setShowUpsell(true);
            }
          }
        }
      });
    }
  }, [cartTotal]);

  if (loading) {
    return <Loading />;
  }

  return (
    <>
      {/* <div className="px-3.5 py-2">
        <Image src={Logo} alt="Logo" className="w-auto h-[80px]" />
      </div> */}
      <div className="w-full flex flex-col gap-3 items-center py-3 px-3.5 sm:px-0">
        {/* <div className="flex-1">
        <h2 className="text-sm font-semibold text-white">{restaurant?.name}</h2>
        <p className="text-xs text-white">{restaurant?.location}</p>
      </div> */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-5 w-full sm:w-[75%] mx-auto">
          <div className="flex-1">
            <p
              className={`text-base font-normal ${
                orderTypeError ? "text-red-500" : "text-[var(--text)]"
              }`}
            >
              Choose an ordertype below
            </p>
            <div className="bg-white w-full rounded-md mt-1">
              {restaurant && (
                <OrderTypeCard restaurant={restaurant} fullButtonStyle={true} />
              )}
            </div>
          </div>
          <input
            type="text"
            placeholder="Search Menu"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-3 py-2.5 text-sm border border-black/30 rounded-md bg-white sticky top-0 z-10"
          />
        </div>
        <div className="flex flex-row gap-5 w-full sm:w-[75%] mx-auto mt-1 sm:mt-2">
          <div className="hidden sm:block sm:flex-1 sm:max-w-[250px]">
            <div className="bg-white flex flex-col border-solid border-r-[2px] border-r-black/20 p-5 rounded-md">
              {items.map((mi) => (
                <button
                  className="text-left bg-transparent w-full border-solid border-b-[1px] border-b-[#ccc] capitalize text-base text-black py-3 cursor-pointer hover:font-bold"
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
          <div className="flex flex-col gap-3 w-full flex-1">
            {filtered.map((item) => (
              <div
                className="bg-white w-full p-5 rounded-md"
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
                        //setShowOrderTypeCard(true);
                        setOrderTypeError(true);
                        alert("Please choose an order type");
                      },
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {cartItemCount > 0 && cartTotal > 0 && (
          <a
            href={`order-online/order/cart?restaurantId=${restaurantId}&brandId=${brandId}`}
            className="w-full sm:w-[75%] flex flex-row bg-[var(--button-bg)] text-[var(--button-text)] text-left items-center py-2 px-3 fixed left-1/2 -translate-x-1/2 bottom-0"
          >
            <div className="flex flex-col flex-1">
              <p className="text-xs font-normal">{cartItemCount} Item(s)</p>
              <p className="text-sm font-semibold">₹{cartTotal}</p>
            </div>
            <p className="text-base font-semibold">View Cart</p>
          </a>
        )}

        <div
          className={`flex flex-row fixed w-fit left-1/2 -translate-x-1/2 ${
            cartItemCount > 0 ? "bottom-16" : "bottom-8"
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
                    className="bg-transparent w-full border-solid border-b-[1px] border-b-[#ccc] capitalize text-base text-black py-3 cursor-pointer"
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

        <ModalWindow
          showWindow={showUpsell}
          onCloseWindow={() => setShowUpsell(false)}
        >
          <div>
            <h1 className="text-lg font-semibold">
              Special Offer! Only for you!
            </h1>
            <p className="text-base">
              Get menu items at discounted price. Grab the offer now!
            </p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-10">
              {upsellItems.map((mi) => (
                <UpsellItemCard
                  key={mi.id}
                  {...{
                    item: mi,
                    restaurantId: restaurant?.id ?? "",
                    restaurantName: restaurant?.name ?? "",
                    brandId: restaurant?.brandId ?? "",
                    location: restaurant?.location ?? "",
                    onChooseOrderType: () => {
                      //setShowOrderTypeCard(true);
                      setOrderTypeError(true);
                      alert("Please choose an order type");
                    },
                  }}
                />
              ))}
            </div>
          </div>
        </ModalWindow>

        {/* {showOrderTypeCard && restaurant && (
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
              <div className="mt-5">
                <OrderTypeCard restaurant={restaurant} />
              </div>
            </div>
          </div>
        )} */}
      </div>
    </>
  );
};

export default HomePage;
