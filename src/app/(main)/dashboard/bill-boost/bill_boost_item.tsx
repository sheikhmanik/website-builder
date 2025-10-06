"use client";
import { createOffer } from "../api";
import ChooseItemsPopup from "../components/choose_items";
import Loading from "../components/loading";
import ModalWindow from "../components/modal_window";
import Switch from "../components/switch";
import { useRestaurant } from "../context/restaurant_context";
import {
  BillBoostSetupData,
  OfferData,
  RestaurantMenu,
  RestaurantMenuItem,
} from "../types";
import { Dispatch, FC, SetStateAction, useState } from "react";
import { IoCheckmark, IoClose, IoSearchSharp } from "react-icons/io5";
import { toast } from "react-toastify";

type Props = {
  item: BillBoostSetupData;
  menuItems: RestaurantMenu[];
  setSetupItems: Dispatch<SetStateAction<BillBoostSetupData[]>>;
  index: number;
};

const BillBoostSetupItem: FC<Props> = ({
  item,
  menuItems,
  setSetupItems,
  index,
}) => {
  const [loading, setLoading] = useState(false);
  const [showItems, setShowItems] = useState(false);
  const { restaurant } = useRestaurant();

  const handlePost = async () => {
    if (!restaurant) return;
    if (!item.offerType) {
      toast("Please choose the offer type", { type: "error" });
      return;
    }
    if (item.offerType == "item" && (item.freeItems?.length ?? 0) == 0) {
      toast("Please choose at least one compliment item", { type: "error" });
      return;
    }
    setLoading(true);
    const payload: OfferData["offer"] = {
      id: item.offerId,
      name: "Bill boost offer",
      description: "Bill boost offer",
      groupDiscount: true,
      offerType:
        item.offerType == "amount"
          ? "amountBasedDiscount"
          : "amountBasedComplimentary",
      allDays: true,
      allowMultiDiscount: false,
      isForNewCustomers: false,
      isForRepeatedCustomers: false,
      neverExpire: true,
      orderTypes: [],
      brandId: restaurant.brandId,
      restaurants: [
        {
          restaurantId: restaurant.id,
        },
      ],
      amountBasedDiscount: [
        {
          id: item.id,
          minOrderValue: item.minOrderValue,
          discountType: item.discountType ?? "percentage",
          discountValue: item.discountValue ?? 0,
          capping: item.capping ?? 0,
          groupDisocunt: true,
          groupDiscountSetup: [
            {
              guestCount: item.guestCount,
              minOrderValue: item.minOrderValue,
            },
          ],
        },
      ],
      amountBasedComplimentary: [
        {
          id: item.id,
          minOrderValue: item.minOrderValue,
          maxComplimentsQuantity: 1,
          complimentaryItems:
            item.freeItems?.map((mi: any) => ({
              itemId: mi.id,
              variants: [],
              offerType: "amountBased",
              ref: mi.id,
            })) || [],
          groupDisocunt: true,
          groupDiscountSetup: [
            {
              guestCount: item.guestCount,
              minOrderValue: item.minOrderValue,
            },
          ],
        },
      ],
      isOn: item.isOn,
    };
    await createOffer(payload);
    setLoading(false);
    toast("Changes successfully updated", { type: "success" });
  };

  return (
    <div className=" w-[47%] border-[1px] border-[#ccc] rounded-md p-5">
      <form
        method="post"
        action=""
        onSubmit={(e) => {
          e.preventDefault();
          handlePost();
        }}
      >
        <div className="flex flex-col gap-5">
          {/* <div className="flex-1">
            <p className="font-semibold text-sm">Choose No. of Guest</p>
            <select
              required
              value={item.guestCount || ""}
              onChange={(e) =>
                setSetupItems((prev) =>
                  prev.map((item, idx) => {
                    if (idx == index) {
                      item.guestCount = +e.target.value;
                    }
                    return item;
                  })
                )
              }
              className="border border-[#999] rounded-md p-3 w-full text-sm mt-2"
            >
              <option value="">Choose No. of guest</option>
              {Array.from(Array(20).keys())
                .filter((key) => key > 0)
                .map((key) => (
                  <option key={key + 1} value={key + 1}>
                    {key + 1}
                  </option>
                ))}
            </select>
          </div> */}
          <div>
            <p className="font-semibold text-sm">
              Set minimum order value for above selcted group size
            </p>
            <input
              type="number"
              required
              value={item.minOrderValue || ""}
              onChange={(e) =>
                setSetupItems((prev) =>
                  prev.map((item, idx) => {
                    if (idx == index) {
                      item.minOrderValue = +e.target.value;
                    }
                    return item;
                  })
                )
              }
              placeholder={`Min. order value}`}
              className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
            />
          </div>
          <div>
            <p className="font-semibold text-sm">Offer Type</p>
            <div className="flex flex-row gap-3 mt-3">
              <button
                type="button"
                onClick={() =>
                  setSetupItems((prev) =>
                    prev.map((item, idx) => {
                      if (idx == index) {
                        item.offerType = "amount";
                      }
                      return item;
                    })
                  )
                }
                className={`flex flex-row items-center ${
                  item.offerType == "amount"
                    ? "bg-fuviiblue text-white"
                    : "bg-white text-black"
                } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
              >
                {item.offerType == "amount" && (
                  <IoCheckmark size={23} color="#fff" />
                )}
                <span>Flat / Percentage Discount</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setSetupItems((prev) =>
                    prev.map((item, idx) => {
                      if (idx == index) {
                        item.offerType = "item";
                      }
                      return item;
                    })
                  )
                }
                className={`flex flex-row items-center ${
                  item.offerType == "item"
                    ? "bg-fuviiblue text-white"
                    : "bg-white text-black"
                } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
              >
                {item.offerType == "item" && (
                  <IoCheckmark size={23} color="#fff" />
                )}
                Complimentary Items Discount
              </button>
            </div>
          </div>
          {item.offerType == "amount" && (
            <>
              <div>
                <p className="font-semibold text-sm">Discount Value Type</p>
                <div className="flex flex-row gap-3 mt-3">
                  <button
                    type="button"
                    onClick={() =>
                      setSetupItems((prev) =>
                        prev.map((item, idx) => {
                          if (idx == index) {
                            item.discountType = "percentage";
                          }
                          return item;
                        })
                      )
                    }
                    className={`flex flex-row gap-3 items-center ${
                      item.discountType == "percentage"
                        ? "bg-fuviiblue text-white"
                        : "bg-white text-black"
                    } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                  >
                    {item.discountType == "percentage" && (
                      <IoCheckmark size={23} color="#fff" />
                    )}
                    <span>Percentage</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSetupItems((prev) =>
                        prev.map((item, idx) => {
                          if (idx == index) {
                            item.discountType = "flat";
                          }
                          return item;
                        })
                      )
                    }
                    className={`flex flex-row gap-3 items-center ${
                      item.discountType == "flat"
                        ? "bg-fuviiblue text-white"
                        : "bg-white text-black"
                    } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                  >
                    {item.discountType == "flat" && (
                      <IoCheckmark size={23} color="#fff" />
                    )}
                    <span>Flat Amount</span>
                  </button>
                </div>
              </div>
              <div>
                <p className="font-semibold text-sm">Set Discount Value</p>
                <input
                  type="number"
                  value={item.discountValue || ""}
                  required
                  onChange={(e) =>
                    setSetupItems((prev) =>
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
              <div>
                <p className="font-semibold text-sm">
                  Set cap value for this discount / offer
                </p>
                <input
                  type="number"
                  value={item.capping || ""}
                  onChange={(e) =>
                    setSetupItems((prev) =>
                      prev.map((item, idx) => {
                        if (idx == index) {
                          item.capping = +e.target.value;
                        }
                        return item;
                      })
                    )
                  }
                  placeholder="Set max. discount value"
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                />
              </div>
            </>
          )}

          {item.offerType == "item" && (
            <>
              <div>
                <p className="font-semibold text-sm">
                  Choose complimentary items for this discount / offer
                </p>
                <button
                  type="button"
                  onClick={() => setShowItems(true)}
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1 flex flex-row"
                >
                  <span className="flex-1 text-left">
                    Choose complimentary items
                  </span>
                  <IoSearchSharp size={20} color="#000" />
                </button>
              </div>
              {(item.freeItems?.length ?? 0) > 0 && (
                <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
                  <p className="font-normal text-xs">
                    Selected menu items for this complimentary offer
                  </p>
                  <div className="flex flex-row flex-wrap gap-3">
                    {item.freeItems?.map((item: any) => (
                      <button
                        type="button"
                        className="flex flex-row border border-black items-center gap-2 px-2 py-2 rounded-md"
                        key={item.id}
                        onClick={() =>
                          setSetupItems((prev) =>
                            prev.map((item, idx) => {
                              if (idx == index) {
                                item.freeItems = item.freeItems?.filter(
                                  (i: any) => i.id !== item.id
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
                <p className="font-semibold text-sm">
                  Set maximum number complimentary items for this discount /
                  offer
                </p>
                <input
                  type="number"
                  value={maxComplimentsQuantity || ""}
                  onChange={(e) => setMaxComplimentsQuantity(+e.target.value)}
                  placeholder="Set max. number of compliment items"
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                />
              </div> */}
            </>
          )}

          <div className="flex flex-row">
            <p className="font-semibold text-sm flex-1">Status</p>
            <div className="flex flex-row items-center gap-2">
              <p
                className={`text-xs ${
                  !item.isOn
                    ? "font-semibold text-black"
                    : "font-normal text-grey-400"
                }`}
              >
                Disabled
              </p>
              <Switch
                value={item.isOn}
                onChange={(status) =>
                  setSetupItems((prev) =>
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
                  item.isOn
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
            className="w-full text-sm font-semibold text-white bg-fuviiblue rounded-md py-4"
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
            selectedMenuItems: item.freeItems ?? [],
            onComplete: (items: RestaurantMenuItem[]) => {
              setSetupItems((prev) =>
                prev.map((item, idx) => {
                  if (idx == index) {
                    item.freeItems = items;
                  }
                  return item;
                })
              );
              setShowItems(false);
            },
          }}
        />
      </ModalWindow>

      <Loading loading={loading} />
    </div>
  );
};

export default BillBoostSetupItem;
