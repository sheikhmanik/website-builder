"use client";

import Image from "next/image";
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
  Upload,
  WandSparkles,
} from "lucide-react";
import { SectionProps } from "../../Homepage";
import ImageBoard from "../../../ui/ImageBoard";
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

export default function LayoutSix({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const fallbackData = {
    header: "Delicious cuisine meals!",
    objects: [
      {
        id: 1,
        img: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/2b783b649a054ae2b04b90934f5d16ad.jpg",
        text: "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
      },
      {
        id: 2,
        img: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/17938dbe09e34af0977307ec9f8bce2e.jpg",
        text: "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
      },
      {
        id: 3,
        img: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/64732e993d5a49558b20c93930fbb125.jpg",
        text: "From mouth-watering appetizers to decadent desserts, our menu has something for every food lover. Join us for a culinary journey you won't forget.",
      },
      {
        id: 4,
        img: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/ef893c1c9b4d4f4980ae93d3d99212c9.jpg",
        text: "Welcome to Gourmet Delight! Experience the finest dishes crafted from fresh, locally sourced ingredients. Our chefs bring passion and flavor to every plate.",
      },
    ],
    buttons: [] as CustomButton[],
  };

  const { theme } = useTheme();
  const { primary, secondary } = useFont();
  const { homepageDataFetched, homepageData, updateSection } = usePageContent();

  const [header, setHeader] = useState<string>("Delicious cuisine meals!");
  const [objects, setObjects] = useState([
    {
      id: 1,
      img: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/2b783b649a054ae2b04b90934f5d16ad.jpg",

      text: "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
    },
    {
      id: 2,
      img: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/17938dbe09e34af0977307ec9f8bce2e.jpg",
      text: "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
    },
    {
      id: 3,
      img: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/64732e993d5a49558b20c93930fbb125.jpg",
      text: "From mouth-watering appetizers to decadent desserts, our menu has something for every food lover. Join us for a culinary journey you won't forget.",
    },
    {
      id: 4,
      img: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/ef893c1c9b4d4f4980ae93d3d99212c9.jpg",
      text: "Welcome to Gourmet Delight! Experience the finest dishes crafted from fresh, locally sourced ingredients. Our chefs bring passion and flavor to every plate.",
    },
  ]);
  const [buttons, setButtons] = useState<CustomButton[]>([]);

  const [editingObjectId, setEditingObjectId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isButtonModification, setIsButtonModification] = useState(false);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);

  const [editingField, setEditingField] = useState<
    "header" | `object${number}` | null
  >(null);

  function handleEditClick(field: "header" | number) {
    const textId = typeof field === "number" ? field : null;
    setEditingObjectId(textId);
    setEditingField(typeof field === "number" ? `object${field}` : "header");
    setIsModalOpen(true);
  }

  function addItem() {
    const newItem = {
      id: Date.now(),
      img: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/dd7b0fd01d5f4ba3b8dfcb3f3f3a01fb.jpg",
      text: "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
    };
    setObjects((prev) => [...prev, newItem]);
  }

  function removeItem(id: number) {
    if (objects.length > 4) {
      setObjects((prev) => prev.filter((obj) => obj.id !== id));
    }
  }

  function handleSave(newValue: string) {
    if (editingObjectId) {
      setObjects((prev) =>
        prev.map((obj) =>
          obj.id === editingObjectId ? { ...obj, text: newValue } : obj
        )
      );
      setEditingObjectId(null);
      setIsModalOpen(false);
      return;
    }
    setHeader(newValue);
    setEditingObjectId(null);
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

  useEffect(() => {
    if (!homepageDataFetched || !homepageData) return;
  
    const sectionData = homepageData.data?.layout6;
  
    const data = { ...fallbackData, ...sectionData };
  
    setHeader(data.header);
    setObjects(data.objects);
    setButtons(data.buttons ?? []);
  }, [homepageDataFetched, homepageData]);

  useEffect(() => {
    if (!homepageDataFetched) return;
    updateSection("homepage", "layout6", {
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
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage Columns Layout</p>
          <div className="flex rounded z-30">
            {[
              // {
              //   icon: <Plus size={15} />,
              //   tooltip: "Add a new Section / Page",
              //   onClick: () => openModalButton("layout6"),
              // },
              // {
              //   icon: <WandSparkles size={15} />,
              //   tooltip: "Edit content with Ai",
              //   // onClick: () => setShowEditWithAI(true),
              // },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("layout6", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("layout6", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("layout6"),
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
              onClick={() => openModalButton("layout6")}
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

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 text-start gap-5 sm:gap-10">
          {objects.map((object) => (
            <div key={object.id} className="flex flex-col gap-3">
              <div className="relative group w-full h-30 md:h-40 rounded-t-2xl overflow-hidden">
                <Image
                  src={object.img}
                  alt="Layout Image"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-xl">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="bg-orange-500 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer shadow-lg"
                      onClick={() => {
                        setIsImageModalOpen(true);
                        setEditingObjectId(object.id);
                      }}
                    >
                      <Upload size={28} className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
              <div className={`${availableFonts[secondary].className}`}>
                <div className="relative group">
                  <p
                    className="border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-start"
                    onClick={() => handleEditClick(object.id)}
                    dangerouslySetInnerHTML={{ __html: object.text }}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick(object.id)}
                  />
                </div>
                <div
                  className="cursor-pointer pt-1"
                  onClick={() => removeItem(object.id)}
                >
                  <Trash2 size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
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
        <button onClick={() => addItem()}>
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
            : objects.find((obj) => obj.id === editingObjectId)?.text || ""
        }
      />

      <ImageBoard
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onSelectImage={(imgUrl) => {
          setObjects((prev) =>
            prev.map((obj) =>
              editingObjectId === obj.id ? { ...obj, img: imgUrl } : obj
            )
          );
        }}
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
