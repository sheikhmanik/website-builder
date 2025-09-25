"use client";
import { FC, useEffect, useRef, useState } from "react";
import { useRestaurant } from "../../context/restaurant_context";
import Loading from "../../components/loading";
import {
  getCategories,
  // toggleMainCategoryStatus,
  // toggleSubCategoryStatus,
} from "@/api";
import { CategortItem, CategoryData } from "../../types";
import ModalWindow from "../../components/modal_window";
import AddEditCategory from "./category_add_update";

type Props = object;

const ManageCategories: FC<Props> = () => {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [addEditCategory, setAddEditCategory] = useState(false);
  const [itemToUpdate, setItemToUpdate] = useState<
    | (CategortItem & {
        categoryId?: string;
      })
    | null
  >(null);
  const { restaurant } = useRestaurant();
  const dataFetched = useRef(false);

  useEffect(() => {
    if (!restaurant || dataFetched.current) return;
    dataFetched.current = true;
    loadCategories();
  }, [restaurant]);

  const loadCategories = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp = await getCategories(restaurant.brandId);
    setCategories(resp);
    setLoading(false);
  };

  // Update on/off status
  // const onUpdateMainCategoryStatus = async (id: string, status: boolean) => {
  //   if (!restaurant) return;
  //   setLoading(true);
  //   await toggleMainCategoryStatus({
  //     brandId: restaurant.brandId,
  //     id,
  //     status,
  //   });
  //   toast("Category status successfully updated", { type: "success" });
  //   loadCategories();
  // };

  // Update on/off status
  // const onUpdateSubCategoryStatus = async (id: string, status: boolean) => {
  //   if (!restaurant) return;
  //   setLoading(true);
  //   await toggleSubCategoryStatus({
  //     brandId: restaurant.brandId,
  //     id,
  //     status,
  //   });
  //   toast("Category status successfully updated", { type: "success" });
  //   loadCategories();
  // };

  return (
    <div>
      <div className="flex flex-row gap-3 items-center">
        <h2 className="text-base font-bold flex-1">Manage Categories</h2>
        <button
          onClick={() => setAddEditCategory(true)}
          className="text-xs text-white bg-fuviiblue rounded-md px-5 py-3"
        >
          Add New Category
        </button>
      </div>
      <div className="mt-5">
        <table cellPadding={0} cellSpacing={0} className="data-table w-full">
          <thead>
            <tr>
              <th>Sno</th>
              <th>Main Category</th>
              <th>Sub Categories</th>
              {/* <th>Enabled</th>
              <th>Edit</th> */}
            </tr>
          </thead>
          {categories.map((item, idx) => (
            <tbody key={item.id}>
              <tr>
                <td className="text-center align-top">{idx + 1}</td>
                <td className="align-top">
                  <div>
                    <p className="text-base">{item.name}</p>
                    <button
                      onClick={() => {
                        setItemToUpdate(item);
                        setAddEditCategory(true);
                      }}
                      className="w-full text-xs text-left underline text-blue-500"
                    >
                      Edit / Update
                    </button>
                  </div>
                </td>
                <td>
                  <div className="flex flex-col gap-3">
                    {item.subCategories.map((sitem) => (
                      <div
                        className="border-solid border-b-[1px] border-b-[#ccc] pb-2"
                        key={sitem.id}
                      >
                        <p className="text-base">{sitem.name}</p>
                        <button
                          onClick={() => {
                            setItemToUpdate(sitem);
                            setAddEditCategory(true);
                          }}
                          className="w-full text-xs text-left underline text-blue-500"
                        >
                          Edit / Update
                        </button>
                      </div>
                    ))}
                  </div>
                </td>
                {/* <td></td>
                <td>
                  <Switch
                    value={item.isOn}
                    onChange={(status) =>
                      onUpdateMainCategoryStatus(item.id, status)
                    }
                  />
                </td>
                <td></td> */}
              </tr>
              {/* {item.subCategories.map((sitem, sidx) => (
                <tr key={sitem.id}>
                  <td>
                    {idx + 1}.{sidx + 1}
                  </td>
                  <td>{sitem.name}</td>
                  <td>{item.name}</td>
                  <td>
                    <Switch
                      value={item.isOn}
                      onChange={(status) =>
                        onUpdateSubCategoryStatus(item.id, status)
                      }
                    />
                  </td>
                  <td>
                    <button
                      onClick={() => {
                        setItemToUpdate(sitem);
                        setAddEditCategory(true);
                      }}
                      className="w-full text-xs underline text-blue-500"
                    >
                      Edit / Update
                    </button>
                  </td>
                </tr>
              ))} */}
            </tbody>
          ))}
        </table>
      </div>

      {/* Add / Edit category */}
      <ModalWindow
        {...{
          showWindow: addEditCategory,
          onCloseWindow: () => {
            setItemToUpdate(null);
            setAddEditCategory(false);
          },
          title: "Add / Edit Category",
        }}
      >
        <AddEditCategory
          {...{
            categories,
            item: itemToUpdate,
            onCompleteAddEdit: () => {
              setItemToUpdate(null);
              setAddEditCategory(false);
              loadCategories();
            },
          }}
        />
      </ModalWindow>

      <Loading loading={loading} />
    </div>
  );
};

export default ManageCategories;
