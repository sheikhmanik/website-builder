import {
  createPaymentOrder,
  getOnlinePaymentStatus,
  getPaymentCredentials,
  getUserCountryCode,
} from "../../../order-online/api";
import { useFirebase } from "../../../order-online/context/firebase_context";
import { useUser } from "../../../order-online/context/user_context";
import useStateProvider from "../../../order-online/store/state_provider";
import { FC, useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { useRazorpay, RazorpayOrderOptions } from "react-razorpay";

type Props = {
  onClose: () => void;
  onPaymentSuccess: (paymentId: string, deliveryAddress?: string) => void;
  onPaymentFailed: () => void;
};

const MakePayment: FC<Props> = ({
  onClose,
  onPaymentFailed,
  onPaymentSuccess,
}) => {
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

  useEffect(() => {
    if (!restaurantId) return;

    const checkOnlinePayment = async () => {
      const resp = await getOnlinePaymentStatus(restaurantId);
      if (resp?.onlinePayment) {
        setEnableOnlinePayment(true);
      }
    };

    checkOnlinePayment();
  }, [restaurantId]);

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
            deliveryAddress.address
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
    <div className="fixed w-full h-dvh bg-white left-0 top-0 z-50 p-5 flex flex-col">
      <div className="flex flex-row items-center">
        <h3 className="flex-1 text-base font-semibold">Make Online Payment</h3>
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
              <p className="text-sm mt-1">{deliveryAddress.address}</p>
            </div>
          )}
          <>
            <button
              onClick={() => initPayment()}
              className="bg-fuviigreen w-full text-base font-semibold text-white rounded-md py-3"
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
  );
};

export default MakePayment;
