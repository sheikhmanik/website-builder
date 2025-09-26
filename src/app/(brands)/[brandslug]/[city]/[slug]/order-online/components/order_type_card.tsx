import {
  getAddressFromLatLng,
  getDeliverySettings,
  getOrderTypes,
  getRestaurantMenu,
} from "../api";
import { OrderTypeData, OrderTypeSetting, RestaurantItem } from "../types";
import { getDistanceFromLatLonInKm } from "../utils";
import { FC, useEffect, useRef, useState } from "react";
import { IoClose } from "react-icons/io5";
import useStateProvider from "../store/state_provider";
// import TakeoutIcon from "@/assets/images/takeout_black.svg";
// import DeliveryIcon from "@/assets/images/delivery_black.svg";
// import DineinIcon from "@/assets/images/dinein_black.svg";
// import DeliveryIcon_Inactive from "@/assets/images/delivery_inactive.svg";
// import TakeoutIcon_Inactive from "@/assets/images/takeout_inactive.svg";
// import DineinIcon_Inactive from "@/assets/images/dinein_inactive.svg";
import { useDineinOrder } from "../context/dinein_order";
import RunningOrderPopup from "./running_order_popup";
import SetDeliveryLocation from "./delivery_location";
import DineinScanQR from "./dinein_scan_qr";
//import { useJoinGroup } from "@/context/join_group_context";

type Props = {
  restaurant: RestaurantItem;
  fullButtonStyle?: boolean;
};

const OrderTypeCard: FC<Props> = ({ restaurant, fullButtonStyle }) => {
  const [isMenuAvailable, setMenuAvailable] = useState(false);
  const [takeoutEnabled, setTakeoutEnabled] = useState(false);
  const [dineinEnabled, setDineinEnabled] = useState(false);
  const [deliveryEnabled, setDeliveryEnabled] = useState(false);
  //const [showOrderingOptions, setShowOrderingOptions] = useState(false);
  const [showScan, setShowScan] = useState(false);
  const [chooseDeliveryLocation, setChooseDeliveryLocation] = useState(false);
  const [showRunningOrder, setShowRunningOrder] = useState<{
    show: boolean;
    newOrderType: string | null;
    callback: () => void;
  }>({
    show: false,
    newOrderType: null,
    callback: () => {},
  });
  const groupId = useStateProvider((state) => state.groupId);
  const orderType = useStateProvider((state) => state.orderType);
  const setOrderType = useStateProvider((state) => state.setOrderType);
  // const router = useRouter();
  const { setDineinOptions } = useDineinOrder();
  // const { push, replace } = useRouter();
  //   const { showJoinGroup } = useJoinGroup();
  const actionCaLLback = useRef<() => void | null>(null);

  useEffect(() => {
    if (!restaurant) return;

    (async () => {
      const resp = await getRestaurantMenu(restaurant.id, restaurant.brandId);
      if ((resp?.items?.length ?? 0) > 0) {
        setMenuAvailable(true);
        //setDineinEnabled(true);
        //setTakeoutEnabled(true);
        //setDeliveryEnabled(true);
      }
    })();
  }, [restaurant.id, restaurant.brandId]);

  useEffect(() => {
    if (!restaurant.id) return;
    if (isMenuAvailable) {
      (async () => {
        //const resp = await getDineInSettings(restaurant.id);
        // const resp: OrderTypeSetting[] = await getDeliverySettings(
        //   restaurant.id
        // );
        // if (resp && resp.length > 0) {
        //   resp.forEach((item) => {
        //     if (item.orderType.attribute == "dinein") {
        //       if (!item.isOn) {
        //         setDineinEnabled(false);
        //       } else {
        //         setDineinEnabled(true);
        //       }
        //     }
        //     if (item.orderType.attribute == "delivery") {
        //       if (!item.isOn) {
        //         setDeliveryEnabled(false);
        //       } else {
        //         setDeliveryEnabled(true);
        //       }
        //     }
        //     if (item.orderType.attribute == "takeout") {
        //       if (!item.isOn) {
        //         setTakeoutEnabled(false);
        //       } else {
        //         setTakeoutEnabled(true);
        //       }
        //     }
        //   });
        // } else {
        //   setDineinEnabled(false);
        //   setDeliveryEnabled(false);
        // }

        setDineinEnabled(false);
        setDeliveryEnabled(false);
        setTakeoutEnabled(false);
        const resp: OrderTypeData[] = await getOrderTypes(restaurant.brandId);
        resp?.forEach((t) => {
          if (t.attribute == "takeout" && t.isOn) {
            setTakeoutEnabled(true);
          }
          if (t.attribute == "delivery" && t.isOn) {
            setDeliveryEnabled(true);
          }
        });
      })();
    }
  }, [isMenuAvailable]);

  if (!takeoutEnabled && !deliveryEnabled && !dineinEnabled) {
    return null;
  }

  return (
    <>
      {fullButtonStyle ? (
        <>
          <div className="flex flex-row items-center border-solid border-[1px] border-black/50 rounded-md">
            <button
              onClick={() => {
                if (orderType == "delivery") return;
                if (!deliveryEnabled) {
                  alert(
                    "Currently delivery service is not available in this restaurant."
                  );
                  return;
                }
                if (groupId > 0) {
                  actionCaLLback.current = () => {
                    setChooseDeliveryLocation(true);
                  };
                  setShowRunningOrder({
                    show: true,
                    newOrderType: "Delivery",
                    callback: () => {
                      // setShowRunningOrder({
                      //   show: false,
                      //   newOrderType: null,
                      //   callback: () => {},
                      // });
                    },
                  });
                  return;
                }

                setChooseDeliveryLocation(true);
              }}
              className={`flex-1 flex flex-row items-center gap-2 py-2 justify-center ${
                orderType == "delivery"
                  ? "bg-[var(--button-bg)] text-[var(--button-text)]"
                  : ""
              }`}
            >
              <p
                className={`text-sm font-semibold ${
                  orderType == "delivery"
                    ? "text-[var(--button-text)]"
                    : deliveryEnabled
                    ? "text-black"
                    : "text-black/30"
                }`}
              >
                Delivery
              </p>
            </button>
            <button
              onClick={() => {
                if (orderType == "takeout") return;
                if (!takeoutEnabled) {
                  alert(
                    "Currently takeout service is not available in this restaurant."
                  );
                  return;
                }
                if (groupId > 0) {
                  actionCaLLback.current = () => {
                    setOrderType("takeout");
                    // router.replace(
                    //   `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderType=takeout`
                    // );
                  };
                  setShowRunningOrder({
                    show: true,
                    newOrderType: "Takeout",
                    callback: () => {
                      //document.location.reload();
                      // setShowRunningOrder({
                      //   show: false,
                      //   newOrderType: null,
                      //   callback: () => {},
                      // });
                    },
                  });
                  return;
                }
                // window.localStorage.setItem('startOrder', 'yes');
                setOrderType("takeout");
                // router.push(
                //   `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderType=takeout`
                // );
              }}
              className={`flex-1 flex flex-row items-center gap-2 py-2 justify-center ${
                orderType == "takeout"
                  ? "bg-[var(--button-bg)] text-[var(--button-text)]"
                  : ""
              }`}
            >
              <p
                className={`text-sm font-semibold ${
                  orderType == "takeout"
                    ? "text-[var(--button-text)]"
                    : takeoutEnabled
                    ? "text-black"
                    : "text-black/30"
                }`}
              >
                Takeout
              </p>
            </button>
            {/* <button
              onClick={() => {
                if (orderType == "dinein") return;
                if (!dineinEnabled) {
                  alert(
                    "Currently dine-in service is not available in this restaurant."
                  );
                  return;
                }
                if (groupId > 0) {
                  actionCaLLback.current = () => {
                    setShowScan(true);
                  };
                  setShowRunningOrder({
                    show: true,
                    newOrderType: "Dine-in",
                    callback: () => {
                      //alert('hi');
                      // setShowRunningOrder({
                      //   show: false,
                      //   newOrderType: null,
                      //   callback: () => {},
                      // });
                    },
                  });
                  return;
                }

                setShowScan(true);
                // setDineinOptions({
                //   showPopup: true,
                //   tableName: 'NA',
                //   tableId: '',
                //   restaurantId: restaurant.id,
                //   brandId: restaurant.brandId,
                //   onComplete: async () => {
                //     window.localStorage.setItem('startOrder', 'yes');
                //     router.push(
                //       `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderTypeId=dinein`
                //     );
                //   },
                // });
              }}
              className={`flex-1 flex flex-row items-center gap-2 py-2 justify-center ${
                orderType == "dinein" ? "bg-[#7061f0]" : ""
              }`}
            >
              <p
                className={`text-sm font-semibold ${
                  orderType == "dinein"
                    ? "text-white"
                    : dineinEnabled
                    ? "text-black"
                    : "text-black/30"
                }`}
              >
                Dine-in
              </p>
            </button> */}
          </div>
        </>
      ) : (
        <>
          <h2 className="text-base font-semibold text-white">
            Select an order type to order
          </h2>
          {/* <div className="flex flex-row items-center border-solid border-b-[1px] border-b-black/20 py-3.5 divide-x divide-black/20"> */}
          <div className="flex flex-row items-center border-solid border-b-[1px] border-b-black/20 py-2.5 gap-2.5">
            <button
              onClick={() => {
                if (orderType == "delivery") {
                  //   router.push(
                  //     `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderTypeId=delivery`
                  //   );
                }
                if (!deliveryEnabled) {
                  alert(
                    "Currently delivery service is not available in this restaurant."
                  );
                  return;
                }
                if (groupId > 0) {
                  actionCaLLback.current = () => {
                    setChooseDeliveryLocation(true);
                  };
                  setShowRunningOrder({
                    show: true,
                    newOrderType: "Delivery",
                    callback: () => {
                      // setShowRunningOrder({
                      //   show: false,
                      //   newOrderType: null,
                      //   callback: () => {},
                      // });
                    },
                  });
                  return;
                }

                setChooseDeliveryLocation(true);
              }}
              className={`flex-1 flex flex-row items-center gap-2 justify-center ${
                deliveryEnabled ? "bg-white" : "bg-black/30"
              } rounded-md py-2`}
            >
              {/* <img
                src={deliveryEnabled ? DeliveryIcon : DeliveryIcon_Inactive}
                alt="Delivery"
                className="text-black w-auto h-[16px]"
              /> */}
              <p
                className={`text-base font-semibold ${
                  deliveryEnabled ? "text-black" : "text-black/60"
                }`}
              >
                Delivery
              </p>
            </button>
            <button
              onClick={() => {
                if (orderType == "takeout") {
                  //   router.push(
                  //     `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderTypeId=takeout`
                  //   );
                }
                if (!takeoutEnabled) {
                  alert(
                    "Currently takeout service is not available in this restaurant."
                  );
                  return;
                }
                if (groupId > 0) {
                  actionCaLLback.current = () => {
                    setOrderType("takeout");
                    // router.replace(
                    //   `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderType=takeout`
                    // );
                  };
                  setShowRunningOrder({
                    show: true,
                    newOrderType: "Takeout",
                    callback: () => {
                      // setShowRunningOrder({
                      //   show: false,
                      //   newOrderType: null,
                      //   callback: () => {},
                      // });
                    },
                  });
                  return;
                }
                // window.localStorage.setItem('startOrder', 'yes');
                setOrderType("takeout");
                // router.push(
                //   `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderType=takeout`
                // );
              }}
              className={`flex-1 flex flex-row items-center gap-2 justify-center ${
                takeoutEnabled ? "bg-white" : "bg-black/30"
              } rounded-md py-2`}
            >
              {/* <img
                src={takeoutEnabled ? TakeoutIcon : TakeoutIcon_Inactive}
                alt="Delivery"
                className="w-auto h-[16px]"
              /> */}
              <p
                className={`text-base font-semibold ${
                  takeoutEnabled ? "text-black" : "text-black/60"
                }`}
              >
                Takeout
              </p>
            </button>
            <button
              onClick={() => {
                if (orderType == "dinein") {
                  //   router.push(
                  //     `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}`
                  //   );
                }
                if (!dineinEnabled) {
                  alert(
                    "Currently dine-in service is not available in this restaurant."
                  );
                  return;
                }
                if (groupId > 0) {
                  actionCaLLback.current = () => {
                    setShowScan(true);
                  };
                  setShowRunningOrder({
                    show: true,
                    newOrderType: "Dine-in",
                    callback: () => {
                      // setShowRunningOrder({
                      //   show: false,
                      //   newOrderType: null,
                      //   callback: () => {},
                      // });
                    },
                  });
                  return;
                }

                setShowScan(true);
                // setDineinOptions({
                //   showPopup: true,
                //   tableName: 'NA',
                //   tableId: '',
                //   restaurantId: restaurant.id,
                //   brandId: restaurant.brandId,
                //   onComplete: async () => {
                //     window.localStorage.setItem('startOrder', 'yes');
                //     router.push(
                //       `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderTypeId=dinein`
                //     );
                //   },
                // });
              }}
              className={`flex-1 flex flex-row items-center gap-2 justify-center ${
                dineinEnabled ? "bg-white" : "bg-black/30"
              } rounded-md py-2`}
            >
              {/* <img
                src={dineinEnabled ? DineinIcon : DineinIcon_Inactive}
                alt="Dine-in"
                className="w-auto h-[16px]"
              /> */}
              <p
                className={`text-base font-semibold ${
                  dineinEnabled ? "text-black" : "text-black/60"
                }`}
              >
                Dine-in
              </p>
            </button>
          </div>
        </>
      )}

      {/* {(takeoutEnabled || dineinEnabled) && (
        <div className="flex flex-row items-center gap-2 mb-2">
          {deliveryEnabled ? (
            <button
              onClick={() => setShowOrderingOptions(true)}
              className="flex-1 bg-black text-sm font-semibold text-white py-3.5 rounded-md"
            >
              Online Ordering
            </button>
          ) : (
            <>
              {takeoutEnabled && (
                <button
                  onClick={() => {
                    if (groupId > 0) {
                      setShowRunningOrder(true);
                      return;
                    }
                    window.localStorage.setItem('startOrder', 'yes');
                    router.push(
                      `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderType=takeout`
                    );
                  }}
                  className="flex-1 bg-black text-sm font-semibold text-white py-3.5 rounded-md"
                >
                  Takeout / Pickup
                </button>
              )}
            </>
          )}
          {dineinEnabled && (
            <button
              onClick={() => {
                setDineinOptions({
                  showPopup: true,
                  tableName: 'NA',
                  tableId: '',
                  restaurantId: restaurant.id,
                  brandId: restaurant.brandId,
                  onComplete: async () => {
                    // Create a new dine-in order connection
                    // redirect to order page with tableName
                    if (groupId > 0) {
                      setShowRunningOrder(true);
                      return;
                    }
                    window.localStorage.setItem('startOrder', 'yes');
                    router.push(
                      `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderTypeId=dinein`
                    );
                  },
                });
              }}
              className="flex-1 bg-[#7061f0] text-sm font-semibold text-white py-3.5 rounded-md"
            >
              Interactive Dining
            </button>
          )}
        </div>
      )} */}

      {/* {showOrderingOptions && (
        <div className="fixed w-full h-dvh bg-black/50 left-0 top-0 z-50">
          <div className="w-full p-5 bg-white absolute left-0 bottom-0">
            <div className="flex flex-row items-center">
              <h3 className="flex-1 text-base font-semibold">Select an Order Type</h3>
              <IoClose size={25} color="#000" onClick={() => setShowOrderingOptions(false)} />
            </div>
            <div className="flex flex-col gap-3 mt-3">
              <button
                onClick={() => {
                  if (groupId > 0) {
                    setShowRunningOrder(true);
                    return;
                  }
                  window.localStorage.setItem('startOrder', 'yes');
                  router.push(
                    `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderTypeId=takeout`
                  );
                }}
                className="w-full bg-[#329552] text-sm font-semibold text-white py-3.5 rounded-md"
              >
                Takeout / Pickup
              </button>
              <p className="text-sm font-semibold text-[#329552] text-center">(OR)</p>
              <button
                onClick={() => {
                  if (groupId > 0) {
                    setShowRunningOrder(true);
                    return;
                  }

                  setChooseDeliveryLocation(true);
                }}
                className="w-full bg-[#329552] text-sm font-semibold text-white py-3.5 rounded-md"
              >
                Home Delivery
              </button>
            </div>
          </div>
        </div>
      )} */}
      {chooseDeliveryLocation && (
        <SetDeliveryLocation
          onClose={() => setChooseDeliveryLocation(false)}
          onSetLocation={async (lat: number, lng: number) => {
            const resp = await getAddressFromLatLng({
              lat,
              lng,
            });

            if (resp && resp.status == "OK") {
              let location = "";
              const completeAddress = resp["results"][0]["formatted_address"];
              resp["results"][0]["address_components"].forEach(
                (e: { types: string[]; long_name: string }) => {
                  if (
                    e.types.includes("sublocality") &&
                    e.types.includes("sublocality_level_1")
                  ) {
                    location = e.long_name;
                  }
                }
              );

              let validDeliveryLocation = true;
              const settings: OrderTypeSetting[] = await getDeliverySettings(
                restaurant.id
              );
              settings.forEach((s) => {
                //if (s.orderType.attribute == "delivery") {
                if (s.deliveryValidation == "distance") {
                  const distance = getDistanceFromLatLonInKm(
                    restaurant.latitude,
                    restaurant.longitude,
                    lat,
                    lng
                  );

                  if (distance > (s.deliveryDistance ?? 0)) {
                    validDeliveryLocation = false;
                  }
                } else {
                  // Pincode based validation
                  validDeliveryLocation = false;
                  if (s.deliveryPincodes && s.deliveryPincodes.length > 0) {
                    s.deliveryPincodes.forEach((pincode) => {
                      if (completeAddress.includes(pincode)) {
                        validDeliveryLocation = true;
                      }
                    });
                  }
                }
                //}
              });

              if (validDeliveryLocation) {
                // Save delivery details in local storage
                window.localStorage.setItem(
                  "deliveryAddress",
                  JSON.stringify({
                    location: location,
                    address: completeAddress,
                    latitude: lat,
                    longitude: lng,
                  })
                );

                // Delivery order
                // window.localStorage.setItem('startOrder', 'yes');
                setChooseDeliveryLocation(false);
                setOrderType("delivery");
                // router.push(
                //   `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderTypeId=delivery`
                // );
              } else {
                alert(
                  "This restaurant does not deliver to your location at this moment."
                );
              }
            }
          }}
        />
      )}

      {showRunningOrder.show && (
        <RunningOrderPopup
          onCallback={() => showRunningOrder.callback}
          newOrderType={showRunningOrder.newOrderType ?? ""}
          onClose={(runCallback?: boolean) => {
            setShowRunningOrder({
              show: false,
              newOrderType: null,
              callback: () => {},
            });
            if (runCallback !== false) {
              actionCaLLback.current?.();
            }
          }}
        />
      )}

      {showScan && (
        <DineinScanQR
          restaurant={restaurant}
          onClose={() => setShowScan(false)}
          onBookTable={() => {
            setShowScan(false);
            // router.push(
            //   `/${restaurant.city?.toLowerCase() ?? "chennai"}/restaurant/${
            //     restaurant.slug
            //   }/booktable`
            // );
          }}
          onDetectScanData={(
            restaurantId: string,
            brandId: string,
            tableName?: string,
            qrGroupId?: string,
            tableId?: string
          ) => {
            if (restaurantId && brandId) {
              if (tableName && tableName != "") {
                if (qrGroupId && qrGroupId != "") {
                  //   showJoinGroup({
                  //     qrGroupId,
                  //     onCancel: (message: string) => {
                  //       showAlert({
                  //         title: "Join Group Failed",
                  //         message,
                  //         buttons: [
                  //           {
                  //             label: "Okay",
                  //             onClick: () => {
                  //               //replace('/');
                  //               showJoinGroup(null);
                  //             },
                  //           },
                  //         ],
                  //       });
                  //     },
                  //     onComplete: () => {
                  //       showJoinGroup(null);
                  //       replace(
                  //         `/order?restaurantId=${restaurantId}&brandId=${brandId}`
                  //       );
                  //     },
                  //   });
                } else {
                  setDineinOptions({
                    showPopup: true,
                    tableName,
                    tableId,
                    restaurantId,
                    brandId,
                    onComplete: async () => {
                      // Create a new dine-in order connection
                      // redirect to order page with tableName
                      window.localStorage.setItem("startOrder", "yes");
                      // push(
                      //   `/order/?restaurantId=${restaurantId}&brandId=${brandId}`
                      // );
                    },
                  });
                }
              } else {
                if (orderType) {
                  if (qrGroupId && qrGroupId != "") {
                    // showJoinGroup({
                    //   qrGroupId,
                    //   onCancel: (message: string) => {
                    //     showAlert({
                    //       title: "Join Group Failed",
                    //       message,
                    //       buttons: [
                    //         {
                    //           label: "Okay",
                    //           onClick: () => {
                    //             //replace('/');
                    //             showJoinGroup(null);
                    //           },
                    //         },
                    //       ],
                    //     });
                    //   },
                    //   onComplete: () => {
                    //     showJoinGroup(null);
                    //     replace(
                    //       `/order?restaurantId=${restaurantId}&brandId=${brandId}`
                    //     );
                    //   },
                    // });
                  } else {
                    window.localStorage.setItem("startOrder", "yes");
                    // push(
                    //   `/order/?restaurantId=${restaurantId}&brandId=${brandId}&orderTypeId=${orderType}`
                    // );
                  }
                } else {
                  window.localStorage.setItem("startOrder", "yes");
                  // push(
                  //   `/order/?restaurantId=${restaurantId}&brandId=${brandId}&orderTypeId=takeout`
                  // );
                }
              }
            }
          }}
          onConnectToWaiter={() => {
            setShowScan(false);
            setDineinOptions({
              showPopup: true,
              tableName: "NA",
              tableId: "",
              restaurantId: restaurant.id,
              brandId: restaurant.brandId,
              onComplete: async () => {
                window.localStorage.setItem("startOrder", "yes");
                // router.push(
                //   `/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderTypeId=dinein`
                // );
              },
            });
          }}
        />
      )}
    </>
  );
};

export default OrderTypeCard;
