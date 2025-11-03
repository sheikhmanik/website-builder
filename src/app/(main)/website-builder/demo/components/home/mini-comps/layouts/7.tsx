"use client";

import { useEffect, useState } from "react";
import { useTheme } from "../../../theme/ThemeContext";
import {
  ArrowDown,
  ArrowUp,
  FilePlus2,
  Plus,
  SquarePen,
  Trash,
  Trash2,
  WandSparkles,
} from "lucide-react";
import { SectionProps } from "../../Homepage";
import EditButtonModal from "../../../ui/EditButtonModal";
import EditModal from "../../../ui/EditModal";
import axios from "axios";
import { usePageContent } from "../../../store/PageContent";
import AddItemButton from "../../../ui/AddItemButton";
import { useFont, availableFonts } from "../../../store/FontContext";
import AddDashedButton from "../../../ui/AddDashedButton";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
};

export default function LayoutSeven({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const fallbackData = {
    header: "Delicious Indian Cuisine!",
    objects: [
      {
        id: 1,
        itemName: "Butter Chicken",
        itemText:
          "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
      },
      {
        id: 2,
        itemName: "Paneer Tikka Masala",
        itemText:
          "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
      },
      {
        id: 3,
        itemName: "Biriyani Feast",
        itemText:
          "From mouth-watering appetizers to decadent desserts, our menu has something for every food lover. Join us for a culinary journey you won't forget.",
      },
    ],
    buttons: [] as CustomButton[],
  };

  const { theme } = useTheme();
  const { primary, secondary } = useFont();
  const { homepageDataFetched, homepageData, updateSection } = usePageContent();

  const [header, setHeader] = useState<string>("Delicious Indian Cuisine!");
  const [objects, setObjects] = useState([
    {
      id: 1,
      itemName: "Butter Chicken",
      itemText:
        "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
    },
    {
      id: 2,
      itemName: "Paneer Tikka Masala",
      itemText:
        "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
    },
    {
      id: 3,
      itemName: "Biriyani Feast",
      itemText:
        "From mouth-watering appetizers to decadent desserts, our menu has something for every food lover. Join us for a culinary journey you won't forget.",
    },
  ]);
  const [buttons, setButtons] = useState<CustomButton[]>([]);

  const [editingObjectId, setEditingObjectId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isButtonModification, setIsButtonModification] = useState(false);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);

  const [editingField, setEditingField] = useState<
    "header" | "itemName" | "itemText" | null
  >(null);

  function handleEditClick(
    field: "header" | "itemName" | "itemText",
    id?: number
  ) {
    if (field === "header") {
      setEditingField("header");
      setEditingObjectId(null);
    } else {
      setEditingField(field);
      setEditingObjectId(id ?? null);
    }

    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (editingField === "header") {
      setHeader(newValue);
    } else if (editingField && editingObjectId) {
      setObjects((prev) =>
        prev.map((obj) => {
          if (obj.id === editingObjectId) {
            if (editingField === "itemName")
              return { ...obj, itemName: newValue };
            if (editingField === "itemText") return { ...obj, itemText: newValue };
          }
          return obj;
        })
      );
    }

    // Reset states
    setEditingObjectId(null);
    setEditingField(null);
    setIsModalOpen(false);
  }

  function handleAddButton() {
    const id = Date.now();
    setEditingButtonId(id);
    setIsButtonModification(true);
    const newButton: CustomButton = {
      id,
      text: "New Button",
      bgColor: "#3B82F6", // default blue background
      textColor: "#FFFFFF", // default white text
      url: "#",
    };
    setButtons((prevButtons) => [...prevButtons, newButton]);
  }

  function handleDeleteButton(id: number | null) {
    if (id === null) return;
    setButtons((prevButtons) => prevButtons.filter((btn) => btn.id !== id));
    setIsButtonModification(false);
    setEditingButtonId(null);
  }

  function handleAddItem() {
    const newItem = {
      id: Date.now(),
      itemName: "New Item",
      itemText: "Write something about this item...",
    };
  
    setObjects((prev) => [...prev, newItem]);
  }
  
  function handleDeleteItem(id: number) {
    setObjects((prev) => prev.filter((obj) => obj.id !== id));
  }

  useEffect(() => {
    if (!homepageDataFetched || !homepageData) return;
  
    const sectionData = homepageData.data?.layout7;
  
    const data = { ...fallbackData, ...sectionData };
  
    setHeader(data.header);
    setObjects(data.objects);
    setButtons(data.buttons ?? []);
  }, [homepageDataFetched, homepageData]);

  useEffect(() => {
    if (!homepageDataFetched) return;
    updateSection("homepage", "layout7", {
      header,
      objects,
      buttons,
    });
  }, [header, objects, buttons]);

  return (
    <div
      className="relative container mx-auto px-5 pt-15 mt-5"
      style={{ color: theme["--text"] }}
    >
      <div className="relative container mx-auto pb-5">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage Timeline Layout</p>
          <div className="flex rounded z-30">
            {[
              // {
              //   icon: <Plus size={15} />,
              //   tooltip: "Add a new Section / Page",
              //   onClick: () => openModalButton("layout7"),
              // },
              // {
              //   icon: <WandSparkles size={15} />,
              //   tooltip: "Edit content with Ai",
              // },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("layout7", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("layout7", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("layout7"),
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

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full">
        <div className="flex items-center justify-center w-full">
          <div className="bg-fuviiblue text-white rounded-md flex items-center">
            <button
              className="flex items-center hover:bg-blue-700 hover:rounded-l-md px-2 md:px-4 py-2 gap-1 text-sm md:text-base"
              onClick={() => openModalButton("layout7")}
            >
              <Plus size={16} />
              <p>Add Section</p>
            </button>
            <button
              className="flex items-center hover:bg-blue-700 hover:rounded-r-md px-2 md:px-4 py-2 gap-1 text-sm md:text-base"
              // onClick={() => setShowEditWithAI(true)}
            >
              <WandSparkles size={16} />
              <p>Edit With Ai</p>
            </button>
          </div>
        </div>
      </div>

      <div className="pt-15 flex flex-col w-full gap-8">
        <div className="flex items-center justify-center">
          <div className="relative group flex items-center justify-center">
            <p
              className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start"
              onClick={() => handleEditClick("header")}
              dangerouslySetInnerHTML={{ __html: header }}
            />
            <SquarePen
              size={24}
              className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
              onClick={() => handleEditClick("header")}
            />
          </div>
        </div>

        <div className={`${availableFonts[secondary].className} flex items-center justify-center`}>
          <div className="w-full flex flex-col items-start justify-start max-w-xl text-start gap-5 sm:gap-10">
            {objects.map((object: any, index: number) => (
              <div key={object.id} className="flex flex-col gap-3">
                <div className="flex items-center justify-center gap-2 sm:gap-3">
                  <button
                    className="px-4 py-2 text-xl font-bold rounded-md"
                    style={{
                      color: theme["--button-text"],
                      backgroundColor: theme["--button-bg"],
                    }}
                  >
                    {index + 1}
                  </button>
                  <div className="flex flex-col justify-start">
                    <div className="relative group">
                      <p
                        className="border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] text-start text-xl font-semibold"
                        onClick={() => handleEditClick("itemName", object.id)}
                        dangerouslySetInnerHTML={{ __html: object.itemName }}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("itemName", object.id)}
                      />
                    </div>
                    <div className="relative group">
                      <p
                        className="border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] text-start"
                        onClick={() => handleEditClick("itemText", object.id)}
                        dangerouslySetInnerHTML={{ __html: object.itemText }}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("itemText", object.id)}
                      />
                    </div>
                    <div
                      className="cursor-pointer pt-1"
                      onClick={() => handleDeleteItem(object.id)}
                    >
                      <Trash2 size={16} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-7">
        {buttons.map((button) => (
          <div key={button.id} className={`${availableFonts[secondary].className} relative`}>
            <a
              style={{
                backgroundColor: button.bgColor,
                color: button.textColor,
              }}
              className="px-4 py-2 rounded-md text-white font-medium shadow hover:opacity-90 transition cursor-pointer"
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

      <div className="mt-5 flex items-center justify-center">
        <button
        onClick={() => handleAddItem()}
        >
          <AddItemButton />
        </button>
      </div>

      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        value={
          editingField === "header"
            ? header
            : editingField === "itemName"
            ? objects.find((obj) => obj.id === editingObjectId)?.itemName || ""
            : editingField === "itemText"
            ? objects.find((obj) => obj.id === editingObjectId)?.itemText || ""
            : ""
        }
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
  );
}
