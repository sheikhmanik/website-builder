"use client";
import { FC, useEffect, useState } from "react";
import { CategortItem, CategoryData } from "../../types";
import Loading from "../../components/loading";
import { upsertMainCategory, upsertSubCategory } from "../../api";
import { useRestaurant } from "../../context/restaurant_context";
import { toast } from "react-toastify";

type Props = {
  categories: CategoryData[];
  item?:
    | (CategortItem & {
        categoryId?: string;
      })
    | null;
  onCompleteAddEdit: () => void;
};

const AddEditCategory: FC<Props> = ({
  categories,
  item,
  onCompleteAddEdit,
}) => {
  const [loading, setLoading] = useState(false);
  const [mainCategoryId, setMainCategoryId] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const [addingSubcategory, setAddingSubCategory] = useState(false);
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (item) {
      setMainCategoryId(item.categoryId ?? "");
      setCategoryName(item.name);
    }
  }, [item]);

  // Handle submit
  const handleSubmit = async () => {
    if (!restaurant) return;
    setLoading(true);
    if (mainCategoryId) {
      // Update sub category
      await upsertSubCategory({
        brandId: restaurant.brandId,
        mainCategoryId,
        name: categoryName,
        id: item?.id,
      });
    } else {
      // Update main category
      await upsertMainCategory({
        brandId: restaurant.brandId,
        name: categoryName,
        id: item?.id,
      });
    }
    setLoading(false);
    toast("Changes successfully updated", { type: "success" });
    onCompleteAddEdit();
  };

  return (
    <div className="w-[50%] max-w-[400px] flex flex-col">
      <form
        method="post"
        action=""
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        {addingSubcategory ? (
          <>
            <div className="mt-5">
              <h2 className="text-sm font-normal">Existing Main Categories</h2>
              <select
                value={mainCategoryId}
                required
                onChange={(e) => setMainCategoryId(e.target.value)}
                className="border-solid border-[1px] border-[#ccc] rounded-md text-sm p-3 mt-2 w-full"
              >
                <option value={""}>-- Choose Main Category --</option>
                {categories.map((item) => (
                  <option value={item.id} key={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <h2 className="text-sm font-normal">Sub Category Name</h2>
              <input
                type="text"
                required
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                className="border-solid border-[1px] border-[#ccc] rounded-md text-sm p-3 mt-2 w-full"
                placeholder="Set Sub Category Name"
              />
            </div>

            <button
              onClick={() => {
                setMainCategoryId("");
                setAddingSubCategory(false);
              }}
              className="text-sm text-blue-600 underline mt-3"
            >
              Add New Main Category
            </button>
          </>
        ) : (
          <>
            <div className="mt-5">
              <h2 className="text-sm font-normal">Main Category Name</h2>
              <input
                type="text"
                required
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                className="border-solid border-[1px] border-[#ccc] rounded-md text-sm p-3 mt-2 w-full"
                placeholder="Set Main Category Name"
              />
            </div>

            <button
              onClick={() => setAddingSubCategory(true)}
              className="text-sm text-blue-600 underline mt-3"
            >
              Add New Sub Category
            </button>
          </>
        )}

        <div className="mt-5">
          <button
            type="submit"
            className="bg-fuviiblue text-sm font-semibold text-white px-5 py-3 rounded-md w-full"
          >
            Save Changes
          </button>
        </div>
      </form>
      <Loading loading={loading} />
    </div>
  );
};

export default AddEditCategory;
