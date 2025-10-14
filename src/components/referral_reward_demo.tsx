"use client";

import { useEffect, useState } from "react";
import Auth from "./auth";
import { LoyaltyData } from "@/app/(main)/dashboard/types";
import { RestaurantMenu, RestaurantMenuItem } from "@/types";
import { getRestaurantMenu } from "@/api";
import { IoCheckmark, IoClose, IoSearchSharp } from "react-icons/io5";
import ModalWindow from "@/app/(main)/dashboard/components/modal_window";
import ChooseItemsPopup from "@/app/(main)/dashboard/components/choose_items";
import { useUser } from "@/context/user_context";

export default function ReferralRewardDemoCard() {
  const [loading, setLoading] = useState(true);
  const [showSignup, setShowSignup] = useState(false);
  const [referRewards, setReferRewards] = useState<
    {
      referrer: LoyaltyData;
    }[]
  >([]);
  const [referReward, setReferReward] = useState<{
    referrer: LoyaltyData;
  }>({
    referrer: {
      discountType: "percentage",
      cashbackType: "percentage",
      targetAmount: 2500,
      loyalty: {
        spendAmount: 0,
        loyaltyPoints: 0,
      },
      rewardType: "bonus_points",
      showItems: false,
    },
  });
  const [menuItems, setMenuItems] = useState<RestaurantMenu[]>([]);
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

    setReferRewards([
      {
        referrer: {
          discountType: "percentage",
          cashbackType: "percentage",
          loyalty: {
            spendAmount: 0,
            loyaltyPoints: 0,
          },
          rewardType: null,
          showItems: false,
        },
      },
    ]);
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

        <div className="flex flex-col gap-5">
          <h1 className="text-[25px] text-black font-bold flex-1">
            Setup Restaurant Referral Program
          </h1>
          <p>
            Reward customers who spread the word! Let your customers bring you
            more sales.
            <br />
            Create slabs like:
            <br />
            Slab 1 — Generate ₹1000 in your restaurant sales via their referral
            link, they get a free Milkshake or 100 loyalty points or 5%
            cashback.
            <br />
            Slab 2 — Generate ₹3000 in your restaurant sales, they get a free
            chicken biryani or 200 loyalty points or 10% cashback.
            <br />
            More referrals = More sales for you!
          </p>
        </div>
        <div className="mt-5">
          <div className="flex flex-col border border-[#999] rounded-md p-5 max-w-[500px]">
            <p className="font-semibold text-sm">Set Slab Title</p>
            <input
              type="text"
              value={referReward.referrer.title || `Slab 1`}
              required
              onChange={(e) =>
                setReferReward((prev) => ({
                  ...prev,
                  referrer: {
                    ...prev.referrer,
                    title: e.target.value,
                  },
                }))
              }
              placeholder="Set Slab Title"
              className="border border-[#999] rounded-md p-3 w-full text-base font-bold mt-1"
            />

            <p className="font-semibold text-sm mt-5">
              Set target sales amount for the referrer
            </p>
            {/* <p className="text-xs mt-3">
                        If target sales amount set to ₹1000, then referrers will receive
                        benefits only when the total order amount through their referral
                        link reaches ₹1000.
                      </p> */}
            <p className="text-xs mt-3">
              When a referrer brings in ₹1000 in sales through their link, you
              choose the reward — loyalty points, cashback, or a free item.
              It&apos;s fully in your control!
            </p>
            <input
              type="number"
              value={referReward.referrer.targetAmount || ""}
              required
              onChange={(e) =>
                setReferReward((prev) => ({
                  ...prev,
                  referrer: {
                    ...prev.referrer,
                    targetAmount: +e.target.value,
                  },
                }))
              }
              placeholder="Set target amount"
              className="border border-[#999] rounded-md p-3 w-full text-sm mt-3"
            />

            <p className="font-semibold text-sm mt-5">
              Setup benefits for the referrer
            </p>
            <p className="text-xs mt-3">
              The selected reward will be available to the referrer only when a
              new user signs up and places an order at your restaurant.
            </p>

            <div className="flex flex-row flex-wrap gap-3 mt-3">
              <div
                onClick={() =>
                  setReferReward((prev) => ({
                    ...prev,
                    referrer: {
                      ...prev.referrer,
                      rewardType: "bonus_points",
                    },
                  }))
                }
                className="flex flex-row items-center cursor-pointer bg-white gap-3 border border-[#999] rounded-md px-4 py-3"
              >
                <input
                  type="radio"
                  className="w-[17px] h-[17px]"
                  onChange={(e) => {
                    if (e.target.checked) {
                      //setSelectedRewards([...selectedRewards, "bonus_points"]);
                      setReferReward((prev) => ({
                        ...prev,
                        referrer: {
                          ...prev.referrer,
                          rewardType: "bonus_points",
                        },
                      }));
                    }
                    // else {
                    //   setSelectedRewards(
                    //     selectedRewards.filter(
                    //       (reward) => reward != "bonus_points"
                    //     )
                    //   );
                    // }
                  }}
                  checked={referReward.referrer.rewardType == "bonus_points"}
                />
                <p className="font-normal text-sm">Loyalty Points</p>
              </div>
              {/* <div
                                  onClick={() =>
                                    setReferReward((prev) => ({
                                      ...prev,
                                      referrer: {
                                        ...prev.referrer,
                                        rewardType: "flat_discount",
                                      },
                                    }))
                                  }
                                  className="flex flex-row items-center cursor-pointer bg-white gap-3 border border-[#999] rounded-md px-4 py-3"
                                >
                                  <input
                                    type="radio"
                                    className="w-[17px] h-[17px]"
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setReferReward((prev) => ({
                                          ...prev,
                                          referrer: {
                                            ...prev.referrer,
                                            rewardType: "flat_discount",
                                          },
                                        }));
                                      }
                                      // else {
                                      //   setSelectedRewards(
                                      //     selectedRewards.filter(
                                      //       (reward) => reward != "flat_discount"
                                      //     )
                                      //   );
                                      // }
                                    }}
                                    checked={referReward.referrer.rewardType == "flat_discount"}
                                  />
                                  <p className="font-normal text-sm">Flat Cash Rewards</p>
                                </div> */}
              <div
                onClick={() =>
                  setReferReward((prev) => ({
                    ...prev,
                    referrer: {
                      ...prev.referrer,
                      rewardType: "cashback",
                    },
                  }))
                }
                className="flex flex-row items-center cursor-pointer bg-white gap-3 border border-[#999] rounded-md px-4 py-3"
              >
                <input
                  type="radio"
                  className="w-[17px] h-[17px]"
                  onChange={(e) => {
                    if (e.target.checked) {
                      setReferReward((prev) => ({
                        ...prev,
                        referrer: {
                          ...prev.referrer,
                          rewardType: "cashback",
                        },
                      }));
                    }
                    // else {
                    //   setSelectedRewards(
                    //     selectedRewards.filter((reward) => reward != "cashback")
                    //   );
                    // }
                  }}
                  checked={referReward.referrer.rewardType == "cashback"}
                />
                <p className="font-normal text-sm">Cashback</p>
              </div>
              <div
                onClick={() =>
                  setReferReward((prev) => ({
                    ...prev,
                    referrer: {
                      ...prev.referrer,
                      rewardType: "free_item",
                    },
                  }))
                }
                className="flex flex-row items-center cursor-pointer bg-white gap-3 border border-[#999] rounded-md px-4 py-3"
              >
                <input
                  type="radio"
                  className="w-[17px] h-[17px]"
                  onChange={(e) => {
                    if (e.target.checked) {
                      setReferReward((prev) => ({
                        ...prev,
                        referrer: {
                          ...prev.referrer,
                          rewardType: "free_item",
                        },
                      }));
                    }
                    // else {
                    //   setSelectedRewards(
                    //     selectedRewards.filter(
                    //       (reward) => reward != "compliment_items"
                    //     )
                    //   );
                    // }
                  }}
                  checked={referReward.referrer.rewardType == "free_item"}
                />
                <p className="font-normal text-sm">Complimentary / Free Item</p>
              </div>
            </div>

            {referReward.referrer.rewardType == "bonus_points" && (
              <div className="flex flex-col gap-3 mt-5">
                <p className="font-semibold text-sm">
                  Set Loyalty Points for Referrer
                </p>
                {/* <div>
                                  <input
                                    type="number"
                                    value={referReward.referrer.loyaltyPoints || ""}
                                    required
                                    onChange={(e) =>
                                      setReferReward((prev) => ({
                                        ...prev,
                                        referrer: {
                                          ...prev.referrer,
                                          loyaltyPoints: +e.target.value,
                                        },
                                      }))
                                    }
                                    placeholder="Set Discount Value"
                                    className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                                  />
                                </div> */}
                <div>
                  <div className="flex flex-row items-center gap-7">
                    <div>
                      <p className="font-semibold text-sm">Spend Amount</p>
                      <input
                        type="number"
                        value={referReward.referrer.loyalty.spendAmount || ""}
                        required
                        onChange={(e) =>
                          setReferReward((prev) => ({
                            ...prev,
                            referrer: {
                              ...prev.referrer,
                              loyalty: {
                                ...prev.referrer.loyalty,
                                spendAmount: +e.target.value,
                              },
                            },
                          }))
                        }
                        placeholder="Set spend amount"
                        className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                      />
                    </div>
                    <h4 className="text-[35px] font-normal">=</h4>
                    <div>
                      <p className="font-semibold text-sm">Loyalty Points</p>
                      <input
                        type="number"
                        value={referReward.referrer.loyalty.loyaltyPoints || ""}
                        required
                        onChange={(e) =>
                          setReferReward((prev) => ({
                            ...prev,
                            referrer: {
                              ...prev.referrer,
                              loyalty: {
                                ...prev.referrer.loyalty,
                                loyaltyPoints: +e.target.value,
                              },
                            },
                          }))
                        }
                        placeholder="Set loyalty points"
                        className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                      />
                    </div>
                  </div>
                  <p className="text-sm font-normal mt-3">
                    Loyalty points are awarded based on multiples of the
                    referee&apos;s spend amount. For example, if a spend of ₹10
                    earns 5 points, then a spend of ₹100 will earn 50 points.
                  </p>
                  {/* <button className="underline text-xs">
                    View Loyalty Redemption Settings
                  </button> */}
                </div>
              </div>
            )}

            {referReward.referrer.rewardType == "cashback" && (
              <div className="flex flex-col gap-3 mt-5">
                <p className="font-semibold text-sm">
                  Setup Cashback on Orders
                </p>
                <p className="text-xs text-black">
                  The referrer will receive a cashback (percentage / flat) based
                  on the referee&apos;s order value, which can be used for
                  future purchases within the same store.
                </p>
                <div>
                  <p className="font-normal text-sm">Cashback Type</p>
                  <div className="flex flex-row gap-3 mt-3">
                    <button
                      type="button"
                      onClick={() =>
                        setReferReward((prev) => ({
                          ...prev,
                          referrer: {
                            ...prev.referrer,
                            cashbackType: "percentage",
                          },
                        }))
                      }
                      className={`flex flex-row gap-3 items-center ${
                        referReward.referrer.cashbackType == "percentage"
                          ? "bg-fuviiblue text-white"
                          : "bg-white text-black"
                      } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                    >
                      {referReward.referrer.cashbackType == "percentage" && (
                        <IoCheckmark size={23} color="#fff" />
                      )}
                      <span>Percentage</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setReferReward((prev) => ({
                          ...prev,
                          referrer: {
                            ...prev.referrer,
                            cashbackType: "flat",
                          },
                        }))
                      }
                      className={`flex flex-row gap-3 items-center ${
                        referReward.referrer.cashbackType == "flat"
                          ? "bg-fuviiblue text-white"
                          : "bg-white text-black"
                      } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                    >
                      {referReward.referrer.cashbackType == "flat" && (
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
                    value={referReward.referrer.cashbackValue || ""}
                    required
                    onChange={(e) =>
                      setReferReward((prev) => ({
                        ...prev,
                        referrer: {
                          ...prev.referrer,
                          cashbackValue: +e.target.value,
                        },
                      }))
                    }
                    placeholder="Set cashback value"
                    className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                  />
                </div>
              </div>
            )}

            {referReward.referrer.rewardType == "free_item" && (
              <div className="flex flex-col gap-3 mt-5">
                <p className="font-semibold text-sm">
                  Setup Complimentary / Free Item
                </p>
                <div>
                  {/* <p className="font-normal text-xs">
                                                  Choose complimentary items for this discount / offer
                                                </p> */}
                  <button
                    type="button"
                    onClick={() =>
                      setReferReward((prev) => ({
                        ...prev,
                        referrer: {
                          ...prev.referrer,
                          showItems: true,
                        },
                      }))
                    }
                    className="border border-[#999] rounded-md p-3 w-full text-sm mt-1 flex flex-row"
                  >
                    <span className="flex-1 text-left">
                      Choose complimentary / Free menu item
                    </span>
                    <IoSearchSharp size={20} color="#000" />
                  </button>
                </div>
                {(referReward.referrer.freeItem?.length ?? 0) > 0 && (
                  <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
                    <p className="font-normal text-xs">Selected menu items</p>
                    <div className="flex flex-row flex-wrap gap-3">
                      {referReward.referrer.freeItem?.map((mi) => (
                        <button
                          className="flex flex-row border border-black items-center gap-2 px-2 py-2 rounded-md"
                          key={mi.id}
                          onClick={() =>
                            // setSelectedItems(
                            //   selectedItems.filter((i) => i.id !== item.id)
                            // )
                            setReferReward((prev) => ({
                              ...prev,
                              referrer: {
                                ...prev.referrer,
                                freeItem: referReward.referrer.freeItem?.filter(
                                  (i) => i.id != mi.id
                                ),
                              },
                            }))
                          }
                        >
                          <span className="text-xs">{mi.name}</span>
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
              className="bg-fuviiblue text-sm rounded-md text-white py-3 mt-5"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
      <ModalWindow
        showWindow={referReward.referrer.showItems ?? false}
        onCloseWindow={() => {
          setReferReward((prev) => ({
            ...prev,
            referrer: {
              ...prev.referrer,
              showItems: false,
            },
          }));
        }}
        title="Choose Menu Items for Complimentary Offer"
      >
        <ChooseItemsPopup
          {...{
            menuItems: menuItems,
            selectedMenuItems: referReward.referrer.freeItem ?? [],
            onComplete: (items: RestaurantMenuItem[]) => {
              //setSelectedItems(items);
              setReferReward((prev) => ({
                ...prev,
                referrer: {
                  ...prev.referrer,
                  freeItem: items,
                  showItems: false,
                },
              }));
            },
          }}
        />
      </ModalWindow>
      {showSignup && <Auth onClose={() => setShowSignup(false)} />}
    </div>
  );
}
