"use client";
import {
  getOnlineOrderSettings,
  getOrderTypes,
  saveOnlineOrderSettings,
  updateOrderTypeStatus,
} from "../../api";
import Loading from "../../components/loading";
import Switch from "../../components/switch";
import { useRestaurant } from "../../context/restaurant_context";
import { DeliverySettingData, OrderTypeData } from "../../types";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function OnlineOrderSettings() {
  const [loading, setLoading] = useState(false);
  const [id, setId] = useState<string | null>(null);
  const [advanceOrder, setAdvanceOrder] = useState(false);
  const [advanceOrderDays, setAdvanceOrderDays] = useState(1);
  const [deliveryValidation, setDeliveryValidation] = useState("distance");
  const [deliveryDistance, setDeliveryDistance] = useState(0);
  const [deliveryPincodes, setDeliveryPincodes] = useState("");
  const [orderTypes, setOrderTypes] = useState<OrderTypeData[]>([]);
  const [data, setData] = useState<DeliverySettingData[]>([]);
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (!restaurant) return;
    loadOrderTypes();
  }, [restaurant]);

  useEffect(() => {
    if (!restaurant) return;

    setData(
      weekDays.map((d) => ({
        weekDay: d.id,
        name: d.name,
        isOn: true,
        slots: [
          {
            name: "",
            start: null,
            end: null,
          },
        ],
      }))
    );

    loadDeliverySettings();
  }, [restaurant]);

  const loadOrderTypes = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp = await getOrderTypes(restaurant.brandId);
    setOrderTypes(resp);
    setLoading(false);
  };

  const loadDeliverySettings = async () => {
    if (!restaurant) return;
    const resp: {
      id: string;
      deliveryValidation: string;
      deliveryPincodes: string[];
      deliveryDistance: number;
      advanceOrder: boolean;
      advanceOrderDays: number;
      slots: {
        weekDay: number;
        name: string;
        isOn: boolean;
        slots: {
          name: string;
          start: number | null;
          end: number | null;
        }[];
      }[];
    }[] = await getOnlineOrderSettings(restaurant.id);
    if (resp && resp.length > 0) {
      const newData = [...data];
      resp.forEach((s) => {
        setId(s.id);
        setAdvanceOrder(s.advanceOrder);
        setAdvanceOrderDays(s.advanceOrderDays);
        setDeliveryValidation(s.deliveryValidation);
        setDeliveryDistance(s.deliveryDistance);
        setDeliveryPincodes(s.deliveryPincodes?.join(", "));

        s.slots.forEach((item) => {
          newData[item.weekDay] = {
            ...item,
            name: weekDays.find((w) => w.id == item.weekDay)?.name ?? "NA",
          };
        });
      });
      setData(newData);
    }
  };

  const onUpdateOrderTypeStatus = async (
    orderTypeId: string,
    status: boolean
  ) => {
    if (!restaurant) return;
    setLoading(true);
    await updateOrderTypeStatus({
      brandId: restaurant.brandId,
      id: orderTypeId,
      status,
    });
    loadOrderTypes();
  };

  const onSaveChanges = async () => {
    if (!restaurant) return;

    setLoading(true);
    await saveOnlineOrderSettings({
      id: id ?? undefined,
      restaurantId: restaurant.id,
      isOn: true,
      autoAcceptKot: false,
      deliveryValidation,
      deliveryDistance,
      deliveryPincodes: deliveryPincodes.split(",").map((t) => t.trim()),
      advanceOrder,
      advanceOrderDays,
      settings: data,
    });
    toast.success("Changes successfully updated");
    setLoading(false);
  };

  const weekDays = [
    { id: 0, name: "Sunday" },
    { id: 1, name: "Monday" },
    { id: 2, name: "Tuesday" },
    { id: 3, name: "Wednesday" },
    { id: 4, name: "Thursday" },
    { id: 5, name: "Friday" },
    { id: 6, name: "Saturday" },
  ];

  const bookingTimes = [
    { id: 0, name: "12:00 am" },
    { id: 30, name: "12:30 am" },
    { id: 60, name: "01:00 am" },
    { id: 90, name: "01:30 am" },
    { id: 120, name: "02:00 am" },
    { id: 150, name: "02:30 am" },
    { id: 180, name: "03:00 am" },
    { id: 210, name: "03:30 am" },
    { id: 240, name: "04:00 am" },
    { id: 270, name: "04:30 am" },
    { id: 300, name: "05:00 am" },
    { id: 330, name: "05:30 am" },
    { id: 360, name: "06:00 am" },
    { id: 390, name: "06:30 am" },
    { id: 420, name: "07:00 am" },
    { id: 450, name: "07:30 am" },
    { id: 480, name: "08:00 am" },
    { id: 510, name: "08:30 am" },
    { id: 540, name: "09:00 am" },
    { id: 570, name: "09:30 am" },
    { id: 600, name: "10:00 am" },
    { id: 630, name: "10:30 am" },
    { id: 660, name: "11:00 am" },
    { id: 690, name: "11:30 am" },
    { id: 720, name: "12:00 pm" },
    { id: 750, name: "12:30 pm" },
    { id: 780, name: "01:00 pm" },
    { id: 810, name: "01:30 pm" },
    { id: 840, name: "02:00 pm" },
    { id: 870, name: "02:30 pm" },
    { id: 900, name: "03:00 pm" },
    { id: 930, name: "03:30 pm" },
    { id: 960, name: "04:00 pm" },
    { id: 990, name: "04:30 pm" },
    { id: 1020, name: "05:00 pm" },
    { id: 1050, name: "05:30 pm" },
    { id: 1080, name: "06:00 pm" },
    { id: 1110, name: "06:30 pm" },
    { id: 1140, name: "07:00 pm" },
    { id: 1170, name: "07:30 pm" },
    { id: 1200, name: "08:00 pm" },
    { id: 1230, name: "08:30 pm" },
    { id: 1260, name: "09:00 pm" },
    { id: 1290, name: "09:30 pm" },
    { id: 1320, name: "10:00 pm" },
    { id: 1350, name: "10:30 pm" },
    { id: 1380, name: "11:00 pm" },
    { id: 1410, name: "11:30 pm" },
  ];

  return (
    <div className="w-full h-full flex flex-col">
      <h3 className="text-lg font-medium text-black">Online Order Settings</h3>
      <div className="mt-5 w-full">
        <div className="w-full max-w-2xl">
          {orderTypes
            .filter(
              (item) =>
                item.attribute == "takeout" || item.attribute == "delivery"
            )
            .map((item, idx) => (
              <div
                key={item.id}
                className="flex flex-row items-center gap-5 border-solid border-b-[1px] border-b-black/20 py-3"
              >
                <p className="text-base font-normal flex-1">{item.name}</p>
                <div className="flex-1 flex flex-row gap-1 items-center">
                  <p
                    className={`text-xs ${
                      !item.isOn ? "font-medium" : "font-normal text-black/50"
                    }`}
                  >
                    OFF
                  </p>
                  <Switch
                    value={item.isOn}
                    onChange={(status) =>
                      onUpdateOrderTypeStatus(item.id, status)
                    }
                  />
                  <p
                    className={`text-xs ${
                      item.isOn ? "font-medium" : "font-normal text-black/50"
                    }`}
                  >
                    ON
                  </p>
                </div>
              </div>
            ))}
          <div className="flex flex-row items-center gap-5 border-solid border-b-[1px] border-b-black/20 py-3">
            <p className="text-base font-normal flex-1">
              Allow customers to place advance orders
            </p>
            <div className="flex-1 flex flex-row gap-1 items-center">
              <p
                className={`text-xs ${
                  !advanceOrder ? "font-medium" : "font-normal text-black/50"
                }`}
              >
                OFF
              </p>
              <Switch
                value={advanceOrder}
                onChange={(status) => setAdvanceOrder(status)}
              />
              <p
                className={`text-xs ${
                  advanceOrder ? "font-medium" : "font-normal text-black/50"
                }`}
              >
                ON
              </p>
            </div>
          </div>
          <div className="flex flex-row items-center gap-5 mt-7">
            <p className="text-base font-normal flex-1">
              Set maximum days for advance orders
            </p>
            <select
              value={advanceOrderDays}
              onChange={(e) => setAdvanceOrderDays(+e.target.value)}
              className="flex-1 outline outline-[1px] outline-black/30 rounded-md p-3 text-base custom_indent"
            >
              <option value={1}>1 Day</option>
              <option value={2}>2 Days</option>
              <option value={3}>3 Days</option>
              <option value={4}>4 Days</option>
              <option value={5}>5 Days</option>
              <option value={6}>6 Days</option>
              <option value={7}>7 Days</option>
              <option value={10}>10 Days</option>
              <option value={14}>14 Days</option>
            </select>
          </div>
          <div className="flex flex-row items-center gap-5 border-solid border-t-[1px] border-t-black/20 pt-3 mt-5">
            <p className="text-base font-normal flex-1">
              Restrict delivery orders based on the distance from your
              restaurant
            </p>
            <div className="flex-1 flex flex-row gap-1 items-center">
              <p
                className={`text-xs ${
                  deliveryValidation == "zipcode"
                    ? "font-medium"
                    : "font-normal text-black/50"
                }`}
              >
                OFF
              </p>
              <Switch
                value={deliveryValidation == "distance"}
                onChange={(status) =>
                  setDeliveryValidation(status ? "distance" : "zipcode")
                }
              />
              <p
                className={`text-xs ${
                  deliveryValidation == "distance"
                    ? "font-medium"
                    : "font-normal text-black/50"
                }`}
              >
                ON
              </p>
            </div>
          </div>
          <div className="flex flex-row items-center gap-5 mt-5">
            <p className="text-base font-normal flex-1">
              Enter the maximum delivery distance from your restaurant (in KMs)
            </p>
            <input
              type="number"
              value={deliveryDistance || ""}
              onChange={(e) => setDeliveryDistance(+e.target.value)}
              className="flex-1 border-solid border-[1px] border-black/30 rounded-md p-3 text-base"
            />
          </div>
          <div className="flex items-center justify-center my-3">
            <p className="text-lg font-medium">(OR)</p>
          </div>
          <div className="flex flex-row items-center gap-5 border-solid border-t-[1px] border-t-black/20 pt-3 mt-5">
            <p className="text-base font-normal flex-1">
              Restrict delivery orders based on zipcodes / pincodes
            </p>
            <div className="flex-1 flex flex-row gap-1 items-center">
              <p
                className={`text-xs ${
                  deliveryValidation == "distance"
                    ? "font-medium"
                    : "font-normal text-black/50"
                }`}
              >
                OFF
              </p>
              <Switch
                value={deliveryValidation == "zipcode"}
                onChange={(status) =>
                  setDeliveryValidation(status ? "zipcode" : "distance")
                }
              />
              <p
                className={`text-xs ${
                  deliveryValidation == "zipcode"
                    ? "font-medium"
                    : "font-normal text-black/50"
                }`}
              >
                ON
              </p>
            </div>
          </div>
          <div className="flex flex-row items-center gap-5">
            <p className="text-base font-normal flex-1">
              Enter comma separated zipcodes / pincodes that your restaurant can
              deliver food
            </p>
            <textarea
              value={deliveryPincodes}
              onChange={(e) => setDeliveryPincodes(e.target.value)}
              className="flex-1 border-solid border-[1px] border-black/30 rounded-md p-3 text-base"
            ></textarea>
          </div>
          <div className="flex flex-row flex-wrap gap-4 mt-7 w-full">
            {data.map((day, idx) => (
              <div
                key={day.weekDay}
                className="flex flex-col w-full sm:w-[48%] border-solid border-[1px] border-[#ccc] bg-[#eee] p-3 rounded-md"
              >
                <div className="flex flex-row items-center">
                  <div className="flex-1">
                    <h3 className="text-base font-semibold">{day.name}</h3>
                    <button
                      className="text-xs text-blue-500 underline"
                      onClick={() => {
                        let newData = [...data];
                        newData = newData.map((d, didx) => {
                          if (didx != idx) {
                            return {
                              ...newData[idx],
                              weekDay: d.weekDay,
                              name: d.name,
                            };
                          } else {
                            return d;
                          }
                        });
                        setData(newData);
                        // Success
                        toast.success("Settings copied to all days");
                      }}
                    >
                      Copy this setting for all days
                    </button>
                  </div>
                  <label className="switch">
                    <input
                      onChange={(e) => {
                        const newData = [...data];
                        newData[idx].isOn = e.target.checked;
                        setData(newData);
                      }}
                      type="checkbox"
                      checked={day.isOn}
                    />
                    <span className="slider round"></span>
                  </label>
                </div>
                <div className="flex flex-col mt-5 border-solid border-[1px] border-[#999] bg-white px-3 py-3 rounded-md">
                  <p className="text-base mb-3">
                    Set online order start & end time
                  </p>
                  {day.slots.map((s, sidx) => (
                    <div
                      key={sidx}
                      className={`${
                        sidx > 0
                          ? "mt-5 pt-5 border-solid border-t-[2px] border-t-[#999]"
                          : "mt-0"
                      }`}
                    >
                      <p className="text-sm mb-1">
                        Set slot name (Ex: Breakfast, lunch)
                      </p>
                      <input
                        type="text"
                        className="flex-[2] border-solid border-[1px] border-[#999] rounded-md w-full p-3"
                        placeholder="Set slot name"
                        value={s.name}
                        onChange={(e) => {
                          const newData = [...data];
                          newData[idx].slots[sidx].name = e.target.value;
                          setData(newData);
                        }}
                      />
                      <div className="flex flex-row gap-3 mt-3">
                        <div className="flex-1">
                          <p className="text-sm mb-1">Start Time</p>
                          <select
                            className="outline outline-[1px] outline-[#999] rounded-md w-full text-sm py-3 px-1 custom_indent"
                            //placeholder="Pre-booking fee per person"
                            value={s.start || ""}
                            onChange={(e) => {
                              const newData = [...data];
                              newData[idx].slots[sidx].start = +e.target.value;
                              setData(newData);
                            }}
                          >
                            <option value={""}>Start time</option>
                            {bookingTimes.map((b) => (
                              <option key={b.id} value={b.id}>
                                {b.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm mb-1">End Time</p>
                          <select
                            className="outline outline-[1px] outline-[#999] rounded-md w-full text-sm py-3 px-1 custom_indent"
                            //placeholder="Pre-booking fee per person"
                            value={s.end || ""}
                            onChange={(e) => {
                              const newData = [...data];
                              newData[idx].slots[sidx].end = +e.target.value;
                              setData(newData);
                            }}
                          >
                            <option value={""}>End time</option>
                            {bookingTimes.map((b) => (
                              <option key={b.id} value={b.id}>
                                {b.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      {day.slots.length > 1 && (
                        <button
                          className="text-sm text-red-500 underline mt-3"
                          onClick={() => {
                            const newData = [...data];
                            newData[idx].slots = newData[idx].slots.filter(
                              (v, vidx) => vidx != sidx
                            );
                            setData(newData);
                          }}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    className="text-left text-sm text-blue-500 underline mt-5"
                    onClick={() => {
                      const newData = [...data];
                      newData[idx].slots.push({
                        name: "",
                        start: null,
                        end: null,
                      });
                      setData(newData);
                    }}
                  >
                    Add one more time slot
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => onSaveChanges()}
            className="bg-fuviiblue px-12 py-4 rounded-md text-lg font-medium text-white mt-6"
          >
            Save Changes
          </button>
        </div>
      </div>
      <Loading loading={loading} />
    </div>
  );
}
