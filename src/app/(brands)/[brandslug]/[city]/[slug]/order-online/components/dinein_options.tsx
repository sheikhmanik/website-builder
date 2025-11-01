"use client";
import useStateProvider from "../store/state_provider";
import { Dispatch, FC, SetStateAction, useEffect, useState } from "react";
import { IoIosClose } from "react-icons/io";
import { FaCheck } from "react-icons/fa6";
import { useUser } from "../context/user_context";
import { toast } from "react-toastify";
import CustomLoading from "./custom_loading";
import { connectToPosOrder, getExistingOrder } from "@/api";
import { OrderHistoryItem } from "../types";

type Props = {
  tableName: string;
  restaurantId: string;
  brandId: string;
  onComplete?: () => void;
  onCancel: () => void;
};

const DineInOptions: FC<Props> = ({
  tableName,
  restaurantId,
  brandId,
  onComplete,
  onCancel,
}) => {
  const [loading, setLoading] = useState(true);
  const [sale, setSale] = useState<OrderHistoryItem | null>(null);
  const guestCount = useStateProvider((state) => state.guestCount);
  const setGuestCount = useStateProvider((state) => state.setGuestCount);
  const seatedStatus = useStateProvider((state) => state.seatedStatus);
  const setSeatedStatus = useStateProvider((state) => state.setSeatedStatus);
  const setTableName = useStateProvider((state) => state.setTableName);
  const setOrderType = useStateProvider((state) => state.setOrderType);
  const setGroupId = useStateProvider((state) => state.setGroupId);
  const { userId, setPopupLogin } = useUser();

  useEffect(() => {
    if (userId && guestCount > 0 && seatedStatus !== "") {
      if (onComplete) {
        setTableName(tableName);
        setOrderType("dinein");
        onComplete();
      }
      onCancel();
    }

    if (tableName && tableName != "NA") {
      setTableName(tableName);
      setSeatedStatus("seated");
      // setLoading(false);
      checkForExistingOrder();
    } else {
      setLoading(false);
    }
  }, [userId]);

  const checkForExistingOrder = async () => {
    const resp: { item?: OrderHistoryItem } = await getExistingOrder(
      restaurantId,
      tableName
    );
    if (resp && resp.item && resp.item.id) {
      setSale(resp.item);
      setLoading(false);
    } else {
      setLoading(false);
    }
  };

  const handleJoinOrder = async () => {
    const resp = confirm("Do you want to join & interact with this order?");
    if (resp) {
      setLoading(true);
      if (userId) {
        const resp: { groupId?: number } = await connectToPosOrder(
          userId,
          sale
        );
        if (resp && resp.groupId) {
          setTableName(tableName);
          setOrderType("dinein");
          setGroupId(resp.groupId);
        }
      }
      onComplete?.();
      onCancel();
    }
  };

  return (
    <div className="fixed w-full h-full bg-black/50 left-0 top-0 overflow-auto z-50">
      <div className="bg-white w-full h-full overflow-auto sm:max-w-[60%] mx-auto p-4 flex flex-col">
        {loading ? (
          <>
            <div className="flex flex-row items-center">
              <div className="flex-1">
                {tableName && tableName != "NA" && (
                  <p className="text-sm">
                    You are seated in Table: <strong>{tableName}</strong>
                  </p>
                )}
                <h2 className="text-base font-semibold">
                  Checking for existing order
                </h2>
              </div>
              <IoIosClose size={35} color="#000" onClick={() => onCancel()} />
            </div>
            <div className="flex flex-row items-center gap-2 mt-5">
              <p className="text-sm">
                Please wait while checking for existing orders..
              </p>
              <CustomLoading className="w-5 h-5" />
            </div>
          </>
        ) : sale?.id ? (
          <>
            <div className="flex flex-row items-center">
              <div className="flex-1">
                {tableName && tableName != "NA" && (
                  <p className="text-sm">
                    You are seated in Table: <strong>{tableName}</strong>
                  </p>
                )}
                <h2 className="text-base font-semibold">
                  Ongoing Order Detected
                </h2>
              </div>
              <IoIosClose size={35} color="#000" onClick={() => onCancel()} />
            </div>
            <div className="mt-3">
              {/* <p className="text-lg font-semibold">Order Total: ₹{sale.total}</p>
            <p className="mt-3 text-sm underline">Ordered Items</p>
            <div>
              {sale.items.map((mi) => (
                <p
                  key={mi.id}
                  className="text-base py-2 border-solid border-b-[1px] border-b-[#ccc]"
                >
                  <span className="capitalize">{mi.item.name.toLowerCase()}</span> x{' '}
                  {mi.subQuantity}
                </p>
              ))}
            </div> */}
              <p className="text-lg font-semibold">
                This table is already in use.
              </p>
              <div className="flex flex-row gap-2 mt-5">
                <button
                  onClick={() => {
                    setSale(null);
                  }}
                  className="flex-1 bg-black rounded-md py-3 text-xs text-white"
                >
                  Start New Order
                </button>
                <button
                  onClick={() => handleJoinOrder()}
                  className="flex-[2] bg-[#329552] rounded-md py-3 text-sm text-white font-semibold"
                >
                  Join this Order
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-row items-center">
              <div className="flex-1">
                {tableName && tableName != "NA" && (
                  <p className="text-sm">
                    You are seated in Table: <strong>{tableName}</strong>
                  </p>
                )}
                <h2 className="text-base font-semibold">
                  Choose Number of Guest
                </h2>
              </div>
              <IoIosClose size={35} color="#000" onClick={() => onCancel()} />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {Array.from({ length: 9 }, (_, index) => (
                <button
                  key={index}
                  className={`text-base font-semibold ${
                    guestCount == index + 1
                      ? "text-white bg-[#7061f0] border-[#7061f0]"
                      : "text-black bg-white border-black/30"
                  } border-solid  border-[1px] py-2 rounded-md`}
                  onClick={() => setGuestCount(index + 1)}
                >
                  {index + 1}
                </button>
              ))}
            </div>
            <div className="mt-3">
              <p className="text-sm text-black">Manually Enter Guest Count</p>
              <input
                type="number"
                className="w-full p-3 border-solid border-black/30 border-[1px] rounded-md mt-1 text-sm font-semibold text-black"
                placeholder="Enter number of guests"
                value={guestCount || ""}
                onChange={(e) => setGuestCount(Number(e.target.value))}
              />
            </div>
            {(!tableName || tableName == "NA") && (
              <div className="mt-5">
                <p className="text-sm text-black">
                  Please select the right option below
                </p>
                <button
                  className={`w-full border-solid border-[#7061f0] border-[1px] rounded-md text-sm font-semibold py-3 mt-2 ${
                    seatedStatus === "seated"
                      ? "bg-[#7061f0] text-white"
                      : "bg-white  text-[#7061f0]"
                  }`}
                  onClick={() => setSeatedStatus("seated")}
                >
                  {seatedStatus === "seated" && (
                    <FaCheck className="inline-block mr-2 text-base" />
                  )}
                  I am Seated at the Table
                </button>
                <button
                  className={`w-full border-solid border-[#7061f0] border-[1px] rounded-md text-sm font-semibold py-3 mt-2 ${
                    seatedStatus === "notassigned"
                      ? "bg-[#7061f0] text-white"
                      : "bg-white  text-[#7061f0]"
                  }`}
                  onClick={() => setSeatedStatus("notassigned")}
                >
                  {seatedStatus === "notassigned" && (
                    <FaCheck className="inline-block mr-2 text-base" />
                  )}
                  I am Waiting for a Table
                </button>
              </div>
            )}
            <button
              className={`w-full text-base font-semibold  rounded-md py-3 mt-4 ${
                guestCount > 0 && seatedStatus != ""
                  ? "bg-black text-white"
                  : "bg-black/20 text-black/50"
              }`}
              onClick={() => {
                if (guestCount <= 0) {
                  toast.error("No. of guest is required");
                  return;
                }
                if (seatedStatus == "") {
                  toast.error("Please select your seating status");
                  return;
                }

                if (guestCount > 0 && seatedStatus !== "") {
                  //setShowDineinOptions(false);
                  if (userId) {
                    if (onComplete) {
                      //console.log('DineInOptions: onComplete called');
                      setTableName(tableName);
                      setOrderType("dinein");
                      onComplete();
                    }
                    onCancel();
                  } else {
                    // Show login
                    setPopupLogin({ popLogin: true });
                  }
                }
              }}
            >
              Continue
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default DineInOptions;
