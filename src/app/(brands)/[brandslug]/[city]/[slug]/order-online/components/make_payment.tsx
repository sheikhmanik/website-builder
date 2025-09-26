import {
  createPaymentOrder,
  getDeliverySettings,
  getOnlinePaymentStatus,
  getPaymentCredentials,
  getUserCountryCode,
} from "../api";
import { useFirebase } from "../context/firebase_context";
import { useUser } from "../context/user_context";
import useStateProvider from "../store/state_provider";
import { OnlineOrderSetting, OrderTypeSetting } from "../types";
import moment from "moment";
import { FC, useEffect, useMemo, useState } from "react";
import { IoClose } from "react-icons/io5";
import { useRazorpay, RazorpayOrderOptions } from "react-razorpay";
import { toast } from "react-toastify";

type Props = {
  onClose: () => void;
  onPaymentSuccess: (
    paymentId: string,
    deliveryAddress?: string,
    deliveryTime?: string
  ) => void;
  onPaymentFailed: () => void;
};

const MakePayment: FC<Props> = ({
  onClose,
  onPaymentFailed,
  onPaymentSuccess,
}) => {
  const [config, setConfig] = useState<OnlineOrderSetting[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [enableOnlinePayment, setEnableOnlinePayment] = useState(false);
  const restaurantId = useStateProvider((state) => state.restaurantId);
  const finalTotal = useStateProvider(
    (state) =>
      state.total +
      (state.kotQueue?.reduce((acc, kot) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.total;
        }
        return acc;
      }, 0) || 0)
  );
  const finalSubtotal = useStateProvider(
    (state) =>
      state.subTotal +
      (state.kotQueue?.reduce((acc, kot) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.subTotal;
        }
        return acc;
      }, 0) || 0)
  );
  const finalDiscounts = useStateProvider(
    (state) =>
      state.discount +
      (state.kotQueue?.reduce((acc, kot) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.discount;
        }
        return acc;
      }, 0) || 0)
  );
  const finalTaxes = useStateProvider(
    (state) =>
      state.taxes +
      (state.kotQueue?.reduce((acc, kot) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.taxes;
        }
        return acc;
      }, 0) || 0)
  );
  const deliveryCharges = useStateProvider((state) => state.deliveryCharges);
  const orderType = useStateProvider((state) => state.orderType);
  const groupId = useStateProvider((state) => state.groupId);
  const { requestWaiter } = useFirebase();
  const deliveryAddress: {
    location?: string;
    address?: string;
    latitude?: number;

    longitude?: number;
  } = JSON.parse(window.localStorage.getItem("deliveryAddress") ?? "{}");
  const { Razorpay } = useRazorpay();
  const { userId } = useUser();

  const intervalSlots: Record<number, string> = {
    0: "12:00 am",
    30: "12:30 am",
    60: "01:00 am",
    90: "01:30 am",
    120: "02:00 am",
    150: "02:30 am",
    180: "03:00 am",
    210: "03:30 am",
    240: "04:00 am",
    270: "04:30 am",
    300: "05:00 am",
    330: "05:30 am",
    360: "06:00 am",
    390: "06:30 am",
    420: "07:00 am",
    450: "07:30 am",
    480: "08:00 am",
    510: "08:30 am",
    540: "09:00 am",
    570: "09:30 am",
    600: "10:00 am",
    630: "10:30 am",
    660: "11:00 am",
    690: "11:30 am",
    720: "12:00 pm",
    750: "12:30 pm",
    780: "01:00 pm",
    810: "01:30 pm",
    840: "02:00 pm",
    870: "02:30 pm",
    900: "03:00 pm",
    930: "03:30 pm",
    960: "04:00 pm",
    990: "04:30 pm",
    1020: "05:00 pm",
    1050: "05:30 pm",
    1080: "06:00 pm",
    1110: "06:30 pm",
    1140: "07:00 pm",
    1170: "07:30 pm",
    1200: "08:00 pm",
    1230: "08:30 pm",
    1260: "09:00 pm",
    1290: "09:30 pm",
    1320: "10:00 pm",
    1350: "10:30 pm",
    1380: "11:00 pm",
    1410: "11:30 pm",
  };

  useEffect(() => {
    if (!restaurantId) return;

    const checkOnlinePayment = async () => {
      const resp = await getOnlinePaymentStatus(restaurantId);
      if (resp?.onlinePayment) {
        setEnableOnlinePayment(true);
      }
    };

    const fetchDeliverySettings = async () => {
      const settings = await getDeliverySettings(restaurantId);
      setConfig(settings);
    };

    checkOnlinePayment();
    fetchDeliverySettings();
  }, [restaurantId]);

  const nextBookingDates = useMemo(() => {
    const nextBookingDates: {
      label: string;
      desc: string;
      datetime: Date;
    }[] = [];

    if (config && config.length > 0) {
      //const dayOfWeek = new Date().getDay();
      const settings = config?.[0];
      if (settings && settings.advanceOrder) {
        let maxDays = settings.advanceOrderDays ?? 0;
        let dayCount = 0;

        while (maxDays > 0) {
          const dateTime = new Date();
          dateTime.setDate(dateTime.getDate() + dayCount);

          nextBookingDates.push({
            label: dayCount == 0 ? "Today" : moment(dateTime).format("dddd"),
            desc: moment(dateTime).format("DD MMM"),
            datetime: dateTime,
          });
          maxDays -= 1;
          dayCount += 1;
        }
      }
    }

    return nextBookingDates;
  }, [config]);

  useEffect(() => {
    if (nextBookingDates.length > 0 && !selectedDate) {
      setSelectedDate(nextBookingDates[0].datetime);
    }
  }, [nextBookingDates]);

  const isToday = useMemo(() => {
    return (
      moment(new Date()).format("DD-MM-YYYY") ==
      moment(selectedDate).format("DD-MM-YYYY")
    );
  }, [selectedDate]);

  const timeSlots = useMemo(() => {
    const timeSlots: {
      title: string;
      slots: {
        value: number;
        label: string;
        enabled: boolean;
      }[];
    }[] = [];

    if (selectedDate) {
      const dayOfWeek = selectedDate.getDay();
      const settings = config?.[0];
      const timeslot = settings.slots.find((c) => c.weekDay == dayOfWeek);
      if (timeslot && timeslot.slots) {
        if (timeslot.slots && timeslot.slots.length > 0) {
          const isToday =
            moment(new Date()).format("DD-MM-YYYY") ==
            moment(selectedDate).format("DD-MM-YYYY");

          const interval = 30;
          timeslot.slots.forEach((slot) => {
            let start = slot.start ?? 0;
            let end = slot.end ?? 0;

            if (isToday) {
              // Apply today logic
              const curTime =
                new Date().getHours() * 60 + new Date().getMinutes();
              const nextSlot = curTime + interval;
              while (end > start && start < nextSlot) {
                start += 30;
              }

              const availSlot: {
                title: string;
                slots: {
                  value: number;
                  label: string;
                  enabled: boolean;
                }[];
              } = {
                title: slot.name,
                slots: [],
              };

              if (start >= nextSlot && start <= end) {
                while (start <= end) {
                  availSlot.slots.push({
                    value: start,
                    label: intervalSlots[start] ?? "NA",
                    enabled: true,
                  });
                  start += 30;
                }
              }

              if (availSlot.slots.length > 0) {
                timeSlots.push(availSlot);
              }
            } else {
              if (start <= end) {
                const availSlot: {
                  title: string;
                  slots: {
                    value: number;
                    label: string;
                    enabled: boolean;
                  }[];
                } = {
                  title: slot.name,
                  slots: [],
                };

                while (start <= end) {
                  availSlot.slots.push({
                    value: start,
                    label: intervalSlots[start] ?? "NA",
                    enabled: true,
                  });
                  start += interval;
                }

                if (availSlot.slots.length > 0) {
                  timeSlots.push(availSlot);
                }
              }
            }
          });
        }
      }
    }

    return timeSlots;
  }, [selectedDate]);

  const sendRequestToWaiter = async (action: string) => {
    await requestWaiter(action);
    alert("Your request has been sent");
  };

  const initPayment = async () => {
    const resp = await getPaymentCredentials();
    // Create payment
    const payment = await createPaymentOrder(finalTotal * 100);
    const options: RazorpayOrderOptions = {
      key: resp.key,
      amount: finalTotal * 100, // Amount in paise
      currency: "INR",
      name: `Fuvii Order - ${groupId}`,
      description: "Online Order Payment",
      order_id: payment.id, // Generate order_id on server
      handler: (response) => {
        if (response.razorpay_payment_id) {
          onPaymentSuccess(
            response.razorpay_payment_id,
            deliveryAddress.address,
            selectedDate && selectedTime
              ? new Date(
                  selectedDate.getFullYear(),
                  selectedDate.getMonth(),
                  selectedDate.getDate(),
                  Math.floor(selectedTime / 60),
                  Math.floor(selectedTime % 60),
                  0
                ).toISOString()
              : undefined
          );
        } else {
          onPaymentFailed();
        }
      },
    };
    const razorpayInstance = new Razorpay(options);
    razorpayInstance.open();

    // if (enableOnlinePayment) {
    //   // const resp = await getUserCountryCode(userId);
    //   // if (resp?.code?.toString() == '966') {
    //   //   alert('Online payments currently not available. Please make payment at the counter.');
    //   //   return;
    //   // }
    //   // redirect to phonepe
    //   window.location.href = `https://api.fuvii.com/phonepe/create/order?amount=${finalTotal}`;
    // }
  };

  return (
    <div className="fixed w-full h-dvh bg-black/50 left-0 top-0 z-50">
      <div className="bg-white w-full h-full overflow-auto sm:max-w-[75%] mx-auto p-5 flex flex-col">
        <div className="flex flex-row items-center">
          <h3 className="flex-1 text-base font-semibold">
            Make Online Payment
          </h3>
          <IoClose size={25} color="#000" onClick={() => onClose()} />
        </div>
        <div className="flex flex-col flex-1 overflow-auto mt-4">
          <div className="flex flex-col gap-2">
            {/* <p className="text-lg font-semibold">Payable Amount: ₹{finalTotal}</p> */}
            <div className="flex flex-row items-center">
              <p className="text-sm font-normal flex-1">Subtotal</p>
              <p>₹{finalSubtotal.toFixed(2)}</p>
            </div>
            <div className="flex flex-row items-center">
              <p className="text-sm font-normal flex-1">Discounts</p>
              <p>₹{finalDiscounts.toFixed(2)}</p>
            </div>
            <div className="flex flex-row items-center">
              <p className="text-sm font-normal flex-1">Taxes</p>
              <p>₹{finalTaxes.toFixed(2)}</p>
            </div>
            {deliveryCharges > 0 && (
              <div className="flex flex-row items-center">
                <p className="text-sm font-normal flex-1">Delivery Charges</p>
                <p>₹{deliveryCharges.toFixed(2)}</p>
              </div>
            )}
            <p className="text-2xl font-semibold">Order Total: ₹{finalTotal}</p>
            {orderType == "delivery" && (
              <div className="mt-3">
                <p className="text-sm font-semibold">Delivery Address</p>
                <input
                  type="text"
                  placeholder="Door No / Building / Flat No (optional)"
                  className="w-full text-base border-solid border-[1px] border-black/30 rounded-md p-3 mt-2"
                />
                <p className="text-sm mt-2">{deliveryAddress.address}</p>
              </div>
            )}
            <div className="flex flex-col my-3 border-solid border-[1px] border-[#bbb] rounded-md p-4">
              <h3 className="text-base font-bold">
                Schedule your {orderType == "takeout" ? "Pickup" : "Delivery"}
              </h3>
              <p className="text-xs">Choose date & time below</p>
              <div className="flex flex-row whitespace-nowrap overflow-auto w-full mt-4 gap-3">
                {nextBookingDates.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSelectedTime(null);
                      setSelectedDate(item.datetime);
                    }}
                    className={`border-solid border-[1px] ${
                      selectedDate?.getTime() == item.datetime.getTime()
                        ? "border-fuviiblue bg-fuviiblue text-white"
                        : " border-black/50 text-black"
                    } rounded-xl px-4 py-2 text-base`}
                  >
                    <p className="text-xs">{item.label}</p>
                    <p className="text-sm font-semibold">{item.desc}</p>
                  </button>
                ))}
              </div>
              <div className="flex flex-col gap-3 w-full mt-4">
                <div className="flex flex-col gap-2.5 mt-3">
                  {timeSlots.length == 0 && (
                    <p className="text-sm font-semibold">
                      {isToday
                        ? "All booking slots for today are closed. Please select a different time or date"
                        : "Reservations are not available for this date. Please choose another day."}
                    </p>
                  )}
                  {timeSlots.map((item, idx) => (
                    <div
                      key={idx}
                      className="border-solid border-[1px] border-black/20 rounded-md p-3.5"
                    >
                      <h4 className="text-sm font-semibold">{item.title}</h4>
                      <div className="flex flex-row items-center gap-2.5 flex-wrap overflow-auto mt-3">
                        {item.slots.map((slot) =>
                          slot.enabled ? (
                            <button
                              key={slot.value}
                              onClick={() => setSelectedTime(slot.value)}
                              className={`border-solid border-[1px] ${
                                slot.value == selectedTime
                                  ? "border-fuviiblue bg-fuviiblue text-white"
                                  : " border-black/50 text-black"
                              } rounded-md px-4 py-2 text-sm`}
                            >
                              {slot.label}
                            </button>
                          ) : (
                            <button
                              key={slot.value}
                              className={`border-solid border-[1px] bg-black/20 border-black/20 text-black/50 rounded-md px-4 py-2 text-sm`}
                            >
                              {slot.label}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <>
              <button
                onClick={() => {
                  if (!selectedDate) {
                    toast.error("Valid pickup / delivery date is required");
                    return;
                  }
                  if (!selectedTime) {
                    toast.error("Valid pickup / delivery time is required");
                    return;
                  }

                  initPayment();
                }}
                className="bg-[var(--button-bg)] text-[var(--button-text)] w-full text-base font-semibold rounded-md py-3"
              >
                <p>Make Online Payment</p>
                <p className="text-xs font-normal">
                  UPI, Credit / Debit Card, Netbanking
                </p>
              </button>
              {orderType == "dinein" && (
                <div className="w-full mt-3">
                  <button
                    onClick={() => sendRequestToWaiter("cashrequest")}
                    className="w-full text-sm font-semibold text-black/50 rounded-md"
                  >
                    <p>Pay via Cash</p>
                  </button>
                  <button
                    onClick={() => sendRequestToWaiter("cardmachinerequest")}
                    className="w-full text-sm font-semibold text-black/50 rounded-md mt-2"
                  >
                    <p>Pay via Card Swipe Machine</p>
                  </button>
                </div>
              )}
            </>
            {/*enableOnlinePayment ? (
            <>
              <button
                onClick={() => initPayment()}
                className="bg-fuviigreen w-full text-base font-semibold text-white rounded-md py-3"
              >
                <p>Make Online Payment</p>
                <p className="text-xs font-normal">UPI, Credit / Debit Card, Netbanking</p>
              </button>
              {orderType == 'dinein' && (
                <div className="w-full mt-3">
                  <button
                    onClick={() => sendRequestToWaiter('cashrequest')}
                    className="w-full text-sm font-semibold text-black/50 rounded-md"
                  >
                    <p>Pay via Cash</p>
                  </button>
                  <button
                    onClick={() => sendRequestToWaiter('cardmachinerequest')}
                    className="w-full text-sm font-semibold text-black/50 rounded-md mt-2"
                  >
                    <p>Pay via Card Swipe Machine</p>
                  </button>
                </div>
              )}
            </>
          ) : (
            orderType == 'dinein' && (
              <div className="w-full mt-3">
                <button
                  onClick={() => sendRequestToWaiter('cashrequest')}
                  className="w-full text-sm font-bold text-black/80 rounded-md border-solid border-[1px] border-black/50 py-2"
                >
                  <p>Pay Cash</p>
                </button>
                <button
                  onClick={() => sendRequestToWaiter('cardmachinerequest')}
                  className="w-full text-sm font-bold text-black/80 rounded-md mt-5 border-solid border-[1px] border-black/50 py-2"
                >
                  <p>Pay via Card Swipe Machine</p>
                </button>
              </div>
            )
          )*/}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MakePayment;
