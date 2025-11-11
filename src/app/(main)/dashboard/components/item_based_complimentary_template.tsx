import { FC, useEffect, useRef, useState } from "react";
import {
  ComplimentType,
  DiscountSetupData,
  OfferData,
  RestaurantMenu,
  RestaurantMenuItem,
} from "../types";
import { useRestaurant } from "../context/restaurant_context";
import Loading from "./loading";
import {
  createOffer,
  getRestaurantMenu,
  getS3UploadUrl,
  uploadFileToS3,
} from "../api";
import { toast } from "react-toastify";
import ModalWindow from "./modal_window";
import ChooseItemsPopup from "./choose_items";
import DiscountSetup from "./discount_setup";
import { IoCheckmark, IoClose, IoSearchSharp } from "react-icons/io5";

type Props = {
  item: OfferData;
  index: number;
  onDuplicateOffer: (index: number) => void;
};

const ItemBasedComplimentaryTemplate: FC<Props> = ({
  item,
  index,
  onDuplicateOffer,
}) => {
  const [loading, setLoading] = useState(false);
  const [getDiscountProps, setGetDicountProps] = useState(false);
  const [showEditOffer, setShowEditOffer] = useState(false);
  const { restaurant } = useRestaurant();
  const [menuItems, setMenuItems] = useState<RestaurantMenu[]>([]);
  const [selectedItems, setSelectedItems] = useState<RestaurantMenuItem[]>([]);
  const [complimentItems, setComplimentItems] = useState<RestaurantMenuItem[]>(
    []
  );
  const [showItems, setShowItems] = useState(false);
  const [showComplimentItems, setShowComplimentItems] = useState(false);
  const [referralLoyaltyId, setReferralLoyaltyId] = useState("");
  const dataFetched = useRef(false);

  const [id, setId] = useState(item.offer.id);
  const [itemBasedComplimentaryId, setItemBasedComplimentaryId] = useState("");
  const [name, setName] = useState("");
  const [description, setDesciption] = useState("");
  const [complimentType, setComplimentType] = useState<ComplimentType | null>(
    null
  );
  const [applyOnQty, setApplyOnQty] = useState(0);
  const [complimentQty, setComplimentQty] = useState(0);
  const [maxComplimentsQuantity, setMaxComplimentsQuantity] = useState(0);
  const [setupInitValues, setSetupInitValues] = useState<DiscountSetupData>({
    noOrderLimit: true,
    maxOrderLimit: 0,
    resetMaxOrders: false,
    enableForAllTypes: true,
    enableForAllDays: true,
    enableHappyHours: false,
    enableNeverExpire: true,
    allowMultiDiscount: false,
    discountStatus: false,
    isForNewCustomers: false,
    isForRepeatedCustomers: true,
    isForInactiveCustomers: false,
    inactiveFor: 0,
    selectedOrderTypes: [],
    selectedWeekDays: [],
    allowReferral: false,
    referralType: "default",
  });

  useEffect(() => {
    if (!restaurant || dataFetched.current) return;
    dataFetched.current = true;

    (async () => {
      setLoading(true);
      const resp = await getRestaurantMenu(restaurant.brandId, restaurant.id);
      setMenuItems(resp.items);
      setLoading(false);
    })();
  }, [restaurant]);

  useEffect(() => {
    if (item) {
      setId(item.offer.id || "");
      setName(item.offer.name);
      setDesciption(item.offer.description ?? "");

      setSetupInitValues({
        noOrderLimit: !item.offer.maxOrderLimit,
        maxOrderLimit: item.offer.maxOrderLimit,
        resetMaxOrders: false,
        enableForAllTypes: true,
        enableForAllDays: item.offer.allDays,
        enableHappyHours: false,
        enableNeverExpire: item.offer.neverExpire,
        allowMultiDiscount: item.offer.allowMultiDiscount,
        discountStatus: item.offer.isOn,
        isForNewCustomers: item.offer.isForNewCustomers,
        isForRepeatedCustomers: item.offer.isForRepeatedCustomers,
        isForInactiveCustomers: item.offer.isForInactiveCustomers ?? false,
        inactiveFor: item.offer.inactiveFor ?? 0,
        selectedOrderTypes: [],
        selectedWeekDays: [],
        allowReferral: item.offer.allowReferral ?? false,
        referralType: item.offer.referralRewardType ?? "custom",
        ReferralLoyalty: {
          rewardType: item.offer.ReferralLoyalty?.[0]?.rewardType || null,
          loyalty: {
            spendAmount: item.offer.ReferralLoyalty?.[0]?.spendAmount ?? 0,
            loyaltyPoints: item.offer.ReferralLoyalty?.[0]?.loyaltyPoints ?? 0,
          },
          discountType:
            item.offer.ReferralLoyalty?.[0]?.discountType ?? "percentage",
          discountValue: item.offer.ReferralLoyalty?.[0]?.discountValue ?? 0,
          cashbackType:
            item.offer.ReferralLoyalty?.[0]?.cashbackType ?? "percentage",
          cashbackValue: item.offer.ReferralLoyalty?.[0]?.cashbackValue ?? 0,
          freeItem: item.offer.ReferralLoyalty?.[0]?.item
            ? [item.offer.ReferralLoyalty?.[0]?.item]
            : [],
        },
      });

      if (item.offer.offerType == "itemBasedComplimentary") {
        setItemBasedComplimentaryId(
          item.offer.itemBasedComplimentary?.[0]?.id || ""
        );
        setComplimentType(
          item.offer.itemBasedComplimentary?.[0]?.complimentType || null
        );
        setApplyOnQty(item.offer.itemBasedComplimentary?.[0]?.applyOnQty || 0);
        setComplimentQty(
          item.offer.itemBasedComplimentary?.[0]?.complimentQty || 0
        );
        setMaxComplimentsQuantity(
          item.offer.itemBasedComplimentary?.[0]?.maxComplimentsQuantity || 0
        );

        const tmpSelectedItems: RestaurantMenuItem[] = [];
        const menuMap: Record<string, RestaurantMenuItem> = {};
        menuItems.forEach((cat) => {
          cat.items.forEach((mi) => {
            menuMap[mi.id] = mi;
          });
        });

        item.offer.itemBasedComplimentary?.[0]?.baseItems?.forEach((oi) => {
          tmpSelectedItems.push(menuMap[oi.itemId]);
        });
        setSelectedItems(tmpSelectedItems);

        const tmpComplimentItems: RestaurantMenuItem[] = [];
        item.offer.itemBasedComplimentary?.[0]?.complimentaryItems?.forEach(
          (oi) => {
            tmpComplimentItems.push(menuMap[oi.itemId]);
          }
        );
        setComplimentItems(tmpComplimentItems);
      }

      if (item.offer.ReferralLoyalty) {
        setReferralLoyaltyId(item.offer.ReferralLoyalty?.[0]?.id || "");
      }
    }
  }, [item]);

  const handleDiscountProps = async (payload: DiscountSetupData) => {
    //console.log(payload);
    setGetDicountProps(false);
    setSetupInitValues(payload);
    setShowEditOffer(false);
  };

  // Save / update offer
  const applyOffer = async () => {
    //console.log(payload);
    setGetDicountProps(false);

    if (!restaurant) return;
    if (selectedItems.length == 0) {
      toast("Please choose at least one item", { type: "error" });
      return;
    }

    const cfmResp = confirm("Do you want to apply this offer?");
    if (!cfmResp) return;

    const payload = setupInitValues;

    // Upload photos
    const offerPhotos: string[] = [];
    if ((payload.photos?.length ?? 0) > 0) {
      const ext = ".jpg";
      for (let i = 0; i < (payload.photos?.length ?? 0); i++) {
        const uploadUrl = await getS3UploadUrl(ext ? ext : ".jpg");
        if (uploadUrl.url) {
          const imageUrl = await uploadFileToS3(
            uploadUrl.url,
            `${uploadUrl.fileName}${ext}`,
            payload.photos?.[i] ?? null
          );
          if (imageUrl) {
            offerPhotos.push(imageUrl);
          }
        }
      }
    }

    // Upload videos
    const offerVideos: string[] = [];
    if ((payload.videos?.length ?? 0) > 0) {
      const ext = ".mp4";
      for (let i = 0; i < (payload.videos?.length ?? 0); i++) {
        const uploadUrl = await getS3UploadUrl(ext ? ext : ".mp4");
        if (uploadUrl.url) {
          const imageUrl = await uploadFileToS3(
            uploadUrl.url,
            `${uploadUrl.fileName}${ext}`,
            payload.videos?.[i] ?? null
          );
          if (imageUrl) {
            offerVideos.push(imageUrl);
          }
        }
      }
    }

    // Youtybe or instagram videos
    if ((payload.embeds?.length ?? 0) > 0) {
      payload.embeds?.forEach((video) => {
        offerVideos.push(video.replace("watch?v=", "embed/"));
      });
    }

    const postPayload: OfferData["offer"] = {
      id: id ? (id as string) : undefined,
      name,
      description,
      brandId: restaurant?.brandId,
      isOn: payload.discountStatus,
      isForNewCustomers: payload.isForNewCustomers,
      isForRepeatedCustomers: payload.isForRepeatedCustomers,
      orderTypes: payload.selectedOrderTypes,
      restaurants: [
        {
          restaurantId: restaurant.id,
        },
      ],
      photos: offerPhotos,
      videos: offerVideos,
      allowReferral: payload.allowReferral,
      referralRewardType: payload.referralType,
      offerType: "itemBasedComplimentary",
      neverExpire: payload.enableNeverExpire,
      maxOrderLimit: payload.maxOrderLimit,
      allDays: payload.enableForAllDays,
      allowMultiDiscount: payload.allowMultiDiscount,
      groupDiscount: false,
      offerWeekDays: payload.selectedWeekDays.map((e) => {
        if (e == "Sunday") {
          return 0;
        } else if (e == "Monday") {
          return 1;
        } else if (e == "Tuesday") {
          return 2;
        } else if (e == "Wednesday") {
          return 3;
        } else if (e == "Thursday") {
          return 4;
        } else if (e == "Friday") {
          return 5;
        } else {
          return 6;
        }
      }),
      itemBasedComplimentary: [
        {
          id: itemBasedComplimentaryId,
          complimentType: complimentType!,
          maxComplimentsQuantity,
          applyOnQty,
          complimentQty,
          baseItems: selectedItems.map((mi) => ({
            itemId: mi.id,
            variants: [],
            offerType: "complimentary",
            ref: mi.id,
          })),
          complimentaryItems: complimentItems.map((mi) => ({
            itemId: mi.id,
            variants: [],
            offerType: "itemBased",
            ref: mi.id,
          })),
        },
      ],
      ReferralLoyalty: [
        {
          id: referralLoyaltyId ? (referralLoyaltyId as string) : undefined,
          loyaltyFor: "referrer",
          rewardType: payload.ReferralLoyalty?.rewardType,
          loyaltyPoints: payload.ReferralLoyalty?.loyalty.loyaltyPoints ?? 0,
          spendAmount: payload.ReferralLoyalty?.loyalty.spendAmount ?? 0,
          discountType: payload.ReferralLoyalty?.discountType,
          discountValue: payload.ReferralLoyalty?.discountValue ?? 0,
          cashbackType: payload.ReferralLoyalty?.cashbackType,
          cashbackValue: payload.ReferralLoyalty?.cashbackValue ?? 0,
          freeItemId: payload.ReferralLoyalty?.freeItem?.[0]?.id,
        },
      ],
    };

    setLoading(true);
    const resp = await createOffer(postPayload);
    if (resp["message"] == "failed") {
      toast("Request failed. Please try again.", { type: "error" });
    } else {
      toast("Changes successfully updated", { type: "success" });
    }
    setLoading(false);
  };

  return (
    <div className="p-5 border-solid border-[1px] border-[#ccc] rounded-md">
      {id && (
        <p className="bg-fuviigreen text-xs text-white w-fit px-2 py-1.5 rounded-md">
          Offer Applied
        </p>
      )}
      <h3 className="text-lg font-medium">{name}</h3>
      <p className="text-sm font-normal mt-2">
        Menu Item(s):{" "}
        <strong>
          {selectedItems.length == 0 && "No items selected"}
          {selectedItems?.map((mi) => mi.name).join(", ")}
        </strong>
      </p>
      <p className="text-xs font-normal mt-1.5">
        Menu item quantity required:{" "}
        <strong>{item.offer.itemBasedComplimentary?.[0]?.applyOnQty}</strong>
      </p>
      <p className="text-xs font-normal mt-1.5">
        Compliment item quantity:{" "}
        <strong>{item.offer.itemBasedComplimentary?.[0]?.complimentQty}</strong>
      </p>
      {setupInitValues.isForInactiveCustomers && (
        <p className="text-sm mt-1">
          Inactive For: {setupInitValues.inactiveFor} Days
        </p>
      )}
      <button
        onClick={() => applyOffer()}
        className="bg-fuviiblue text-sm font-medium text-white rounded-md py-2 w-full mt-3"
      >
        Apply this Offer
      </button>
      <div className="flex flex-row items-center">
        <button
          onClick={() => onDuplicateOffer(index)}
          className="text-sm font-medium underline text-fuviiblue w-full mt-1.5 flex-1"
        >
          Create Similar Offer
        </button>
        <button
          onClick={() => setShowEditOffer(true)}
          className="text-sm font-medium underline text-fuviiblue w-full mt-1.5 flex-1"
        >
          Edit this Offer
        </button>
      </div>
      <Loading loading={loading} />

      <ModalWindow
        showWindow={showEditOffer}
        onCloseWindow={() => setShowEditOffer(false)}
      >
        <div className="max-h-[450px] w-full overflow-auto">
          <div className="w-full">
            <div className="flex flex-row gap-5 w-full">
              <div className="flex-1">
                <div className="flex flex-row gap-3 items-center">
                  <h2 className="text-xl font-bold flex-1">
                    <span>Item based Complimentary</span>
                    <p className="font-normal text-xs mt-1">
                      Buy one get one, Buy one get two, Buy item x get item y,
                      etc.
                    </p>
                  </h2>
                </div>
                <div className="mt-5">
                  <form
                    method="post"
                    action=""
                    onSubmit={(e) => {
                      e.preventDefault();
                      setGetDicountProps(true);
                    }}
                  >
                    <div className="flex flex-col max-w-[450px] gap-5">
                      <div>
                        <p className="font-semibold text-sm">
                          Discount / Offer Title
                        </p>
                        <input
                          type="text"
                          value={name}
                          required
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Set discount / offer title"
                          className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">
                          Discount / Offer Description (optional)
                        </p>
                        <input
                          type="text"
                          value={description}
                          onChange={(e) => setDesciption(e.target.value)}
                          placeholder="Set discount / offer description"
                          className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">
                          Choose Offer Type
                        </p>
                        <div className="flex flex-row flex-wrap gap-3 mt-3">
                          <button
                            type="button"
                            onClick={() => {
                              setComplimentType("buy_one_get_one");
                              setApplyOnQty(1);
                              setComplimentQty(1);
                            }}
                            className={`flex flex-row gap-3 items-center ${
                              complimentType == "buy_one_get_one"
                                ? "bg-fuviiblue text-white"
                                : "bg-white border border-[#999]"
                            }  border border-[#999] text-sm px-5 py-3 rounded-md`}
                          >
                            {complimentType == "buy_one_get_one" && (
                              <IoCheckmark size={23} color="#fff" />
                            )}
                            <span>Buy one get one</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setComplimentType("buy_x_qty_get_y_qty")
                            }
                            className={`flex flex-row gap-3 items-center ${
                              complimentType == "buy_x_qty_get_y_qty"
                                ? "bg-fuviiblue text-white"
                                : "bg-white border border-[#999]"
                            }  border border-[#999] text-sm px-5 py-3 rounded-md`}
                          >
                            {complimentType == "buy_x_qty_get_y_qty" && (
                              <IoCheckmark size={23} color="#fff" />
                            )}
                            <span>Buy x quantity, get y quantity free</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setComplimentType("buy_x_get_y")}
                            className={`flex flex-row gap-3 items-center ${
                              complimentType == "buy_x_get_y"
                                ? "bg-fuviiblue text-white"
                                : "bg-white border border-[#999]"
                            }  border border-[#999] text-sm px-5 py-3 rounded-md`}
                          >
                            {complimentType == "buy_x_get_y" && (
                              <IoCheckmark size={23} color="#fff" />
                            )}
                            <span>Buy item x, get item y free</span>
                          </button>
                        </div>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">
                          Choose menu items for this discount / offer
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowItems(true)}
                          className="border border-[#999] rounded-md p-3 w-full text-sm mt-1 flex flex-row"
                        >
                          <span className="flex-1 text-left">
                            Choose menu items
                          </span>
                          <IoSearchSharp size={20} color="#000" />
                        </button>
                      </div>
                      {selectedItems.length > 0 && (
                        <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
                          <p className="font-normal text-xs">
                            Selected menu items for this offer
                          </p>
                          <div className="flex flex-row flex-wrap gap-3">
                            {selectedItems.map((item) => (
                              <button
                                type="button"
                                className="flex flex-row border border-black items-center gap-2 px-2 py-2 rounded-md"
                                key={item.id}
                                onClick={() =>
                                  setSelectedItems(
                                    selectedItems.filter(
                                      (i) => i.id !== item.id
                                    )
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
                      {complimentType != "buy_one_get_one" && (
                        <div>
                          <p className="font-semibold text-sm">
                            Set Minimum required quantity
                          </p>
                          <p className="font-normal text-xs">
                            Set the minimum quantity required for the above
                            selcted items to apply this offer.
                          </p>
                          <input
                            type="number"
                            value={applyOnQty || ""}
                            onChange={(e) => setApplyOnQty(+e.target.value)}
                            placeholder="Set max compliment quantity"
                            className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                          />
                        </div>
                      )}
                      {complimentType == "buy_x_get_y" && (
                        <>
                          <div>
                            <p className="font-semibold text-sm">
                              Choose complimentary menu items for this discount
                              / offer
                            </p>
                            <button
                              type="button"
                              onClick={() => setShowComplimentItems(true)}
                              className="border border-[#999] rounded-md p-3 w-full text-sm mt-1 flex flex-row"
                            >
                              <span className="flex-1 text-left">
                                Choose complimentary items
                              </span>
                              <IoSearchSharp size={20} color="#000" />
                            </button>
                          </div>
                          {complimentItems.length > 0 && (
                            <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
                              <p className="font-normal text-xs">
                                Selected complimentary items for this offer
                              </p>
                              <div className="flex flex-row flex-wrap gap-3">
                                {complimentItems.map((item) => (
                                  <button
                                    type="button"
                                    className="flex flex-row border border-black items-center gap-2 px-2 py-2 rounded-md"
                                    key={item.id}
                                    onClick={() =>
                                      setComplimentItems(
                                        complimentItems.filter(
                                          (i) => i.id !== item.id
                                        )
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
                        </>
                      )}
                      {complimentType != "buy_one_get_one" && (
                        <div>
                          <p className="font-semibold text-sm">
                            Set complimentary item quantity
                          </p>
                          <p className="font-normal text-xs">
                            The free item is added to the cart when the minimum
                            required quantity is met. (e.g., Buy 2, Get 1 Free).
                          </p>
                          <input
                            type="number"
                            value={complimentQty || ""}
                            required
                            onChange={(e) => setComplimentQty(+e.target.value)}
                            placeholder="Set complimentary quantity"
                            className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                          />
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-sm">
                          Maximum compliment quantity (optional)
                        </p>
                        <p className="font-normal text-xs">
                          If no value is set, the free item quantity will match
                          the base item quantity. (e.g., Buy 2, Get 2 Free).
                        </p>
                        <input
                          type="number"
                          value={maxComplimentsQuantity || ""}
                          onChange={(e) =>
                            setMaxComplimentsQuantity(+e.target.value)
                          }
                          placeholder="Set max compliment quantity"
                          className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                        />
                      </div>
                      <DiscountSetup
                        {...{
                          initValues: setupInitValues,
                          returnValues: getDiscountProps,
                          onReturnValueCallback: handleDiscountProps,
                        }}
                      />
                      <button
                        type="submit"
                        className="w-full text-sm font-semibold text-white bg-fuviiblue rounded-md py-4"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>

          <ModalWindow
            showWindow={showItems}
            onCloseWindow={() => {
              setShowItems(false);
            }}
            title="Choose Menu Items for this Offer"
          >
            <ChooseItemsPopup
              {...{
                menuItems: menuItems,
                selectedMenuItems: selectedItems,
                onComplete: (items: RestaurantMenuItem[]) => {
                  setSelectedItems(items);
                  setShowItems(false);
                },
              }}
            />
          </ModalWindow>

          <ModalWindow
            showWindow={showComplimentItems}
            onCloseWindow={() => {
              setShowComplimentItems(false);
            }}
            title="Choose Complimentary Items for this Offer"
          >
            <ChooseItemsPopup
              {...{
                menuItems: menuItems,
                selectedMenuItems: complimentItems,
                onComplete: (items: RestaurantMenuItem[]) => {
                  setComplimentItems(items);
                  setShowComplimentItems(false);
                },
              }}
            />
          </ModalWindow>
        </div>
      </ModalWindow>
    </div>
  );
};

export default ItemBasedComplimentaryTemplate;
