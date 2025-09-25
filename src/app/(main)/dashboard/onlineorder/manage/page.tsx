"use client";

import {
  assignDriverForOnlineOrder,
  cancelOnlineOrder,
  completeOnlineOrder,
  getLocalStaff,
  getOnlineOrders,
  updateOnlineOrder,
} from "../../api";
import { useRestaurant } from "../../context/restaurant_context";
import { LocalStaff, OrderData } from "../../types";
import moment from "moment-timezone";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { format } from "timeago.js";

export default function ManageOnlineOrders() {
  const [newOrders, setNewOrders] = useState<OrderData[]>([]);
  const [inPreperation, setInPreparation] = useState<OrderData[]>([]);
  const [dispatchReady, setDispatchReady] = useState<OrderData[]>([]);
  const [staff, setStaff] = useState<LocalStaff[]>([]);
  const [selectedStaff, setSelectedStaff] = useState<LocalStaff | null>(null);
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (!restaurant) return;

    const timer = setInterval(() => {
      loadOrders();
    }, 10000);
    // Init
    loadOrders();
    loadStaff();

    return () => {
      clearInterval(timer);
    };
  }, [restaurant]);

  const loadStaff = async () => {
    if (!restaurant) return;

    const data = await getLocalStaff(restaurant.id);
    setStaff(data);
  };

  const loadOrders = async () => {
    if (!restaurant) return;
    const resp: OrderData[] = await getOnlineOrders(restaurant.id);
    if (resp) {
      const newSales: OrderData[] = [];
      const inPrepSales: OrderData[] = [];
      const readyDispSales: OrderData[] = [];

      resp.forEach((sale) => {
        if (sale.status == "running") {
          if (sale.aggregatorStatus == "new") {
            newSales.push(sale);
          } else if (sale.aggregatorStatus == "accepted") {
            inPrepSales.push(sale);
          } else if (sale.aggregatorStatus == "foodready") {
            readyDispSales.push(sale);
          }
        }
      });

      setNewOrders(newSales);
      setInPreparation(inPrepSales);
      setDispatchReady(readyDispSales);
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <h3 className="text-lg font-semibold text-black">Manage Online Orders</h3>
      <div className="flex-1 flex flex-col sm:flex-row items-start w-full gap-5 mt-3">
        <div className="flex-1 p-3 border-solid border-[1px] border-black/30 rounded-md h-full w-full sm:overflow-auto">
          <div className="flex flex-col">
            <h2 className="text-base font-semibold flex-1">New Orders</h2>
            <div className="flex flex-col mt-2 gap-2">
              {newOrders.length == 0 && (
                <p className="text-sm mt-3 text-center">No orders found.</p>
              )}
              {newOrders.map((sale) => (
                <div
                  key={sale.id}
                  className="border-solid border-[1px] border-fuviiblue rounded-md p-2"
                >
                  <div className="flex flex-row items-center">
                    <h3 className="text-base font-semibold flex-1">
                      {sale.orderType.name}
                    </h3>
                    <p className="text-base font-semibold">₹{sale.total}</p>
                  </div>
                  <p className="text-xs font-medium">
                    {format(new Date(sale.createdAt))}
                  </p>
                  <p className="text-base font-normal mt-2">
                    {sale.customer.name}, {sale.customer.mobile}
                  </p>
                  {sale.deliveryTime && (
                    <p className="text-base">
                      Pickup / Delivery Time:{" "}
                      {moment(sale.deliveryTime)
                        .tz("asia/calcutta")
                        .format("DD-MM-YYYY hh:mm a")}
                    </p>
                  )}
                  {sale.deliveryAddress && (
                    <p className="text-xs mt-1">
                      <strong>Deliver To:</strong> {sale.deliveryAddress}
                    </p>
                  )}
                  <p className="text-xs font-medium underline mt-3">
                    Ordered Items:
                  </p>
                  <div className="flex flex-col">
                    {sale.items.map((mi) => (
                      <div
                        key={mi.id}
                        className="border-solid border-b-[1px] border-b-[#ccc] py-1.5"
                      >
                        <p className="text-base">
                          {mi.item.name} x <strong>{mi.subQuantity}</strong>
                        </p>
                        {mi.modifierText && (
                          <p className="text-xs">{mi.modifierText}</p>
                        )}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={async () => {
                      const resp = confirm("Do you want to accept this order?");
                      if (resp) {
                        if (!restaurant) return;

                        await updateOnlineOrder({
                          restaurantId: restaurant.id,
                          orderId: sale.id,
                          status: "accepted",
                        });

                        toast.success("Order successfully updated");
                        loadOrders();
                      }
                    }}
                    className="w-full text-white text-sm font-medium bg-fuviiblue rounded-md py-2 mt-2"
                  >
                    Send to Kitchen
                  </button>
                  <button
                    onClick={async () => {
                      const resp = confirm("Do you want to cancel this order?");
                      if (resp) {
                        if (!restaurant) return;

                        await cancelOnlineOrder({
                          restaurantId: restaurant.id,
                          orderId: sale.id,
                        });

                        toast.success("Order successfully updated");
                        loadOrders();
                      }
                    }}
                    className="w-full text-fuviiblue underline text-xs font-medium mt-2"
                  >
                    Cancel Order
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex-1 p-3 border-solid border-[1px] border-black/30 rounded-md sm:h-full w-full sm:overflow-auto">
          <div className="flex flex-col">
            <h2 className="text-base font-semibold flex-1">In Preparation</h2>
            <div className="flex flex-col mt-2 gap-2">
              {inPreperation.length == 0 && (
                <p className="text-sm mt-3 text-center">No orders found.</p>
              )}
              {inPreperation.map((sale) => (
                <div
                  key={sale.id}
                  className="border-solid border-[1px] border-fuviiblue rounded-md p-2"
                >
                  <div className="flex flex-row items-center">
                    <h3 className="text-base font-semibold flex-1">
                      {sale.orderType.name}
                    </h3>
                    <p className="text-base font-semibold">₹{sale.total}</p>
                  </div>
                  <p className="text-xs font-medium">
                    {format(new Date(sale.createdAt))}
                  </p>
                  <p className="text-base font-normal mt-2">
                    {sale.customer.name}, {sale.customer.mobile}
                  </p>
                  {sale.deliveryTime && (
                    <p className="text-base">
                      Pickup / Delivery Time:{" "}
                      {moment(sale.deliveryTime)
                        .tz("asia/calcutta")
                        .format("DD-MM-YYYY hh:mm a")}
                    </p>
                  )}

                  <p className="text-xs font-medium underline mt-3">
                    Ordered Items:
                  </p>
                  <div className="flex flex-col">
                    {sale.items.map((mi) => (
                      <div
                        key={mi.id}
                        className="border-solid border-b-[1px] border-b-[#ccc] py-1.5"
                      >
                        <p className="text-sm">
                          {mi.item.name} x <strong>{mi.subQuantity}</strong>
                        </p>
                        {mi.modifierText && (
                          <p className="text-xs">{mi.modifierText}</p>
                        )}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={async () => {
                      const resp = confirm(
                        "Do you want to update this order status?"
                      );
                      if (resp) {
                        if (!restaurant) return;

                        await updateOnlineOrder({
                          restaurantId: restaurant.id,
                          orderId: sale.id,
                          status: "foodready",
                        });

                        toast.success("Order successfully updated");
                        loadOrders();
                      }
                    }}
                    className="w-full text-white text-sm font-medium bg-fuviiblue rounded-md py-2 mt-2"
                  >
                    Mark Food Ready
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex-1 p-3 border-solid border-[1px] border-black/30 rounded-md sm:h-full w-full sm:overflow-auto">
          <div className="flex flex-col">
            <h2 className="text-base font-semibold flex-1">
              Ready for Dispatch
            </h2>
            <div className="flex flex-col mt-2 gap-2">
              {dispatchReady.length == 0 && (
                <p className="text-sm mt-3 text-center">No orders found</p>
              )}
              {dispatchReady.map((sale) => (
                <div
                  key={sale.id}
                  className="border-solid border-[1px] border-fuviiblue rounded-md p-2"
                >
                  <div className="flex flex-row items-center">
                    <h3 className="text-base font-semibold flex-1">
                      {sale.orderType.name}
                    </h3>
                    <p className="text-base font-semibold">₹{sale.total}</p>
                  </div>
                  <p className="text-xs font-medium">
                    {format(new Date(sale.createdAt))}
                  </p>
                  <p className="text-base font-normal mt-2">
                    {sale.customer.name}, {sale.customer.mobile}
                  </p>
                  {sale.deliveryTime && (
                    <p className="text-base">
                      Pickup / Delivery Time:{" "}
                      {moment(sale.deliveryTime)
                        .tz("asia/calcutta")
                        .format("DD-MM-YYYY hh:mm a")}
                    </p>
                  )}
                  {sale.deliveryAddress && (
                    <p className="text-xs mt-1">
                      <strong>Deliver To:</strong> {sale.deliveryAddress}
                    </p>
                  )}
                  {sale.orderType.attribute == "delivery" &&
                    sale.aggregatorRiderInfo && (
                      <h4 className="text-sm font-normal mt-3">
                        <strong>Assigned Driver:</strong>{" "}
                        {sale.aggregatorRiderInfo.name},{" "}
                        {sale.aggregatorRiderInfo.mobile}
                      </h4>
                    )}

                  <p className="text-xs font-medium underline mt-3">
                    Ordered Items:
                  </p>
                  <div className="flex flex-col">
                    {sale.items.map((mi) => (
                      <div
                        key={mi.id}
                        className="border-solid border-b-[1px] border-b-[#ccc] py-1.5"
                      >
                        <p className="text-sm">
                          {mi.item.name} x <strong>{mi.subQuantity}</strong>
                        </p>
                        {mi.modifierText && (
                          <p className="text-xs">{mi.modifierText}</p>
                        )}
                      </div>
                    ))}
                  </div>
                  {sale.orderType.attribute == "delivery" &&
                    !sale.aggregatorRiderInfo && (
                      <div className="flex flex-col mt-3">
                        <h4 className="text-sm font-semibold">
                          Assign a Driver
                        </h4>
                        <select
                          value={selectedStaff?.id}
                          onChange={(e) =>
                            setSelectedStaff(
                              staff.find((t) => t.id == e.target.value) || null
                            )
                          }
                          className="w-full outline outline-[1px] outline-black/30 rounded-md p-2.5 text-sm custom_indent"
                        >
                          <option value={""}>Choose Driver</option>
                          {staff.map((s) => (
                            <option value={s.id} key={s.id}>
                              {s.name}, {s.mobile}
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={async () => {
                            if (!selectedStaff) {
                              toast.error("Please select a driver");
                              return;
                            }
                            const resp = confirm(
                              `Do you want to assign ${selectedStaff?.name} for this order?`
                            );
                            if (resp) {
                              if (!restaurant) return;

                              await assignDriverForOnlineOrder({
                                restaurantId: restaurant.id,
                                orderId: sale.id,
                                name: selectedStaff.name,
                                mobile: selectedStaff.mobile,
                              });

                              toast.success("Order successfully updated");
                              loadOrders();
                            }
                          }}
                          className="w-full text-white text-sm font-medium bg-black rounded-md py-2 mt-2"
                        >
                          Assign Driver
                        </button>
                      </div>
                    )}
                  <button
                    onClick={async () => {
                      const resp = confirm(
                        "Do you want to complete this order status?"
                      );
                      if (resp) {
                        if (!restaurant) return;

                        await completeOnlineOrder({
                          restaurantId: restaurant.id,
                          orderId: sale.id,
                        });

                        toast.success("Order successfully updated");
                        loadOrders();
                      }
                    }}
                    className="w-full text-white text-sm font-medium bg-fuviiblue rounded-md py-2 mt-2"
                  >
                    Dispatched
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
