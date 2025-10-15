"use client";

import { getRestaurantMenu } from "@/api";
import BookaTable from "@/components/book_table";
import DineinScanQR from "@/components/orderonline/dinein_scan_qr";
import Loading from "@/components/shimmer_loading";
import { useDineinOrder } from "@/context/dinein_order";
import { useUser } from "@/context/user_context";
import { RestaurantItem } from "@/types";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function InteractiveOrderDemo() {
  const restaurantId = "cm2yr7k0b05lzu078hao7ngxv";
  const brandId = "cm1wdlft100a5u0j8w7dke35y";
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
      <DineinScanQR
        restaurant={restaurant}
        onClose={() => {}}
        onBookTable={() => {
          //setShowBookDemo(true);
          push(`/table-reservation/demo`);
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
                      `/interactive-dining/demo/order/?restaurantId=${restaurantId}&brandId=${brandId}`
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
                `/interactive-dining/demo/order/?restaurantId=${restaurantId}&brandId=${brandId}&orderTypeId=takeout`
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
                `/interactive-dining/demo/order/?restaurantId=${restaurant.id}&brandId=${restaurant.brandId}&orderTypeId=dinein`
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
}
