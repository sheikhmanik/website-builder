import { BusinessTax, OrderTypeData, RestaurantMenu } from "../../types";
import { FC, useEffect, useMemo, useRef, useState } from "react";
import { IoClose } from "react-icons/io5";
import { FaCheck } from "react-icons/fa6";
//import { BusinessTax } from '@/types/prisma';
import {
  getBusinessTaxes,
  getCategories,
  getCustomizations,
  getOrderTypes,
  postBulkItems,
} from "@/api";
import { useUser } from "@/context/user_context";
import Auth from "../auth";
import { toast } from "react-toastify";

type Props = {
  item: RestaurantMenu["items"][0];
  restaurantId: string;
  brandId: string;
  editWhat: string | null;
  onClose: (item?: RestaurantMenu["items"][0]) => void;
};

type CategoryItem = {
  id: string;
  name: string;
  label?: string;
  subCategories?: {
    id: string;
    name: string;
  }[];
};

type VariantGroup = {
  id: string;
  title: string;
  variantType: string;
  variants: {
    id: string;
    name: string;
  }[];
};

const EditMenuItem: FC<Props> = ({
  item,
  restaurantId,
  brandId,
  editWhat,
  onClose,
}) => {
  const businessId = "cm1wdlfrn00a3u0j80l7wjaun";
  const [name, setName] = useState(item.name);
  const [type, setType] = useState(item.type);
  const [categoryId, setCategoryId] = useState(item.category.id);
  const [subCategoryId, setSubCategoryId] = useState(item.subCategoryId ?? "");
  const [description, setDescription] = useState(item.description);
  const [price, setPrice] = useState(item.price);
  const [priceType, setPriceType] = useState<"excl" | "incl">("excl");
  const [taxes, setTaxes] = useState<BusinessTax[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [appliedTaxes, setAppliedTaxes] = useState<BusinessTax[]>([]);
  const [orderTypes, setOrderTypes] = useState<OrderTypeData[]>([]);
  const [itemHasVariants, setItemHasVariants] = useState(false);
  const [variants, setVariants] = useState<VariantGroup[]>([]);
  const [appliedVariants, setAppliedVariants] = useState<string[]>([]);
  const [itemHasAddons, setItemHasAddons] = useState(false);
  const [editAll, setEditall] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const { userId } = useUser();
  const dataFetched = useRef(false);
  const [file, setFile] = useState<File | null>(null);

  const imageURL = useMemo(
    () => (file ? URL.createObjectURL(file) : item?.photoUrl),
    [item, file]
  );

  useEffect(() => {
    if (restaurantId && brandId && businessId && !dataFetched.current) {
      dataFetched.current = true;
      loadBusinessTaxes();
      loadCategories();
      loadModifiers();
      loadOrderTypes();
      //   loadItemCount();
      //   loadItems();
    }
  }, [restaurantId, brandId, businessId]);

  const loadOrderTypes = async () => {
    if (!brandId) return;
    const resp = await getOrderTypes(brandId);
    setOrderTypes(resp);
  };

  const sellingPrice = useMemo(() => {
    const totalTaxes = appliedTaxes.reduce((acc, bt) => {
      return acc + bt.percentage;
    }, 0);

    if (priceType == "excl") {
      return price + (price / 100) * totalTaxes;
    }

    return price;
  }, [price, priceType, appliedTaxes]);

  const loadBusinessTaxes = async () => {
    const resp = await getBusinessTaxes(businessId);
    setTaxes(resp);
  };

  const loadCategories = async () => {
    const resp = await getCategories(brandId);
    setCategories(resp);
  };

  const loadModifiers = async () => {
    const resp = await getCustomizations(brandId, "modifier");
    setVariants(resp);
  };

  return (
    <div>
      <div className="flex flex-row items-center">
        <h3 className="flex-1 text-base font-medium capitalize">
          Edit Item - {item.name.toLowerCase()}
        </h3>
        <IoClose
          size={24}
          color="#000"
          className="cursor-pointer"
          onClick={() => onClose()}
        />
      </div>
      {(editWhat == "item_name" || editAll) && (
        <div className="relative float-label-input flex-1 mt-7">
          <input
            type="text"
            id="item_name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            // placeholder="Menu Item Name"
            className="w-full min-w-[125px] p-4 border-solid border-[1px] border-[#bbb] rounded-md"
          />
          <label
            htmlFor="item_name"
            className="absolute text-sm top-3 left-2 text-black pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
          >
            Menu Item Name
          </label>
        </div>
      )}
      {(editWhat == "item_type" || editAll) && (
        <div className="flex flex-row items-center gap-3 mt-5">
          <button
            onClick={() => setType("veg")}
            className={`text-sm  border-solid border-[1px] rounded-md px-5 py-2.5 cursor-pointer ${
              type == "veg"
                ? "bg-fuviiblue border-fuviiblue text-white"
                : "border-[#bbb] bg-white text-black"
            }`}
          >
            {type == "veg" && (
              <FaCheck size={15} color="#fff" className="inline-block mr-1.5" />
            )}
            Veg
          </button>
          <button
            onClick={() => setType("nonveg")}
            className={`text-sm  border-solid border-[1px]  rounded-md px-5 py-2.5 cursor-pointer ${
              type != "veg"
                ? "bg-fuviiblue border-fuviiblue text-white"
                : "border-[#bbb] bg-white text-black"
            }`}
          >
            {type != "veg" && (
              <FaCheck size={15} color="#fff" className="inline-block mr-1.5" />
            )}
            Nonveg
          </button>
        </div>
      )}
      {(editWhat == "item_category" || editAll) && (
        <>
          <div className="relative float-label-input flex-1 mt-7">
            <select
              id="item_main_category"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full min-w-[125px] p-4 border-solid border-[1px] border-[#bbb] rounded-md"
            >
              <option value={""}>Choose Main Category</option>
              {categories.map((ct) => (
                <option key={ct.id} value={ct.id}>
                  {ct.name}
                </option>
              ))}
            </select>
            <label
              htmlFor="item_main_category"
              className="absolute text-sm top-3 left-2 text-black pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
            >
              Choose Main Category
            </label>
          </div>
          <button className="text-sm text-fuviiblue underline mt-1.5">
            Choose New Main Category
          </button>
          <div className="relative float-label-input flex-1 mt-7">
            <select
              id="item_main_category"
              value={subCategoryId}
              onChange={(e) => setSubCategoryId(e.target.value)}
              className="w-full min-w-[125px] p-4 border-solid border-[1px] border-[#bbb] rounded-md"
            >
              <option value={""}>Choose Sub Category</option>
              {categories
                .find((ct) => ct.id == categoryId)
                ?.subCategories?.map((ct) => (
                  <option key={ct.id} value={ct.id}>
                    {ct.name}
                  </option>
                ))}
            </select>
            <label
              htmlFor="item_main_category"
              className="absolute text-sm top-3 left-2 text-black pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
            >
              Choose Sub Category
            </label>
          </div>
          <button className="text-sm text-fuviiblue underline mt-1.5">
            Choose New Sub Category
          </button>
        </>
      )}
      {(editWhat == "description" || editAll) && (
        <div className="relative float-label-input flex-1 mt-7">
          <textarea
            id="item_description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            // placeholder="Menu Item Name"
            className="w-full min-w-[125px] p-4 border-solid border-[1px] border-[#bbb] rounded-md text-sm"
          ></textarea>
          <label
            htmlFor="item_description"
            className="absolute text-sm top-3 left-2 text-black pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
          >
            Menu Item Description (Optional)
          </label>
        </div>
      )}
      {(editWhat == "item_price" || editAll) && (
        <>
          <div className="relative float-label-input flex-1 mt-7">
            <input
              type="number"
              id="item_price"
              value={price}
              onChange={(e) => setPrice(+e.target.value)}
              // placeholder="Menu Item Name"
              className="w-full min-w-[125px] p-4 border-solid border-[1px] border-[#bbb] rounded-md"
            />
            <label
              htmlFor="item_price"
              className="absolute text-sm top-3 left-2 text-black pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
            >
              Menu Item Price
            </label>
          </div>
          <div className="flex flex-row">
            <button
              onClick={() => setPriceType("excl")}
              className={`text-xs border-solid border-[1px] flex-1 py-2 cursor-pointer ${
                priceType == "excl"
                  ? "bg-fuviiblue border-fuviiblue text-white"
                  : "border-[#bbb] bg-white text-black"
              }`}
            >
              {priceType == "excl" && (
                <FaCheck
                  size={14}
                  color="#fff"
                  className="inline-block mr-1.5"
                />
              )}
              Excl. Taxes
            </button>
            <button
              onClick={() => setPriceType("incl")}
              className={`text-xs border-solid border-[1px] flex-1 py-2 cursor-pointer ${
                priceType != "excl"
                  ? "bg-fuviiblue border-fuviiblue text-white"
                  : "border-[#bbb] bg-white text-black"
              }`}
            >
              {priceType != "excl" && (
                <FaCheck
                  size={14}
                  color="#fff"
                  className="inline-block mr-1.5"
                />
              )}
              Incl. Taxes
            </button>
          </div>
          <div className="relative mt-5">
            <p className="text-sm font-medium">
              Enable applicable taxes for this item
            </p>
            <div className="flex flex-col">
              {taxes.map((bt) => (
                <div
                  key={bt.id}
                  className="flex flex-row items-center border-solid border-b-[1px] border-b-[#bbb]"
                >
                  <p className="text-sm py-3 flex-1">
                    {bt.name} - {bt.percentage}%
                  </p>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={
                        appliedTaxes.find((t) => t.id == bt.id)?.id
                          ? true
                          : false
                      }
                      className="w-[20px] h-[20px]"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setAppliedTaxes((prev) => [...prev, bt]);
                        } else {
                          setAppliedTaxes((prev) =>
                            prev.filter((t) => t.id != bt.id)
                          );
                        }
                      }}
                    />
                    <span className="slider round"></span>
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-5 flex flex-col items-center border-solid border-[1px] border-[#bbb] rounded-md py-3.5">
            <h3 className="text-sm font-normal">Selling Price (Incl. Taxes)</h3>
            <h4 className="text-xl font-bold">₹{Math.round(sellingPrice)}</h4>
          </div>
          <div className="mt-5 border-solid border-[1px] border-[#bbb] rounded-md p-3.5">
            <div className="flex flex-row items-center">
              <p className="text-base font-medium flex-1">
                This item has modifiers / variants
              </p>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={itemHasVariants}
                  className="w-[20px] h-[20px]"
                  onChange={(e) => setItemHasVariants(e.target.checked)}
                />
                <span className="slider round"></span>
              </label>
            </div>
            {itemHasVariants && (
              <div className="mt-3">
                <h3 className="text-sm font-medium underline">
                  Enable applicable modifiers
                </h3>
                {variants.map((vg) => (
                  <div
                    key={vg.id}
                    className="border-solid border-[1px] border-[#bbb] rounded-md p-3.5 mt-3"
                  >
                    <div className="flex flex-row items-center">
                      <p className="text-sm font-bold flex-1">{vg.title}</p>
                      <label className="switch">
                        <input
                          type="checkbox"
                          checked={appliedVariants.includes(vg.id)}
                          className="w-[20px] h-[20px]"
                          onChange={(e) => {
                            if (e.target.checked) {
                              setAppliedVariants((prev) => [...prev, vg.id]);
                            } else {
                              setAppliedVariants((prev) =>
                                prev.filter((t) => t != vg.id)
                              );
                            }
                          }}
                        />
                        <span className="slider round"></span>
                      </label>
                    </div>
                    {appliedVariants.includes(vg.id) && (
                      <>
                        {variants
                          .find((t) => t.id == vg.id)
                          ?.variants.map((v) => (
                            <div
                              key={v.id}
                              className="border-solid border-[1px] border-[#bbb] rounded-md mt-3 p-3.5"
                            >
                              <div className="flex flex-row items-center">
                                <p className="text-sm font-bold flex-1">
                                  {v.name}
                                </p>
                                <label className="switch">
                                  <input
                                    type="checkbox"
                                    checked={appliedVariants.includes(v.id)}
                                    className="w-[20px] h-[20px]"
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setAppliedVariants((prev) => [
                                          ...prev,
                                          v.id,
                                        ]);
                                      } else {
                                        setAppliedVariants((prev) =>
                                          prev.filter((t) => t != v.id)
                                        );
                                      }
                                    }}
                                  />
                                  <span className="slider round"></span>
                                </label>
                              </div>

                              {appliedVariants.includes(v.id) && (
                                <>
                                  <div className="relative float-label-input flex-1 mt-4">
                                    <input
                                      type="number"
                                      id={`item_price_${v.id}`}
                                      //value={price}
                                      //onChange={(e) => setPrice(+e.target.value)}
                                      // placeholder="Menu Item Name"
                                      className="w-full min-w-[125px] p-4 border-solid border-[1px] border-[#bbb] rounded-md"
                                    />
                                    <label
                                      htmlFor={`item_price_${v.id}`}
                                      className="absolute text-sm top-3 left-2 text-black pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
                                    >
                                      Set Price for <strong>{v.name}</strong>
                                    </label>
                                  </div>
                                  <div className="flex flex-row">
                                    <button
                                      onClick={() => setPriceType("excl")}
                                      className={`text-xs border-solid border-[1px] flex-1 py-2 cursor-pointer ${
                                        priceType == "excl"
                                          ? "bg-fuviiblue border-fuviiblue text-white"
                                          : "border-[#bbb] bg-white text-black"
                                      }`}
                                    >
                                      {priceType == "excl" && (
                                        <FaCheck
                                          size={14}
                                          color="#fff"
                                          className="inline-block mr-1.5"
                                        />
                                      )}
                                      Excl. Taxes
                                    </button>
                                    <button
                                      onClick={() => setPriceType("incl")}
                                      className={`text-xs border-solid border-[1px] flex-1 py-2 cursor-pointer ${
                                        priceType != "excl"
                                          ? "bg-fuviiblue border-fuviiblue text-white"
                                          : "border-[#bbb] bg-white text-black"
                                      }`}
                                    >
                                      {priceType != "excl" && (
                                        <FaCheck
                                          size={14}
                                          color="#fff"
                                          className="inline-block mr-1.5"
                                        />
                                      )}
                                      Incl. Taxes
                                    </button>
                                  </div>
                                </>
                              )}
                            </div>
                          ))}
                        <button className="text-sm text-fuviiblue underline mt-2">
                          Add new attrin=bute under "{vg.title}"
                        </button>
                      </>
                    )}
                  </div>
                ))}
                <button className="text-sm text-fuviiblue underline mt-2">
                  Add New Variant / Modifier Group
                </button>
              </div>
            )}
          </div>
          <div className="mt-5 flex flex-row items-center border-solid border-[1px] border-[#bbb] rounded-md p-3.5">
            <p className="text-base font-medium flex-1">This item has addons</p>
            <label className="switch">
              <input
                type="checkbox"
                checked={itemHasAddons}
                className="w-[20px] h-[20px]"
                onChange={(e) => setItemHasAddons(e.target.checked)}
              />
              <span className="slider round"></span>
            </label>
          </div>
        </>
      )}
      {(editWhat == "item_image" || editAll) && (
        <div className="mt-5 flex flex-col items-center border-solid border-[1px] border-[#bbb] rounded-md p-3.5">
          <div className="w-full">
            <img
              src={imageURL ?? "/images/noimage.jpeg"}
              width={100}
              height={100}
              alt="item image"
              className="w-full h-auto"
            />
          </div>
          <div className="w-full">
            <input
              type="file"
              placeholder="Upload Item Photo"
              className="text-xs border-solid border-[1px] border-[#aaa] p-3 rounded-md mt-2"
              onChange={(e) => {
                if (e.target.files) {
                  setFile(e.target.files?.[0] || null);
                }
              }}
              accept="image/*"
            />
          </div>
        </div>
      )}

      <button
        onClick={() => setEditall(true)}
        className="text-sm text-fuviired underline mt-3 cursor-pointer"
      >
        Edit other details for this item
      </button>

      <button
        onClick={async () => {
          if (!userId) {
            setShowSignup(true);
          }

          // await postBulkItems({
          //   body: [{
          //     id: item.id,
          //     name,
          //     categoryId,
          //     subCategoryId,
          //     description,
          //     type,
          //   }],
          //   brandId,
          //   restaurantId,
          // });
          toast("Changes successfully updated", { type: "success" });
          // Close window
          onClose({ ...item, name, description, price });
        }}
        className="w-full py-3.5 rounded-md bg-fuviiblue text-sm font-medium text-white mt-5"
      >
        Save Changes
      </button>

      {showSignup && <Auth onClose={() => setShowSignup(false)} />}
    </div>
  );
};

export default EditMenuItem;
