import { Dispatch, FC, SetStateAction, useState } from "react";
import {
  RedemptionSlot,
  RestaurantMenu,
  RestaurantMenuItem,
} from "../../types";
import { useRestaurant } from "../../context/restaurant_context";
import { toast } from "react-toastify";
import { createRedemptions } from "../../api";
import { IoClose, IoSearchSharp } from "react-icons/io5";
import Switch from "../../components/switch";
import ModalWindow from "../../components/modal_window";
import ChooseItemsPopup from "../../components/choose_items";

const RedemptionItem: FC<{
  menuItems: RestaurantMenu[];
  redemptionSlot: RedemptionSlot;
  setRedemptionSlots: Dispatch<SetStateAction<RedemptionSlot[]>>;
  index: number;
}> = ({ menuItems, redemptionSlot, setRedemptionSlots, index }) => {
  const [showItems, setShowItems] = useState(false);
  const { restaurant } = useRestaurant();

  const handleSave = async () => {
    if (!redemptionSlot.redeemType) {
      toast("Flat discount or Free Item selection is required", {
        type: "error",
      });
      return;
    }

    if (redemptionSlot.redeemType == "amount") {
      if ((redemptionSlot.discountValue ?? 0) <= 0) {
        toast("Valid discount amount is required", {
          type: "error",
        });
        return;
      } else if ((redemptionSlot.capping ?? 0) <= 0) {
        toast("Valid max discount amount is required", {
          type: "error",
        });
        return;
      } else if (
        (redemptionSlot.discountValue ?? 0) > (redemptionSlot.capping ?? 0)
      ) {
        toast("Max discount must be higher than the discount value", {
          type: "error",
        });
        return;
      }
    }

    if (
      redemptionSlot.redeemType == "item" &&
      redemptionSlot.freeItem?.length == 0
    ) {
      toast("Valid menu item is required", {
        type: "error",
      });
      return;
    }

    if (!restaurant) return;
    await createRedemptions({
      id: redemptionSlot.id,
      restaurantId: restaurant?.id,
      loyaltyPoints: redemptionSlot.loyaltyPoints,
      redeemType: redemptionSlot.redeemType,
      discountValue: redemptionSlot.discountValue,
      capping: redemptionSlot.capping,
      freeItemId: redemptionSlot.freeItem?.map((e) => e.id)?.[0],
      isOn: redemptionSlot.isOn,
    });
    toast("Changes successfully updated", {
      type: "success",
    });
  };

  return (
    <div className="flex flex-col gap-5 mt-3 bg-white p-5 rounded-md border border-[#999]">
      <form
        method="post"
        action=""
        onSubmit={(e) => {
          e.preventDefault();
          handleSave();
        }}
      >
        <div className="flex flex-col gap-5">
          <div>
            {/* {showRemoveAction && (
          <button
            onClick={() => {
              setRedemptionSlots(
                redemptionSlots.filter((item, idx) => idx != index)
              );
            }}
            className="text-xs text-red-500 underline w-full text-right mb-2"
          >
            Remove
          </button>
        )} */}
            <p className="font-semibold text-sm">
              Loyalty points required for redemption
            </p>
            <p className="text-xs font-normal text-black">
              Enter the minimum loyalty points required in the customer&apos;s
              account for redemption.
            </p>
            <input
              type="number"
              value={redemptionSlot.loyaltyPoints || ""}
              onChange={(e) => {
                setRedemptionSlots((prev) =>
                  prev.map((item, idx) => {
                    if (idx == index) {
                      item.loyaltyPoints = +e.target.value;
                    }
                    return item;
                  })
                );
              }}
              placeholder="Set required loyalty points"
              className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
            />
          </div>

          <div>
            <p className="font-semibold text-sm">
              How do you want to redeem the above mentioned loyalty points?
            </p>
            <p className="text-xs font-normal text-black">
              Choose an option below for what your customer will receive in
              exchange for the loyalty points.
            </p>

            <div className="flex flex-row flex-wrap gap-3 mt-3">
              <div className="flex flex-row items-center bg-white gap-3 border border-[#999] rounded-md px-4 py-3">
                <input
                  type="radio"
                  className="w-[17px] h-[17px]"
                  checked={redemptionSlot.redeemType == "amount"}
                  onChange={(e) => {
                    if (e.target.checked) {
                      //setRedemptionType("flat");
                      setRedemptionSlots((prev) =>
                        prev.map((item, idx) => {
                          if (idx == index) {
                            item.redeemType = "amount";
                          }
                          return item;
                        })
                      );
                    }
                  }}
                />
                <p className="font-normal text-sm">Flat Discount</p>
              </div>
              <div className="flex flex-row items-center bg-white gap-3 border border-[#999] rounded-md px-4 py-3">
                <input
                  type="radio"
                  className="w-[17px] h-[17px]"
                  checked={redemptionSlot.redeemType == "item"}
                  onChange={(e) => {
                    if (e.target.checked) {
                      //setRedemptionType("flat");
                      setRedemptionSlots((prev) =>
                        prev.map((item, idx) => {
                          if (idx == index) {
                            item.redeemType = "item";
                          }
                          return item;
                        })
                      );
                    }
                  }}
                />
                <p className="font-normal text-sm">Free Item</p>
              </div>
            </div>
          </div>

          {redemptionSlot.redeemType == "amount" && (
            <>
              <div>
                <p className="font-semibold text-sm">
                  Set flat discount amount
                </p>
                <p className="text-xs font-normal text-black">
                  Set flat discount value in exchange for the loyalty points.
                </p>
                <input
                  type="number"
                  value={redemptionSlot.discountValue || ""}
                  required
                  onChange={(e) => {
                    setRedemptionSlots((prev) =>
                      prev.map((item, idx) => {
                        if (idx == index) {
                          item.discountValue = +e.target.value;
                        }
                        return item;
                      })
                    );
                  }}
                  placeholder="Set flat discount amount"
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                />
              </div>
              {/* <div>
                <p className="font-semibold text-sm">
                  Set maximum discount amount
                </p>
                <input
                  type="number"
                  value={redemptionSlot.capping || ""}
                  required
                  onChange={(e) => {
                    setRedemptionSlots((prev) =>
                      prev.map((item, idx) => {
                        if (idx == index) {
                          item.capping = +e.target.value;
                        }
                        return item;
                      })
                    );
                  }}
                  placeholder="Set max discount amount"
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                />
              </div> */}
            </>
          )}

          {redemptionSlot.redeemType == "item" && (
            <div>
              <p className="font-semibold text-sm">Choose a menu item</p>
              <p className="text-xs font-normal text-black">
                Choose a menu item in exchange for the loyalty points.
              </p>

              <div>
                <button
                  type="button"
                  onClick={() => setShowItems(true)}
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1 flex flex-row"
                >
                  <span className="flex-1 text-left">Choose a menu item</span>
                  <IoSearchSharp size={20} color="#000" />
                </button>
              </div>
              {(redemptionSlot.freeItem?.length ?? 0) > 0 && (
                <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
                  <p className="font-normal text-xs">Selected menu items</p>
                  <div className="flex flex-row flex-wrap gap-3">
                    {redemptionSlot.freeItem?.map((item) => (
                      <button
                        className="flex flex-row border border-black items-center gap-2 px-2 py-2 rounded-md"
                        key={item.id}
                        onClick={() => {
                          // setSelectedItems(
                          //   selectedItems.filter((i) => i.id !== item.id)
                          // )
                          setRedemptionSlots((prev) =>
                            prev.map((item, idx) => {
                              if (idx == index) {
                                item.freeItem = item.freeItem?.filter(
                                  (i) => i.id !== item.id
                                );
                              }
                              return item;
                            })
                          );
                        }}
                      >
                        <span className="text-xs">{item.name}</span>
                        <IoClose size={17} color="#000" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-row">
            <p className="font-semibold text-sm flex-1">Status</p>
            <div className="flex flex-row items-center gap-2">
              <p
                className={`text-xs ${
                  !redemptionSlot.isOn
                    ? "font-semibold text-black"
                    : "font-normal text-grey-400"
                }`}
              >
                Disabled
              </p>
              <Switch
                value={redemptionSlot.isOn}
                onChange={(status) =>
                  setRedemptionSlots((prev) =>
                    prev.map((item, idx) => {
                      if (idx == index) {
                        item.isOn = status;
                      }
                      return item;
                    })
                  )
                }
              />
              <p
                className={`text-xs ${
                  redemptionSlot.isOn
                    ? "font-semibold text-black"
                    : "font-normal text-grey-400"
                }`}
              >
                Enabled
              </p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full text-sm font-semibold text-white bg-fuviiblue rounded-md py-3"
          >
            Save Changes
          </button>
        </div>
      </form>

      <ModalWindow
        showWindow={showItems}
        onCloseWindow={() => {
          setShowItems(false);
        }}
        title="Choose Menu Items for Complimentary Offer"
      >
        <ChooseItemsPopup
          {...{
            menuItems: menuItems,
            selectedMenuItems: redemptionSlot.freeItem ?? [],
            onComplete: (items: RestaurantMenuItem[]) => {
              //setSelectedItems(items);
              setRedemptionSlots((prev) =>
                prev.map((item, idx) => {
                  if (idx == index) {
                    item.freeItem = items;
                  }
                  return item;
                })
              );

              setShowItems(false);
            },
          }}
        />
      </ModalWindow>
    </div>
  );
};

export default RedemptionItem;
