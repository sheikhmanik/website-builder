import { FC, useEffect, useState } from "react";
import { RestaurantMenu } from "../../types";
//import VegIcon from "@/assets/images/veg.png";
//import NonVegIcon from "@/assets/images/nonveg.png";
import Image from "next/image";
import { FaPlus, FaMinus, FaS } from "react-icons/fa6";
import { useUser } from "../../context/user_context";
import useStateProvider from "../../store/state_provider";
import { useFirebase } from "../../context/firebase_context";
import { updateItem } from "../../api";
import LargeMenuItemCard from "./large_menu_item_card";
import { FaPlay } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import { AiFillEdit } from "react-icons/ai";
import EditMenuItem from "./edit_item";
import EditableWrapper from "./editable_wrapper";

type Props = {
  item: RestaurantMenu["items"][0];
  restaurantId: string;
  brandId: string;
  restaurantName: string;
  location: string;
  onChooseOrderType: () => void;
};

const MenuItemCardEdit: FC<Props> = ({
  item,
  restaurantId,
  brandId,
  restaurantName,
  location,
  onChooseOrderType,
}) => {
  const [menuItem, setMenuItem] = useState(item);
  const [isItemClicked, setIsItemClicked] = useState(false);
  const [editItem, setEditItem] = useState(false);
  const [editWhat, setEditwhat] = useState<string | null>(null);
  const { userId, userName, setPopupLogin } = useUser();
  //const { latitude, longitude } = useLocation();
  const { createNewConnection, sendCartUpdateNotification, setToastMsg } =
    useFirebase();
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
      itemKey: menuItem.id,
      item: {
        ...item,
        itemTaxes: menuItem.taxes.map((tx) => ({
          taxId: tx.tax.id,
          taxName: tx.tax.name,
          taxType: tx.tax.taxType,
          taxValue: tx.tax.percentage,
          taxAmount: 0,
        })),
        itemType: menuItem.type,
        categoryId: menuItem.category.id,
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
      sendCartUpdateNotification(
        `${userName} added ${menuItem.name}, 1 qty(s)`
      );
      setToastMsg(`You added ${menuItem.name}, 1 qty(s)`);
    } else {
      sendCartUpdateNotification(
        `${userName} removed ${menuItem.name}, 1 qty(s)`
      );
      setToastMsg(`You removed ${menuItem.name}, 1 qty(s)`);
    }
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
          itemKey: menuItem.id,
          item: {
            ...item,
            itemTaxes: menuItem.taxes.map((tx) => ({
              taxId: tx.tax.id,
              taxName: tx.tax.name,
              taxType: tx.tax.taxType,
              taxValue: tx.tax.percentage,
              taxAmount: 0,
            })),
            itemType: menuItem.type,
            categoryId: menuItem.category.id,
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

        sendCartUpdateNotification(
          `${userName} added ${menuItem.name}, 1 qty(s)`
        );
      })();
    }
  }, [groupId]);

  return (
    <div className="flex flex-row gap-4 items-start border-solid border-b-[#ddd] border-b-[1px] py-4">
      <div className="flex-1 flex flex-col gap-1">
        <div className="flex flex-item items-center gap-2.5">
          <EditableWrapper
            onEdit={() => {
              setEditwhat("item_type");
              setEditItem(true);
            }}
          >
            <img
              src={
                menuItem.type == "veg"
                  ? "/images/veg.png"
                  : "/images/nonveg.png"
              }
              alt=""
              className="w-[12px] h-[12px]"
            />
          </EditableWrapper>
          <button
            onClick={() => {
              setEditwhat(null);
              setEditItem(true);
            }}
            className="text-xs text-fuviiblue invisible group-hover:visible border-solid border-[1px] border-fuviiblue px-2 py-1.5 rounded-md cursor-pointer"
          >
            <AiFillEdit size={16} className="text-fuviiblue inline-block" />{" "}
            Edit Item
          </button>
        </div>

        <EditableWrapper
          onEdit={() => {
            setEditwhat("item_name");
            setEditItem(true);
          }}
        >
          <h3 className="text-base font-semibold capitalize">
            {menuItem.name.toLowerCase()}
          </h3>
        </EditableWrapper>

        <EditableWrapper
          onEdit={() => {
            setEditwhat("item_price");
            setEditItem(true);
          }}
        >
          <p className="text-base text-fuviigreen">₹{menuItem.price}</p>
        </EditableWrapper>

        {menuItem.description && (
          <EditableWrapper
            onEdit={() => {
              setEditwhat("description");
              setEditItem(true);
            }}
          >
            <p className="text-xs mt-1">{menuItem.description}</p>
          </EditableWrapper>
        )}
        {/* {menuItem.videoUrl && (
          <button className="bg-black px-3 py-2 rounded-full text-xs font-normal text-white w-fit">
            Dish Video
          </button>
        )} */}
        {(menuItem.videos?.length ?? 0) > 0 && (
          <button
            onClick={() => {
              if (menuItem.videos) {
                setVideoUrl(menuItem.videos[0]);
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
      {menuItem.photoUrl ? (
        <div className="relative w-[120px]">
          <EditableWrapper
            onEdit={() => {
              setEditwhat("item_image");
              setEditItem(true);
            }}
          >
            <div className="relative w-[120px] h-[120px] overflow-hidden rounded-md">
              <Image
                src={menuItem.photoUrl}
                width={100}
                height={100}
                alt=""
                className="w-full h-full object-cover"
                onClick={() => setShowLargeItem(true)}
              />
            </div>
          </EditableWrapper>
          <div className="flex flex-row items-center justify-center relative -top-5">
            {cartItems[menuItem.id] ? (
              <>
                {isPosOrder ? (
                  <div className="flex flex-row items-center border-solid border-[1px] border-fuviigreen rounded-md py-2 w-[80%] bg-white">
                    <p className="flex-[1.5] text-center text-base font-bold text-fuviigreen">
                      {cartItems[menuItem.id].quantity}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-row items-center border-solid border-[1px] border-fuviigreen rounded-md py-2 w-[80%] bg-white">
                    <button className="flex-1">
                      <FaMinus
                        size={15}
                        onClick={() => addItemToCart(false)}
                        className="text-fuviigreen mx-auto"
                      />
                    </button>
                    <p className="flex-[1.5] text-center text-base font-bold text-fuviigreen">
                      {cartItems[menuItem.id].quantity}
                    </p>
                    <button className="flex-1">
                      <FaPlus
                        size={15}
                        onClick={() => addItemToCart(true)}
                        className="text-fuviigreen mx-auto"
                      />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <button
                onClick={() => addItemToCart(true)}
                className="bg-white text-base font-semibold text-fuviigreen border-solid border-[1px] border-fuviigreen rounded-md w-[80%] py-2"
              >
                Add
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="relative w-[120px] flex flex-col items-center">
          {cartItems[menuItem.id] ? (
            <>
              {isPosOrder ? (
                <div className="flex flex-row items-center border-solid border-[1px] border-fuviigreen rounded-md py-2 w-[80%] bg-white">
                  <p className="flex-[1.5] text-center text-base font-bold text-fuviigreen">
                    {cartItems[menuItem.id].quantity}
                  </p>
                </div>
              ) : (
                <div className="flex flex-row w-[80%] items-center border-solid border-[1px] border-fuviigreen rounded-md py-2">
                  <button className="flex-1">
                    <FaMinus
                      size={15}
                      onClick={() => addItemToCart(false)}
                      className="text-fuviigreen mx-auto"
                    />
                  </button>
                  <p className="flex-[1.5] text-center text-base font-bold text-fuviigreen">
                    {cartItems[menuItem.id].quantity}
                  </p>
                  <button className="flex-1">
                    <FaPlus
                      size={15}
                      onClick={() => addItemToCart(true)}
                      className="text-fuviigreen mx-auto"
                    />
                  </button>
                </div>
              )}
            </>
          ) : (
            <button
              onClick={() => addItemToCart(true)}
              className="text-base font-semibold text-fuviigreen border-solid border-[1px] border-fuviigreen rounded-md px-7 py-2"
            >
              Add
            </button>
          )}
        </div>
      )}

      {showLargeItem && (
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
        <div className="fixed w-full h-dvh left-0 top-0 bg-black/50 z-50 flex flex-col items-end justify-end">
          <div className=" bg-white w-full sm:max-w-3xl mx-auto p-5 max-h-[85%] flex flex-col">
            <div className="flex flex-row items-center">
              <h2 className="flex-1 text-base font-semibold">
                {menuItem.name}
              </h2>
              <IoClose
                size={20}
                color="#000"
                onClick={() => setPlayVideo(false)}
              />
            </div>
            <div className="mt-3 flex-1">
              <video
                playsInline
                preload="auto"
                className="w-full max-h-[100%]"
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

      {editItem && (
        <div className="fixed w-full h-dvh left-0 top-0 bg-black/50 z-50 flex flex-col items-center justify-center">
          <div className="bg-white w-[90%] max-w-[450px] h-[80%] overflow-auto rounded-md p-5">
            <EditMenuItem
              item={menuItem}
              restaurantId={restaurantId}
              brandId={brandId}
              editWhat={editWhat}
              onClose={(updatedItem?: RestaurantMenu["items"][0]) => {
                if (updatedItem) {
                  setMenuItem(updatedItem);
                }
                setEditwhat(null);
                setEditItem(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuItemCardEdit;
