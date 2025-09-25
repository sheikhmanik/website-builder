import {
  Dispatch,
  FC,
  SetStateAction,
  useMemo,
  useState,
  useEffect,
} from "react";
import { AllCategoriesType, NewMenuItemType, OrderTypeData } from "../../types";
import { BusinessTax } from "@/types/prisma";
import Image from "next/image";
import { AiOutlineDelete } from "react-icons/ai";
import { IoMdCheckmark } from "react-icons/io";
import Modal from "../../components/modal";
import ManageCategory from "./manage_category";
import ItemModifierPrice from "./item_modifier_price";
import ItemAddonPrice from "./item_addon_price";

type Props = {
  item: NewMenuItemType;
  idx: number;
  setMenuItems: Dispatch<SetStateAction<NewMenuItemType[]>>;
  setLoading: Dispatch<SetStateAction<boolean>>;
  orderTypes: OrderTypeData[];
  taxes: BusinessTax[];
  onEditTax: (tax: {
    id: string;
    name: string;
    percentage: number;
    taxType: string;
  }) => void;
  loading: boolean;
  getSellingPrice: (payload: any) => any;
  setAddNewTax: Dispatch<SetStateAction<boolean>>;
  editItemModifiers: boolean;
  editItemAddons: boolean;
};

const NewMenuItemRow: FC<Props> = ({
  item,
  idx,
  setMenuItems,
  setLoading,
  loading,
  taxes,
  onEditTax,
  orderTypes,
  getSellingPrice,
  setAddNewTax,
  editItemModifiers,
  editItemAddons,
}) => {
  const [allCategories, setAllCategories] = useState<AllCategoriesType>({});
  const [showModifiers, setShowModifiers] = useState(false);
  const [showAddons, setShowAdddons] = useState(false);
  const [showInventory, setShowInventory] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const imageURL = useMemo(
    () =>
      item.photoUpload
        ? URL.createObjectURL(item.photoUpload)
        : item?.photos?.[0],
    [item, file]
  );

  useEffect(() => {
    if (editItemModifiers) {
      setShowModifiers(true);
    }
    if (editItemAddons) {
      setShowAdddons(true);
    }
  }, [editItemModifiers, editItemAddons]);

  return (
    <tr key={idx}>
      <td valign="baseline">
        <p className="font-semibold text-sm">{idx + 1}</p>
      </td>
      <td valign="baseline">
        <div className="relative float-label-input flex-1 mt-2">
          <input
            type="text"
            id="item_name"
            // placeholder="Menu Item Name"
            className="w-full min-w-[125px] p-4 border-solid border-[1px] border-[#ccc] rounded-md"
            value={item.name || ""}
            onChange={(e) =>
              setMenuItems((data) =>
                data.map((d, itemIdx) => {
                  if (itemIdx == idx) {
                    d.name = e.target.value;
                  }
                  return d;
                })
              )
            }
          />
          <label
            htmlFor="item_name"
            className="absolute text-xs top-5 left-2 text-gray-400 pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
          >
            Menu Item Name
          </label>
        </div>
        <div className="relative float-label-input flex-1 mt-5">
          <input
            type="text"
            // placeholder="Item Alias (Optional)"
            id="item_alias"
            className="w-full p-4 border-solid border-[1px] border-[#ccc] rounded-md"
            value={item.alias || ""}
            onChange={(e) =>
              setMenuItems((data) =>
                data.map((d, itemIdx) => {
                  if (itemIdx == idx) {
                    d.alias = e.target.value;
                  }
                  return d;
                })
              )
            }
          />
          <label
            htmlFor="item_alias"
            className="absolute text-xs top-5 left-2 text-gray-400 pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
          >
            Item Alias (Optional)
          </label>
        </div>

        <div className="relative float-label-input flex-1 mt-5">
          <select
            className="w-full p-4 border-solid border-[1px] border-[#ccc] rounded-md"
            value={item.type}
            id="item_type"
            onChange={(e) =>
              setMenuItems((data) =>
                data.map((d, itemIdx) => {
                  if (itemIdx == idx) {
                    d.type = e.target.value;
                  }
                  return d;
                })
              )
            }
          >
            <option value="">Choose Type</option>
            <option value="veg">Veg</option>
            <option value="non_veg">Non Veg</option>
          </select>
          <label
            htmlFor="item_type"
            className="absolute top-5 left-2 text-gray-400 pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
          >
            Item Type
          </label>
        </div>

        <div className="mt-3">
          <label className="w-full border-solid border-[1px] border-[#ccc] block p-3 rounded-sm">
            <span className="text-blue-500 underline text-sm cursor-pointer">
              Upload Item Photo
            </span>
            <input
              type="file"
              placeholder="Upload Item Photo"
              onChange={(e) => {
                if (e.target.files) {
                  setFile(e.target.files?.[0] || null);
                }
              }}
              accept="image/*"
            />
          </label>
          {imageURL && (
            <div className="w-full h-96">
              <button
                onClick={() => {
                  setFile(null);
                  setMenuItems((p) =>
                    p.map((item, indx) => {
                      if (idx == indx) {
                        //@ts-ignore
                        item.photoUpload = null;
                      }
                      return item;
                    })
                  );
                }}
                className="absolute bg-blue-600/20 rounded-full p-2 right-4 top-2 z-10"
              >
                <AiOutlineDelete className="text-red-600" size={24} />
              </button>
              <Image
                src={imageURL}
                alt=""
                width={100}
                height={100}
                className="w-full object-cover"
              />
            </div>
          )}
        </div>

        <div className="relative float-label-input flex-1 mt-5">
          <input
            type="text"
            id="item_desc"
            // placeholder="Description (Optional)"
            className="w-full p-4 border-solid border-[1px] border-[#ccc] rounded-md"
            value={item.description || ""}
            onChange={(e) =>
              setMenuItems((data) =>
                data.map((d, itemIdx) => {
                  if (itemIdx == idx) {
                    d.description = e.target.value;
                  }
                  return d;
                })
              )
            }
          />
          <label
            htmlFor="item_desc"
            className="absolute top-5 left-2 text-gray-400 pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
          >
            Description (Optional)
          </label>
        </div>

        <div className="my-8">
          <ManageCategory
            {...{
              allCategories: {
                categoryId: item?.categoryId,
                subCategoryId: item?.subCategoryId,
                childCategoryId: null,
              },
              //setAllCategories,
              setItemCategories: (payload: AllCategoriesType) => {
                setMenuItems((data) =>
                  data.map((d, itemIdx) => {
                    if (itemIdx == idx) {
                      d.categoryId = payload.categoryId;
                      d.subCategoryId = payload.subCategoryId;
                    }
                    return d;
                  })
                );
              },
              setLoading,
              loading,
            }}
          />
        </div>

        {/* <div className="mb-5">
          <div className="flex flex-row gap-3 items-center">
            <input
              type="checkbox"
              className="w-[20px] h-[20px]"
              checked={item.isInventoryItem || false}
              onChange={(e) => {
                setMenuItems((data) =>
                  data.map((d, itemIdx) => {
                    if (itemIdx == idx) {
                      d.isInventoryItem = e.target.checked;
                    }
                    return d;
                  })
                );

                if (e.target.checked) {
                  setShowInventory(true);
                }
              }}
            />
            <p>
              <strong>Enable inventory for this item</strong>
            </p>
          </div>
          {item.isInventoryItem && (
            <button
              onClick={() => setShowInventory(true)}
              className="text-sm text-blue-500 underline mt-2"
            >
              Setup Inventory for this item
            </button>
          )}
        </div> */}

        {/* <div className="border-solid border-[1px] border-[#000] rounded-md p-3 mb-2 flex flex-col gap-5">
          <div className="flex flex-row gap-3 items-center">
            <input
              type="checkbox"
              className="w-[20px] h-[20px]"
              checked={item.marginPricing || false}
              onChange={(e) =>
                setMenuItems((data) =>
                  data.map((d, itemIdx) => {
                    if (itemIdx == idx) {
                      d.marginPricing = e.target.checked;
                    }
                    return d;
                  })
                )
              }
            />
            <p>
              <strong>Enable margin based selling price</strong>
            </p>
          </div>
          <div>
            <p>Set purchase / production cost</p>
            <input
              type="text"
              placeholder="Set Purchase / Production Cost"
              className="w-full p-2 border-solid border-[1px] border-[#ccc] rounded-md"
              value={item.costPrice}
              onChange={(e) =>
                setMenuItems((data) =>
                  data.map((d, itemIdx) => {
                    if (itemIdx == idx) {
                      d.costPrice = +e.target.value;
                      // Is satisfying all criteria
                      if (
                        (d.sellingMargin || 0) > 0 &&
                        (d.costPrice || 0) > 0 &&
                        d.marginPricing
                      ) {
                        Object.keys(d.prices).forEach((key) => {
                          d.prices[key].price = +(
                            d.costPrice! *
                            (1 + d.sellingMargin! / 100)
                          ).toFixed(2);

                          const resp = getSellingPrice(d.prices[key]);
                          d.prices[key].basePrice = resp.basePrice;
                          d.prices[key].sellingPrice = resp.sellingPrice;
                        });
                      }
                    }
                    return d;
                  })
                )
              }
            />
          </div>
          <div>
            <p>Set selling price margin %</p>
            <input
              type="text"
              placeholder="Set selling price margin %"
              className="w-full p-2 border-solid border-[1px] border-[#ccc] rounded-md"
              value={item.sellingMargin}
              onChange={(e) =>
                setMenuItems((data) =>
                  data.map((d, itemIdx) => {
                    if (itemIdx == idx) {
                      d.sellingMargin = +e.target.value;
                      // Is satisfying all criteria
                      if (
                        (d.sellingMargin || 0) > 0 &&
                        (d.costPrice || 0) > 0 &&
                        d.marginPricing
                      ) {
                        Object.keys(d.prices).forEach((key) => {
                          d.prices[key].price = +(
                            d.costPrice! *
                            (1 + d.sellingMargin! / 100)
                          ).toFixed(2);
                          const resp = getSellingPrice(d.prices[key]);
                          d.prices[key].basePrice = resp.basePrice;
                          d.prices[key].sellingPrice = resp.sellingPrice;
                        });
                      }
                    }
                    return d;
                  })
                )
              }
            />
          </div>
        </div> */}
      </td>
      {/* <td valign="baseline" className="min-w-[250px]">        
        </td> */}
      <td>
        <div className="relative">
          <table cellPadding={0} cellSpacing={0} className="w-full data-table">
            <thead>
              <tr>
                <td className="text-center text-sm" rowSpan={2}>
                  Order Types
                </td>
                <td className="text-center text-sm" rowSpan={2}>
                  Item Price
                </td>
                {/* <td className="text-center">Item Price Incl. Taxes?</td> */}
                <td className="text-center text-sm" rowSpan={2}>
                  Base Price
                </td>
                <td className="text-center" colSpan={taxes.length + 1}>
                  <p className="text-sm">Taxes & Charges</p>
                  <button
                    className="text-xs text-blue-500 underline"
                    onClick={() => setAddNewTax(true)}
                  >
                    Add New Tax / Charge
                  </button>
                </td>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={3}></td>
                {taxes.map((t) => (
                  <td className="text-center max-w-[75px]" key={t.id}>
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-normal">{t.name}</p>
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
                <td className="text-center text-sm">
                  Selling Price
                  <br />
                  (Incl. Taxes)
                </td>
              </tr>
              {orderTypes.map((ot) => (
                <tr key={ot.id}>
                  <td className="whitespace-nowrap">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <p className="text-sm font-semibold">{ot.name}</p>
                      <label className="switch">
                        <input
                          type="checkbox"
                          checked={item.prices[ot.id]?.enabled || false}
                          className="w-[20px] h-[20px]"
                          onChange={(e) => {
                            setMenuItems((p) =>
                              p.map((t, itemIdx) => {
                                if (itemIdx == idx) {
                                  t.prices[ot.id].enabled = e.target.checked;
                                }
                                return t;
                              })
                            );
                          }}
                        />
                        <span className="slider round"></span>
                      </label>
                    </div>
                  </td>
                  <td className="text-center">
                    <div className="flex flex-col border-solid border-[1px] border-[#666] rounded-md overflow-hidden">
                      <input
                        type="number"
                        placeholder="Item Price"
                        className="w-full min-w-[120px] p-2 text-base font-semibold"
                        value={item.prices[ot.id].price || ""}
                        onChange={(e) => {
                          setMenuItems((p) =>
                            p.map((t, itemIdx) => {
                              if (itemIdx == idx) {
                                t.prices[ot.id].price = +e.target.value;
                                const resp = getSellingPrice(t.prices[ot.id]);
                                t.prices[ot.id].basePrice = resp.basePrice;
                                t.prices[ot.id].sellingPrice =
                                  resp.sellingPrice;
                              }
                              return t;
                            })
                          );
                        }}
                      />
                      <div className="flex flex-row whitespace-nowrap w-full">
                        <button
                          className={`${
                            !item.prices[ot.id]?.inclTaxes
                              ? "bg-fuviiblue"
                              : "bg-slate-400"
                          } text-sm text-white px-2 py-2 flex flex-1 flex-row items-center gap-1`}
                          onClick={() => {
                            setMenuItems((p) =>
                              p.map((t, itemIdx) => {
                                if (itemIdx == idx) {
                                  t.prices[ot.id].inclTaxes = false;
                                  const resp = getSellingPrice(t.prices[ot.id]);
                                  t.prices[ot.id].basePrice = resp.basePrice;
                                  t.prices[ot.id].sellingPrice =
                                    resp.sellingPrice;
                                }
                                return t;
                              })
                            );
                          }}
                        >
                          {!item.prices[ot.id]?.inclTaxes && (
                            <IoMdCheckmark size={18} color="#fff" />
                          )}
                          <span>Excl. Taxes</span>
                        </button>
                        <button
                          className={`${
                            item.prices[ot.id]?.inclTaxes
                              ? "bg-fuviiblue"
                              : "bg-slate-400"
                          } text-sm text-white px-2 py-2 flex flex-1 flex-row items-center gap-1`}
                          onClick={() => {
                            setMenuItems((p) =>
                              p.map((t, itemIdx) => {
                                if (itemIdx == idx) {
                                  t.prices[ot.id].inclTaxes = true;
                                  const resp = getSellingPrice(t.prices[ot.id]);
                                  t.prices[ot.id].basePrice = resp.basePrice;
                                  t.prices[ot.id].sellingPrice =
                                    resp.sellingPrice;
                                }
                                return t;
                              })
                            );
                          }}
                        >
                          {item.prices[ot.id]?.inclTaxes && (
                            <IoMdCheckmark size={18} color="#fff" />
                          )}
                          <span>Incl. Taxes</span>
                        </button>
                      </div>
                    </div>
                  </td>
                  {/* <td className="text-center">
                    <label className="switch">
                      <input type="checkbox" checked={item.prices[ot.id]?.inclTaxes || false} className="w-[20px] h-[20px]" onChange={(e) => {
                        setMenuItems((p) => p.map((t, itemIdx) => {
                          if(itemIdx == idx) {
                            t.prices[ot.id].inclTaxes = e.target.checked;
                            const resp = getSellingPrice(t.prices[ot.id]);
                            t.prices[ot.id].basePrice = resp.basePrice;
                            t.prices[ot.id].sellingPrice = resp.sellingPrice;
                          }
                          return t;
                        }))
                      }} />
                      <span className="slider round"></span>
                    </label>                                    
                  </td> */}
                  <td className="text-right">
                    <p className="font-semibold text-base">
                      {item.prices[ot.id].basePrice.toFixed(2)}
                    </p>
                  </td>
                  {taxes.map((t) => (
                    <td className="text-center" key={t.id}>
                      <input
                        type="checkbox"
                        checked={
                          item.prices[ot.id]?.taxes?.[t.id]?.enabled || false
                        }
                        onChange={(e) => {
                          setMenuItems((p) =>
                            p.map((el, itemIdx) => {
                              if (itemIdx == idx) {
                                el.prices[ot.id].taxes[t.id].enabled =
                                  e.target.checked;
                                const resp = getSellingPrice(el.prices[ot.id]);
                                el.prices[ot.id].basePrice = resp.basePrice;
                                el.prices[ot.id].sellingPrice =
                                  resp.sellingPrice;
                              }
                              return el;
                            })
                          );
                        }}
                        className="w-[20px] h-[20px]"
                      />
                    </td>
                  ))}
                  <td className="text-right">
                    <p className="font-semibold text-base">
                      {item.prices[ot.id].sellingPrice}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {item.hasModifiers && (
            <div className="absolute left-0 top-0 w-full h-full bg-black/70 flex items-center">
              <p className="text-base text-white text-center mx-8">
                Since this item has modifiers, please update the item prices
                under the &ldquo;Modifiers&rdquo; section. If you have
                previously mentioned prices for this item, it will be removed.
              </p>
            </div>
          )}
        </div>
      </td>
      <td className="text-center">
        <input
          type="checkbox"
          checked={item.hasModifiers}
          onChange={(e) => {
            setMenuItems((p) =>
              p.map((el, itemIdx) => {
                if (itemIdx == idx) {
                  el.hasModifiers = e.target.checked;
                }
                return el;
              })
            );
            if (e.target.checked) {
              setShowModifiers(true);
            }
          }}
          className="w-[20px] h-[20px]"
        />
        {item.hasModifiers ? (
          <button
            onClick={() => {
              setShowModifiers(true);
            }}
            className="text-sm text-blue-500 underline mt-2"
          >
            View / Update Modifiers
          </button>
        ) : (
          <p className="text-sm mt-1">
            Click on the box above, if the item has modifiers.
          </p>
        )}

        <Modal
          isOpen={showModifiers}
          onClose={setShowModifiers}
          className="sm:w-[95vw] h-[95vh]"
        >
          {showModifiers && (
            <ItemModifierPrice
              item={item}
              itemIdx={idx}
              setMenuItems={setMenuItems}
              itemPrices={Object.values(item.prices)}
              itemTaxes={Object.values(item.prices).reduce(
                (
                  acc: {
                    taxId: string;
                    taxName: string;
                  }[],
                  p: any
                ) => {
                  Object.values(p.taxes).forEach((t: any) => {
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
              )}
              onSaveChanges={() => setShowModifiers(false)}
              setAddNewTax={setAddNewTax}
              onEditTax={(tax) => onEditTax(tax)}
              toggleTaxes={(
                orderTypeId: string,
                taxId: string,
                isOn: boolean
              ) => {
                setMenuItems((p) =>
                  p.map((el, itemIdx) => {
                    if (itemIdx == idx) {
                      el.prices[orderTypeId].taxes[taxId].enabled = isOn;
                      const resp = getSellingPrice(el.prices[orderTypeId]);
                      el.prices[orderTypeId].basePrice = resp.basePrice;
                      el.prices[orderTypeId].sellingPrice = resp.sellingPrice;
                    }
                    return el;
                  })
                );
              }}
            />
          )}
        </Modal>
      </td>
      <td className="text-center">
        <input
          type="checkbox"
          checked={item.hasAddons}
          onChange={(e) => {
            setMenuItems((p) =>
              p.map((el, itemIdx) => {
                if (itemIdx == idx) {
                  el.hasAddons = e.target.checked;
                }
                return el;
              })
            );
            if (e.target.checked) {
              setShowAdddons(true);
            }
          }}
          className="w-[20px] h-[20px]"
        />
        {item.hasAddons ? (
          <button
            onClick={() => {
              setShowAdddons(true);
            }}
            className="text-sm text-blue-500 underline mt-2"
          >
            View / Update Addons
          </button>
        ) : (
          <p className="text-sm mt-1">
            Click on the box above, if the item has addons.
          </p>
        )}

        <Modal
          isOpen={showAddons}
          onClose={setShowAdddons}
          className="sm:w-[95vw] h-[95vh]"
        >
          {showAddons && (
            <ItemAddonPrice
              item={item}
              itemIdx={idx}
              setMenuItems={setMenuItems}
              itemPrices={Object.values(item.prices)}
              itemTaxes={Object.values(item.prices).reduce(
                (
                  acc: {
                    taxId: string;
                    taxName: string;
                  }[],
                  p: any
                ) => {
                  Object.values(p.taxes).forEach((t: any) => {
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
              )}
              onSaveChanges={() => setShowAdddons(false)}
              toggleTaxes={(
                orderTypeId: string,
                taxId: string,
                isOn: boolean
              ) => {
                setMenuItems((p) =>
                  p.map((el, itemIdx) => {
                    if (itemIdx == idx) {
                      el.prices[orderTypeId].taxes[taxId].enabled = isOn;
                      const resp = getSellingPrice(el.prices[orderTypeId]);
                      el.prices[orderTypeId].basePrice = resp.basePrice;
                      el.prices[orderTypeId].sellingPrice = resp.sellingPrice;
                    }
                    return el;
                  })
                );
              }}
            />
          )}
        </Modal>
      </td>

      {/*<Modal
        isOpen={showInventory}
        onClose={setShowInventory}
        className="sm:w-[95vw] h-[95vh]"
      >
        <CreateItem
          {...{
            menuItem: item,
            isFromMenuScreen: true,
            item: item.inventory,
            onSubmitInventory: (invItem) => {
              setMenuItems((data) =>
                data.map((d, itemIdx) => {
                  if (itemIdx == idx) {
                    d.inventory = invItem;
                  }
                  return d;
                })
              );
              setShowInventory(false);
            },
          }}
        />
      </Modal> */}
    </tr>
  );
};

export default NewMenuItemRow;
