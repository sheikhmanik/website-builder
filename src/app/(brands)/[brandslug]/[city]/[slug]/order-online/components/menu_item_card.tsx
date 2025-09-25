import { FC, useEffect, useState } from "react";
import { RestaurantMenu } from "../types";
// import VegIcon from "@/assets/images/veg.png";
// import NonVegIcon from "@/assets/images/nonveg.png";
import { FaPlus, FaMinus, FaS } from "react-icons/fa6";
import { useUser } from "../context/user_context";
import useStateProvider from "../store/state_provider";
import { useFirebase } from "../context/firebase_context";
import { updateItem } from "../api";
import LargeMenuItemCard from "../components/large_menu_item_card";
import { FaPlay } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import Image from "next/image";

type Props = {
  item: RestaurantMenu["items"][0];
  restaurantId: string;
  brandId: string;
  restaurantName: string;
  location: string;
  onChooseOrderType: () => void;
};

const MenuItemCard: FC<Props> = ({
  item,
  restaurantId,
  brandId,
  restaurantName,
  location,
  onChooseOrderType,
}) => {
  const [isItemClicked, setIsItemClicked] = useState(false);
  const { userId, userName, setPopupLogin } = useUser();
  // const { latitude, longitude } = useLocation();
  const {
    createNewConnection,
    sendCartUpdateNotification,
    setToastMsg,
    reloadCart,
  } = useFirebase();
  const groupId = useStateProvider((state) => state.groupId);
  const cartItems = useStateProvider((state) => state.items);
  const orderType = useStateProvider((state) => state.orderType);
  const amountBasedDiscount = useStateProvider(
    (state) => state.amountBasedDiscount
  );
  const amountBasedComplimentary = useStateProvider(
    (state) => state.amountBasedComplimentary
  );
  const itemBasedComplimentary = useStateProvider(
    (state) => state.complimentDiscount
  );
  const itemBasedDiscount = useStateProvider(
    (state) => state.itemBasedDiscount
  );
  const isGroupOrder = useStateProvider((state) => state.isGroupOrdering);
  const isPosOrder = useStateProvider((state) => state.isUpdatedFromPos);
  const isHostUser = useStateProvider((state) => state.isHostUser);
  const [showLargeItem, setShowLargeItem] = useState(false);
  const [playVideo, setPlayVideo] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const addItemToCart = async (isQtyAdded: boolean) => {
    if (!orderType) {
      // Prompt for order type
      onChooseOrderType();
      return;
    }

    if (!userId) {
      console.log(userId, userName, setPopupLogin);
      setPopupLogin({ popLogin: true });
      return;
    }

    if (groupId < 0) {
      setIsItemClicked(true);
      await createNewConnection(
        userId,
        restaurantId,
        brandId,
        restaurantName,
        location,
        orderType
      );
      return;
    }

    if (isPosOrder) {
      alert(
        "Since the order is being updated by the captain, you cannot make changes in this order"
      );
      return;
    }

    let latitude = null,
      longitude = null;
    if (orderType == "delivery") {
      const loc = window.localStorage.getItem("deliveryAddress") ?? "";
      if (loc) {
        const payload: {
          latitude: number;
          longitude: number;
        } = JSON.parse(loc);
        latitude = payload.latitude;
        longitude = payload.longitude;
      }
    }

    // Add item to cart
    await updateItem({
      groupId,
      userId,
      userName: userName ?? "",
      role: isHostUser ? "Host" : "Guest",
      itemKey: item.id,
      item: {
        ...item,
        itemTaxes: item.taxes.map((tx) => ({
          taxId: tx.tax.id,
          taxName: tx.tax.name,
          taxType: tx.tax.taxType,
          taxValue: tx.tax.percentage,
          taxAmount: 0,
        })),
        itemType: item.type,
        categoryId: item.category.id,
      },
      modifiers: {},
      action: isQtyAdded ? "added" : "removed",
      groupOrder: isGroupOrder,
      offers: {
        amountBasedDiscount: amountBasedDiscount,
        amountBasedComplimentary: amountBasedComplimentary,
        complimentDiscount: itemBasedComplimentary,
        itemBasedDiscount: itemBasedDiscount,
      },
      lat: latitude ?? 0,
      lng: longitude ?? 0,
    });

    if (isQtyAdded) {
      sendCartUpdateNotification(`${userName} added ${item.name}, 1 qty(s)`);
      setToastMsg(`You added ${item.name}, 1 qty(s)`);
    } else {
      sendCartUpdateNotification(`${userName} removed ${item.name}, 1 qty(s)`);
      setToastMsg(`You removed ${item.name}, 1 qty(s)`);
    }

    reloadCart(groupId, userId);
  };

  // useEffect(() => {
  //   if (userId && isItemClicked) {
  //     if (groupId < 0) {
  //       createNewConnection(userId, restaurantId, brandId, restaurantName, location);
  //     }
  //   }
  // }, [userId]);

  useEffect(() => {
    if (groupId > 0 && isItemClicked && userId) {
      (async () => {
        // Add item to cart
        let latitude = null,
          longitude = null;
        if (orderType == "delivery") {
          const loc = window.localStorage.getItem("deliveryAddress") ?? "";
          if (loc) {
            const payload: {
              latitude: number;
              longitude: number;
            } = JSON.parse(loc);
            latitude = payload.latitude;
            longitude = payload.longitude;
          }
        }

        await updateItem({
          groupId,
          userId,
          userName: userName ?? "",
          role: isHostUser ? "Host" : "Guest",
          itemKey: item.id,
          item: {
            ...item,
            itemTaxes: item.taxes.map((tx) => ({
              taxId: tx.tax.id,
              taxName: tx.tax.name,
              taxType: tx.tax.taxType,
              taxValue: tx.tax.percentage,
              taxAmount: 0,
            })),
            itemType: item.type,
            categoryId: item.category.id,
          },
          modifiers: {},
          action: "added",
          groupOrder: false,
          offers: {
            amountBasedDiscount: {},
            amountBasedComplimentary: {},
            complimentDiscount: {},
            itemBasedDiscount: [],
          },
          lat: latitude ?? 0,
          lng: longitude ?? 0,
        });

        sendCartUpdateNotification(`${userName} added ${item.name}, 1 qty(s)`);
      })();
    }
  }, [groupId]);

  return (
    <div className="flex flex-row gap-4 items-start border-solid border-b-[#ddd] border-b-[1px] py-4">
      <div className="flex-1 flex flex-col gap-1">
        <img
          src={item.type == "veg" ? "/images/veg.png" : "/images/nonveg.png"}
          alt=""
          className="w-[12px] h-[12px]"
        />
        <h3 className="text-base font-semibold capitalize">
          {item.name.toLowerCase()}
        </h3>
        <p className="text-base text-[#329552]">₹{item.price}</p>
        {item.description && <p className="text-xs mt-1">{item.description}</p>}
        {/* {item.videoUrl && (
          <button className="bg-black px-3 py-2 rounded-full text-xs font-normal text-white w-fit">
            Dish Video
          </button>
        )} */}
        {(item.videos?.length ?? 0) > 0 && (
          <button
            onClick={() => {
              if (item.videos) {
                setVideoUrl(item.videos[0]);
                setPlayVideo(true);
              }
            }}
            className="bg-black px-3 py-2 rounded-full text-xs font-normal text-white w-fit mt-2.5 flex flex-row gap-2 items-center"
          >
            <FaPlay className="text-xs text-white" />
            <p>Dish Video</p>
          </button>
        )}
      </div>
      {item.photoUrl ? (
        <div className="relative w-[120px]">
          <div className="relative w-[120px] h-[120px] overflow-hidden rounded-md">
            <img
              src={item.photoUrl}
              width={100}
              height={100}
              alt=""
              className="w-full h-full object-cover"
              onClick={() => setShowLargeItem(true)}
            />
          </div>
          <div className="flex flex-row items-center justify-center relative -top-5">
            {cartItems[item.id] ? (
              <>
                {isPosOrder ? (
                  <div className="flex flex-row items-center border-solid border-[1px] border-[#329552] rounded-md py-2 w-[80%] bg-white">
                    <p className="flex-[1.5] text-center text-base font-bold text-[#329552]">
                      {cartItems[item.id].quantity}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-row items-center border-solid border-[1px] border-[#329552] rounded-md py-2 w-[80%] bg-white">
                    <button className="flex-1">
                      <FaMinus
                        size={15}
                        onClick={() => addItemToCart(false)}
                        className="text-[#329552] mx-auto"
                      />
                    </button>
                    <p className="flex-[1.5] text-center text-base font-bold text-[#329552]">
                      {cartItems[item.id].quantity}
                    </p>
                    <button className="flex-1">
                      <FaPlus
                        size={15}
                        onClick={() => addItemToCart(true)}
                        className="text-[#329552] mx-auto"
                      />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <button
                onClick={() => addItemToCart(true)}
                className="bg-white text-base font-semibold text-[#329552] border-solid border-[1px] border-[#329552] rounded-md w-[80%] py-2"
              >
                Add
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="relative w-[120px] flex flex-col items-center">
          {cartItems[item.id] ? (
            <>
              {isPosOrder ? (
                <div className="flex flex-row items-center border-solid border-[1px] border-[#329552] rounded-md py-2 w-[80%] bg-white">
                  <p className="flex-[1.5] text-center text-base font-bold text-[#329552]">
                    {cartItems[item.id].quantity}
                  </p>
                </div>
              ) : (
                <div className="flex flex-row w-[80%] items-center border-solid border-[1px] border-[#329552] rounded-md py-2">
                  <button className="flex-1">
                    <FaMinus
                      size={15}
                      onClick={() => addItemToCart(false)}
                      className="text-[#329552] mx-auto"
                    />
                  </button>
                  <p className="flex-[1.5] text-center text-base font-bold text-[#329552]">
                    {cartItems[item.id].quantity}
                  </p>
                  <button className="flex-1">
                    <FaPlus
                      size={15}
                      onClick={() => addItemToCart(true)}
                      className="text-[#329552] mx-auto"
                    />
                  </button>
                </div>
              )}
            </>
          ) : (
            <button
              onClick={() => addItemToCart(true)}
              className="text-base font-semibold text-[#329552] border-solid border-[1px] border-[#329552] rounded-md px-7 py-2"
            >
              Add
            </button>
          )}
        </div>
      )}

      {showLargeItem && item.photoUrl && (
        <LargeMenuItemCard
          {...{
            item,
            restaurantId: restaurantId,
            restaurantName: restaurantName,
            brandId: brandId,
            location: location,
            onChooseOrderType: () => {
              onChooseOrderType();
            },
            onClose: () => setShowLargeItem(false),
          }}
        />
      )}

      {playVideo && videoUrl && (
        <div className="fixed w-full h-dvh left-0 top-0 bg-black/50 z-50">
          <div className="absolute bg-white w-full p-5 left-0 bottom-0">
            <div className="flex flex-row items-center">
              <h2 className="flex-1 text-base font-semibold">{item.name}</h2>
              <IoClose
                size={20}
                color="#000"
                onClick={() => setPlayVideo(false)}
              />
            </div>
            <div className="mt-3">
              <video
                playsInline
                preload="auto"
                className="w-full h-auto"
                controls
                muted
                autoPlay
              >
                <source src={videoUrl} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuItemCard;
