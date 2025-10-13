import { Dispatch, FC, SetStateAction, useEffect, useState } from "react";
import { MenuItemData, NewMenuItemType, OrderTypeData } from "../../types";
import { BusinessTax } from "@/types/prisma";
import { useRestaurant } from "../../context/restaurant_context";
import { toast } from "react-toastify";
import Loading from "../../components/loading";
import { postBulkItems } from "@/api";
import NewMenuItemRow from "./new_menu_item_row";

type Props = {
  onCancel: () => void;
  editItem: MenuItemData | null;
  orderTypes: OrderTypeData[];
  taxes: BusinessTax[];
  setAddNewTax: Dispatch<SetStateAction<boolean>>;
  onEditTax: (tax: {
    id: string;
    name: string;
    percentage: number;
    taxType: string;
  }) => void;
  editItemModifiers: boolean;
  editItemAddons: boolean;
};

const NewMenuItem: FC<Props> = ({
  onCancel,
  editItem,
  orderTypes,
  taxes,
  onEditTax,
  setAddNewTax,
  editItemModifiers,
  editItemAddons,
}) => {
  const [menuItems, setMenuItems] = useState<NewMenuItemType[]>([]);
  // const [orderTypes, setOrderTypes] = useState<OrderTypeData[]>([]);
  // const [taxes, setTaxes] = useState<BusinessTax[]>([]);
  //const [allCategories, setAllCategories] = useState<AllCategoriesType>({});
  const [loading, setLoading] = useState(false);
  const { restaurant, restaurants } = useRestaurant();

  const [copyTo, setCopyTo] = useState<string[]>(
    restaurants.filter((it) => it.id !== restaurant?.id).map((it) => it.id)
  );

  useEffect(() => {
    loadComponents();
  }, []);

  const handleOnOff = (restId: string, status: boolean) => {
    if (status) {
      setCopyTo((p) => [...p, restId]);
    } else {
      setCopyTo((p) => p.filter((key) => key !== restId));
    }
  };

  const loadComponents = async () => {
    setLoading(true);
    // Load order types & taxes
    // const [_types, _taxes] = await Promise.all([
    //   getOrderTypes(restaurant.brandId, restaurant.id),
    //   getBusinessTaxes(restaurant.brand.businessId)
    // ]);

    const prices: NewMenuItemType["prices"] = orderTypes.reduce(
      (acc: NewMenuItemType["prices"], ot) => {
        acc[ot.id] = {
          orderTypeId: ot.id,
          orderTypeName: ot.name,
          enabled: editItem ? false : true,
          price: 0,
          inclTaxes: false,
          basePrice: 0,
          taxes: taxes.reduce((tacc, tx) => {
            tacc[tx.id] = {
              taxId: tx.id,
              taxName: `${tx.name} @ ${tx.percentage}`,
              //enabled: editItem ? false : true,
              enabled: false,
              percentage: tx.percentage,
            };
            return tacc;
          }, {}),
          sellingPrice: 0,
        };
        return acc;
      },
      {}
    );

    // setOrderTypes(_types);
    // setTaxes(_taxes);

    if (editItem) {
      editItem.prices.forEach((ot: any) => {
        prices[ot.orderTypeId] = {
          orderTypeId: ot.orderTypeId,
          orderTypeName: ot.orderType.name,
          enabled: ot.isOn,
          price: ot.price,
          inclTaxes: false,
          basePrice: ot.price,
          taxes: taxes.reduce((tacc, tx) => {
            tacc[tx.id] = {
              taxId: tx.id,
              taxName: `${tx.name} @ ${tx.percentage}`,
              enabled: false,
              percentage: tx.percentage,
            };
            return tacc;
          }, {}),
          sellingPrice: 0,
        };

        editItem.taxes.forEach((tx: any) => {
          if (tx.orderTypeId == ot.orderTypeId) {
            prices[ot.orderTypeId].taxes[tx.taxId] = {
              taxId: tx.tax.id,
              taxName: `${tx.tax.name} @ ${tx.tax.percentage}`,
              enabled: tx.isOn,
              percentage: tx.tax.percentage,
            };
          }
        });

        prices[ot.orderTypeId].sellingPrice = getSellingPrice(
          prices[ot.orderTypeId]
        ).sellingPrice;
      });

      const modifiers = {};
      const addons = {};
      if (editItem.variantGroups) {
        editItem.variantGroups.forEach((group: any) => {
          if (group.variantGroup.variantType == "modifier") {
            //@ts-ignore
            modifiers[group.variantGroup.id] = {};
            group.variantGroup.variants.forEach((v: any) => {
              //@ts-ignore
              modifiers[group.variantGroup.id][v.id] = {
                groupId: group.variantGroup.id,
                groupName: group.variantGroup.title,
                variantId: v.id,
                variantName: v.name,
                enabled: group.enabled,
                prices: {},
              };

              v.prices.forEach((vp: any) => {
                //console.log(vp);
                //@ts-ignore
                modifiers[group.variantGroup.id][v.id].prices[vp.orderTypeId] =
                  {
                    itemBasePrice: prices[vp.orderTypeId].basePrice,
                    orderTypeId: vp.orderTypeId,
                    enabled: vp.enabled,
                    inclTaxes: false,
                    price: vp.value,
                    basePrice: vp.value,
                    sellingPrice: 0,
                  };
              });
            });
          } else {
            //@ts-ignore
            addons[group.variantGroup.id] = {};
            group.variantGroup.variants.forEach((v: any) => {
              //@ts-ignore
              addons[group.variantGroup.id][v.id] = {
                groupId: group.variantGroup.id,
                groupName: group.variantGroup.title,
                variantId: v.id,
                variantName: v.name,
                enabled: group.enabled,
                prices: {},
              };

              v.prices.forEach((vp: any) => {
                //console.log(vp);
                //@ts-ignore
                addons[group.variantGroup.id][v.id].prices[vp.orderTypeId] = {
                  itemBasePrice: prices[vp.orderTypeId].basePrice,
                  orderTypeId: vp.orderTypeId,
                  enabled: vp.enabled,
                  inclTaxes: false,
                  price: vp.value,
                  basePrice: vp.value,
                  sellingPrice: 0,
                };
              });
            });
          }
        });
        //console.log(modifiers);
      }

      setMenuItems([
        {
          id: editItem.id,
          name: editItem.name,
          alias: editItem.alias,
          type: editItem.type,
          description: editItem.description,
          categoryId: editItem.categoryId,
          subCategoryId: editItem.subCategoryId,
          sellingMargin: editItem.sellingMargin,
          marginPricing: editItem.marginPricing,
          costPrice: editItem.costPrice,
          isInventoryItem: editItem.isInventoryItem,
          //inventory: editItem.inventory,
          prices: JSON.parse(JSON.stringify(prices)),
          hasModifiers: Object.keys(modifiers).length > 0,
          hasAddons: Object.keys(addons).length > 0,
          modifiers,
          addons,
        },
      ]);
    } else {
      setMenuItems([
        {
          id: Math.floor(
            Math.random() * (999999 - 100000 + 1) + 100000
          ).toString(),
          name: "",
          alias: "",
          type: "",
          categoryId: "",
          subCategoryId: "",
          prices: JSON.parse(JSON.stringify(prices)),
          hasModifiers: false,
          hasAddons: false,
        },
        {
          id: Math.floor(
            Math.random() * (999999 - 100000 + 1) + 100000
          ).toString(),
          name: "",
          alias: "",
          type: "",
          categoryId: "",
          subCategoryId: "",
          prices: JSON.parse(JSON.stringify(prices)),
          hasModifiers: false,
          hasAddons: false,
        },
        {
          id: Math.floor(
            Math.random() * (999999 - 100000 + 1) + 100000
          ).toString(),
          name: "",
          alias: "",
          type: "",
          categoryId: "",
          subCategoryId: "",
          prices: JSON.parse(JSON.stringify(prices)),
          hasModifiers: false,
          hasAddons: false,
        },
        {
          id: Math.floor(
            Math.random() * (999999 - 100000 + 1) + 100000
          ).toString(),
          name: "",
          alias: "",
          type: "",
          categoryId: "",
          subCategoryId: "",
          prices: JSON.parse(JSON.stringify(prices)),
          hasModifiers: false,
          hasAddons: false,
        },
        {
          id: Math.floor(
            Math.random() * (999999 - 100000 + 1) + 100000
          ).toString(),
          name: "",
          alias: "",
          type: "",
          categoryId: "",
          subCategoryId: "",
          prices: JSON.parse(JSON.stringify(prices)),
          hasModifiers: false,
          hasAddons: false,
        },
      ]);
    }

    setLoading(false);
  };

  const getSellingPrice = (payload: any) => {
    let basePrice = payload.price,
      sellingPrice = 0,
      totalTaxes = 0;
    totalTaxes = Object.values(payload.taxes).reduce((acc: number, t: any) => {
      if (t.enabled) {
        acc += t.percentage;
      }
      return acc;
    }, 0);

    if (payload.inclTaxes) {
      basePrice = (basePrice / (100 + totalTaxes)) * 100;
    }
    sellingPrice = Math.round(basePrice + (basePrice / 100) * totalTaxes);
    return { basePrice, sellingPrice };
  };

  const onSaveChanges = async () => {
    if (!restaurant) return;
    let errMessage = "";
    menuItems.forEach((item, idx) => {
      if (item.name) {
        if (!item.categoryId || !item.type) {
          errMessage = `Sno ${
            idx + 1
          }: Item category and item type cannot be blank`;
        }
      }
    });
    if (errMessage) {
      toast(errMessage, { type: "error" });
      return;
    } else {
      // Update products
      const finalItems: NewMenuItemType[] = [];
      menuItems.forEach((item) => {
        if (item.name && item.categoryId && item.type) {
          finalItems.push(item);
        }
      });

      setLoading(true);

      // let photos: string[] = [];
      // for (let i = 0; i < finalItems.length; i++) {
      //   if (finalItems[i].photoUpload) {
      //     const urls = await generateFileUploadURL([
      //       {
      //         dir: "cloudpos_images",
      //         name: formatName(finalItems[i].name, restaurant.name),
      //         type: finalItems[i].photoUpload.type.split("/").at(-1)!,
      //       },
      //     ]);
      //     //console.log(urls);
      //     await uploadFileToS3({
      //       file: finalItems[i].photoUpload,
      //       url: urls[0],
      //     });

      //     urls.forEach((url) => {
      //       let pts = url.split("?")[0].split("cloudpos_images/");
      //       photos.push(
      //         [
      //           "https://d3l7j0y1lhg6um.cloudfront.net",
      //           "cloudpos_images",
      //           pts[1],
      //         ].join("/")
      //       );
      //     });
      //   }
      //   finalItems[i].photos = photos;
      // }

      await postBulkItems({
        body: finalItems.map((mi) => ({ ...mi, copyTo })),
        brandId: restaurant.brandId,
        restaurantId: restaurant.id,
      });
      setLoading(false);
      toast("Changes successfully updated", { type: "success" });
      onCancel();
      //setLoading(false);
    }
  };

  return (
    <>
      <div className="w-full flex flex-row gap-5 justify-end mt-5">
        {/* <button
          onClick={() => {
            const prices: NewMenuItemType["prices"] = orderTypes.reduce(
              (acc: NewMenuItemType["prices"], ot) => {
                acc[ot.id] = {
                  orderTypeId: ot.id,
                  orderTypeName: ot.name,
                  enabled: true,
                  price: 0,
                  inclTaxes: false,
                  basePrice: 0,
                  taxes: taxes.reduce((tacc, tx) => {
                    tacc[tx.id] = {
                      taxId: tx.id,
                      taxName: tx.name,
                      enabled: true,
                      percentage: tx.percentage,
                    };
                    return tacc;
                  }, {}),
                  sellingPrice: 0,
                };
                return acc;
              },
              {}
            );

            setMenuItems((p) => [
              ...p,
              {
                id: "",
                name: "",
                alias: "",
                type: "",
                categoryId: "",
                subCategoryId: "",
                prices: JSON.parse(JSON.stringify(prices)),
                hasModifiers: false,
                hasAddons: false,
              },
            ]);
          }}
          className="text-sm font-semibold text-blue-500 underline"
        >
          Add Another Menu Item
        </button> */}
        <button
          className="bg-slate-400 text-white text-sm font-semibold px-5 py-3 rounded-md"
          onClick={() => onCancel()}
        >
          Cancel
        </button>
        <button
          onClick={() => onSaveChanges()}
          className="bg-fuviiblue text-white text-sm font-semibold px-5 py-3 rounded-md"
        >
          Save Changes
        </button>
      </div>

      <div className="w-full overflow-auto mt-5">
        <div className="border-solid border-[1px] border-[#ccc] p-5">
          <div className="flex flex-row items-center gap-5">
            <p className="underline text-sm">Apply Item Changes To:</p>
            <button
              onClick={() =>
                setCopyTo(
                  restaurants
                    .filter((it) => it.id !== restaurant?.id)
                    .map((it) => it.id)
                )
              }
              className="text-sm text-blue-500 underline"
            >
              Select All
            </button>
            <button
              onClick={() => setCopyTo([])}
              className="text-sm text-blue-500 underline"
            >
              Deselect All
            </button>
          </div>
          <div className="flex flex-row flex-wrap gap-3 mt-3">
            {restaurants
              .filter((it) => it.id !== restaurant?.id)
              .map((item) => (
                <div key={item.id}>
                  <label className="flex items-center gap-3 border-solid border-[1px] border-[#ccc] bg-white py-2 px-7 rounded-md">
                    <input
                      type="checkbox"
                      checked={copyTo.indexOf(item.id) >= 0}
                      onChange={(e) => handleOnOff(item.id, e.target.checked)}
                      className="w-[20px] h-[20px]"
                    />{" "}
                    <div>
                      <p className="text-base">{item.name}</p>
                      <p className="text-xs">{item.area}</p>
                    </div>
                  </label>
                </div>
              ))}
          </div>
        </div>

        <div className="w-full border-solid border-[1px] border-[#ccc] p-3 rounded-md mt-5">
          <h2 className="text-base font-semibold text-black my-3">
            Create / Update Menu Items
          </h2>

          <table cellPadding={0} cellSpacing={0} className="w-full data-table">
            <thead>
              <tr>
                <th>Sno</th>
                <th className="w-[14%]">Item Details</th>
                {/* <th>Category</th> */}
                <th>Item Price & taxes</th>
                <th>Modifiers</th>
                <th>Addons</th>
              </tr>
            </thead>
            <tbody>
              {menuItems.map((item, idx) => (
                <NewMenuItemRow
                  key={item.id}
                  item={item}
                  idx={idx}
                  setMenuItems={setMenuItems}
                  setLoading={setLoading}
                  loading={loading}
                  orderTypes={orderTypes}
                  setAddNewTax={setAddNewTax}
                  taxes={taxes}
                  onEditTax={(tax) => onEditTax(tax)}
                  getSellingPrice={getSellingPrice}
                  editItemModifiers={editItemModifiers}
                  editItemAddons={editItemAddons}
                />
              ))}
            </tbody>
          </table>

          <Loading loading={loading} />
        </div>
      </div>
    </>
  );
};

export default NewMenuItem;
