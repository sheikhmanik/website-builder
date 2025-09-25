import { FC, useEffect, useState, useRef } from "react";
import {
  getMonthlyReport,
  getTodayTopItems,
  getWeeklyReport,
  getYesterdayReport,
} from "../api";
import { TodayTopItems } from "../types";
import { format } from "date-fns";

type Props = {
  brandId: string;
  restaurantId?: string;
  fromDate?: string;
  toDate?: string;
};

export const YesterdayBox: FC<Props> = ({
  restaurantId,
  fromDate,
  brandId,
}) => {
  const [total, setTotal] = useState(0);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const dataLoaded = useRef(false);

  useEffect(() => {
    if (!brandId || dataLoaded.current) return;
    dataLoaded.current = true;

    (async () => {
      setLoading(true);
      const resp = await getYesterdayReport({
        brandId,
        from_date: fromDate || "",
        restaurantId,
        to_date: "",
      });
      if (resp) {
        setTotal(resp?.[0]?._sum?.total || 0);
        setCount(resp?.[0]?._count || 0);
      }
      setLoading(false);
    })();
  }, [restaurantId, fromDate, brandId]);

  return (
    <div className="bg-[#c0ecb9] px-5 py-5 border-solid border-[3px] border-[#c0ecb9] rounded-md w-full sm:flex-1 mb-4 break-inside-avoid">
      <h3 className="text-[15px] font-semibold">Yesterday's Sales</h3>
      {loading ? (
        <p className="text-[15px] mt-4">Loading...</p>
      ) : (
        <>
          <p className="text-black text-sm">
            {format(
              new Date(new Date().getTime() - 24 * 60 * 60 * 1000),
              "dd-MM-yyyy"
            )}
          </p>
          <p className="text-[18px] mt-4 font-semibold">
            ₹ {total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </p>
          <p className="text-black text-base mt-3">{count} Orders</p>
        </>
      )}
    </div>
  );
};

export const WeeklyBox: FC<Props> = ({ restaurantId, fromDate, brandId }) => {
  const [total, setTotal] = useState(0);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const dataLoaded = useRef(false);

  useEffect(() => {
    if (!brandId || dataLoaded.current) return;
    dataLoaded.current = true;

    (async () => {
      setLoading(true);
      const resp = await getWeeklyReport({
        brandId,
        from_date: fromDate || "",
        restaurantId,
        to_date: "",
      });
      if (resp) {
        setTotal(resp?.[0]?._sum?.total || 0);
        setCount(resp?.[0]?._count || 0);
      }
      setLoading(false);
    })();
  }, [restaurantId, fromDate, brandId]);

  return (
    <div className="bg-[#f8c1ac] px-5 py-5 border-solid border-[3px] border-[#f8c1ac] rounded-md w-full sm:flex-1 mb-4 break-inside-avoid">
      <h3 className="text-[15px] font-semibold">Last 7 Days</h3>
      {loading ? (
        <p className="text-[15px] mt-4">Loading...</p>
      ) : (
        <>
          <p className="text-black text-sm">
            {format(
              new Date(new Date().getTime() - 6 * 24 * 60 * 60 * 1000),
              "dd-MM-yyyy"
            )}{" "}
            - {format(new Date(), "dd-MM-yyyy")}
          </p>
          <p className="text-[18px] mt-4 font-semibold">
            ₹ {total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </p>
          <p className="text-black text-base mt-3">{count} Orders</p>
        </>
      )}
    </div>
  );
};

export const MonthlyBox: FC<Props> = ({ restaurantId, fromDate, brandId }) => {
  const [total, setTotal] = useState(0);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const dataLoaded = useRef(false);

  useEffect(() => {
    if (!brandId || dataLoaded.current) return;
    dataLoaded.current = true;

    (async () => {
      setLoading(true);
      const resp = await getMonthlyReport({
        brandId,
        from_date: fromDate || "",
        restaurantId,
        to_date: "",
      });
      if (resp) {
        setTotal(resp?.[0]?._sum?.total || 0);
        setCount(resp?.[0]?._count || 0);
      }
      setLoading(false);
    })();
  }, [restaurantId, fromDate, brandId]);

  return (
    <div className="bg-[#ffdf2c] px-5 py-5 border-solid border-[3px] border-[#ffdf2c] rounded-md w-full sm:flex-1 mb-4 break-inside-avoid">
      <h3 className="text-[15px] font-semibold">This Month</h3>
      {loading ? (
        <p className="text-[15px] mt-4">Loading...</p>
      ) : (
        <>
          <p className="text-black text-sm">
            {format(new Date(new Date().setDate(1)), "dd-MM-yyyy")} -{" "}
            {format(new Date(), "dd-MM-yyyy")}
          </p>
          <p className="text-[18px] mt-4 font-semibold">
            ₹ {total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </p>
          <p className="text-black text-base mt-3">{count} Orders</p>
        </>
      )}
    </div>
  );
};

// Today top selling items
export const TodayTopSellingItems: FC<Props> = ({
  restaurantId,
  fromDate,
  brandId,
  toDate,
}) => {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<TodayTopItems>([]);
  const dataLoaded = useRef(false);

  useEffect(() => {
    if (!brandId || dataLoaded.current) return;
    dataLoaded.current = true;

    (async () => {
      setLoading(true);
      const resp = await getTodayTopItems({
        brandId,
        from_date: fromDate || "",
        restaurantId,
        to_date: toDate || "",
      });
      if (resp) {
        setItems(resp);
      }
      setLoading(false);
    })();
  }, [restaurantId, fromDate, brandId]);

  return (
    <table cellPadding="0" cellSpacing="0" className="w-full mt-4">
      <tbody>
        <tr>
          <th className="bg-slate-100 text-black font-semibold text-[13px] px-4 py-4 border-solid border-[1px]">
            Sno
          </th>
          <th className="bg-slate-100 text-black font-semibold text-[13px] px-4 py-4 border-solid border-[1px] w-[50%]">
            Item Name
          </th>
          <th className="bg-slate-100 text-black font-semibold text-[13px] px-4 py-4 border-solid border-[1px]">
            Qty
          </th>
          <th className="bg-slate-100 text-black font-semibold text-[13px] px-4 py-4 border-solid border-[1px]">
            Total
          </th>
        </tr>
        {loading && (
          <tr>
            <td colSpan={4}>
              <p className="p-5 text-base text-black">Loading...</p>
            </td>
          </tr>
        )}
        {!loading && items.length == 0 && (
          <tr>
            <td colSpan={4}>
              <p className="p-5 text-base text-black">No items found</p>
            </td>
          </tr>
        )}
        {items.map((item, idx) => (
          <tr key={item.id}>
            <td className="text-[14px] px-2 py-2 border-solid border-[1px]">
              {idx + 1}
            </td>
            <td className="text-[14px] px-2 py-2 border-solid border-[1px] capitalize">
              {item.name.toLowerCase()}
            </td>
            <td className="text-[14px] px-2 py-2 border-solid border-[1px] text-right">
              {item.qty.toFixed(2)}
            </td>
            <td className="text-[14px] px-2 py-2 border-solid border-[1px] text-right whitespace-nowrap">
              ₹ {item.total.toFixed(2)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
