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
  Upload,
  WandSparkles,
} from "lucide-react";
import { SectionProps } from "../../Homepage";
import ImageBoard from "../../../ui/ImageBoard";
import EditButtonModal from "../../../ui/EditButtonModal";
import EditModal from "../../../ui/EditModal";
import axios from "axios";
import { usePageContent } from "../../../store/PageContent";
import EditWithAIModal from "../../../ui/EditWithAIModal";
import { useFont, availableFonts } from "../../../store/FontContext";
import AddDashedButton from "../../../ui/AddDashedButton";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
};

export default function LayoutOne({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const fallbackData = {
    imageSrc:
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/a3e2526c6ba74447a50a7bbb59f99d26.jpg",
    texts: [
      {
        id: 1,
        text: "Welcome to Gourmet Delight! Experience the finest dishes crafted from fresh, locally sourced ingredients. Our chefs bring passion and flavor to every plate.",
      },
      {
        id: 2,
        text: "From mouth-watering appetizers to decadent desserts, our menu has something for every food lover. Join us for a culinary journey you won't forget.",
      },
      {
        id: 3,
        text: "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
      },
    ],
    buttons: [] as CustomButton[],
  };

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, homepageData, updateSection } = usePageContent();

  const [imageSrc, setImageSrc] = useState<string>(
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/a3e2526c6ba74447a50a7bbb59f99d26.jpg"
  );
  const [texts, setTexts] = useState([
    {
      id: 1,
      text: "Welcome to Gourmet Delight! Experience the finest dishes crafted from fresh, locally sourced ingredients. Our chefs bring passion and flavor to every plate.",
    },
    {
      id: 2,
      text: "From mouth-watering appetizers to decadent desserts, our menu has something for every food lover. Join us for a culinary journey you won't forget.",
    },
    {
      id: 3,
      text: "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
    },
  ]);
  const [buttons, setButtons] = useState<CustomButton[]>([]);

  const [editingTextId, setEditingTextId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isButtonModification, setIsButtonModification] = useState(false);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);
  const [showEditWithAI, setShowEditWithAI] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleEditClick(textId: number) {
    setEditingTextId(textId);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (editingTextId === null) return;

    setTexts((prev) =>
      prev.map((t) => (t.id === editingTextId ? { ...t, text: newValue } : t))
    );

    setEditingTextId(null);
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

  const handleGenerate = async (newValue: string) => {
    setShowEditWithAI(false);
    setLoading(true);
    const placeinfo = await axios.post(
      "https://api.fuvii.com/website/placesinfo/get",
      {}
    );

    const newdata = await axios.post(
      "https://aiagent.fuvii.com/regenerate-section",
      {
        section: "what_we_stand_for",
        user_input: newValue,
        input_data: placeinfo.data,
      }
    );

    if (
      newdata.data &&
      newdata.data?.additional_info &&
      newdata.data?.additional_info?.what_we_stand_for
    ) {
      //setSubHeader(newdata.data.additional_info.what_we_stand_for);
      setTexts((prev) =>
        prev.map((t) =>
          t.id === editingTextId
            ? { ...t, text: newdata.data.additional_info.what_we_stand_for }
            : t
        )
      );

      setEditingTextId(null);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!homepageDataFetched || !homepageData) return;
  
    const sectionData = homepageData.data?.layout1;
  
    const data = { ...fallbackData, ...sectionData };
  
    setImageSrc(data.imageSrc);
    setTexts(data.texts);
    setButtons(data.buttons);
    setButtons(data.buttons ?? []);
  }, [homepageDataFetched, homepageData]);

  useEffect(() => {
    if (!homepageDataFetched) return;
    updateSection("homepage", "layout1", {
      imageSrc,
      texts,
      buttons,
    });
  }, [imageSrc, texts, buttons]);

  return (
    <div
      className="relative pt-15 mt-5"
      style={{ color: theme["--text"] }}
    >

      <div className="relative container mx-auto pb-5">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage Hero Layout</p>
          <div className="flex rounded z-30 mr-5">
            {[
              // {
              //   icon: <Plus size={15} />,
              //   tooltip: "Add a new Section / Page",
              //   onClick: () => openModalButton("layout1"),
              // },
              // {
              //   icon: <WandSparkles size={15} />,
              //   tooltip: "Edit content with Ai",
              //   // onClick: () => setShowEditWithAI(true),
              // },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("layout1", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("layout1", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("layout1"),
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
              onClick={() => openModalButton("layout1")}
            >
              <Plus size={16} />
              <p>Add Section</p>
            </button>
            <button
              className="flex items-center hover:bg-blue-700 hover:rounded-r-md px-2 md:px-4 py-2 gap-1 text-sm md:text-base"
              onClick={() => setShowEditWithAI(true)}
            >
              <WandSparkles size={16} />
              <p>Edit With Ai</p>
            </button>
          </div>
        </div>
      </div>

      <div className="pt-15 flex flex-col items-center justify-center gap-8">
        <div className="relative group w-full h-40 md:h-60 overflow-hidden">
          <Image
            src={imageSrc}
            alt="Layout Image"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="bg-orange-500 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer shadow-lg"
                onClick={() => setIsImageModalOpen(true)}
              >
                <Upload size={28} className="text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-1 md:gap-10 w-full px-5">
          {texts.map((t) => (
            <div key={t.id} className="relative group">
              <p
                className={`${availableFonts[secondary].className} mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-start`}
                onClick={() => handleEditClick(t.id)}
                dangerouslySetInnerHTML={{ __html: t.text }}
              />
              <SquarePen
                size={24}
                className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick(t.id)}
              />
              <WandSparkles
                size={24}
                className="absolute -top-5 left-10 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => {
                  setEditingTextId(t.id);
                  setShowEditWithAI(true);
                }}
              />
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

      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        value={texts.find((t) => t.id === editingTextId)?.text || ""}
      />

      <ImageBoard
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onSelectImage={(imgUrl) => setImageSrc(imgUrl)}
      />

      <EditButtonModal
        isOpen={isButtonModification}
        buttons={buttons}
        editingButtonId={editingButtonId}
        setButtons={setButtons}
        setIsOpen={setIsButtonModification}
        handleDeleteButton={handleDeleteButton}
      />

      <EditWithAIModal
        isOpen={showEditWithAI}
        onClose={() => setShowEditWithAI(false)}
        onSave={handleGenerate}
      />

      {loading && (
        <div className="absolute left-0 top-0 bg-black/50 z-50 w-full h-full flex items-center justify-center">
          <div className="bg-white w-fit p-5 rounded-md text-base font-medium text-black">
            Regenerating content...
          </div>
        </div>
      )}
    </div>
  );
}
