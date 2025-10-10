"use client";
import { getConnections } from "../../api";
import { useAuth } from "../../context/auth_context";
import { useSupabase } from "../../context/supabase_context";
import useStateProvider from "../../state_provider";
import { useEffect } from "react";

export default function InteractiveDining() {
  const groupIds = useStateProvider((state) => state.groupIds);
  const cart = useStateProvider((state) => state.cart);
  const kotQueue = useStateProvider((state) => state.kotQueue);
  const items = useStateProvider((state) => state.items);
  const { token } = useAuth();
  const { updateExistingConnection } = useSupabase();

  useEffect(() => {
    getExistingConnections();
  }, [token]);

  const getExistingConnections = async () => {
    if (!token) return;
    const resp: { groupId: number }[] = await getConnections(token, "running");
    // Update cart
    if (resp && resp.length > 0) {
      for (let i = 0; i < resp.length; i++) {
        if (!groupIds.includes(resp[i].groupId))
          await updateExistingConnection(resp[i].groupId);
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <h3 className="text-xl font-semibold text-black">Interactive Ordering</h3>
      <div className="mt-5 grid grid-cols-3 gap-5">
        {groupIds.map((groupId) => (
          <div
            key={groupId}
            className="border-solid border-[1px] border-black/30 rounded-md p-3.5"
          >
            <div className=" bg-black/15 text-black rounded-md py-1.5 px-2.5 border-solid border-[1px] border-[#bbb]">
              <div className="flex flex-row">
                <div className="flex-1">
                  <h3 className="text-sm font-semibold flex-1">
                    {cart[groupId]?.orderType?.toUpperCase()}
                  </h3>
                  <p className="text-xs">
                    {cart[groupId]?.guestCount} Guest(s)
                  </p>
                </div>
                {cart[groupId]?.orderType?.toLowerCase() == "dinein" &&
                  cart[groupId]?.tableName?.toLowerCase() != "na" && (
                    <p className="text-white bg-fuviiblue flex items-center text-base font-medium px-4 rounded-md">
                      {cart[groupId]?.tableName}
                    </p>
                  )}
              </div>
            </div>
            <p className="text-xs mt-3">Order #: {groupId}</p>
            <p className="text-xs mt-1">
              Customer: {cart[groupId]?.customerName}
            </p>
            <p className="text-sm mt-3">
              Total Amount:{" "}
              <strong>
                ₹
                {(cart[groupId]?.total ?? 0) +
                  kotQueue[groupId]?.reduce((acc, kot) => acc + kot.total, 0)}
              </strong>
            </p>

            <div className="p-3 border-solid border-[1px] border-[#ccc] rounded-md mt-3">
              <div className="flex flex-row items-center">
                <p className="text-xs font-medium underline flex-1">
                  Currently Ordering Items:
                </p>
                <p>
                  <strong>₹{cart[groupId]?.total}</strong>
                </p>
              </div>
              <div className="flex flex-col">
                {!items[groupId] ||
                  (Object.keys(items[groupId]).length == 0 && (
                    <p>No items added yet.</p>
                  ))}
                {Object.keys(items[groupId] || {})?.map((key) => (
                  <p
                    key={key}
                    className="text-sm capitalize border-solid border-b-[#ccc] border-b-[1px] py-1.5"
                  >
                    {items[groupId][key].item.name.toLowerCase()} x{" "}
                    {items[groupId][key].quantity}
                  </p>
                ))}
              </div>
            </div>

            {kotQueue[groupId] && (
              <div className="p-3 border-solid border-[1px] border-[#ccc] rounded-md mt-3">
                <p className="text-xs font-medium underline">
                  Previously Ordered Items:
                </p>
                <div className="mt-3 flex flex-col gap-5">
                  {kotQueue[groupId].map((kot, idx) => (
                    <div
                      key={kot.kotId}
                      className="border-solid border-[1px] border-[#ccc] rounded-md p-3"
                    >
                      <>
                        <div className="flex flex-row items-center">
                          <div className="flex-1">
                            <h4 className="text-xs font-medium">
                              KOT No: #{idx + 1}
                            </h4>
                            <p className="text-xs mb-2">Status: {kot.status}</p>
                          </div>
                          <p>
                            <strong>₹{kot.total}</strong>
                          </p>
                        </div>
                        {Object.keys(kot.cart || {})?.map((key) => (
                          <p
                            key={key}
                            className="text-sm capitalize border-solid border-b-[#ccc] border-b-[1px] py-1.5"
                          >
                            {kot.cart[key].item.name.toLowerCase()} x{" "}
                            {kot.cart[key].quantity}
                          </p>
                        ))}
                      </>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* <div className="flex flex-row items-center gap-2 mt-2">
              {cart[groupId]?.orderType?.toLowerCase() == "dinein" &&
                cart[groupId]?.tableName?.toLowerCase() == "na" && (
                  <button className="flex-1 bg-black py-2.5 text-white text-xs font-medium rounded-md">
                    Assign Table
                  </button>
                )}
              <button className="flex-1 bg-fuviigreen py-2.5 text-white text-xs font-medium rounded-md">
                Add More Items
              </button>
            </div> */}
          </div>
        ))}
      </div>
    </div>
  );
}
