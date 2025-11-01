import { FC, useEffect, useState } from "react";
import { CartItem, RestaurantMenu } from "../..//types";
// import VegIcon from "@/assets/images/veg.png";
// import NonVegIcon from "@/assets/images/nonveg.png";
import Image from "next/image";
import { FaPlus, FaMinus } from "react-icons/fa6";
import { useUser } from "../../context/user_context";
import useStateProvider from "../../store/state_provider";
import { useFirebase } from "../..//context/firebase_context";
import { updateItem } from "../..//api";
import { useLocation } from "../..//context/location_context";
import ItemNotes from "../../components/item_notes";

type Props = {
  item: CartItem;
  restaurantId: string;
  brandId: string;
  groupUserId?: string;
  restaurantName: string;
  location: string;
  viewOnly?: boolean;
};

const CartItemCard: FC<Props> = ({
  item,
  restaurantId,
  brandId,
  restaurantName,
  location,
  viewOnly,
  groupUserId,
}) => {
  const [isItemClicked, setIsItemClicked] = useState(false);
  const { userId, userName, setPopupLogin } = useUser();
  const { latitude, longitude } = useLocation();
  const {
    createNewConnection,
    sendCartUpdateNotification,
    setToastMsg,
    reloadCart,
  } = useFirebase();
  const groupId = useStateProvider((state) => state.groupId);
  const cartItems = useStateProvider((state) => state.items);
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
  const [showNotes, setShowNotes] = useState(false);

  const addItemToCart = async (isQtyAdded: boolean) => {
    if (!userId) {
      setPopupLogin({ popLogin: true });
      return;
    }

    if (isPosOrder) {
      alert(
        "Since the order is being updated by the captain, you cannot make changes in this order"
      );
      return;
    }

    // if (groupId < 0) {
    //   setIsItemClicked(true);
    //   await createNewConnection(userId, restaurantId, brandId, restaurantName, location);
    //   return;
    // }

    // Add item to cart
    await updateItem({
      groupId,
      userId,
      userName: userName ?? "",
      role: isHostUser ? "Host" : "Guest",
      itemKey: item.ref,
      item: {
        ...item.item,
        itemTaxes:
          item.item?.taxes?.map((tx) => ({
            taxId: tx.tax.id,
            taxName: tx.tax.name,
            taxType: tx.tax.taxType,
            taxValue: tx.tax.percentage,
            taxAmount: 0,
          })) || item.item.itemTaxes,
        itemType: item.item.type,
        categoryId: item.item.category?.id || item.item.categoryId,
      },
      modifiers: item.modifiers,
      action: isQtyAdded ? "added" : "removed",
      groupOrder: isGroupOrder,
      groupUserId: groupUserId,
      offers: {
        amountBasedDiscount: amountBasedDiscount,
        amountBasedComplimentary: amountBasedComplimentary,
        complimentDiscount: itemBasedComplimentary,
        itemBasedDiscount: itemBasedDiscount,
      },
      lat: latitude ?? 0,
      lng: longitude ?? 0,
    });

    //sendCartUpdateNotification();

    if (isQtyAdded) {
      sendCartUpdateNotification(
        `${userName} added ${item.item.name}, 1 qty(s)`
      );
      setToastMsg(`You added ${item.item.name}, 1 qty(s)`);
    } else {
      sendCartUpdateNotification(
        `${userName} added ${item.item.name}, 1 qty(s)`
      );
      setToastMsg(`You removed ${item.item.name}, 1 qty(s)`);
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
        await updateItem({
          groupId,
          userId,
          userName: userName ?? "",
          role: isHostUser ? "Host" : "Guest",
          itemKey: item.ref,
          item: {
            ...item.item,
            itemTaxes: item.item.taxes.map((tx) => ({
              taxId: tx.tax.id,
              taxName: tx.tax.name,
              taxType: tx.tax.taxType,
              taxValue: tx.tax.percentage,
              taxAmount: 0,
            })),
            itemType: item.item.type,
            categoryId: item.item.category.id,
          },
          modifiers: item.modifiers,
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
          `${userName} added ${item.item.name}, 1 qty(s)`
        );

        reloadCart(groupId, userId);
      })();
    }
  }, [groupId]);

  return (
    <div className="flex flex-row gap-4 items-start border-solid border-b-[#ddd] border-b-[1px] py-2">
      <div className="flex-1 flex flex-col gap-1">
        <img
          src={
            item.item.type == "veg" ? "/images/veg.png" : "/images/nonveg.png"
          }
          alt=""
          className="w-[12px] h-[12px]"
        />
        <h3 className="text-base font-semibold capitalize">
          {item.item.name.toLowerCase()}
        </h3>
        {item.offerId ? (
          <div className="flex flex-row items-center w-full gap-3">
            <p className="text-base text-fuviigreen">₹{item.price}</p>
            <p className="bg-black text-white text-sm px-2 rounded-md py-1">
              {item.discountType == "flat" ? "₹" : ""}
              {item.discountValue}
              {item.discountType == "percentage" ? "%" : ""} Off
            </p>
          </div>
        ) : (
          <p className="text-base text-fuviigreen">₹{item.price}</p>
        )}
        {(item.addedBy?.length ?? 0) > 0 && (
          <div className="flex flex-col gap-0.5">
            {item.addedBy?.map((ab, idx) => (
              <p className="text-xs text-black/50" key={idx}>
                {ab.id == userId ? "You" : ab.name} {ab.action} {ab.quantity}{" "}
                qty(s)
              </p>
            ))}
          </div>
        )}
      </div>

      {viewOnly || item.offerId || isPosOrder ? (
        <div className="flex flex-row w-[100px] items-center border-solid border-[1px] border-fuviigreen rounded-md py-3">
          <p className="flex-1 text-center text-base font-semibold text-fuviigreen">
            {item.quantity}
          </p>
        </div>
      ) : (
        <div className="flex flex-col w-[100px]">
          <div className="flex flex-row w-[100px] items-center border-solid border-[1px] border-fuviigreen rounded-md py-2">
            <button className="flex-1">
              <FaMinus
                size={15}
                onClick={() => addItemToCart(false)}
                className="text-fuviigreen mx-auto"
              />
            </button>
            <p className="flex-[1.5] text-center text-base font-bold text-fuviigreen">
              {item.quantity}
            </p>
            <button className="flex-1">
              <FaPlus
                onClick={() => addItemToCart(true)}
                size={15}
                className="text-fuviigreen mx-auto"
              />
            </button>
          </div>
          <button
            className="text-xs text-fuviiblue text-center w-full underline mt-2"
            onClick={() => setShowNotes(true)}
          >
            Add Notes
          </button>
        </div>
      )}
      {showNotes && (
        <ItemNotes
          onClose={() => setShowNotes(false)}
          groupUserId={groupUserId}
          item={item}
        />
      )}
    </div>
  );
};

export default CartItemCard;
