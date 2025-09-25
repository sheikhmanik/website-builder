import { Dispatch, FC, SetStateAction, useMemo, useState } from "react";
import { MenuItemData, OrderTypeData } from "../../types";
import { BusinessTax } from "../../types/prisma";
import { useRestaurant } from "../../context/restaurant_context";
import Image from "next/image";
import {
  addTaxToItem,
  removeTaxFromFoodItem,
  updateItemStatus,
} from "../../api";

type Props = {
  item: MenuItemData;
  idx: number;
  orderTypes: OrderTypeData[];
  taxes: BusinessTax[];
  onChange: () => void;
  onEdit: (
    item: MenuItemData,
    showModifiers?: boolean,
    showAddons?: boolean
  ) => void;
  setAddNewTax: Dispatch<SetStateAction<boolean>>;
  onEditTax: (tax: {
    id: string;
    name: string;
    percentage: number;
    taxType: string;
  }) => void;
  onEditCategory: (item: {
    id: string;
    name: string;
    categoryId?: string;
  }) => void;
};

type MenuItemPrice = {
  orderTypeId: string;
  orderTypeName: string;
  enabled: boolean;
  price: number;
  taxes: Record<
    string,
    {
      taxId: string;
      taxName: string;
      enabled: boolean;
      percentage: number;
    }
  >;
  sellingPrice: number;
};

const SingleMenuItem: FC<Props> = ({
  item,
  idx,
  onChange,
  onEdit,
  orderTypes,
  taxes,
  setAddNewTax,
  onEditTax,
  onEditCategory,
}) => {
  const { restaurant } = useRestaurant();
  const [showModifiers, setShowModifiers] = useState(false);
  //const { push } = useRouter();

  const itemPrices: Record<string, MenuItemPrice> = useMemo(() => {
    return item.prices.reduce(
      (acc: Record<string, MenuItemPrice>, p: MenuItemData["prices"][0]) => {
        const data: MenuItemPrice = {
          orderTypeId: p.orderTypeId,
          orderTypeName: p.orderType.name,
          enabled: p.isOn,
          price: p.price,
          taxes: {},
          sellingPrice: p.price,
        };

        item.taxes.forEach((t: MenuItemData["taxes"][0]) => {
          if (t.orderTypeId == p.orderTypeId) {
            data.taxes[t.taxId] = {
              taxId: t.taxId,
              taxName: `${t.tax.name} @  ${t.tax.percentage}`,
              percentage: t.tax.percentage,
              enabled: t.isOn,
            };

            if (t.isOn) {
              data.sellingPrice += (p.price / 100) * t.tax.percentage;
            }
          }
        });

        //acc.push({...data, sellingPrice: Math.round(data.sellingPrice)});
        acc[p.orderTypeId] = {
          ...data,
          sellingPrice: Math.round(data.sellingPrice),
        };
        return acc;
      },
      {}
    );
  }, [item]);

  const itemTaxes: {
    taxId: string;
    taxName: string;
  }[] = useMemo(() => {
    return Object.values(itemPrices).reduce(
      (
        acc: {
          taxId: string;
          taxName: string;
        }[],
        p
      ) => {
        Object.values(p.taxes).forEach((t) => {
          const exIdx = acc.findIndex((a) => a.taxId == t.taxId);
          if (exIdx < 0) {
            acc.push({
              taxId: t.taxId,
              taxName: t.taxName,
            });
          }
        });
        return acc;
      },
      []
    );
  }, [itemPrices]);

  const toggleItemStatus = async (isOn: boolean, orderTypeId: string) => {
    if (!restaurant) return;
    await updateItemStatus(item.id, [orderTypeId], restaurant.id, isOn);
    onChange();
  };

  const toggleTaxes = async (
    orderTypeId: string,
    taxId: string,
    isOn: boolean
  ) => {
    if (!restaurant) return;
    if (isOn) {
      await addTaxToItem({
        itemId: item.id,
        orderTypeId,
        restaurantId: restaurant.id,
        taxId,
      });
      onChange();
    } else {
      await removeTaxFromFoodItem({
        itemId: item.id,
        orderTypeId,
        taxId,
        restaurantId: restaurant.id,
      });
      onChange();
    }
  };

  return (
    <tr key={item.id}>
      {/* <td>{idx + 1}</td> */}
      <td className="w-[100px] text-center">
        <div className="flex items-center justify-center">
          {item.photos?.length ? (
            <Image
              src={item.photos[0]}
              width={100}
              height={80}
              alt={item.name}
              className="rounded-md"
            />
          ) : (
            <Image
              src="/images/no-image-found-360x260.png"
              width={100}
              height={80}
              alt={item.name}
              className="rounded-md"
            />
          )}
        </div>
        <p className="text-sm font-semibold mt-5 mb-3">{item.name}</p>
        {/* <div className="flex items-center justify-center">
          <VegType type={item.type} />
        </div> */}
        {item.alias && (
          <p className="text-xs font-normal mt-2">
            Alias: <strong>{item.alias}</strong>
          </p>
        )}

        <button
          onClick={() => {
            onEdit(item);
          }}
          className="bg-fuviiblue text-white py-3 px-7 rounded-md mt-3"
        >
          Edit Item
        </button>
      </td>
      {/* <td>
        <p className="text-base font-semibold">{item.alias}</p>
      </td> */}
      <td className="text-center">
        {item.subCategory && (
          <p className="text-xs font-normal mb-2">Main Category</p>
        )}
        <div>
          <p className="text-sm font-semibold">{item.category?.name}</p>
          <button
            onClick={() => onEditCategory(item.category)}
            className="text-xs underline text-blue-600"
          >
            Edit Category
          </button>
        </div>
        {item.subCategory && (
          <div className="flex flex-col mt-5">
            <p className="text-xs font-normal">Sub Category</p>
            <p className="text-sm font-semibold mt-2">
              <strong>{item.subCategory?.name}</strong>
            </p>
            <button
              onClick={() => onEditCategory(item.subCategory)}
              className="text-xs underline text-blue-600"
            >
              Edit
            </button>
          </div>
        )}
      </td>
      {/* <td><p className="text-base">{item.subCategory?.name}</p></td> */}
      <td>
        <table cellPadding={0} cellSpacing={0} className="data-table w-full">
          <thead>
            <tr>
              <td className="text-center" rowSpan={2}>
                Order Types
              </td>
              <td className="text-center" rowSpan={2}>
                Base Price
              </td>
              {/* <td className="text-center">Item Price Incl. Taxes?</td> */}
              {/* <td className="text-center" rowSpan={2}>Base Price</td> */}
              <td className="text-center" colSpan={taxes.length}>
                <p className="text-sm">Taxes & Charges</p>
                <button
                  className="text-xs text-blue-500 underline"
                  onClick={() => setAddNewTax(true)}
                >
                  Add New Tax / Charge
                </button>
              </td>
              <td className="text-center" rowSpan={2}>
                Selling Price
                <br />
                (Incl. taxes)
              </td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={2}></td>
              {taxes.map((t) => (
                <td className="text-center max-w-[75px]" key={t.id}>
                  <div className="flex flex-col gap-1">
                    <p className="text-xs font-normal">{t.name}</p>
                    <p className="text-xs font-semibold">
                      {t.percentage}
                      {t.taxType == "percentage" ? "%" : ""}
                    </p>
                    <button
                      onClick={() => onEditTax(t)}
                      className="text-xs underline text-blue-600"
                    >
                      Edit
                    </button>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
          <tbody>
            {orderTypes.map((ot) => (
              <tr key={item.id + ot.id}>
                <td>
                  <div className="flex flex-col gap-3 justify-center items-center">
                    <p className="text-sm font-semibold">{ot.name}</p>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={itemPrices[ot.id]?.enabled}
                        className="w-[20px] h-[20px]"
                        onChange={(e) =>
                          toggleItemStatus(e.target.checked, ot.id)
                        }
                      />
                      <span className="slider round"></span>
                    </label>
                  </div>
                </td>
                <td className="font-semibold text-right">
                  <p className="text-sm">
                    {itemPrices[ot.id]?.price.toFixed(2) || 0}
                  </p>
                </td>
                {taxes.map((t) => (
                  <td key={item.id + ot.id + t.id} className="text-center">
                    <input
                      type="checkbox"
                      checked={
                        itemPrices[ot.id]?.taxes?.[t.id]?.enabled || false
                      }
                      className="w-[20px] h-[20px]"
                      onChange={(e) =>
                        toggleTaxes(ot.id, t.id, e.target.checked)
                      }
                    />
                  </td>
                ))}
                <td className="text-right">
                  <p className="text-sm font-semibold">
                    {Math.round(itemPrices[ot.id]?.sellingPrice || 0.0)}
                  </p>
                </td>
              </tr>
            ))}
          </tbody>
          {/* {
            itemPrices.map((p) => (
              <tr key={p.orderTypeId}>
                <td>{p.orderTypeName}</td>
                <td className="text-center">
                  <label className="switch">
                    <input type="checkbox" checked={p.enabled} className="w-[20px] h-[20px]" onChange={(e) => toggleItemStatus(e.target.checked, p.orderTypeId)} />
                    <span className="slider round"></span>
                  </label>                                    
                </td>
                <td className="text-base font-semibold text-right">{p.price}</td>
                {
                  itemTaxes.map(t => (
                    <td key={t.taxId} className="text-center">
                    <input type="checkbox" checked={p.taxes?.[t.taxId]?.enabled || false} className="w-[20px] h-[20px]" onChange={(e) => toggleTaxes(p.orderTypeId, t.taxId, e.target.checked)} />
                  </td>
                    ))
                }
                <td className="text-base font-semibold text-right">
                  {Math.round(p.sellingPrice)}
                </td>
              </tr>
            ))
          } */}
        </table>
      </td>
      <td className="text-center">
        {/* <input type="checkbox" className="w-[20px] h-[20px]" 
        checked={item.variantGroups.length > 0} /> */}
        {item.variantGroups.filter(
          (group: { variantGroup: { variantType: string } }) =>
            group.variantGroup.variantType == "modifier"
        ).length > 0 && (
          <button
            onClick={() => {
              onEdit(item, true, false);
            }}
            className="text-sm text-blue-500 underline mt-2"
          >
            View / Update
          </button>
        )}
      </td>
      <td className="text-center">
        {/* <input type="checkbox" className="w-[20px] h-[20px]" /> */}
        {item.variantGroups.filter(
          (group: { variantGroup: { variantType: string } }) =>
            group.variantGroup.variantType == "addon"
        ).length > 0 && (
          <button
            onClick={() => {
              onEdit(item, false, true);
            }}
            className="text-sm text-blue-500 underline mt-2"
          >
            View / Update
          </button>
        )}
      </td>
      {/* <td className="text-center">
        <button
          onClick={() => {
            //onEdit(item, true);
            // push(`/inventory/recipe/?id=${item.id}`);
          }}
          className="text-base text-blue-500 underline mt-2"
        >
          View / Update
        </button>
      </td> */}
      {/* <td className="text-center">
      </td> */}

      {/* <Modal isOpen={showModifiers} onClose={setShowModifiers}>
        {showModifiers && <ItemModifierPrice item={item} itemPrices={itemPrices} itemTaxes={itemTaxes} toggleTaxes={toggleTaxes} />}
      </Modal> */}
    </tr>
  );
};

export default SingleMenuItem;
