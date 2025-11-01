"use client";

import { useRouter } from "next/navigation";
import { FC, useEffect, useState } from "react";
import { RestaurantItem } from "../../order-online/types";
import { useDineinOrder } from "../../order-online/context/dinein_order";
import { useUser } from "../../order-online/context/user_context";
import { getRestaurantMenu } from "../../order-online/api";
import Loading from "../../order-online/components/loading";
import DineinScanQR from "../../order-online/components/dinein_scan_qr";

type Props = {
  restaurantId: string;
  brandId: string;
  brandSlug: string;
};

const InteractiveDining: FC<Props> = ({ restaurantId, brandId, brandSlug }) => {
  const [showBookDemo, setShowBookDemo] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [restaurant, setRestaurant] = useState<RestaurantItem | null>(null);
  const { setDineinOptions } = useDineinOrder();
  const { userId } = useUser();
  const { push } = useRouter();

  useEffect(() => {
    if (restaurantId && brandId) {
      loadMenu();
    }
  }, [restaurantId, brandId]);

  const loadMenu = async () => {
    const resp = await getRestaurantMenu(restaurantId, brandId);
    // if (resp?.items?.length) {
    //   setMenuAvailable(true);
    // }
    setRestaurant(resp.restaurant);
  };

  if (!restaurant) {
    return <Loading />;
  }

  return (
    <div className="w-full sm:max-w-4xl mx-auto">
      <DineinScanQR
        liveMode={true}
        restaurant={restaurant}
        onClose={() => {}}
        onBookTable={() => {
          const loc = document.location.href;
          document.location.href = loc.replace(
            "interactive-dining",
            "reserve-table"
          );
          //push(`/${brandSlug}/reserve-table`);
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
                    const loc = document.location.href;
                    push(
                      `${loc}/order/?restaurantId=${restaurantId}&brandId=${brandId}`
                    );
                  },
                });
              }
            } else {
              //if (orderType) {
              //  if (qrGroupId && qrGroupId != "") {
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
              //} else {
              // window.localStorage.setItem("startOrder", "yes");
              // push(
              //   `/order/?restaurantId=${restaurantId}&brandId=${brandId}&orderTypeId=${orderType}`
              // );
              //}
              //} else {
              window.localStorage.setItem("startOrder", "yes");
              const loc = document.location.href;
              push(
                `${loc}/order/?restaurantId=${restaurantId}&brandId=${brandId}&orderTypeId=takeout`
              );
              //}
            }
          }
        }}
        onConnectToWaiter={() => {
          //setShowScan(false);
          setDineinOptions({
            showPopup: true,
            tableName: "NA",
            tableId: "",
            restaurantId: restaurant.id,
            brandId: restaurant.brandId,
            onComplete: async () => {
              window.localStorage.setItem("startOrder", "yes");
              const loc = document.location.href;
              push(
                `${loc}/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderTypeId=dinein`
              );
            },
          });
        }}
      />

      {/* {showBookDemo && (
        <div className="w-full h-dvh fixed left-0 top-0 z-50 bg-black/50">
          <div className="bg-white w-[95%] sm:w-[60%] mx-auto">
            <BookaTable onClose={() => setShowBookDemo(false)} />
          </div>
        </div>
      )} */}
    </div>
  );
};

export default InteractiveDining;
