import {
  Dispatch,
  FC,
  SetStateAction,
  useEffect,
  useMemo,
  useState,
} from "react";
import { IoMdCheckmark } from "react-icons/io";
import { NewMenuItemType } from "@/types";
import { toast } from "react-toastify";

type Props = {
  item: NewMenuItemType;
  itemIdx: number;
  setMenuItems: Dispatch<SetStateAction<NewMenuItemType[]>>;
  group: any;
  variant: any;
  itemTaxes: any;
  price: any;
  toggleTaxes: (orderTypeId: string, taxId: string, isOn: boolean) => void;
};

const ItemModifierPriceVariant: FC<Props> = ({
  price,
  group,
  variant,
  itemTaxes,
  toggleTaxes,
  item,
  itemIdx,
  setMenuItems,
}) => {
  const [inclTaxes, setInclTaxes] = useState(false);
  const [modifierPrice, setModifierPrice] = useState(0);

  // const modifierPrice = useMemo(() => {
  //   return item.modifiers?.[group.id][variant.id].prices[price.orderTypeId].price || 0;
  // }, [item]);

  useEffect(() => {
    setModifierPrice(
      item.modifiers?.[group.id][variant.id]?.prices[price.orderTypeId]
        ?.price || 0
    );
    setInclTaxes(
      item.modifiers?.[group.id][variant.id]?.prices[price.orderTypeId]
        ?.inclTaxes || false
    );
  }, [item]);

  const basePrice = useMemo(() => {
    // console.log("base price fired");
    let totalTax = 0;
    if (inclTaxes) {
      Object.values(price.taxes).forEach((t: any) => {
        if (t.enabled) {
          totalTax += t.percentage;
        }
      });
    }
    // return (
    //   (((inclTaxes ? price.sellingPrice : price.price) + modifierPrice) /
    //     (100 + totalTax)) *
    //   100
    // );
    return (modifierPrice / (100 + totalTax)) * 100;
  }, [inclTaxes, itemTaxes, modifierPrice]);

  const sellingPrice = useMemo(() => {
    let totalTax = 0;
    Object.values(price.taxes).forEach((t: any) => {
      if (t.enabled) {
        totalTax += (basePrice / 100) * t.percentage;
      }
    });

    return Math.round(basePrice + totalTax);
  }, [basePrice, itemTaxes]);

  useEffect(() => {
    setMenuItems((p) =>
      p.map((item, idx) => {
        if (idx == itemIdx && item.modifiers) {
          if (
            item.modifiers[group.id][variant.id] &&
            item.modifiers[group.id][variant.id].prices
          ) {
            item.modifiers[group.id][variant.id].prices[
              price.orderTypeId
            ].basePrice = basePrice;
          }
        }
        return item;
      })
    );
  }, [basePrice]);

  return (
    <tr key={price.orderTypeId + group.id + variant.id}>
      <td>
        <div className="flex flex-col items-center justify-center gap-3">
          <p className="text-sm font-semibold">{price.orderTypeName}</p>
          <label className="switch">
            <input
              type="checkbox"
              className="w-[20px] h-[20px]"
              checked={
                item.modifiers?.[group.id]?.[variant.id]?.prices?.[
                  price.orderTypeId
                ]?.enabled
              }
              onChange={(e) => {
                if (!item.modifiers?.[group.id]?.[variant.id]?.enabled) {
                  e.preventDefault();
                  toast("Please turn on the modifier to make changes", {
                    type: "error",
                  });
                  return;
                }
                setMenuItems((p) =>
                  p.map((item, idx) => {
                    if (idx == itemIdx && item.modifiers) {
                      item.modifiers[group.id][variant.id].prices[
                        price.orderTypeId
                      ].enabled = e.target.checked;
                    }
                    return item;
                  })
                );
              }}
            />
            <span className="slider round"></span>
          </label>
        </div>
      </td>
      {/* <td className="text-center">
        <label className="switch">
          <input type="checkbox"className="w-[20px] h-[20px]" checked={item.modifiers?.[group.id]?.[variant.id]?.prices?.[price.orderTypeId]?.enabled} onChange={(e) => {
            setMenuItems((p) => p.map((item, idx) => {
              if(idx == itemIdx && item.modifiers) {
                item.modifiers[group.id][variant.id].prices[price.orderTypeId].enabled = e.target.checked;
              }
              return item;
            }))
          }} />
          <span className="slider round"></span>
        </label>           
      </td> */}
      {/* <td><input type="text" placeholder="Set Base Price" value={inclTaxes ? price.sellingPrice : price.price} className="w-[100px] border-solid border-[1px] border-[#bbb] rounded-md p-2" /></td> */}
      <td>
        <div className="flex flex-col border-solid border-[1px] border-[#666] rounded-md overflow-hidden">
          <input
            type="number"
            placeholder="Modifier Price"
            className="p-2 min-w-[100px]"
            value={
              item.modifiers?.[group.id]?.[variant.id]?.prices?.[
                price.orderTypeId
              ]?.price || ""
            }
            onChange={(e) => {
              setModifierPrice(+e.target.value);
              setMenuItems((p) =>
                p.map((item, idx) => {
                  if (idx == itemIdx && item.modifiers) {
                    item.modifiers[group.id][variant.id].prices[
                      price.orderTypeId
                    ].price = +e.target.value;
                  }
                  return item;
                })
              );
            }}
          />

          <div className="flex flex-row whitespace-nowrap w-full">
            <button
              className={`${
                !inclTaxes ? "bg-fuviiblue" : "bg-slate-400"
              } text-sm text-white px-2 py-2 flex flex-1 flex-row items-center gap-1`}
              onClick={() => {
                setMenuItems((p) =>
                  p.map((t, itemIdx) => {
                    setInclTaxes(false);
                    setMenuItems((p) =>
                      p.map((item, idx) => {
                        if (idx == itemIdx && item.modifiers) {
                          item.modifiers[group.id][variant.id].prices[
                            price.orderTypeId
                          ].inclTaxes = false;
                        }
                        return item;
                      })
                    );
                    return t;
                  })
                );
              }}
            >
              {!inclTaxes && <IoMdCheckmark size={18} color="#fff" />}
              <span>Excl. Taxes</span>
            </button>
            <button
              className={`${
                inclTaxes ? "bg-fuviiblue" : "bg-slate-400"
              } text-sm text-white px-2 py-2 flex flex-1 flex-row items-center gap-1`}
              onClick={() => {
                setMenuItems((p) =>
                  p.map((t, itemIdx) => {
                    setInclTaxes(true);
                    setMenuItems((p) =>
                      p.map((item, idx) => {
                        if (idx == itemIdx && item.modifiers) {
                          item.modifiers[group.id][variant.id].prices[
                            price.orderTypeId
                          ].inclTaxes = true;
                        }
                        return item;
                      })
                    );
                    return t;
                  })
                );
              }}
            >
              {inclTaxes && <IoMdCheckmark size={18} color="#fff" />}
              <span>Incl. Taxes</span>
            </button>
          </div>
        </div>
      </td>
      {/* <td className="text-center">
        <label className="switch">
          <input type="checkbox" checked={inclTaxes} className="w-[20px] h-[20px]" onChange={(e) => {
            setInclTaxes(e.target.checked);
            setMenuItems((p) => p.map((item, idx) => {
              if(idx == itemIdx && item.modifiers) {
                item.modifiers[group.id][variant.id].prices[price.orderTypeId].inclTaxes = e.target.checked;
              }
              return item;
            }))
          }} />
          <span className="slider round"></span>
        </label>           
      </td> */}
      <td className="text-right text-base font-semibold">
        {basePrice.toFixed(2)}
      </td>
      {itemTaxes.map((t: any) => (
        <td className="text-center" key={t.taxId}>
          <input
            type="checkbox"
            checked={price.taxes?.[t.taxId]?.enabled || false}
            className="w-[20px] h-[20px]"
            onChange={(e) =>
              toggleTaxes(price.orderTypeId, t.taxId, e.target.checked)
            }
          />
        </td>
      ))}
      <td className="text-right text-base font-semibold">{sellingPrice}</td>
    </tr>
  );
};

export default ItemModifierPriceVariant;
