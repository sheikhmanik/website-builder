"use client";
import { FC, useEffect, useRef, useState } from "react";
import { useRestaurant } from "../../context/restaurant_context";
import { getOrderTypes, updateOrderTypeStatus } from "../../api";
import Loading from "../../components/loading";
import { OrderTypeData } from "../../types";
import Switch from "../../components/switch";

type Props = object;

const ManageOrderType: FC<Props> = () => {
  const [loading, setLoading] = useState(false);
  const [orderTypes, setOrderTypes] = useState<OrderTypeData[]>([]);
  const dataFetched = useRef(false);
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (!restaurant || dataFetched.current) return;
    dataFetched.current = true;
    loadOrderTypes();
  }, [restaurant]);

  const loadOrderTypes = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp = await getOrderTypes(restaurant.brandId);
    setOrderTypes(resp);
    setLoading(false);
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

  return (
    <div>
      <div className="flex flex-row">
        <h2 className="text-base font-bold flex-1">Manage Order Types</h2>
      </div>
      <div className="mt-5">
        <table cellPadding={0} cellSpacing={0} className="data-table w-full">
          <thead>
            <tr>
              <th>Sno</th>
              <th>Order Type Name</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orderTypes.map((item, idx) => (
              <tr key={item.id}>
                <td>{idx + 1}</td>
                <td>{item.name}</td>
                <td>
                  <Switch
                    value={item.isOn}
                    onChange={(status) =>
                      onUpdateOrderTypeStatus(item.id, status)
                    }
                  />
                </td>
                {/* <td>{format(new Date(item.createdAt), "dd-MM-yyyy h:mm a")}</td> */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Loading loading={loading} />
    </div>
  );
};
export default ManageOrderType;
