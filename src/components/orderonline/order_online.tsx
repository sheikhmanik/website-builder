"use client";
//import MetaTags from '@/components/meta_data';
import Image from "next/image";
import Link from "next/link";
import Logo from "@/assets/images/logo_white.svg";
import { FC, useEffect, useState } from "react";
import { RestaurantItem, RestaurantMenu } from "@/types";
import { getRestaurantMenu } from "@/api";
import Loading from "./loading";
import MenuItemCardEdit from "./menu_item_card_edit";
import useStateProvider from "@/store/state_provider";
import { useUser } from "@/context/user_context";
import Auth from "../auth";
import { IoClose } from "react-icons/io5";
import OrderTypeCard from "./order_type_card";
//import WebsiteHeader from "@/components/website_header";

type Props = {
  onClose: () => void;
};

const OrderOnlinePage: FC<Props> = ({ onClose }) => {
  const restaurantId = "cm2yr7k0b05lzu078hao7ngxv";
  const brandId = "cm1wdlft100a5u0j8w7dke35y";
  const [loading, setLoading] = useState(false);
  const [restaurant, setRestaurant] = useState<RestaurantItem | null>(null);
  const [items, setItems] = useState<RestaurantMenu[]>([]);
  const [filtered, setFiltered] = useState<RestaurantMenu[]>([]);
  const [showOrderTypeCard, setShowOrderTypeCard] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const cartTotal = useStateProvider((state) => state.total);
  const cartItemCount = useStateProvider((state) => state.itemCount);
  const [query, setQuery] = useState("");
  const { userId } = useUser();

  useEffect(() => {
    if (restaurantId && brandId) {
      loadMenu();
    }
  }, [restaurantId, brandId]);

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

  const loadMenu = async () => {
    setLoading(true);
    if (restaurantId && brandId) {
      const resp = await getRestaurantMenu(restaurantId, brandId);
      setRestaurant(resp.restaurant);
      setItems(resp.items);
      setFiltered(resp.items);
    }
    setLoading(false);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="relative">
      {/* <WebsiteHeader /> */}
      <div className="flex flex-col w-full">
        <div className="w-[92%] sm:w-full max-w-5xl mx-auto flex flex-col">
          {userId ? (
            <>
              <div className="flex flex-col sm:flex-row items-center bg-black rounded-md px-5 py-3.5 mb-5">
                <div className="flex flex-col flex-1">
                  <p className="text-lg font-medium text-white">
                    You are in demo mode
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row items-center bg-black rounded-md px-5 py-3.5 mb-5">
                <div className="flex flex-col flex-1">
                  <p className="text-lg font-medium text-white">
                    You are in preview mode
                  </p>
                  <p className="text-sm text-white">
                    Signup now to save your changes instantly
                  </p>
                </div>
                <div className="flex flex-row items-center mt-2">
                  <button
                    onClick={() => setShowSignup(true)}
                    className="bg-fuviiblue text-sm sm:text-lg text-white rounded-md font-medium px-5 py-2.5 cursor-pointer"
                  >
                    Free Signup
                  </button>
                  {/* <IoClose
                size={27}
                color="#fff"
                className="ml-5"
                onClick={() => onClose()}
              /> */}
                </div>
              </div>
            </>
          )}
          {restaurant && (
            <div className="flex flex-col sm:flex-row sm:items-end gap-5 sm:mb-5">
              <div className="flex-1">
                <h2 className="text-base font-medium">
                  Choose an Order Type to Order
                </h2>
                <div className="mt-3">
                  <OrderTypeCard
                    restaurant={restaurant}
                    fullButtonStyle={true}
                  />
                </div>
              </div>
              <div className="flex-1">
                {cartItemCount > 0 && cartTotal > 0 && (
                  <a
                    href={`/order/cart?restaurantId=${restaurantId}&brandId=${brandId}`}
                    className="w-full flex flex-row bg-[#329552] text-left items-center py-2 px-3 rounded-md fixed left-0 bottom-0 sm:relative sm:left-0 sm:bottom-0 z-50"
                  >
                    <div className="flex flex-col flex-1">
                      <p className="text-xs font-normal text-white">
                        {cartItemCount} Item(s)
                      </p>
                      <p className="text-sm font-semibold text-white">
                        ₹{cartTotal}
                      </p>
                    </div>
                    <p className="text-base text-white font-semibold">
                      View Cart
                    </p>
                  </a>
                )}
              </div>
            </div>
          )}
          <div className="flex flex-row items-start gap-5">
            <div className="hidden sm:block sm:flex-1 h-dvh overflow-auto sticky top-0">
              <div className="flex flex-col border-solid border-r-[2px] border-r-black/20 pr-3">
                {items.map((mi) => (
                  <button
                    className="text-left bg-transparent w-full border-solid border-b-[1px] border-b-[#ccc] capitalize text-base text-black py-3 cursor-pointer"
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
            <div className="flex-3">
              {filtered.map((item) => (
                <div
                  className="bg-white w-full p-3 rounded-md"
                  key={item.id}
                  id={item.id}
                >
                  <h2 className="text-xl font-semibold capitalize">
                    {item.name.toLowerCase()}
                  </h2>
                  {item.items.map((mi) => (
                    <MenuItemCardEdit
                      key={mi.id}
                      {...{
                        item: mi,
                        restaurantId: restaurant?.id ?? "",
                        restaurantName: restaurant?.name ?? "",
                        brandId: restaurant?.brandId ?? "",
                        location: restaurant?.location ?? "",
                        onChooseOrderType: () => {
                          //setShowOrderTypeCard(true);
                          //setOrderTypeError(true);
                          alert("Please choose an order type");
                        },
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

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

      {showSignup && <Auth onClose={() => setShowSignup(false)} />}
    </div>
  );
};

export default OrderOnlinePage;
