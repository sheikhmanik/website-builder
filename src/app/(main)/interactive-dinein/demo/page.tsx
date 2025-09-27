"use client";

import { getRestaurantMenu } from "@/api";
import BookaTable from "@/components/book_table";
import DineinScanQR from "@/components/orderonline/dinein_scan_qr";
import Loading from "@/components/shimmer_loading";
import { useDineinOrder } from "@/context/dinein_order";
import { RestaurantItem } from "@/types";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function InteractiveOrderDemo() {
  const restaurantId = "cm2yr7k0b05lzu078hao7ngxv";
  const brandId = "cm1wdlft100a5u0j8w7dke35y";
  const [showBookDemo, setShowBookDemo] = useState(false);
  const [restaurant, setRestaurant] = useState<RestaurantItem | null>(null);
  const { setDineinOptions } = useDineinOrder();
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
    <>
      <DineinScanQR
        restaurant={restaurant}
        onClose={() => {}}
        onBookTable={() => {
          setShowBookDemo(true);
          //setShowScan(false);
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
                    push(
                      `/interactive-dinein/demo/order/?restaurantId=${restaurantId}&brandId=${brandId}`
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
              push(
                `/interactive-dinein/demo/order/?restaurantId=${restaurantId}&brandId=${brandId}&orderTypeId=takeout`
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
              push(
                `/interactive-dinein/demo/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderTypeId=dinein`
              );
            },
          });
        }}
      />

      {showBookDemo && (
        <div className="w-full h-dvh fixed left-0 top-0 z-50 bg-black/50">
          <div className="bg-white w-[95%] sm:w-[60%] mx-auto">
            <BookaTable onClose={() => setShowBookDemo(false)} />
          </div>
        </div>
      )}
    </>
  );
}
