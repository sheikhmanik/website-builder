import { FC, useState } from "react";
import {
  FeedbackRewardData,
  LoyaltyData,
  RestaurantMenu,
  RestaurantMenuItem,
} from "../../types";
import { IoCheckmark, IoClose, IoSearchSharp } from "react-icons/io5";
import ChooseItemsPopup from "../../components/choose_items";
import ModalWindow from "../../components/modal_window";
import Loading from "../../components/loading";
import { updateFeedbackRewards, updateReferralProgram } from "../../api";
import { useRestaurant } from "../../context/restaurant_context";
import { toast } from "react-toastify";
import LoyaltyRedemptionSettings from "../../loyalty/redemption/redemption_settings";

type Props = {
  item: FeedbackRewardData;
  menuItems: RestaurantMenu[];
  index: number;
};

const FeedbackRewardItem: FC<Props> = ({ item, menuItems, index }) => {
  //console.log(item);
  const [loading, setLoading] = useState(false);
  const [referReward, setReferReward] = useState<FeedbackRewardData>(item);
  const [showRedemption, setShowRedemption] = useState(false);
  const { restaurant } = useRestaurant();

  const handleSubmit = async () => {
    if (!restaurant) return;

    if (!referReward.rewardType) {
      toast.error("Please choose a reward for the referrer");
      return;
    }
    if (referReward.rewardType == "bonus_points") {
      if (!referReward.loyaltyPoints) {
        toast.error("Valid loyalty points required");
        return;
      }
    }

    setLoading(true);
    const resp = await updateFeedbackRewards({
      id: referReward.id,
      offerId: referReward.offerId,
      restaurantId: restaurant?.id,
      rewardType: referReward.rewardType,
      loyaltyFor: referReward.loyaltyFor,
      discountType: referReward.discountType,
      discountValue: referReward.discountValue,
      loyaltyPoints: referReward.loyaltyPoints,
      freeItemId: referReward.freeItem?.[0]?.id,
    });

    if (resp?.id) {
      setReferReward((prev) => ({
        ...prev,
        id: resp.id,
      }));
      toast.success("Changes successfuly updated");
    } else {
      toast.error("Something went wrong. Please try again later.");
    }
    setLoading(false);
  };

  return (
    <>
      <div className="flex flex-col bg-[#eee] border border-[#999] rounded-md p-5">
        {/* <p className="font-medium text-lg">
          {item.loyaltyFor == "feedback"
            ? "Setup Rewards for Customer Feedback & Reviews"
            : "Setup Extra Rewards for Google Reviews"}
        </p> */}
        <p className="font-normal text-sm">
          {item.loyaltyFor == "feedback"
            ? "Encourage customers to share their experience by offering rewards when they provide feedback through a QR code on their bill or with a feedback link sent via SMS, WhatsApp, or email."
            : "Offer additional rewards to customers who post a Google review for your restaurant after sharing their feedback. Rewards will be granted only after the review verification process is completed."}
        </p>
        <p className="font-semibold text-sm mt-5">
          Choose a reward for the feedback
        </p>

        <div className="flex flex-row flex-wrap gap-3 mt-3">
          <div
            onClick={() =>
              setReferReward((prev) => ({
                ...prev,
                rewardType: "bonus_points",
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
                    rewardType: "bonus_points",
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
              checked={referReward.rewardType == "bonus_points"}
            />
            <p className="font-normal text-sm">Loyalty Points</p>
          </div>
          <div
            onClick={() =>
              setReferReward((prev) => ({
                ...prev,
                rewardType: "free_item",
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
                    rewardType: "free_item",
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
              checked={referReward.rewardType == "free_item"}
            />
            <p className="font-normal text-sm">Complimentary / Free Item</p>
          </div>
        </div>

        {referReward.rewardType == "bonus_points" && (
          <div className="flex flex-col gap-3 mt-5">
            <p className="font-semibold text-sm">
              Set Loyalty Points for the feedback
            </p>
            {/* <div>
                      <input
                        type="number"
                        value={referReward.loyaltyPoints || ""}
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
                  <p className="font-semibold text-sm">Loyalty Points</p>
                  <input
                    type="number"
                    value={referReward.loyaltyPoints || ""}
                    required
                    onChange={(e) =>
                      setReferReward((prev) => ({
                        ...prev,
                        loyaltyPoints: +e.target.value,
                      }))
                    }
                    placeholder="Set loyalty points"
                    className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                  />
                </div>
              </div>
              <button
                onClick={() => setShowRedemption(true)}
                className="underline text-xs"
              >
                View Loyalty Redemption Settings
              </button>
            </div>
          </div>
        )}

        {referReward.rewardType == "free_item" && (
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
                    showItems: true,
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
            {(referReward.freeItem?.length ?? 0) > 0 && (
              <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
                <p className="font-normal text-xs">Selected menu items</p>
                <div className="flex flex-row flex-wrap gap-3">
                  {referReward.freeItem?.map((mi) => (
                    <button
                      className="flex flex-row border border-black items-center gap-2 px-2 py-2 rounded-md"
                      key={mi.id}
                      onClick={() =>
                        // setSelectedItems(
                        //   selectedItems.filter((i) => i.id !== item.id)
                        // )
                        setReferReward((prev) => ({
                          ...prev,
                          freeItem: referReward.freeItem?.filter(
                            (i) => i.id != mi.id
                          ),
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
          onClick={() => handleSubmit()}
          className="bg-fuviiblue text-sm rounded-md text-white py-3 mt-5"
        >
          Save Changes
        </button>
      </div>
      <ModalWindow
        showWindow={referReward.showItems ?? false}
        onCloseWindow={() => {
          setReferReward((prev) => ({
            ...prev,
            showItems: false,
          }));
        }}
        title="Choose Menu Items for Complimentary Offer"
      >
        <ChooseItemsPopup
          {...{
            menuItems: menuItems,
            selectedMenuItems: referReward.freeItem ?? [],
            onComplete: (items: RestaurantMenuItem[]) => {
              //setSelectedItems(items);
              setReferReward((prev) => ({
                ...prev,
                freeItem: items,
                showItems: false,
              }));
            },
          }}
        />
      </ModalWindow>

      <ModalWindow
        showWindow={showRedemption}
        onCloseWindow={() => setShowRedemption(false)}
      >
        <div className="max-h-[500px] overflow-auto">
          <h1 className="text-xl text-black font-medium">
            Redemption Settings for Loyalty Points
          </h1>
          <div className="mt-2">
            <LoyaltyRedemptionSettings />
          </div>
        </div>
      </ModalWindow>
      <Loading loading={loading} />
    </>
  );
};

export default FeedbackRewardItem;
