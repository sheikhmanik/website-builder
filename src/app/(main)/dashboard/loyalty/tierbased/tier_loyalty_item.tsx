"use client";
import { createOffer } from "../../api";
import ChooseItemsPopup from "../../components/choose_items";
import Loading from "../../components/loading";
import ModalWindow from "../../components/modal_window";
import { useRestaurant } from "../../context/restaurant_context";
import { TierSetupData, RestaurantMenu, RestaurantMenuItem } from "../../types";
import { Dispatch, FC, SetStateAction, useEffect, useState } from "react";
import { IoCheckmark, IoClose, IoSearchSharp } from "react-icons/io5";
import { toast } from "react-toastify";

type Props = {
  data: TierSetupData;
  index: number;
  setNthVisitSlots: Dispatch<SetStateAction<TierSetupData[]>>;
  menuItems: RestaurantMenu[];
};

const TierLoyaltyItem: FC<Props> = ({
  data,
  index,
  setNthVisitSlots,
  menuItems,
}) => {
  const [loading, setLoading] = useState(false);
  const [selectedReward, setSelectedReward] = useState<
    TierSetupData["rewardType"]
  >(data.rewardType ?? null);
  const [showItems, setShowItems] = useState(false);
  const { restaurant } = useRestaurant();

  useEffect(() => {
    setNthVisitSlots((prev) =>
      prev.map((item, idx) => {
        if (idx == index) {
          item.rewardType = selectedReward;
        }
        return item;
      })
    );
  }, [selectedReward]);

  const handleSubmit = async () => {
    if (!restaurant) return;

    if (data.rewardType == "free_item" && (data.freeItem?.length ?? 0) == 0) {
      toast("Please choose a menu item", { type: "error" });
      return;
    }

    setLoading(true);
    await createOffer({
      id: data.offerId,
      name: "Tier based loyalty",
      description: "Tier based loyalty",
      brandId: restaurant?.brandId,
      isOn: true,
      isForNewCustomers: false,
      isForRepeatedCustomers: true,
      orderTypes: [],
      restaurants: [
        {
          restaurantId: restaurant.id,
        },
      ],
      offerType: "tierBasedLoyalty",
      neverExpire: true,
      maxOrderLimit: 0,
      allDays: true,
      allowMultiDiscount: false,
      groupDiscount: false,
      offerWeekDays: [0, 1, 2, 3, 4, 5, 6],
      TierBasedLoyalty: [
        {
          id: data.id,
          name: data.name,
          minOrderValue: data.minOrderValue,
          rewardType: data.rewardType,
          discountType: data.discountType,
          discountValue: data.discountValue,
          cashbackType: data.cashbackType,
          cashbackValue: data.cashbackValue,
          freeItemId: data.freeItem?.[0]?.id,
        },
      ],
    });
    toast("Changes successfully updated", { type: "success" });
    setLoading(false);
  };

  return (
    <div>
      <form
        method="post"
        action=""
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <div className="flex flex-col max-w-[500px] gap-5 border border-blue-500 rounded-md p-5">
          <div>
            <p className="font-semibold text-sm">Tier Name</p>
            <p className="font-normal text-xs">Ex: Silver, Gold, Platinum</p>
            <input
              type="text"
              value={data.name || ""}
              required
              onChange={(e) =>
                setNthVisitSlots((prev) =>
                  prev.map((item, idx) => {
                    if (idx == index) {
                      item.name = e.target.value;
                    }
                    return item;
                  })
                )
              }
              placeholder="Set Tier Name"
              className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
            />
          </div>
          <div className="flex flex-col bg-[#eee] border border-[#999] rounded-md p-5">
            <p className="font-semibold text-sm">Tier Eligibility</p>
            <p className="font-normal text-xs mt-1">
              Set tier eligibility based on customer total spend
            </p>
            <div className="flex flex-row gap-5 items-center mt-3">
              <div className="flex-1">
                <p className="font-semibold text-sm">Total Spend per Month</p>
                <input
                  type="text"
                  value={data.minOrderValue || ""}
                  onChange={(e) =>
                    setNthVisitSlots((prev) =>
                      prev.map((item, idx) => {
                        if (idx == index) {
                          item.minOrderValue = +e.target.value;
                        }
                        return item;
                      })
                    )
                  }
                  placeholder="Set total spend"
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col bg-[#eee] border border-[#999] rounded-md p-5">
            <p className="font-semibold text-sm">Tier Benefits</p>
            <p className="font-normal text-xs mt-1">
              Define tier benefits for the customer
            </p>

            <div className="flex flex-row flex-wrap gap-3 mt-3">
              <div
                onClick={() => setSelectedReward("flat_discount")}
                className="flex flex-row items-center bg-white gap-3 border border-[#999] rounded-md px-4 py-3"
              >
                <input
                  type="radio"
                  className="w-[17px] h-[17px]"
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedReward("flat_discount");
                    }
                    // else {
                    //   setSelectedRewards(
                    //     selectedRewards.filter(
                    //       (reward) => reward != "flat_discount"
                    //     )
                    //   );
                    // }
                  }}
                  checked={selectedReward == "flat_discount"}
                />
                <p className="font-normal text-sm">Flat Discount on Orders</p>
              </div>
              <div
                onClick={() => setSelectedReward("cashback")}
                className="flex flex-row items-center bg-white gap-3 border border-[#999] rounded-md px-4 py-3"
              >
                <input
                  type="radio"
                  className="w-[17px] h-[17px]"
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedReward("cashback");
                    }
                    // else {
                    //   setSelectedRewards(
                    //     selectedRewards.filter((reward) => reward != "cashback")
                    //   );
                    // }
                  }}
                  checked={selectedReward == "cashback"}
                />
                <p className="font-normal text-sm">Cashback</p>
              </div>
              <div
                onClick={() => setSelectedReward("free_item")}
                className="flex flex-row items-center bg-white gap-3 border border-[#999] rounded-md px-4 py-3"
              >
                <input
                  type="radio"
                  className="w-[17px] h-[17px]"
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedReward("free_item");
                    }
                    // else {
                    //   setSelectedRewards(
                    //     selectedRewards.filter(
                    //       (reward) => reward != "compliment_items"
                    //     )
                    //   );
                    // }
                  }}
                  checked={selectedReward == "free_item"}
                />
                <p className="font-normal text-sm">Complimentary / Free Item</p>
              </div>
            </div>
          </div>

          {selectedReward == "flat_discount" && (
            <div className="flex flex-col bg-[#eee] gap-3 border border-[#999] rounded-md p-5">
              <p className="font-semibold text-sm">
                Setup Flat Discounts on Orders
              </p>
              <div>
                <p className="font-normal text-sm">Discount Value Type</p>
                <div className="flex flex-row gap-3 mt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setNthVisitSlots((prev) =>
                        prev.map((item, idx) => {
                          if (idx == index) {
                            item.discountType = "percentage";
                          }
                          return item;
                        })
                      );
                    }}
                    className={`flex flex-row gap-3 items-center ${
                      data.discountType == "percentage"
                        ? "bg-fuviiblue text-white"
                        : "bg-white text-black"
                    } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                  >
                    {data.discountType == "percentage" && (
                      <IoCheckmark size={23} color="#fff" />
                    )}
                    <span>Percentage</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setNthVisitSlots((prev) =>
                        prev.map((item, idx) => {
                          if (idx == index) {
                            item.discountType = "flat";
                          }
                          return item;
                        })
                      )
                    }
                    className={`flex flex-row gap-3 items-center ${
                      data.discountType == "flat"
                        ? "bg-fuviiblue text-white"
                        : "bg-white text-black"
                    } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                  >
                    {data.discountType == "flat" && (
                      <IoCheckmark size={23} color="#fff" />
                    )}
                    <span>Flat Amount</span>
                  </button>
                </div>
              </div>
              <div>
                <p className="font-normal text-sm">Set Discount Value</p>
                <input
                  type="number"
                  value={data.discountValue || ""}
                  required
                  onChange={(e) =>
                    setNthVisitSlots((prev) =>
                      prev.map((item, idx) => {
                        if (idx == index) {
                          item.discountValue = +e.target.value;
                        }
                        return item;
                      })
                    )
                  }
                  placeholder="Set Discount Value"
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                />
              </div>
            </div>
          )}

          {selectedReward == "cashback" && (
            <div className="flex flex-col bg-[#eee] gap-3 border border-[#999] rounded-md p-5">
              <p className="font-semibold text-sm">Setup Cashback on Orders</p>
              <div>
                <p className="font-normal text-sm">Cashback Type</p>
                <div className="flex flex-row gap-3 mt-3">
                  <button
                    type="button"
                    onClick={() =>
                      setNthVisitSlots((prev) =>
                        prev.map((item, idx) => {
                          if (idx == index) {
                            item.cashbackType = "percentage";
                          }
                          return item;
                        })
                      )
                    }
                    className={`flex flex-row gap-3 items-center ${
                      data.cashbackType == "percentage"
                        ? "bg-fuviiblue text-white"
                        : "bg-white text-black"
                    } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                  >
                    {data.cashbackType == "percentage" && (
                      <IoCheckmark size={23} color="#fff" />
                    )}
                    <span>Percentage</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setNthVisitSlots((prev) =>
                        prev.map((item, idx) => {
                          if (idx == index) {
                            item.cashbackType = "flat";
                          }
                          return item;
                        })
                      )
                    }
                    className={`flex flex-row gap-3 items-center ${
                      data.cashbackType == "flat"
                        ? "bg-fuviiblue text-white"
                        : "bg-white text-black"
                    } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                  >
                    {data.cashbackType == "flat" && (
                      <IoCheckmark size={23} color="#fff" />
                    )}
                    <span>Flat Amount</span>
                  </button>
                </div>
              </div>
              <div>
                <p className="font-normal text-sm">Set Cashback Value</p>
                <input
                  type="number"
                  value={data.cashbackValue || ""}
                  required
                  onChange={(e) =>
                    setNthVisitSlots((prev) =>
                      prev.map((item, idx) => {
                        if (idx == index) {
                          item.cashbackValue = +e.target.value;
                        }
                        return item;
                      })
                    )
                  }
                  placeholder="Set Discount Value"
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                />
              </div>
            </div>
          )}

          {selectedReward == "free_item" && (
            <div className="flex flex-col bg-[#eee] gap-3 border border-[#999] rounded-md p-5">
              <p className="font-semibold text-sm">
                Setup Complimentary / Free Item
              </p>
              <div>
                {/* <p className="font-normal text-xs">
                        Choose complimentary items for this discount / offer
                      </p> */}
                <button
                  onClick={() => setShowItems(true)}
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1 flex flex-row"
                >
                  <span className="flex-1 text-left">
                    Choose complimentary / Free menu item
                  </span>
                  <IoSearchSharp size={20} color="#000" />
                </button>
              </div>
              {(data.freeItem?.length ?? 0) > 0 && (
                <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
                  <p className="font-normal text-xs">Selected menu items</p>
                  <div className="flex flex-row flex-wrap gap-3">
                    {data.freeItem?.map((item) => (
                      <button
                        className="flex flex-row border border-black items-center gap-2 px-2 py-2 rounded-md"
                        key={item.id}
                        onClick={() =>
                          // setSelectedItems(
                          //   selectedItems.filter((i) => i.id !== item.id)
                          // )
                          setNthVisitSlots((prev) =>
                            prev.map((item, idx) => {
                              if (idx == index) {
                                item.freeItem = item.freeItem?.filter(
                                  (mi) => mi.id !== item.id
                                );
                              }
                              return item;
                            })
                          )
                        }
                      >
                        <span className="text-xs">{item.name}</span>
                        <IoClose size={17} color="#000" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {/* <div>
                      <p className="font-normal text-sm">
                        Set Maximum Complimentary Selection per Order
                      </p>
                      <input
                        type="number"
                        value={discountValue || ""}
                        required
                        onChange={(e) => setDiscountValue(+e.target.value)}
                        placeholder="Set max. complimentary quantity"
                        className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                      />
                    </div> */}
            </div>
          )}

          {selectedReward && (
            <button
              type="submit"
              className="w-full bg-fuviiblue text-sm rounded-md text-white py-3"
            >
              Save Changes
            </button>
          )}
          {/* {showRemove && (
          <button
            onClick={() => {
              // setNthVisitSlots((prev) =>
              //   prev.filter((item, idx) => idx != index)
              // );
            }}
            className="w-full text-xs text-red-500 underline"
          >
            Remove
          </button>
        )} */}
        </div>
      </form>
      <ModalWindow
        showWindow={showItems}
        onCloseWindow={() => {
          setShowItems(false);
        }}
        title="Choose a Menu Item"
      >
        <ChooseItemsPopup
          {...{
            menuItems: menuItems,
            selectedMenuItems: data.freeItem ?? [],
            onComplete: (items: RestaurantMenuItem[]) => {
              //setSelectedItems(items);
              setShowItems(false);
              setNthVisitSlots((prev) =>
                prev.map((item, idx) => {
                  if (idx == index) {
                    item.freeItem = items;
                  }
                  return item;
                })
              );
            },
          }}
        />
      </ModalWindow>
      <Loading loading={loading} />
    </div>
  );
};

export default TierLoyaltyItem;
