"use client";

import { useEffect, useState } from "react";
import Auth from "./auth";
import { TierSetupData } from "@/app/(main)/dashboard/types";
import { RestaurantMenu } from "@/types";
import { getRestaurantMenu } from "@/api";
import { IoCheckmark, IoClose, IoSearchSharp } from "react-icons/io5";
import { useUser } from "@/context/user_context";

export default function LoyaltyProgramDemo() {
  const [loading, setLoading] = useState(true);
  const [showSignup, setShowSignup] = useState(false);
  const [spendAmount, setSpendAmount] = useState(1);
  const [loyaltyPoints, setLoyaltyPoints] = useState(1);
  const [minOrderValue, setMinOrderValue] = useState(100);

  const [nthVisitSlots, setNthVisitSlots] = useState<TierSetupData[]>([
    {
      name: "VIP Customer",
      rewardType: "flat_discount",
      discountValue: 10,
      minOrderValue: 1000,
      discountType: "percentage",
      cashbackType: "percentage",
    },
  ]);
  const [menuItems, setMenuItems] = useState<RestaurantMenu[]>([]);
  const [selectedReward, setSelectedReward] =
    useState<TierSetupData["rewardType"]>("flat_discount");
  const [showItems, setShowItems] = useState(false);
  const { userId } = useUser();

  useEffect(() => {
    loadMenu();
  }, []);

  const loadMenu = async () => {
    const resp = await getRestaurantMenu(
      "cm2yr7k0b05lzu078hao7ngxv",
      "cm1wdlft100a5u0j8w7dke35y"
    );
    setMenuItems(resp.items);
  };

  return (
    <div className="flex flex-col">
      <div className="flex-1 flex flex-col">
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

        <div className="flex flex-col sm:flex-row gap-8">
          <div className="flex-1 border-solid border-[1px] border-[#ccc] rounded-2xl p-5">
            <h2 className="text-lg font-medium">Spend based Loyalty</h2>
            <p className="text-sm">
              Reward points to customers based on their spends at your
              restaurant.
            </p>

            <div className="flex flex-col gap-5 mt-5">
              <div>
                <div className="flex flex-row items-center gap-7">
                  <div>
                    <p className="font-semibold text-sm">Spend Amount</p>
                    <input
                      type="number"
                      value={spendAmount || ""}
                      required
                      onChange={(e) => setSpendAmount(+e.target.value)}
                      placeholder="Set spend amount"
                      className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                    />
                  </div>
                  <h4 className="text-[35px] font-normal">=</h4>
                  <div>
                    <p className="font-semibold text-sm">Loyalty Points</p>
                    <input
                      type="number"
                      value={loyaltyPoints || ""}
                      required
                      onChange={(e) => setLoyaltyPoints(+e.target.value)}
                      placeholder="Set loyalty points"
                      className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                    />
                  </div>
                </div>
                <p className="text-sm font-normal mt-3">
                  Loyalty points are awarded based on multiples of the spend
                  amount. For example, if a spend of ₹10 earns 5 points, then a
                  spend of ₹100 will earn 50 points.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm">
                  Minimum Order Value (optional)
                </p>
                <input
                  type="number"
                  value={minOrderValue || ""}
                  onChange={(e) => setMinOrderValue(+e.target.value)}
                  placeholder="Set min. order value"
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowSignup(true)}
                className="w-full text-sm font-semibold text-white bg-fuviiblue rounded-md py-4"
              >
                Save Changes
              </button>
            </div>
          </div>
          <div className="flex-1 border-solid border-[1px] border-[#ccc] rounded-2xl p-5">
            <h2 className="text-lg font-medium">Tier-based Loyalty</h2>
            <p className="text-sm">
              Give rewards to customers on rate based tiers defined by their
              overall spends at your restaurant.
            </p>

            <div className="flex flex-col gap-5 mt-5">
              <div>
                <p className="font-semibold text-sm">Tier Name</p>
                <p className="font-normal text-xs">
                  Ex: Silver, Gold, Platinum
                </p>
                <input
                  type="text"
                  value={nthVisitSlots?.[0]?.name || ""}
                  required
                  onChange={(e) =>
                    setNthVisitSlots((prev) =>
                      prev.map((item, idx) => {
                        if (idx == 0) {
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
                    <p className="font-semibold text-sm">
                      Total Spend per Month
                    </p>
                    <input
                      type="text"
                      value={nthVisitSlots?.[0]?.minOrderValue || ""}
                      onChange={(e) =>
                        setNthVisitSlots((prev) =>
                          prev.map((item, idx) => {
                            if (idx == 0) {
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
                    <p className="font-normal text-sm">
                      Flat Discount on Orders
                    </p>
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
                    <p className="font-normal text-sm">
                      Complimentary / Free Item
                    </p>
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
                              if (idx == 0) {
                                item.discountType = "percentage";
                              }
                              return item;
                            })
                          );
                        }}
                        className={`flex flex-row gap-3 items-center ${
                          nthVisitSlots?.[0]?.discountType == "percentage"
                            ? "bg-fuviiblue text-white"
                            : "bg-white text-black"
                        } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                      >
                        {nthVisitSlots?.[0]?.discountType == "percentage" && (
                          <IoCheckmark size={23} color="#fff" />
                        )}
                        <span>Percentage</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setNthVisitSlots((prev) =>
                            prev.map((item, idx) => {
                              if (idx == 0) {
                                item.discountType = "flat";
                              }
                              return item;
                            })
                          )
                        }
                        className={`flex flex-row gap-3 items-center ${
                          nthVisitSlots?.[0]?.discountType == "flat"
                            ? "bg-fuviiblue text-white"
                            : "bg-white text-black"
                        } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                      >
                        {nthVisitSlots?.[0]?.discountType == "flat" && (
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
                      value={nthVisitSlots?.[0]?.discountValue || ""}
                      required
                      onChange={(e) =>
                        setNthVisitSlots((prev) =>
                          prev.map((item, idx) => {
                            if (idx == 0) {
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
                  <p className="font-semibold text-sm">
                    Setup Cashback on Orders
                  </p>
                  <div>
                    <p className="font-normal text-sm">Cashback Type</p>
                    <div className="flex flex-row gap-3 mt-3">
                      <button
                        type="button"
                        onClick={() =>
                          setNthVisitSlots((prev) =>
                            prev.map((item, idx) => {
                              if (idx == 0) {
                                item.cashbackType = "percentage";
                              }
                              return item;
                            })
                          )
                        }
                        className={`flex flex-row gap-3 items-center ${
                          nthVisitSlots?.[0]?.cashbackType == "percentage"
                            ? "bg-fuviiblue text-white"
                            : "bg-white text-black"
                        } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                      >
                        {nthVisitSlots?.[0]?.cashbackType == "percentage" && (
                          <IoCheckmark size={23} color="#fff" />
                        )}
                        <span>Percentage</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setNthVisitSlots((prev) =>
                            prev.map((item, idx) => {
                              if (idx == 0) {
                                item.cashbackType = "flat";
                              }
                              return item;
                            })
                          )
                        }
                        className={`flex flex-row gap-3 items-center ${
                          nthVisitSlots?.[0]?.cashbackType == "flat"
                            ? "bg-fuviiblue text-white"
                            : "bg-white text-black"
                        } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                      >
                        {nthVisitSlots?.[0]?.cashbackType == "flat" && (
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
                      value={nthVisitSlots?.[0]?.cashbackValue || ""}
                      required
                      onChange={(e) =>
                        setNthVisitSlots((prev) =>
                          prev.map((item, idx) => {
                            if (idx == 0) {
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
                  {(nthVisitSlots?.[0]?.freeItem?.length ?? 0) > 0 && (
                    <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
                      <p className="font-normal text-xs">Selected menu items</p>
                      <div className="flex flex-row flex-wrap gap-3">
                        {nthVisitSlots?.[0]?.freeItem?.map((item) => (
                          <button
                            className="flex flex-row border border-black items-center gap-2 px-2 py-2 rounded-md"
                            key={item.id}
                            onClick={() =>
                              // setSelectedItems(
                              //   selectedItems.filter((i) => i.id !== item.id)
                              // )
                              setNthVisitSlots((prev) =>
                                prev.map((item, idx) => {
                                  if (idx == 0) {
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
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowSignup(true)}
                className="w-full bg-fuviiblue text-sm rounded-md text-white py-3"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
      {showSignup && <Auth onClose={() => setShowSignup(false)} />}
    </div>
  );
}
