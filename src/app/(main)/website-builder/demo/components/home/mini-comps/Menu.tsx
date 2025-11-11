"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  FilePlus2,
  Plus,
  RotateCw,
  SquarePen,
  Trash,
  Upload,
  WandSparkles,
} from "lucide-react";
import { useTheme } from "../../store/ThemeContext";
import AddItemButton from "../../ui/AddItemButton";
import EditModal from "../../ui/EditModal";
import { SectionProps } from "../Homepage";
import ImageBoard from "../../ui/ImageBoard";
import EditButtonModal from "../../ui/EditButtonModal";
import { usePageContent } from "../../store/PageContent";
import { useFont, availableFonts } from "../../store/FontContext";
import AddDashedButton from "../../ui/AddDashedButton";
import { isEqual } from "lodash";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
  buttonStyle: "filled" | "bordered";
};

const fallbackData = {
  layout: 5,
  header: "Menu",
  subHeader: "Our Delicious Menu",
  menuImg:
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/8099a33e9e504ab99b29e47bc07ea556.jpg",
  menusData: [
    {
      id: 1,
      title: "Margherita Pizza",
      description:
        "Classic Italian pizza with fresh mozzarella, basil, and tomato sauce.",
      price: "$9.99",
    },
    {
      id: 2,
      title: "Grilled Chicken Salad",
      description:
        "Grilled chicken breast served over mixed greens with cherry tomatoes, cucumbers, and vinaigrette.",
      price: "$11.50",
    },
    {
      id: 3,
      title: "Spaghetti Carbonara",
      description:
        "Pasta tossed in creamy sauce with pancetta, parmesan cheese, and black pepper.",
      price: "$13.75",
    },
    {
      id: 4,
      title: "Cheeseburger",
      description:
        "Juicy beef patty with cheddar cheese, lettuce, tomato, and pickles on a brioche bun.",
      price: "$10.25",
    },
  ],
  completeMenu: [
    {
      id: 1,
      category: "Starter Menu Items",
      image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/977c7a774c354f99af49a1930ff76491.jpg",
      items: [
        {
          id: 1,
          title: "Garlic Bread",
          description: "Toasted bread topped with garlic butter and herbs.",
          price: "$4.50",
        },
        {
          id: 2,
          title: "Bruschetta",
          description: "Grilled bread with diced tomatoes, basil, and olive oil.",
          price: "$5.75",
        },
        {
          id: 3,
          title: "Caesar Salad",
          description: "Crisp romaine lettuce with Caesar dressing and croutons.",
          price: "$6.25",
        },
      ],
    },
    {
      id: 2,
      category: "Main Menu Items",
      image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/977c7a774c354f99af49a1930ff76491.jpg",
      items: [
        {
          id: 4,
          title: "Margherita Pizza",
          description:
            "Classic Italian pizza with fresh mozzarella, basil, and tomato sauce.",
          price: "$9.99",
        },
        {
          id: 5,
          title: "Grilled Chicken Salad",
          description:
            "Grilled chicken breast served over mixed greens with cherry tomatoes, cucumbers, and vinaigrette.",
          price: "$11.50",
        },
        {
          id: 6,
          title: "Spaghetti Carbonara",
          description:
            "Pasta tossed in creamy sauce with pancetta, parmesan cheese, and black pepper.",
          price: "$13.75",
        },
        {
          id: 7,
          title: "Cheeseburger",
          description:
            "Juicy beef patty with cheddar cheese, lettuce, tomato, and pickles on a brioche bun.",
          price: "$10.25",
        },
      ],
    },
  ],
  buttons: [],
};

export default function Homemenu({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, updateSection, current } = usePageContent();

  const Homepage = current?.find((section: any) => section.sectionName === "homepage");
  const Menu = Homepage?.data?.menu;

  const [layout, setLayout] = useState<number>(5);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 5) + 1);
  }

  type EditingField =
    | "header"
    | "subHeader"
    | "title"
    | "description"
    | "price"
    | "button"
    | "category"
    | null
  ;

  const menu = [
    {
      id: 1,
      title: "Margherita Pizza",
      description:
        "Classic Italian pizza with fresh mozzarella, basil, and tomato sauce.",
      price: "$9.99",
    },
    {
      id: 2,
      title: "Grilled Chicken Salad",
      description:
        "Grilled chicken breast served over mixed greens with cherry tomatoes, cucumbers, and vinaigrette.",
      price: "$11.50",
    },
    {
      id: 3,
      title: "Spaghetti Carbonara",
      description:
        "Pasta tossed in creamy sauce with pancetta, parmesan cheese, and black pepper.",
      price: "$13.75",
    },
    {
      id: 4,
      title: "Cheeseburger",
      description:
        "Juicy beef patty with cheddar cheese, lettuce, tomato, and pickles on a brioche bun.",
      price: "$10.25",
    },
  ];

  const [completeMenu, setCompleteMenu] = useState([
    {
      id: 1,
      category: "Starter Menu Items",
      image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/977c7a774c354f99af49a1930ff76491.jpg",
      items: [
        {
          id: 1,
          title: "Garlic Bread",
          description: "Toasted bread topped with garlic butter and herbs.",
          price: "$4.50",
        },
        {
          id: 2,
          title: "Bruschetta",
          description: "Grilled bread with diced tomatoes, basil, and olive oil.",
          price: "$5.75",
        },
        {
          id: 3,
          title: "Caesar Salad",
          description: "Crisp romaine lettuce with Caesar dressing and croutons.",
          price: "$6.25",
        },
      ],
    },
    {
      id: 2,
      category: "Main Menu Items",
      image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/977c7a774c354f99af49a1930ff76491.jpg",
      items: [
        {
          id: 4,
          title: "Margherita Pizza",
          description:
            "Classic Italian pizza with fresh mozzarella, basil, and tomato sauce.",
          price: "$9.99",
        },
        {
          id: 5,
          title: "Grilled Chicken Salad",
          description:
            "Grilled chicken breast served over mixed greens with cherry tomatoes, cucumbers, and vinaigrette.",
          price: "$11.50",
        },
        {
          id: 6,
          title: "Spaghetti Carbonara",
          description:
            "Pasta tossed in creamy sauce with pancetta, parmesan cheese, and black pepper.",
          price: "$13.75",
        },
        {
          id: 7,
          title: "Cheeseburger",
          description:
            "Juicy beef patty with cheddar cheese, lettuce, tomato, and pickles on a brioche bun.",
          price: "$10.25",
        },
      ],
    },
  ]);

  const [header, setHeader] = useState("Menu");
  const [subHeader, setSubHeader] = useState("Our Delicious Menu");
  const [menusData, setMenusData] = useState(menu);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [editingField, setEditingField] = useState<EditingField>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [menuImg, setMenuImg] = useState<string>(
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/8099a33e9e504ab99b29e47bc07ea556.jpg"
  );
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  const [isButtonModification, setIsButtonModification] = useState(false);
  const [buttons, setButtons] = useState<CustomButton[]>([]);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);
  const [editingCategoryId, setEditingCategoryId] = useState<number | null>(null);

  function handleAddButton() {
    const id = Date.now();
    setEditingButtonId(id);
    setIsButtonModification(true);
    const newButton: CustomButton = {
      id,
      text: "New Button",
      bgColor: "#3B82F6", // default blue background
      textColor: "#000000", // default white text
      url: "#",
      buttonStyle: "filled",
    };
    setButtons((prevButtons) => [...prevButtons, newButton]);
  }

  function handleDeleteButton(id: number | null) {
    if (id === null) return;
    setButtons((prevButtons) => prevButtons.filter((btn) => btn.id !== id));
    setIsButtonModification(false);
    setEditingButtonId(null);
  }

  // function handleEditClick(field: EditingField, id?: number) {
  //   if (id !== undefined && field !== "category") {
  //     const menuData = menusData.find((t) => t.id === id);
  //     if (menuData) {
  //       setTitle(menuData.title);
  //       setDescription(menuData.description);
  //       setPrice(menuData.price);
  //       setEditingId(id);
  //     }
  //   } else if (id !== undefined && field == "category") {
  //     const categoryData = completeMenu.find((cat) => cat.id === id);
  //     if (categoryData) {
  //       setTitle(categoryData.category);
  //       setEditingId(id);
  //     }
  //   }
  //   setEditingField(field);
  //   setIsModalOpen(true);
  // }
  function handleEditClick(field: EditingField, id?: number, categoryId?: number) {
    if (categoryId !== undefined && id !== undefined && field !== "category") {
      // editing an item inside a category (layout 5)
      const category = completeMenu.find((cat) => cat.id === categoryId);
      const menuItem = category?.items.find((i) => i.id === id);
      if (menuItem) {
        setTitle(menuItem.title);
        setDescription(menuItem.description);
        setPrice(menuItem.price);
        setEditingId(id);            // item id
        setEditingCategoryId(categoryId); // category id
      }
    } else if (id !== undefined && field !== "category") {
      const menuData = menusData.find((t) => t.id === id);
      if (menuData) {
        setTitle(menuData.title);
        setDescription(menuData.description);
        setPrice(menuData.price);
        setEditingId(id);
        setEditingCategoryId(null);
      }
    } else if (id !== undefined && field == "category") {
      const categoryData = completeMenu.find((cat) => cat.id === id);
      if (categoryData) {
        setTitle(categoryData.category);
        setEditingId(id);
        setEditingCategoryId(null);
      }
    }
    setEditingField(field);
    setIsModalOpen(true);
  };

  // function handleSave(newValue: string) {
  //   if (editingField === "header") {
  //     setHeader(newValue);
  //   } else if (editingField === "subHeader") {
  //     setSubHeader(newValue);
  //   } else if (editingField === "title") {
  //     const updatedMenus = menusData.map((menu) =>
  //       menu.id === editingId ? { ...menu, title: newValue } : menu
  //     );
  //     setMenusData(updatedMenus);
  //     setEditingId(null);
  //   } else if (editingField === "description") {
  //     const updatedMenus = menusData.map((menu) =>
  //       menu.id === editingId ? { ...menu, description: newValue } : menu
  //     );
  //     setMenusData(updatedMenus);
  //     setEditingId(null);
  //   } else if (editingField === "price") {
  //     const updatedMenus = menusData.map((menu) =>
  //       menu.id === editingId ? { ...menu, price: newValue } : menu
  //     );
  //     setMenusData(updatedMenus);
  //     setEditingId(null);
  //   } else if (editingField === "category") {
  //     const updatedCategories = completeMenu.map((cat) =>
  //       cat.id === editingId ? { ...cat, category: newValue } : cat
  //     );
  //     setCompleteMenu(updatedCategories);
  //     setEditingId(null);
  //   }
  // }
  function handleSave(newValue: string) {
    if (editingField === "header") {
      setHeader(newValue);
    } else if (editingField === "subHeader") {
      setSubHeader(newValue);
    } else if (editingField === "title") {
      if (editingCategoryId !== null) {
        // layout 5 item
        const updatedCategories = completeMenu.map((cat) =>
          cat.id === editingCategoryId
            ? {
                ...cat,
                items: cat.items.map((item) =>
                  item.id === editingId ? { ...item, title: newValue } : item
                ),
              }
            : cat
        );
        setCompleteMenu(updatedCategories);
      } else {
        // layouts 1-3
        const updatedMenus = menusData.map((menu) =>
          menu.id === editingId ? { ...menu, title: newValue } : menu
        );
        setMenusData(updatedMenus);
      }
      setEditingId(null);
      setEditingCategoryId(null);
    } else if (editingField === "description") {
      if (editingCategoryId !== null) {
        const updatedCategories = completeMenu.map((cat) =>
          cat.id === editingCategoryId
            ? {
                ...cat,
                items: cat.items.map((item) =>
                  item.id === editingId ? { ...item, description: newValue } : item
                ),
              }
            : cat
        );
        setCompleteMenu(updatedCategories);
      } else {
        const updatedMenus = menusData.map((menu) =>
          menu.id === editingId ? { ...menu, description: newValue } : menu
        );
        setMenusData(updatedMenus);
      }
      setEditingId(null);
      setEditingCategoryId(null);
    } else if (editingField === "price") {
      if (editingCategoryId !== null) {
        const updatedCategories = completeMenu.map((cat) =>
          cat.id === editingCategoryId
            ? {
                ...cat,
                items: cat.items.map((item) =>
                  item.id === editingId ? { ...item, price: newValue } : item
                ),
              }
            : cat
        );
        setCompleteMenu(updatedCategories);
      } else {
        const updatedMenus = menusData.map((menu) =>
          menu.id === editingId ? { ...menu, price: newValue } : menu
        );
        setMenusData(updatedMenus);
      }
      setEditingId(null);
      setEditingCategoryId(null);
    } else if (editingField === "category") {
      const updatedCategories = completeMenu.map((cat) =>
        cat.id === editingId ? { ...cat, category: newValue } : cat
      );
      setCompleteMenu(updatedCategories);
      setEditingId(null);
    }
  }

  // Add new item inside a specific category
  function handleAddItem(categoryId: number) {
    setCompleteMenu((prevMenu) =>
      prevMenu.map((category) =>
        category.id === categoryId
          ? {
              ...category,
              items: [
                ...category.items,
                {
                  id:
                    category.items.length > 0
                      ? Math.max(...category.items.map((i) => i.id)) + 1
                      : 1,
                  title: "New Dish",
                  description: "Delicious new item description...",
                  price: "$0.00",
                },
              ],
            }
          : category
      )
    );
  }

  // Delete a specific item from a category
  function handleDeleteItem(categoryId: number, itemId: number) {
    setCompleteMenu((prevMenu) =>
      prevMenu.map((category) =>
        category.id === categoryId
          ? {
              ...category,
              items: category.items.filter((item) => item.id !== itemId),
            }
          : category
      )
    );
  }

  function imageClicked(categoryId: number) {
    setEditingCategoryId(categoryId);
    setIsImageModalOpen(true);
  }

  function handleImageChange(newImageUrl: string) {
    if (editingCategoryId !== null) {
      // Change image for that specific category
      setCompleteMenu((prevMenu) =>
        prevMenu.map((cat) =>
          cat.id === editingCategoryId ? { ...cat, image: newImageUrl } : cat
        )
      );
    } else {
      // Change main menu image
      setMenuImg(newImageUrl);
    }
  
    setIsImageModalOpen(false);
    setEditingCategoryId(null);
  }

  function handleDeleteMenu(id: number) {
    if (menusData.length > 1) {
      const updatedMenus = menusData.filter((m) => m.id !== id);
      setMenusData(updatedMenus);
    }
  }

  function handleAddMenu() {
    const newId =
      menusData.length > 1 ? Math.max(...menusData.map((m) => m.id)) + 1 : 1;
    const newMenu = {
      id: newId,
      title: "Lorem",
      description: "lorem ipsum and bla bla bla..",
      price: "$0.00",
    };
    setMenusData([...menusData, newMenu]);
  }

  // useEffect(() => {
  //   if (!homepageDataFetched || !Menu) return;
  
  //   const data = { ...fallbackData, ...Menu };
  
  //   setLayout(data.layout);
  //   setHeader(data.header);
  //   setSubHeader(data.subHeader);
  //   setMenuImg(data.menuImg);
  //   setMenusData(data.menusData ?? []);
  //   setCompleteMenu(data.completeMenu ?? []);
  //   setButtons(data.buttons ?? []);
  // }, [Menu]);

  // useEffect(() => {
  //   if (!homepageDataFetched) return;
  //   updateSection("homepage", "menu", {
  //     layout,
  //     header,
  //     subHeader,
  //     menuImg,
  //     menusData,
  //     completeMenu,
  //     buttons,
  //   });
  // }, [layout, header, subHeader, menuImg, menusData, completeMenu, buttons]);

  const isUpdatingRef = useRef(false);

  // ✅ Sync DB → Local state
  useEffect(() => {
    if (!homepageDataFetched || !Menu) return;
  
    // Prevent immediate re-update loop
    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }
  
    const data = { ...fallbackData, ...Menu };
  
    setLayout(data.layout);
    setHeader(data.header);
    setSubHeader(data.subHeader);
    setMenuImg(data.menuImg);
    setMenusData(data.menusData ?? []);
    setCompleteMenu(data.completeMenu ?? []);
    setButtons(data.buttons ?? []);
  }, [Menu, homepageDataFetched]);
  
  // ✅ Sync Local → DB
  useEffect(() => {
    if (!homepageDataFetched) return;
  
    const newData = {
      layout,
      header,
      subHeader,
      menuImg,
      menusData,
      completeMenu,
      buttons,
    };
  
    if (!isEqual(Menu, newData)) {
      isUpdatingRef.current = true;
      updateSection("homepage", "menu", newData);
    }
  }, [
    layout,
    header,
    subHeader,
    menuImg,
    menusData,
    completeMenu,
    buttons,
    homepageDataFetched,
  ]);  

  return (
    <div
      className="relative pt-15 px-5"
      style={{ backgroundColor: theme["--background"], color: theme["--text"] }}
    >
      <div className="container mx-auto">
        
        <div className="relative container mx-auto pb-5">
          <div className="absolute right-0 bg-fuviiblue flex flex-col">
            <p className="text-white font-medium px-2 pt-1 text-sm">Manage Menu</p>
            <div className="flex bg-fuviiblue rounded z-30">
              {[
                {
                  icon: <RotateCw size={15} />,
                  tooltip: "Regenerate new design",
                  onClick: regenerate,
                },
                {
                  icon: <Plus size={15} />,
                  tooltip: "Add a new Section / Page",
                  onClick: () => openModalButton("homemenu"),
                },
                {
                  icon: <WandSparkles size={15} />,
                  tooltip: "Edit content with Ai",
                  onClick: () => console.log("This button is for Ai"),
                },
                {
                  icon: <ArrowUp size={15} />,
                  tooltip: "Move Up",
                  onClick: () => movePosition("homemenu", "up"),
                },
                {
                  icon: <ArrowDown size={15} />,
                  tooltip: "Move Down",
                  onClick: () => movePosition("homemenu", "down"),
                },
                {
                  icon: <Trash size={15} />,
                  tooltip: "Delete",
                  onClick: () => deleteComponent("homemenu"),
                },
              ].map(({ icon, tooltip, onClick }, idx) => (
                <button
                  key={idx}
                  onClick={onClick}
                  className="relative text-white text-[.8rem] sm:text-[.9rem] px-2 py-2 shadow-lg hover:bg-blue-700 transition cursor-pointer group flex items-center justify-center"
                >
                  {icon}
                  <span className="absolute -top-7 right-0 px-3 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                    {tooltip}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center mt-5">
          <div className="text-center mb-8 pt-10">
            <div className="relative group">
              <h1
                className="text-md sm:text-lg font-light border border-transparent hover:border-dashed group-hover:border-[var(--text)] uppercase"
                onClick={() => handleEditClick("header")}
                dangerouslySetInnerHTML={{ __html: header }}
              />
              <SquarePen
                size={24}
                className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("header")}
              />
            </div>
            <div className={`${availableFonts[secondary].className} relative group`}>
              <h2
                className="text-3xl sm:text-5xl font-bold border border-transparent hover:border-dashed group-hover:border-[var(--text)]"
                onClick={() => handleEditClick("subHeader")}
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
              <SquarePen
                size={24}
                className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("subHeader")}
              />
            </div>
          </div>
        </div>

        {layout === 1 && (
          <div className={`${availableFonts[secondary].className} container mx-auto px-4`}>
            <div className="relative mb-8">
              <Image
                alt="Menu Banner"
                width={1200}
                height={300}
                src={menuImg}
                loading="lazy"
                className="w-full h-[300px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-black/20 w-full h-full"></div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                  onClick={() => setIsImageModalOpen(true)}
                >
                  <Upload size={28} className="text-white" />
                </div>
              </div>
            </div>

            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {menusData.map((menu) => (
                  <div
                    key={menu.id}
                    className="border-b pb-2 flex items-start justify-between gap-3"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="relative group">
                        <p
                          className="text-lg font-semibold  border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                          onClick={() => handleEditClick("title", menu.id)}
                          dangerouslySetInnerHTML={{ __html: menu.title }}
                        />
                        <SquarePen
                          size={24}
                          className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                          onClick={() => handleEditClick("title", menu.id)}
                        />
                      </div>
                      <div className="relative group">
                        <p
                          className="text-sm  mt-1 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                          onClick={() =>
                            handleEditClick("description", menu.id)
                          }
                          dangerouslySetInnerHTML={{ __html: menu.description }}
                        />
                        <SquarePen
                          size={24}
                          className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                          onClick={() =>
                            handleEditClick("description", menu.id)
                          }
                        />
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                      <div className="relative group">
                        <p
                          className="text-lg font-bold  border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                          dangerouslySetInnerHTML={{ __html: menu.price }}
                          onClick={() => handleEditClick("price", menu.id)}
                        />
                        <SquarePen
                          size={24}
                          className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                          onClick={() => handleEditClick("price", menu.id)}
                        />
                      </div>
                      <div
                        className="cursor-pointer"
                        onClick={() => handleDeleteMenu(menu.id)}
                      >
                        <Trash size={16} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="py-7" onClick={() => handleAddMenu()}>
                <AddItemButton />
              </button>
            </div>
          </div>
        )}

        {layout === 2 && (
          <div className={`${availableFonts[secondary].className} grid md:grid-cols-5 w-full mt-10 md:gap-10`}>
            <div className="md:col-span-3">
              {menusData.map((menu) => (
                <div
                  key={menu.id}
                  className="border-b pb-4 flex items-start justify-between mb-5"
                >
                  <div className="flex flex-col gap-3">
                    <div className="relative group">
                      <p
                        className="text-lg font-semibold  border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                        onClick={() => handleEditClick("title", menu.id)}
                        dangerouslySetInnerHTML={{ __html: menu.title }}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("title", menu.id)}
                      />
                    </div>
                    <div className="relative group">
                      <p
                        className="text-sm  mt-1 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                        onClick={() => handleEditClick("description", menu.id)}
                        dangerouslySetInnerHTML={{ __html: menu.description }}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("description", menu.id)}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <div className="relative group">
                      <p
                        className="text-lg font-bold  border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                        dangerouslySetInnerHTML={{ __html: menu.price }}
                        onClick={() => handleEditClick("price", menu.id)}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("price", menu.id)}
                      />
                    </div>
                    <div
                      className="cursor-pointer"
                      onClick={() => handleDeleteMenu(menu.id)}
                    >
                      <Trash size={16} />
                    </div>
                  </div>
                </div>
              ))}
              <button className="py-7" onClick={() => handleAddMenu()}>
                <AddItemButton />
              </button>
            </div>
            <div className="relative mb-8 col-span-2 w-full">
              <div className="w-full aspect-[4/3] md:aspect-auto">
                <Image
                  fill
                  alt="Menu Banner"
                  src={menuImg}
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-black/20 w-full h-full"></div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                  onClick={() => setIsImageModalOpen(true)}
                >
                  <Upload size={28} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        )}

        {layout === 3 && (
          <>
            <div className={`${availableFonts[secondary].className} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-10`}>
              {menusData.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl shadow-md hover:shadow-xl transition p-6 flex flex-col justify-between"
                  style={{
                    background: theme["--card"],
                    color: theme["--card-text"],
                  }}
                >
                  <div>
                    <div className="relative group">
                      <h3
                        className="text-xl font-semibold text-[var(--card-text)] border border-transparent group-hover:border-dashed group-hover:border-[var(--card-text)]"
                        dangerouslySetInnerHTML={{ __html: item.title }}
                        onClick={() => handleEditClick("title", item.id)}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("price", item.id)}
                      />
                    </div>
                    <div className="relative group">
                      <h3
                        className=" mt-3 text-sm border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                        dangerouslySetInnerHTML={{ __html: item.description }}
                        onClick={() => handleEditClick("description", item.id)}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("description", item.id)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="relative group">
                        <h3
                          className="mt-4 text-lg font-bold  border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                          dangerouslySetInnerHTML={{ __html: item.price }}
                          onClick={() => handleEditClick("price", item.id)}
                        />
                        <SquarePen
                          size={24}
                          className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                          onClick={() => handleEditClick("price", item.id)}
                        />
                      </div>
                      <button
                        className="cursor-pointer"
                        onClick={() => handleDeleteMenu(item.id)}
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => handleAddMenu()}>
              <AddItemButton />
            </button>
          </>
        )}

        {layout === 4 && (
          <div className={`${availableFonts[secondary].className} flex items-center justify-center`}>
            <div className="relative mb-8 col-span-2 w-full max-w-md h-[550px] group">
              <Image
                fill
                alt="Menu Banner"
                src={menuImg}
                loading="lazy"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 group-hover:bg-black/20 transition-all duration-300 w-full h-full"></div>
              <div className="hidden group-hover:flex items-center justify-center absolute inset-0 transition-all duration-300">
                <div
                  className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                  onClick={() => setIsImageModalOpen(true)}
                >
                  <Upload size={28} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        )}

        {layout === 5 && (
          <div className={`${availableFonts[secondary].className} container mx-auto px-4`}>
            {completeMenu.map((menu, index) => (
              <div
                key={menu.id}
                className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-16`}
              >
                <div className={`${index % 2 === 0 ? "order-1" : "md:order-2 order-1"}`}>
                  <div className="relative group">
                    <h3
                      className="text-2xl font-semibold mb-6 border border-transparent hover:border-dashed group-hover:border-white"
                      dangerouslySetInnerHTML={{ __html: menu.category }}
                      onClick={() => handleEditClick("category", menu.id)}
                    />
                    <SquarePen
                      size={24}
                      className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("category", menu.id)}
                    />
                  </div>
      
                  <div className="flex flex-col gap-6">
                    {menu.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between border-b pb-3"
                      >
                        <div className="max-w-[80%]">
                          <div className="relative group">
                            <p
                              className="font-medium text-lg border border-transparent hover:border-dashed group-hover:border-white"
                              dangerouslySetInnerHTML={{ __html: item.title }}
                              onClick={() => handleEditClick("title", item.id, menu.id)}
                            />
                            <SquarePen
                              size={24}
                              className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                              onClick={() => handleEditClick("title", item.id, menu.id)}
                            />
                          </div>
                          <div className="relative group">
                            <p 
                              className="text-gray-600 text-sm border border-transparent hover:border-dashed group-hover:border-white"
                              dangerouslySetInnerHTML={{ __html: item.description }}
                              onClick={() => handleEditClick("description", item.id, menu.id)}
                            />
                            <SquarePen
                              size={24}
                              className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                              onClick={() => handleEditClick("description", item.id, menu.id)}
                            />
                          </div>
                          <div className="pt-1" onClick={() => handleDeleteItem(menu.id, item.id)}>
                            <button className="cursor-pointer">
                              <Trash size={16} />
                            </button>
                          </div>
                        </div>
                        <div className="relative group">
                          <p
                            className="font-semibold text-lg whitespace-nowrap border border-transparent hover:border-dashed group-hover:border-white"
                            dangerouslySetInnerHTML={{ __html: item.price }}
                            onClick={() => handleEditClick("price", item.id, menu.id)}
                          />
                          <SquarePen
                            size={24}
                            className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("price", item.id, menu.id)}
                          />
                        </div>
                      </div>
                    ))}
                    <div>
                      <button onClick={() => handleAddItem(menu.id)}>
                        <AddItemButton />
                      </button>
                    </div>
                  </div>
                </div>
                <div
                  className={`flex justify-center ${
                    index % 2 === 0 ? "order-2" : "md:order-1 order-2"
                  }`}
                >
                  <div className="relative group">
                    <Image
                      src={menu.image}
                      alt={menu.category}
                      width={400}
                      height={400}
                      loading="lazy"
                      className="rounded-xl shadow-lg object-cover"
                    />
                    <div className="flex items-center justify-center absolute inset-0 transition-all duration-300">
                      <div
                        className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                        onClick={() => imageClicked(menu.id)}
                      >
                        <Upload size={28} className="text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
          {buttons.map((button) => (
            <div key={button.id} className={`${availableFonts[secondary].className} relative`}>
              <a
                style={{
                  backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                  color: button.textColor,
                  border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
                }}
                className="px-4 py-2 rounded-md font-medium shadow hover:opacity-90 transition cursor-pointer"
                onClick={() => {
                  setIsButtonModification(true);
                  setEditingButtonId(button.id);
                }}
              >
                {button.text}
              </a>
            </div>
          ))}
        </div>
        <button
          className={`${buttons.length > 0 && "mt-5"}`}
          onClick={() => handleAddButton()}
        >
          <AddDashedButton/>
        </button>

        <EditModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
          value={
            editingField === "header"
              ? header
              : editingField === "subHeader"
              ? subHeader
              : editingField === "title"
              ? title
              : editingField === "description"
              ? description
              : editingField === "price"
              ? price
              : ""
          }
        />

        <ImageBoard
          isOpen={isImageModalOpen}
          onClose={() => setIsImageModalOpen(false)}
          onSelectImage={(url) => handleImageChange(url)}
        />

        <EditButtonModal
          isOpen={isButtonModification}
          buttons={buttons}
          editingButtonId={editingButtonId}
          setButtons={setButtons}
          setIsOpen={setIsButtonModification}
          handleDeleteButton={handleDeleteButton}
        />

      </div>
    </div>
  );
}
