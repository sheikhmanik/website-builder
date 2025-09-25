import {
  Dispatch,
  FC,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import { NewMenuItemType } from "@/types";
import ItemAddonPriceVariant from "./item_addon_price_variant";

type Props = {
  group: any;
  itemPrices: any;
  itemTaxes: any;
  toggleTaxes: (orderTypeId: string, taxId: string, isOn: boolean) => void;
  item: NewMenuItemType;
  itemIdx: number;
  setMenuItems: Dispatch<SetStateAction<NewMenuItemType[]>>;
  onEditAttr: (item: {
    id: string;
    name: string;
    group: { id: string; title: string };
  }) => void;
};

const ItemAddonPriceGroup: FC<Props> = ({
  group,
  itemPrices,
  itemTaxes,
  toggleTaxes,
  item,
  itemIdx,
  setMenuItems,
  onEditAttr,
}) => {
  const [newOptions, setNewOptions] = useState<
    {
      id: string;
      name: string;
    }[]
  >([]);
  const firstTimeLoaded = useRef(false);

  useEffect(() => {
    if (firstTimeLoaded.current) return;
    firstTimeLoaded.current = true;

    const exVariants = group?.variants?.map((v: any) => v.id);
    const newVariants: { id: string; name: string }[] = [];
    if (group?.id && item.addons && item.addons[group.id]) {
      Object.keys(item.addons[group.id]).forEach((key) => {
        if (!exVariants.includes(key)) {
          newVariants.push({
            id: key,
            name: item.addons?.[group.id][key].variantName || "",
          });
        }
      });

      if (newVariants.length > 0) {
        newVariants.forEach((v) => {
          setNewOptions((p) => [...p, v]);
        });
      }
    }
  }, [item]);

  if (!group) return null;

  return (
    <tr>
      <td className="text-center">
        <p className="text-base font-semibold">{group.title}</p>
      </td>
      <td>
        {group.variants.map((v: any) => (
          <table
            key={v.id + group.id}
            cellPadding={0}
            cellSpacing={0}
            className="w-full data-table"
          >
            <tbody>
              <tr>
                <td className="text-center w-[10%]">
                  {!isNaN(v.id) ? (
                    <input
                      type="text"
                      placeholder="Set Modifier Option Name"
                      value={item.addons?.[group.id]?.[v.id]?.name || ""}
                      onChange={(e) => {
                        setMenuItems((p) =>
                          p.map((item, idx) => {
                            if (idx == itemIdx && item.addons) {
                              item.addons[group.id][v.id].variantName =
                                e.target.value;
                              item.addons[group.id][v.id].name = e.target.value;
                            }
                            return item;
                          })
                        );
                      }}
                      className="w-[100px] border-solid border-[1px] border-[#bbb] rounded-md p-2"
                    />
                  ) : (
                    <>
                      <p className="text-base font-semibold">
                        {v.name || v.addon?.name}
                      </p>
                      <button
                        onClick={() => {
                          onEditAttr({
                            id: v.id,
                            name: v.name,
                            group: {
                              id: group.id,
                              title: group.title,
                            },
                          });
                        }}
                        className="text-xs text-left underline text-blue-600"
                      >
                        Edit
                      </button>
                    </>
                  )}
                  <div className="mt-2">
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={
                          item.addons?.[group.id]?.[v.id]?.enabled || false
                        }
                        onChange={(e) => {
                          // setMenuItems((p) =>
                          //   p.map((item) => {
                          //     if (item.addons) {
                          //       item.addons[group.id][v.id].enabled =
                          //         e.target.checked;
                          //     }
                          //     return item;
                          //   })
                          // );
                          setMenuItems((p) =>
                            p.map((item) => {
                              if (item.addons) {
                                item.addons[group.id][v.id].enabled =
                                  e.target.checked;
                                Object.keys(
                                  item.addons[group.id][v.id].prices
                                ).forEach((orderTypeId) => {
                                  if (item.addons) {
                                    item.addons[group.id][v.id].prices[
                                      orderTypeId
                                    ].enabled = e.target.checked;
                                  }
                                });
                              }
                              return item;
                            })
                          );
                        }}
                        className="w-[20px] h-[20px]"
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>
                </td>
                <td>
                  <table
                    cellPadding={0}
                    cellSpacing={0}
                    className="w-full data-table"
                  >
                    <thead>
                      <tr>
                        <td rowSpan={2} className="text-center">
                          Order Types
                        </td>
                        <td rowSpan={2} className="text-center">
                          Addon Price
                        </td>
                        <td className="text-center">Base Price</td>
                        <td className="text-center" colSpan={itemTaxes.length}>
                          Taxes & Charges
                        </td>
                        <td rowSpan={2} className="text-center">
                          Selling Price
                        </td>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td colSpan={3}></td>
                        {itemTaxes.map((t: any) => (
                          <td key={t.taxId} className="text-center">
                            {t.taxName || `${t.name} @ ${t.percentage}`}
                          </td>
                        ))}
                      </tr>
                      {itemPrices.map((p: any) => (
                        <ItemAddonPriceVariant
                          group={group}
                          variant={v}
                          price={p}
                          itemTaxes={itemTaxes}
                          item={item}
                          itemIdx={itemIdx}
                          setMenuItems={setMenuItems}
                          key={group.id + v.id + p.orderTypeId}
                          toggleTaxes={toggleTaxes}
                        />
                      ))}
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        ))}

        {newOptions.map((v) => (
          <table
            key={v.id + group.id}
            cellPadding={0}
            cellSpacing={0}
            className="w-full data-table"
          >
            <tbody>
              <tr>
                <td className="text-center w-[10%]">
                  <input
                    type="text"
                    placeholder="Set Modifier Option Name"
                    value={v.name}
                    onChange={(e) => {
                      setNewOptions((p) =>
                        p.map((item) => {
                          if (item.id == v.id) {
                            v.name = e.target.value;
                          }
                          return item;
                        })
                      );

                      setMenuItems((p) =>
                        p.map((item, idx) => {
                          if (idx == itemIdx && item.addons) {
                            item.addons[group.id][v.id].variantName =
                              e.target.value;
                            item.addons[group.id][v.id].name = e.target.value;
                          }
                          return item;
                        })
                      );
                    }}
                    className="w-[100px] border-solid border-[1px] border-[#bbb] rounded-md p-2"
                  />
                  <button
                    onClick={() => {
                      if (confirm("Are you sure you remove this option?")) {
                        setMenuItems((p) =>
                          p.map((item, idx) => {
                            if (idx == itemIdx && item.addons) {
                              delete item.addons[group.id][v.id];
                            }
                            return item;
                          })
                        );
                        setNewOptions((p) => p.filter((t) => t.id != v.id));
                      }
                    }}
                    className="text-sm text-blue-500 underline mt-2"
                  >
                    Remove Option
                  </button>
                </td>
                <td className="text-center">
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={
                        item.addons?.[group.id]?.[v.id]?.enabled || false
                      }
                      onChange={(e) => {
                        setMenuItems((p) =>
                          p.map((item, idx) => {
                            if (item.addons) {
                              item.addons[group.id][v.id].enabled =
                                e.target.checked;
                            }
                            return item;
                          })
                        );
                      }}
                      className="w-[20px] h-[20px]"
                    />
                    <span className="slider round"></span>
                  </label>
                </td>
                <td>
                  <table
                    cellPadding={0}
                    cellSpacing={0}
                    className="w-full data-table"
                  >
                    <thead>
                      <tr>
                        <td rowSpan={2} className="text-center">
                          Order Types
                        </td>
                        <td rowSpan={2} className="text-center">
                          Addon Price
                        </td>
                        <td className="text-center">Base Price</td>
                        <td className="text-center" colSpan={itemTaxes.length}>
                          Taxes & Charges
                        </td>
                        <td rowSpan={2} className="text-center">
                          Selling Price
                        </td>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td colSpan={3}></td>
                        {itemTaxes.map((t: any) => (
                          <td
                            key={t.taxId}
                            className="text-center max-w-[75px]"
                          >
                            {t.taxName || `${t.name} @ ${t.percentage}`}
                          </td>
                        ))}
                      </tr>
                      {itemPrices.map((p: any) => (
                        <ItemAddonPriceVariant
                          group={group}
                          variant={v}
                          price={p}
                          itemTaxes={itemTaxes}
                          item={item}
                          itemIdx={itemIdx}
                          setMenuItems={setMenuItems}
                          key={group.id + v.id + p.orderTypeId}
                          toggleTaxes={toggleTaxes}
                        />
                      ))}
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        ))}

        <button
          onClick={() => {
            const variantId = new Date().getTime().toString();
            setNewOptions((p) => [
              ...p,
              {
                id: variantId,
                name: "",
              },
            ]);

            setMenuItems((p) =>
              p.map((item, idx) => {
                if (idx == itemIdx && item.addons) {
                  item.addons[group.id][variantId] = {
                    groupId: group.id,
                    id: variantId,
                    variantId,
                    name: "",
                    variantName: "",
                    enabled: true,
                    prices: {},
                  };

                  itemPrices.forEach((ot: any) => {
                    if (item.addons) {
                      item.addons[group.id][variantId].prices[ot.orderTypeId] =
                        {
                          itemBasePrice: item.prices[ot.orderTypeId].price,
                          orderTypeId: ot.orderTypeId,
                          enabled: true,
                          inclTaxes: false,
                          price: 0,
                          basePrice: 0,
                          sellingPrice: 0,
                        };
                    }
                  });
                }
                return item;
              })
            );
          }}
          className="text-base text-blue-500 underline mt-3"
        >
          Add another modifier option
        </button>
      </td>
    </tr>
  );
};

export default ItemAddonPriceGroup;
