import {
  Dispatch,
  FC,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import { toast } from "react-toastify";
import { MenuItemData, NewMenuItemType } from "../../types";
import { useRestaurant } from "../../context/restaurant_context";
import {
  getCustomizations,
  updateModifierAttribute,
  updateModifierGroup,
} from "../../api";
import Modal from "../../components/modal";
import { title } from "process";
import ItemModifierPriceGroup from "./item_modifier_price_group";

type Props = {
  item: MenuItemData;
  itemIdx: number;
  setMenuItems: Dispatch<SetStateAction<NewMenuItemType[]>>;
  itemPrices: any;
  itemTaxes: any;
  toggleTaxes: (orderTypeId: string, taxId: string, isOn: boolean) => void;
  onSaveChanges: () => void;
  setAddNewTax: Dispatch<SetStateAction<boolean>>;
  onEditTax: (tax: {
    id: string;
    name: string;
    percentage: number;
    taxType: string;
  }) => void;
};

const ItemModifierPrice: FC<Props> = ({
  item,
  itemPrices,
  itemTaxes,
  toggleTaxes,
  itemIdx,
  setMenuItems,
  onSaveChanges,
  setAddNewTax,
  onEditTax,
}) => {
  const [allVariants, setAllVariants] = useState<any[]>([]);
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  // update modifier group
  const [showGroupUpdate, setShowGroupUpdate] = useState(false);
  const [groupId, setGroupId] = useState<string | null>(null);
  const [groupName, setGroupName] = useState<string | null>(null);
  // update modifier attrubute
  const [showGroupAttrUpdate, setShowGroupAttrUpdate] = useState(false);
  const [attrId, setAttrId] = useState<string | null>(null);
  const [attrName, setAttrName] = useState<string | null>(null);

  const firstTimeLoaded = useRef(false);
  const { restaurant } = useRestaurant();
  //   const { data: allVariants = [], isLoading } =
  //     trpc.brands.searchVariantGroups.useQuery({
  //       brandId: restaurant.brandId,
  //       variantType: "modifier",
  //       search: "",
  //       skip: [],
  //     });

  const [newVariantGroup, setNewVariantGroup] = useState<
    { id: string; title: string; variants: { id: string; name: string }[] }[]
  >([]);

  //   const { data } = trpc.brands.nestedVariantGroups.useQuery({
  //     itemId: item.id,
  //     restaurantId: restaurant.id,
  //     //variantId: null,
  //     itemRef: item.id,
  //   });

  // const variantData: Record<string, { enabled: boolean; prices: any[] }> =
  //   data?.reduce(
  //     (acc: Record<string, { enabled: boolean; prices: any[] }>, group) => {
  //       group.variantGroup.variants.forEach((v) => {
  //         acc[v.id] = {
  //           enabled: v.prices.length > 0,
  //           prices: v.prices,
  //         };
  //         // v.prices.forEach(p => {
  //         //   acc[v.id].prices[p.orderTypeId] = p;
  //         // });
  //       });
  //       return acc;
  //     },
  //     {}
  //   ) || {};

  useEffect(() => {
    if (firstTimeLoaded.current || !restaurant) return;
    firstTimeLoaded.current = true;

    if (item.modifiers) {
      setSelectedGroups(Object.keys(item.modifiers));
    }

    loadModifiers();
  }, [item]);

  const loadModifiers = async () => {
    if (!restaurant) return;
    const resp = await getCustomizations(restaurant.brandId, "modifier");
    setAllVariants(resp);

    //@ts-ignore
    const exGroups = resp.map((g) => g.id);
    const newOptions: {
      id: string;
      title: string;
      variants: { id: string; name: string }[];
    }[] = [];

    if (item.modifiers) {
      Object.keys(item.modifiers).forEach((key) => {
        if (!exGroups.includes(key)) {
          newOptions.push({
            id: key,
            title: item.modifiers[key]
              ? (Object.values(item.modifiers[key]) as any)?.[0].groupName ?? ""
              : "",
            variants: item.modifiers[key]
              ? Object.values(item.modifiers[key])
              : [],
          });
        }
      });
      setNewVariantGroup([...newVariantGroup, ...newOptions]);
    }
  };

  const handleUpdateModifierGroup = async () => {
    if (!groupId || !restaurant) return;
    if (!groupName) {
      toast("Modifier group title cannot be blank", { type: "error" });
      return;
    }

    const resp = await updateModifierGroup({
      brandId: restaurant?.brandId,
      id: groupId,
      title: groupName,
    });

    if (resp.status == 200) {
      setGroupId(null);
      setGroupName(null);
      setShowGroupUpdate(false);
      toast("Changes successfully updated", { type: "success" });
      loadModifiers();
    } else {
      toast(resp.message, { type: "error" });
      return;
    }
  };

  const handleUpdateModifierGroupAttr = async () => {
    if (!groupId || !restaurant || !attrId) return;
    if (!attrName) {
      toast("Modifier attribute cannot be blank", { type: "error" });
      return;
    }

    const resp = await updateModifierAttribute({
      brandId: restaurant?.brandId,
      id: attrId,
      name: attrName,
      groupId,
    });

    if (resp.status == 200) {
      setGroupId(null);
      setGroupName(null);
      setAttrId(null);
      setAttrName(null);
      setShowGroupAttrUpdate(false);
      toast("Changes successfully updated", { type: "success" });
      loadModifiers();
    } else {
      toast(resp.message, { type: "error" });
      return;
    }
  };

  return (
    <div className="p-5">
      <h2 className="font-normal text-base text-left">
        Setup Modifiers for <strong>{item.name}</strong>
      </h2>
      <div className="mt-5 text-left">
        <h3 className="text-sm font-normal">
          Choose applicable modifier groups for this item from the existing
          modifier groups
        </h3>
        <div className="flex flex-row flex-wrap mt-3 gap-10">
          {allVariants.map((group) => (
            <div key={group.id}>
              <div className="flex flex-row items-start gap-3">
                <input
                  type="checkbox"
                  checked={selectedGroups.includes(group.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedGroups((g) => [...g, group.id]);
                      const modifier: any = {};
                      modifier[group.id] = {};
                      //@ts-ignore
                      group.variants.forEach((v) => {
                        modifier[group.id][v.id] = {
                          groupId: group.id,
                          groupName: group.title,
                          variantId: v.id,
                          enabled: true,
                          prices: {},
                        };

                        itemPrices.forEach((ot: any) => {
                          modifier[group.id][v.id].prices[ot.orderTypeId] = {
                            itemBasePrice: item.price,
                            orderTypeId: ot.orderTypeId,
                            enabled: true,
                            price: 0,
                            basePrice: 0,
                            sellingPrice: 0,
                          };
                        });
                      });

                      setMenuItems((p) =>
                        p.map((item, idx) => {
                          if (idx == itemIdx) {
                            item.modifiers = modifier;
                          }
                          return item;
                        })
                      );
                    } else {
                      setSelectedGroups((g) => g.filter((t) => t != group.id));
                      setMenuItems((p) =>
                        p.map((item, idx) => {
                          if (idx == itemIdx && item.modifiers) {
                            delete item.modifiers[group.id];
                          }
                          return item;
                        })
                      );
                    }
                  }}
                  className="w-[20px] h-[20px]"
                />
                <div className="flex flex-col">
                  <p className="text-base font-semibold text-black">
                    {group.title}
                  </p>
                  <p className="text-xs font-normal">
                    {group.variants
                      .map((v: { name: string }) => v.name)
                      .join(", ")}
                  </p>
                  <button
                    onClick={() => {
                      setGroupId(group.id);
                      setGroupName(group.title);
                      setShowGroupUpdate(true);
                    }}
                    className="text-xs text-left underline text-blue-600 mt-1"
                  >
                    Edit {group.title}
                  </button>
                </div>
              </div>
            </div>
          ))}
          {newVariantGroup.map((group) => (
            <div className="flex flex-row items-center gap-3" key={group.id}>
              <input
                type="checkbox"
                checked={selectedGroups.includes(group.id)}
                onChange={(e) => {
                  if (!group.title) {
                    e.preventDefault();
                    toast("Please enter title for the group", {
                      type: "error",
                    });
                    return;
                  }

                  if (e.target.checked) {
                    const modifier: any = {};
                    modifier[group.id] = {};
                    if (group.variants.length == 0) {
                      const variantId = new Date().getTime().toString();
                      modifier[group.id][variantId] = {
                        groupId: group.id,
                        groupName: group.title,
                        id: variantId,
                        variantId: variantId,
                        enabled: true,
                        prices: {},
                      };

                      itemPrices.forEach((ot: any) => {
                        modifier[group.id][variantId].prices[ot.orderTypeId] = {
                          itemBasePrice: item.price,
                          orderTypeId: ot.orderTypeId,
                          enabled: true,
                          price: 0,
                          basePrice: 0,
                          sellingPrice: 0,
                        };
                      });
                    }

                    group.variants.forEach((v) => {
                      modifier[group.id][v.id] = {
                        groupId: group.id,
                        groupName: group.title,
                        variantId: v.id,
                        enabled: true,
                        prices: {},
                      };

                      itemPrices.forEach((ot: any) => {
                        modifier[group.id][v.id].prices[ot.orderTypeId] = {
                          itemBasePrice: item.price,
                          orderTypeId: ot.orderTypeId,
                          enabled: true,
                          price: 0,
                          basePrice: 0,
                          sellingPrice: 0,
                        };
                      });
                    });

                    setMenuItems((p) =>
                      p.map((item, idx) => {
                        if (idx == itemIdx) {
                          if (!item.modifiers) {
                            item.modifiers = {};
                          }
                          if (item.modifiers) {
                            item.modifiers[group.id] = modifier[group.id];
                          }
                          console.log(item.modifiers);
                        }
                        return item;
                      })
                    );
                    setSelectedGroups((g) => {
                      console.log([...g, group.id]);
                      return [...g, group.id];
                    });
                  } else {
                    setSelectedGroups((g) => g.filter((t) => t != group.id));
                    setMenuItems((p) =>
                      p.map((item, idx) => {
                        if (idx == itemIdx && item.modifiers) {
                          delete item.modifiers[group.id];
                        }
                        return item;
                      })
                    );
                  }
                }}
                className="w-[20px] h-[20px]"
              />

              <div className="flex flex-col">
                <div className="flex flex-row border-solid border-[1px] border-[#999] rounded-md">
                  <input
                    type="text"
                    placeholder="Modifier Group Title"
                    className="p-3 text-base font-semibold"
                    value={group.title}
                    onChange={(e) => {
                      setNewVariantGroup((g) =>
                        g.map((m) => {
                          if (m.id == group.id) {
                            group.title = e.target.value;
                          }
                          return m;
                        })
                      );
                    }}
                  />
                  {/* <button
                    className="bg-fuviiblue text-base text-white px-5"
                    onClick={() => {
                      if (!group.title) {
                        toast("Please enter title for the group", {
                          type: "error",
                        });
                        return;
                      }

                      setSelectedGroups((g) => [...g, group.id]);
                      const modifier: any = {};
                      modifier[group.id] = {};
                      group.variants.forEach((v) => {
                        modifier[group.id][v.id] = {
                          groupId: group.id,
                          groupName: group.title,
                          variantId: v.id,
                          enabled: true,
                          prices: {},
                        };

                        itemPrices.forEach((ot: any) => {
                          modifier[group.id][v.id].prices[ot.orderTypeId] = {
                            itemBasePrice: item.price,
                            orderTypeId: ot.orderTypeId,
                            enabled: true,
                            price: 0,
                            basePrice: 0,
                            sellingPrice: 0,
                          };
                        });
                      });

                      setMenuItems((p) =>
                        p.map((item, idx) => {
                          if (idx == itemIdx) {
                            item.modifiers = modifier;
                          }
                          return item;
                        })
                      );
                    }}
                  >
                    Add
                  </button> */}
                </div>
                <button
                  className="text-blue-500 text-sm underline mt-2"
                  onClick={() => {
                    setMenuItems((p) =>
                      p.map((item, idx) => {
                        if (idx == itemIdx) {
                          delete item.modifiers?.[group.id];
                        }
                        return item;
                      })
                    );
                    setNewVariantGroup((p) =>
                      p.filter((v) => v.id != group.id)
                    );
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="flex flex-row items-center gap-3">
            <button
              onClick={() => {
                setNewVariantGroup((group) => [
                  ...group,
                  {
                    id: new Date().getTime().toString(),
                    title: "",
                    variants: [],
                  },
                ]);
              }}
              className="text-base font-semibold text-blue-500 underline"
            >
              Add New Modifier Group
            </button>
          </div>
        </div>

        <table
          cellPadding={0}
          cellSpacing={0}
          className="w-full data-table mt-5"
        >
          <thead>
            <tr>
              <th>Modifier Group</th>
              <th>Modifier Options & Price</th>
            </tr>
          </thead>
          <tbody>
            {selectedGroups.map((groupId) => (
              <ItemModifierPriceGroup
                key={groupId}
                item={item}
                itemIdx={itemIdx}
                setMenuItems={setMenuItems}
                group={[...allVariants, ...newVariantGroup].find(
                  (t: any) => t.id == groupId
                )}
                itemPrices={itemPrices}
                itemTaxes={itemTaxes}
                toggleTaxes={toggleTaxes}
                onEditAttr={(item: {
                  id: string;
                  name: string;
                  group: { id: string; title: string };
                }) => {
                  setGroupId(item.group.id);
                  setGroupName(item.group.title);
                  setAttrId(item.id);
                  setAttrName(item.name);
                  setShowGroupAttrUpdate(true);
                }}
              />
            ))}
          </tbody>
        </table>
        {selectedGroups.length > 0 && (
          <div className="flex items-end justify-end w-full mt-5">
            <button
              onClick={() => {
                onSaveChanges();
              }}
              className="bg-fuviiblue text-base font-semibold text-white px-10 py-4 rounded-md"
            >
              Save Changes
            </button>
          </div>
        )}
      </div>

      <Modal
        isOpen={showGroupUpdate}
        onClose={() => {
          setShowGroupUpdate(false);
        }}
      >
        <div className="grid h-full justify-items-center">
          <div className="grid gap-4 p-10 content-start w-[50%]">
            <p className="text-left">Modifier Group Title *</p>
            <input
              value={groupName || ""}
              autoFocus
              onChange={(e) => setGroupName(e.target.value)}
              name="name"
              required
              placeholder="Modifier Group Title"
              autoComplete="off"
              className="w-full rounded-md placeholder:capitalize placeholder:text-base text-base p-4 bg-white shadow-lg border-solid border-[1px] border-[#bbb]"
            />
          </div>
          <button
            onClick={handleUpdateModifierGroup}
            className={`self-end text-white font-bold rounded-md w-full py-4 uppercase shadow-lg ${
              groupName ? "bg-fuviiblue" : "bg-slate-400"
            }`}
          >
            <p className="text-white font-medium text-xl self-center">Save</p>
          </button>
        </div>
      </Modal>

      <Modal
        isOpen={showGroupAttrUpdate}
        onClose={() => {
          setShowGroupAttrUpdate(false);
        }}
      >
        <div className="grid h-full justify-items-center">
          <div className="grid gap-4 p-10 content-start w-[50%]">
            <p className="text-left">
              Modifier Group Title:{" "}
              <strong className="font-bold text-base">{groupName}</strong>
            </p>
            <p className="text-left mt-2">Attribute Name *</p>
            <input
              value={attrName || ""}
              autoFocus
              onChange={(e) => setAttrName(e.target.value)}
              name="name"
              placeholder="Attribute Name"
              autoComplete="off"
              className="w-full rounded-md placeholder:capitalize placeholder:text-base text-base p-4 bg-white shadow-lg border-solid border-[1px] border-[#bbb]"
            />
          </div>
          <button
            onClick={handleUpdateModifierGroupAttr}
            className={`self-end text-white font-bold rounded-md w-full py-4 uppercase shadow-lg ${
              groupName ? "bg-fuviiblue" : "bg-slate-400"
            }`}
          >
            <p className="text-white font-medium text-xl self-center">Save</p>
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default ItemModifierPrice;
