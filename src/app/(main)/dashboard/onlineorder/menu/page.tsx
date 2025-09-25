"use client";
import { FC, useEffect, useRef, useState } from "react";
import { useRestaurant } from "../../context/restaurant_context";
import Loading from "../../components/loading";
import {
  getBusinessTaxes,
  getCategories,
  getItemsCount,
  getItemsSearch,
  getMenuItems,
  getOrderTypes,
  postBusinessTax,
  upsertMainCategory,
  upsertSubCategory,
} from "../../api";
import { IoCloseSharp } from "react-icons/io5";
import {
  CategoryData,
  MenuItemData,
  OrderTypeData,
  SubCategoryItem,
} from "../../types";
import { BusinessTax } from "../../types/prisma";
import Modal from "../../components/modal";
import { toast } from "react-toastify";
import Link from "next/link";
import NewMenuItem from "./newmenuitem";
import SingleMenuItem from "./singlemenuitem";
import useForm from "../../context/useform";

type Props = object;

type CategoryItem = { id: string; name: string; label?: string };

const ManageManuItems: FC<Props> = () => {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("");
  const [search, setSearch] = useState("");
  const [pageNo, setPageNo] = useState(1);
  const [items, setItems] = useState<MenuItemData[]>([]);
  const [count, setCount] = useState(0);
  const [orderTypes, setOrderTypes] = useState<OrderTypeData[]>([]);
  const [taxes, setTaxes] = useState<BusinessTax[]>([]);
  const [editItem, setEditItem] = useState<MenuItemData | null>(null);
  const [showNewItem, setShowNewItem] = useState(false);
  const [editItemModifiers, setEditItemModifiers] = useState(false);
  const [editItemAddons, setEditItemAddons] = useState(false);
  const [addNewTax, setAddNewTax] = useState(false);
  // For category edit
  const [updateCategoryItem, setUpdateCategoryItem] = useState(false);
  const [updateCategoryId, setUpdateCategoryId] = useState<string | null>(null);
  const [categoryName, setCategoryName] = useState<string | null>(null);
  const [mainCategoryId, setMainCategoryId] = useState<string | null>(null);
  const [searchResult, setSearchResult] = useState<
    { id: string; name: string }[]
  >([]);
  const [itemId, setItemId] = useState<string | null>(null);
  const { restaurant } = useRestaurant();
  const dataFetched = useRef(false);

  const {
    handleInputChange,
    inputs: { id, name, percentage, taxType },
    setInputs,
  } = useForm({ id: "", name: "", percentage: 0, taxType: "percentage" });

  useEffect(() => {
    if (restaurant && !dataFetched.current) {
      dataFetched.current = true;
      loadCategories();
      loadOrderTypes();
      loadBusinessTaxes();
      loadItemCount();
      loadItems();
    }
  }, [restaurant]);

  // Get new items on page number
  useEffect(() => {
    loadItems();
  }, [pageNo]);

  useEffect(() => {
    if (pageNo > 1) {
      setPageNo(1);
    } else {
      loadItems();
    }
  }, [activeCategory]);

  useEffect(() => {
    if (pageNo > 1) {
      setPageNo(1);
    } else {
      loadItems();
    }
  }, [itemId]);

  useEffect(() => {
    if (restaurant && search && search.length >= 2) {
      (async () => {
        const result = await getItemsSearch({
          brandId: restaurant.brandId,
          query: search,
        });
        if (search.length < 2) {
          setSearchResult([]);
        } else {
          setSearchResult(result);
        }
      })();
    } else {
      setSearchResult([]);
    }
  }, [search]);

  const loadCategories = async () => {
    if (!restaurant) return;
    const resp = await getCategories(restaurant.brandId);
    const cats: CategoryItem[] = [];
    resp.forEach((cat: CategoryData) => {
      cats.push({
        id: cat.id,
        name: cat.name,
      });

      cat.subCategories?.forEach((s: SubCategoryItem) => {
        cats.push({
          id: s.id,
          name: s.name,
          label: `${cat.name} -> ${s.name}`,
        });
      });
    });
    setCategories(cats);
  };

  const loadOrderTypes = async () => {
    if (!restaurant) return;
    const resp = await getOrderTypes(restaurant?.brandId);
    setOrderTypes(resp);
  };

  const loadBusinessTaxes = async () => {
    if (!restaurant) return;
    const resp = await getBusinessTaxes(restaurant?.brand.businessId);
    setTaxes(resp);
  };

  const loadItemCount = async () => {
    if (!restaurant) return;
    const resp = await getItemsCount({
      restaurantId: restaurant.id,
      brandId: restaurant.brandId,
    });
    setCount(resp);
  };

  const loadItems = async () => {
    if (!restaurant) return;
    const resp = await getMenuItems(
      restaurant.brandId,
      restaurant.id,
      pageNo,
      itemId ?? "",
      activeCategory
    );
    if (pageNo > 1) {
      setItems((el) => [...el, ...resp]);
    } else {
      setItems(resp);
    }
  };

  const handleUpdateCategory = async () => {
    if (!restaurant) return;
    if (!categoryName) {
      toast("Category name cannot be blank", { type: "error" });
      return;
    }

    setLoading(false);
    let resp = "";
    if (mainCategoryId) {
      // Update sub category
      resp = await upsertSubCategory({
        brandId: restaurant.brandId,
        mainCategoryId,
        name: categoryName,
        id: updateCategoryId!,
      });
    } else {
      // Update main category
      resp = await upsertMainCategory({
        brandId: restaurant.brandId,
        name: categoryName,
        id: updateCategoryId!,
      });
    }

    if (resp.toLowerCase() == "success") {
      setUpdateCategoryId(null);
      setCategoryName(null);
      setMainCategoryId(null);
      setUpdateCategoryItem(false);
      setLoading(false);
      toast("Changes successfully updated", { type: "success" });
      setItems([]);
      loadItems();
    } else {
      toast(resp, { type: "error" });
    }
  };

  const handleCreateTax = async () => {
    if (loading || !restaurant) return;
    if (!name || !percentage) {
      toast("Please provide both a name and a value for the tax", {
        type: "warning",
      });
      return;
    }
    setLoading(true);
    try {
      const tax = await postBusinessTax({
        businessId: restaurant.brand.businessId,
        body: { id, name, percentage: +percentage, taxType },
      });
      // setTaxes((p) => [tax, ...p]);
      if (tax.id) {
        loadBusinessTaxes();
        setAddNewTax(false);
        setInputs({ id: "", name: "", percentage: 0, taxType: "percentage" });
      } else {
        toast(tax.message, { type: "error" });
      }
    } catch (error) {
      console.log(error);
      // toast(error.toString(), { type: "error" });
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="flex flex-row gap-3 items-center">
        <h2 className="text-base font-bold flex-1">Manage Menu Items</h2>
        <button
          onClick={() => setShowNewItem(true)}
          className="text-xs text-white bg-fuviiblue rounded-md px-5 py-3"
        >
          Add New Menu Item
        </button>
        <Link
          href="/menuitems/excel"
          className="text-xs text-white bg-fuviiblue rounded-md px-5 py-3"
        >
          Upload via Excel
        </Link>
      </div>
      {showNewItem && (
        <div className="w-full overflow-auto">
          <NewMenuItem
            editItem={editItem}
            editItemModifiers={editItemModifiers}
            editItemAddons={editItemAddons}
            orderTypes={orderTypes}
            taxes={taxes}
            onEditTax={(tax: {
              id: string;
              name: string;
              percentage: number;
              taxType: string;
            }) => {
              setInputs({
                id: tax.id,
                name: tax.name,
                percentage: tax.percentage,
                taxType: tax.taxType,
              });
              setAddNewTax(true);
            }}
            setAddNewTax={setAddNewTax}
            onCancel={() => {
              setShowNewItem(false);
              setEditItem(null);
              if (pageNo == 1) {
                //showAllItems();
                // setPageNo(1);
                loadItems();
              } else {
                setPageNo(1);
              }
            }}
          />
        </div>
      )}

      {!showNewItem && (
        <>
          <div className="mt-5">
            <div className="flex flex-row gpa-5">
              <div className="flex-1 flex flex-row items-center gap-5">
                <div className="border-solid border-grey border-[1px] bg-white rounded-md flex flex-row items-center gap-3 w-full sm:w-[50%] relative">
                  <input
                    type="text"
                    placeholder="Type to search"
                    className="p-3 flex-1"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  {search.length > 0 && (
                    <button
                      onClick={() => {
                        setSearch("");
                        setItemId(null);
                      }}
                    >
                      <IoCloseSharp size={25} color="#000" />
                    </button>
                  )}

                  {searchResult.length > 0 && (
                    <div className="absolute w-full max-h-[400px] bg-white z-10 border-solid border-[1px] border-[#ccc] flex flex-col left-0 top-[100%] overflow-auto">
                      {searchResult.map((s) => (
                        <button
                          onClick={() => {
                            setSearch(s.name);
                            setItemId(s.id);
                            setSearchResult([]);
                          }}
                          className="w-full text-base text-black m-3 text-left"
                          key={s.id}
                        >
                          {s.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <select
                  className="border-solid border-[#ccc] border-[1px] bg-white rounded-md p-3 text-sm w-[25%]"
                  value={activeCategory}
                  onChange={(e) => setActiveCategory(e.target.value)}
                >
                  <option value="">-- Choose Category --</option>
                  {categories.map((c) => (
                    <option value={c.id} key={c.id}>
                      {c.label || c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="w-full overflow-auto mt-4">
            <table
              cellPadding={0}
              cellSpacing={0}
              className="w-full data-table"
            >
              <thead>
                <tr>
                  <th className="w-[15%]">Item</th>
                  <th className="w-[15%]">Category</th>
                  <th>Price</th>
                  <th>Modifiers</th>
                  <th>Addons</th>
                </tr>
              </thead>
              {
                //filteredItems.filter(item => !activeCategory || item.categoryId == activeCategory || item.subCategoryId == activeCategory)
                items.map((item, idx) => (
                  <tbody key={item.id}>
                    <SingleMenuItem
                      item={item}
                      idx={idx}
                      setAddNewTax={setAddNewTax}
                      onEditTax={(tax: {
                        id: string;
                        name: string;
                        percentage: number;
                        taxType: string;
                      }) => {
                        setInputs({
                          id: tax.id,
                          name: tax.name,
                          percentage: tax.percentage,
                          taxType: tax.taxType,
                        });
                        setAddNewTax(true);
                      }}
                      onEditCategory={(item: {
                        id: string;
                        name: string;
                        categoryId?: string;
                      }) => {
                        // console.log(item);
                        setUpdateCategoryId(item.id);
                        setCategoryName(item.name);
                        setMainCategoryId(item.categoryId || null);
                        setUpdateCategoryItem(true);
                      }}
                      onEdit={(item, openModifiers, openAddons) => {
                        setEditItem(item);
                        setEditItemModifiers(openModifiers || false);
                        setEditItemAddons(openAddons || false);
                        setShowNewItem(true);
                      }}
                      orderTypes={orderTypes}
                      taxes={taxes}
                      key={item.id}
                      onChange={() => {
                        if (pageNo == 1) {
                          loadItems();
                        } else {
                          setPageNo(1);
                        }
                      }}
                    />
                  </tbody>
                ))
              }
            </table>
            <div className="mt-5 flex flex-row items-center gap-5 justify-end">
              <p className="text-sm font-semibold">
                Showing {pageNo * 15 > count ? count : pageNo * 15} of {count}{" "}
                items
              </p>
              <button
                onClick={() => setPageNo((p) => p + 1)}
                className="text-sm text-blue-500 underline"
              >
                Load More Items
              </button>
            </div>
          </div>
        </>
      )}

      <Modal
        isOpen={addNewTax}
        onClose={() => {
          setAddNewTax(false);
        }}
      >
        <div className="grid h-full justify-items-center">
          <div className="grid gap-4 p-10 content-start w-[50%]">
            <p>Tax / Charge Name *</p>
            <input
              value={name}
              autoFocus
              onChange={handleInputChange}
              name="name"
              placeholder="Tax Name"
              autoComplete="off"
              className="w-full rounded-md placeholder:capitalize placeholder:text-base text-base p-4 bg-white shadow-lg border-solid border-[1px] border-[#bbb]"
            />
            <p>Tax / Charge Value *</p>
            <input
              value={percentage || ""}
              autoFocus
              onChange={handleInputChange}
              type="number"
              step={0.001}
              name="percentage"
              placeholder="Tax Value"
              autoComplete="off"
              className="w-full rounded-md placeholder:capitalize placeholder:text-base text-base p-4 bg-white shadow-lg border-solid border-[1px] border-[#bbb]"
            />
            <p>Tax / Charge Value Type *</p>
            <select
              value={taxType}
              name="taxType"
              onChange={handleInputChange}
              className="w-full rounded-md placeholder:capitalize placeholder:text-base text-base p-4 bg-white shadow-lg border-solid border-[1px] border-[#bbb]"
            >
              <option value="percentage">Percentage</option>
              <option value="fixed">Fixed</option>
            </select>
          </div>
          <button
            onClick={handleCreateTax}
            className={`self-end text-white font-bold rounded-md w-full py-4 uppercase shadow-lg ${
              name && percentage ? "bg-fuviiblue" : "bg-slate-400"
            }`}
          >
            <p className="text-white font-medium text-xl self-center">Save</p>
          </button>
        </div>
      </Modal>

      <Modal
        isOpen={updateCategoryItem}
        onClose={() => {
          setUpdateCategoryItem(false);
        }}
      >
        <div className="grid h-full justify-items-center">
          <div className="grid gap-4 p-10 content-start w-[50%]">
            <p>Category Name *</p>
            <input
              value={categoryName || ""}
              autoFocus
              onChange={(e) => setCategoryName(e.target.value)}
              name="name"
              placeholder="Category Name"
              autoComplete="off"
              className="w-full rounded-md placeholder:capitalize placeholder:text-base text-base p-4 bg-white shadow-lg border-solid border-[1px] border-[#bbb]"
            />
          </div>
          <button
            onClick={handleUpdateCategory}
            className={`self-end text-white font-bold rounded-md w-full py-4 uppercase shadow-lg ${
              categoryName ? "bg-fuviiblue" : "bg-slate-400"
            }`}
          >
            <p className="text-white font-medium text-xl self-center">Save</p>
          </button>
        </div>
      </Modal>

      <Loading loading={loading} />
    </div>
  );
};

export default ManageManuItems;
