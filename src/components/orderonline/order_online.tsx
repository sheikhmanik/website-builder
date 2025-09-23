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
import { useUser } from "@/context/user_context";
import Auth from "../auth";
import { IoClose } from "react-icons/io5";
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
  const [showSignup, setShowSignup] = useState(false);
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
        <div className="w-[92%] sm:w-full max-w-4xl mx-auto flex flex-col">
          <div className="flex flex-row items-center bg-black rounded-md px-5 py-3.5 mb-5">
            <div className="flex flex-row items-center flex-1">
              <p className="text-lg font-medium text-white">
                You are in preview mode
              </p>
            </div>
            {userId ? (
              <button className="bg-fuviiblue text-lg text-white rounded-md font-medium px-5 py-2.5 cursor-pointer">
                Edit Menu & other settigs
              </button>
            ) : (
              <button
                onClick={() => setShowSignup(true)}
                className="bg-fuviiblue text-lg text-white rounded-md font-medium px-5 py-2.5 cursor-pointer"
              >
                Signup
              </button>
            )}
            <IoClose
              size={27}
              color="#fff"
              className="ml-5"
              onClick={() => onClose()}
            />
          </div>
          <div className="flex flex-row items-start gap-5">
            <div className="hidden sm:block sm:flex-1">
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

      {showSignup && <Auth onClose={() => setShowSignup(false)} />}
    </div>
  );
};

export default OrderOnlinePage;
