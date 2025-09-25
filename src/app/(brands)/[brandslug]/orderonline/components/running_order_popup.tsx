import { useAlert } from "../context/alert_context";
import { useFirebase } from "../context/firebase_context";
import useStateProvider from "../store/state_provider";
import { FC } from "react";
import { IoClose } from "react-icons/io5";
import { toast } from "react-toastify";

type Props = {
  newOrderType?: string;
  onClose: (runCallback?: boolean) => void;
  onCallback: () => void;
};

const RunningOrderPopup: FC<Props> = ({
  onClose,
  newOrderType,
  onCallback,
}) => {
  const restaurantId = useStateProvider((state) => state.restaurantId);
  const brandId = useStateProvider((state) => state.brandId);
  const tableName = useStateProvider((state) => state.tableName);
  const orderType = useStateProvider((state) => state.orderType);
  const kotQueue = useStateProvider((state) => state.kotQueue);
  const { showAlert } = useAlert();
  const { requestCancelToMerchant, requestCancelOrder } = useFirebase();

  return (
    <div className="fixed w-full h-dvh bg-black/30 left-0 top-0 z-50">
      <div className="absolute left-0 bottom-0 w-full bg-white p-5 min-h-96">
        <div className="flex flex-row items-center">
          <h3 className="flex-1 text-base font-semibold">
            {orderType.toUpperCase()} order detected!
          </h3>
          <IoClose size={25} color="#000" onClick={() => onClose(false)} />
        </div>
        {/* <p className="text-base font-normal mt-3">
          It looks like you already have an active order at another table. To continue, please
          complete or close your existing order before placing a new one.
        </p> */}
        <p className="text-base font-normal mt-3">
          You have already started a {orderType} order. Do you want to cancel it
          and start a new {newOrderType} order?
        </p>
        <button
          onClick={async () => {
            showAlert(null);
            if ((kotQueue?.length ?? 0) > 0) {
              //alert("Since order sent to the merchant you cannot cancel this order. We ");
              showAlert({
                title: "Alert",
                message:
                  "You cannot cancel this order as it is already sent to the merchant. You can request the merchant to cancel this order.",
                buttons: [
                  {
                    label: "Send Cancel Request",
                    onClick: async () => {
                      showAlert(null);
                      await requestCancelToMerchant();
                      toast.success("Request has been sent");
                    },
                  },
                  {
                    label: "Close",
                    onClick: () => {
                      showAlert(null);
                    },
                    style: "bg-[#ddd] text-black",
                  },
                ],
              });
              return;
            }

            await requestCancelOrder();
            onCallback();
            onClose();
          }}
          className="bg-[#7061f0] text-sm font-semibold text-white w-full rounded-md py-3 mt-4"
        >
          {/* View Running Order */}
          Cancel {orderType} and Switch
        </button>
        <button
          onClick={() => {
            showAlert(null);
            onClose(false);
            // push(
            //   `/order/?restaurantId=${restaurantId}&brandId=${brandId}&orderType=${orderType}&tableName=${tableName}`
            // );
          }}
          className="bg-white  border-solid border-[1px] border-[#7061f0] text-sm font-semibold text-[#7061f0] w-full rounded-md py-3 mt-4"
        >
          {/* View Running Order */}
          continue with {orderType}
        </button>
      </div>
    </div>
  );
};

export default RunningOrderPopup;
