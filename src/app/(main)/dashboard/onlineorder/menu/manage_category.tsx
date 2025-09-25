import { Dispatch, FC, SetStateAction, useEffect, useState } from "react";
import { AllCategoriesType, CategoryType, SubCategoryType } from "../../types";
import { useRestaurant } from "../../context/restaurant_context";
import { ChildCategory } from "../../types/prisma";
import {
  getCategories,
  upsertMainCategory,
  upsertSubCategory,
} from "../../api";
import { toast } from "react-toastify";
import Select from "react-select";
import Modal from "../../components/modal";

type Props = {
  //setAllCategories: Dispatch<SetStateAction<AllCategoriesType>>;
  setItemCategories: (payload: AllCategoriesType) => void;
  allCategories: AllCategoriesType;
  setLoading: Dispatch<SetStateAction<boolean>>;
  loading: boolean;
};

// const fields: {
//   name: "keywords" | "metaDescription" | "metaTitle";
//   placeholder: string;
//   number_string?: boolean;
// }[] = [
//     {
//       name: "keywords",
//       placeholder: "Key Words",
//       number_string: true,
//     },
//     {
//       name: "metaTitle",
//       placeholder: "Meta Title",
//       number_string: true,
//     },
//     {
//       name: "metaDescription",
//       placeholder: "Meta Description",
//       number_string: true,
//     },
//   ];

const ManageCategory: FC<Props> = ({
  allCategories,
  //setAllCategories,
  loading,
  setLoading,
  setItemCategories,
}) => {
  const { restaurant } = useRestaurant();
  const [category, setCategory] = useState<CategoryType | null>();
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [subCategory, setSubCategory] = useState<SubCategoryType | null>();
  const [childCategory, setChildCategory] = useState<ChildCategory | null>();

  const [name, setName] = useState("");
  const [search, setSearch] = useState("");
  const [subSearch, setSubSearch] = useState("");

  const [addingCategory, setAddingCategory] = useState(false);
  const [addingChild, setAddingChild] = useState(false);
  const [addingSub, setAddingSub] = useState(false);
  //const [categoriesLoaded, setCategoriesLoaded] = useState(false);

  // useEffect(() => {
  //   if (!category) return setAllCategories({});
  //   if (!subCategory) return setAllCategories({ categoryId: category.id });
  //   setAllCategories({
  //     categoryId: category.id,
  //     childCategoryId: childCategory?.id,
  //     subCategoryId: subCategory.id,
  //   });
  // }, [category, childCategory, subCategory]);

  useEffect(() => {
    if (categories.length == 0) return;
    //setCategoriesLoaded(true);

    const { categoryId, childCategoryId, subCategoryId } = allCategories;
    const cat = categories.find((c) => c.id === categoryId);

    if (!cat) return;

    setCategory(cat);
    const sub = cat.subCategories.find((s: any) => s.id === subCategoryId);

    if (!sub) return;

    setSubCategory(sub);
    const child = sub.childCategories.find(
      (c: any) => c.id === childCategoryId
    );
    setChildCategory(child);
  }, [allCategories, categories]);

  useEffect(() => {
    if (!restaurant) return;

    (async () => {
      try {
        const categories = await getCategories(restaurant.brandId);
        setCategories(categories);
      } catch (e) {
        //notify(error);
        //@ts-ignore
        toast(e.toString(), { type: "error" });
      }
    })();
  }, [restaurant]);

  useEffect(() => {
    setName("");
  }, [addingCategory, addingChild, addingSub]);

  if (!restaurant) return null;

  const handleCreateCategory = async () => {
    if (loading) return;
    setLoading(true);
    setAddingCategory(false);

    try {
      const newcategory = await upsertMainCategory({
        name,
        brandId: restaurant.brandId,
      });
      setCategories((p) => [newcategory, ...p]);
      setTimeout(() => {
        setCategory(newcategory);
        //setAllCategories({ categoryId: newcategory.id });
        setItemCategories({ categoryId: newcategory.id });
      }, 350);
    } catch (e) {
      //notify(error);
      toast("Invalid request or category already exists.", { type: "error" });
    }
    setLoading(false);
  };

  const handleCreateSub = async () => {
    if (loading || !category) return;
    setLoading(true);
    setAddingSub(false);

    try {
      const newsubCategory = await upsertSubCategory({
        name,
        mainCategoryId: category.id,
        brandId: restaurant.brandId,
      });

      setCategories((prev) => {
        const categories = prev.map((cat) => {
          if (cat.id !== category.id) return cat;
          const res = {
            ...cat,
            subCategories: [...cat.subCategories, newsubCategory],
          };
          setCategory(res);
          setItemCategories({
            ...allCategories,
            subCategoryId: newsubCategory.id,
          });
          return res;
        });
        return [...categories];
      });
      setSubCategory(newsubCategory);
    } catch (error) {
      //notify(error);
      toast("Invalid request or category already exists.", { type: "error" });
    }
    setLoading(false);
  };

  const handleCreateChild = async () => {
    if (loading || !subCategory || !category) return;
    setLoading(true);
    setAddingChild(false);

    try {
      // const childCategory = await postChildCategory({
      //   name,
      //   brandId: restaurant.brandId,
      //   subcategoryId: subCategory.id,
      // });
      // setCategories((prev) => {
      //   const categories = prev.map((cat) => {
      //     if (cat.id !== category.id) return cat;
      //     const sub = cat.subCategories.find((s: any) => s.id === subCategory.id);
      //     if (!sub) return { ...cat };
      //     const subCat = [
      //       ...cat.subCategories.filter(({ id }: any) => subCategory.id !== id),
      //       {
      //         ...sub,
      //         childCategories: [...sub.childCategories, childCategory],
      //       },
      //     ];
      //     const res: CategoryType = {
      //       ...cat,
      //       subCategories: subCat,
      //     };
      //     setSubCategory({
      //       ...sub,
      //       childCategories: [...sub.childCategories, childCategory],
      //     });
      //     setCategory(res);
      //     return res;
      //   });
      //   return [...categories];
      // });
    } catch (error) {
      // notify(error);
    }
    setLoading(false);
  };

  return (
    <div className="w-full flex flex-col gap-8">
      <div className="w-full flex flex-col">
        <div className="flex items-center gap-4 justify-between">
          <div className="flex items-center flex-1">
            <p className="font-semibold text-[12px] text-black">
              Choose Main Category
            </p>
          </div>
        </div>
        <div className="flex mt-2">
          <Select
            inputValue={search}
            onChange={(v) => {
              if (!v) return;
              //setValue("addon", v.value);
              setCategory(v.value);
              //setAllCategories({ categoryId: v.value?.id });
              setItemCategories({ categoryId: v.value?.id });
              setSearch("");
            }}
            placeholder="Choose Main Category"
            backspaceRemovesValue
            onInputChange={setSearch}
            value={
              category
                ? {
                    label: category?.name,
                    value: category,
                  }
                : null
            }
            options={categories
              ?.sort((a, b) => {
                return a.name.toLowerCase() > b.name.toLowerCase() ? 1 : -1;
              })
              ?.map((g) => ({
                label: g.name,
                value: g,
              }))}
            className="w-[200px]"
            //isLoading={isLoading}
            //   onChange={(v) => v && handleUpsert(v.value.id)}
          />
          {/* {categories.sort((a, b) => {
            return a.name.toLowerCase() > b.name.toLowerCase() ? 1 : -1;
          }).map((c) => (
            <button
              onClick={() => {
                setCategory(c);
                setAllCategories({ categoryId: c.id });
              }}
              key={c.id}
              className="bg-white border-solid border-[1px] border-[#727272]/50 flex items-center rounded-lg px-4 py-2 m-1 shadow-sm"
            >
              <BsPlusSquareDotted className="text-black" />
              <p className=" ml-1 capitalize">{c.name}</p>
            </button>
          ))} */}
        </div>
        <button
          className="bg-white text-left rounded-md text-[#2B6AD0] underline mt-2"
          onClick={() => {
            setAddingCategory(true);
          }}
        >
          <p>Create New Main Category</p>
        </button>
      </div>

      <div className="w-full flex flex-col">
        <div className="flex gap-4 items-center justify-between">
          <p className="font-semibold text-[12px] text-black">
            Choose Sub Category (Optional)
          </p>
        </div>
        <div className="flex flex-wrap mt-2">
          <Select
            inputValue={subSearch}
            onChange={(v) => {
              if (!v) return;
              //setValue("addon", v.value);
              setSubCategory(v.value);
              // setAllCategories({
              //   categoryId: category?.id,
              //   subCategoryId: v.value?.id,
              //   childCategoryId: null,
              // });
              setItemCategories({
                categoryId: category?.id,
                subCategoryId: v.value?.id,
                childCategoryId: null,
              });
              setSearch("");
            }}
            placeholder="Choose Sub Category (Optional)"
            backspaceRemovesValue
            onInputChange={setSearch}
            value={
              subCategory
                ? {
                    label: subCategory?.name,
                    value: subCategory,
                  }
                : null
            }
            options={category?.subCategories.map((g: any) => ({
              label: g.name,
              value: g,
            }))}
            className="w-[200px]"
            //isLoading={isLoading}
            //   onChange={(v) => v && handleUpsert(v.value.id)}
          />
          {/* {category?.subCategories.map((c) => (
            <button
              onClick={() => {
                setSubCategory(c);
                setAllCategories({
                  categoryId: category.id,
                  childCategoryId: null,
                  subCategoryId: c.id,
                });
              }}
              key={c.id}
              className="bg-white border-solid border-[1px] border-[#727272]/50 flex items-center rounded-lg px-4 py-2 m-1 shadow-sm"
            >
              <BsPlusSquareDotted className="text-black" />
              <p className=" ml-1 capitalize">{c.name}</p>
            </button>
          ))} */}
        </div>
        <button
          className="bg-white text-left rounded-md text-[#2B6AD0] underline mt-2"
          onClick={() => {
            if (!category) {
              toast("Please choose main category", { type: "error" });
              return;
            }
            setAddingSub(true);
          }}
        >
          <p>Create New Sub Category</p>
        </button>
      </div>

      <Modal isOpen={!!addingCategory} onClose={setAddingCategory}>
        <div className="grid place-content-center h-full">
          <p className="capitalize font-medium mb-1 drop-shadow-">
            Main Category Name <span className="text-red-600">*</span>
          </p>
          <input
            onChange={(e) => setName(e.target.value)}
            required
            className="rounded-md placeholder:capitalize placeholder:text-base text-base px-4 py-3 bg-white w-full border-solid border-[1px] border-[#727272]/50"
            placeholder="Category Name"
            value={name}
          />

          <button
            onClick={handleCreateCategory}
            className={`mt-4 text-white font-bold rounded-md text-sm py-3 shadow-lg ${
              name ? "bg-[#2B6AD0]" : "bg-slate-300"
            }`}
          >
            <p className="text-white font-medium self-center">Save</p>
          </button>
        </div>
      </Modal>

      <Modal isOpen={!!addingSub} onClose={setAddingSub}>
        <div className="grid place-content-center h-full">
          <label htmlFor="Business Name" className="mb-2">
            <p className="capitalize text-[15px] mb-1 drop-shadow">
              Selected Main Category:{" "}
              <span className="text-lg font-semibold text-[#2B6AD0] capitalize">
                {category?.name}
              </span>
            </p>
            <p className="capitalize text-[15px] mb-1 drop-shadow mt-5">
              Sub Category Name <span className="text-red-600">*</span>
            </p>
            <input
              onChange={(e) => setName(e.target.value)}
              required
              className="rounded-md placeholder:capitalize placeholder:text-base text-base px-4 py-3 bg-white w-full border-solid border-[1px] border-[#727272]/50"
              placeholder="Sub Category Name"
              value={name}
            />
          </label>
          <button
            onClick={handleCreateSub}
            className={`mt-4 text-white font-bold rounded-md text-sm py-3 shadow-lg ${
              name ? "bg-[#2B6AD0]" : "bg-slate-300"
            }`}
          >
            <p className="text-white font-medium self-center">Save</p>
          </button>
        </div>
      </Modal>

      <Modal isOpen={!!addingChild} onClose={setAddingChild}>
        <div className="grid place-content-center h-full">
          <label htmlFor="Business Name" className="mb-2">
            <p className="capitalize text-[15px] mb-1 drop-shadow-">
              Child Category Name <span className="text-red-600">*</span>
            </p>
            <input
              onChange={(e) => setName(e.target.value)}
              required
              className="rounded-md placeholder:capitalize placeholder:text-base text-base px-4 py-3 bg-white w-full border-solid border-[1px] border-[#727272]/50"
              placeholder="Child Category Name"
              //
              value={name}
            />
          </label>
          <button
            onClick={handleCreateChild}
            className={`mt-4 text-white font-bold rounded-md text-sm py-3 shadow-lg ${
              name ? "bg-[#2B6AD0]" : "bg-slate-300"
            }`}
          >
            <p className="text-white font-medium self-center">Save</p>
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default ManageCategory;
