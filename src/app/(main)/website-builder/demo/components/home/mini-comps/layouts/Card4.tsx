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
import { useFont, availableFonts } from "../../../store/FontContext";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
};

export default function CardFour({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {
  const { theme } = useTheme();
  const { primary, secondary } = useFont();

  const [imageSrc, setImageSrc] = useState<string>(
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/a3e2526c6ba74447a50a7bbb59f99d26.jpg"
  );
  const [text, setText] = useState(
    "Welcome to Gourmet Delight! Experience the finest dishes crafted from fresh, locally sourced ingredients. Our chefs bring passion and flavor to every plate."
  );
  const [buttons, setButtons] = useState<CustomButton[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isButtonModification, setIsButtonModification] = useState(false);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);
  const [dataFetched, setDataFetched] = useState(false);

  function handleEditClick() {
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    setText(newValue);
    setIsModalOpen(false);
  }

  function handleAddButton() {
    const newButton: CustomButton = {
      id: Date.now(),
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

  async function fetchcard4Data() {
    try {
      const slug = window.localStorage.getItem("website_slug");
      const res = await axios.post(
        "https://api.fuvii.com/website/draft/get",
        {
          slug,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      const homepage = res.data.find(
        (section: any) => section.sectionName === "homepage"
      );
      const sectionData = homepage?.data?.card4;

      if (sectionData) {
        setImageSrc(sectionData.imageSrc);
        setText(sectionData.text);
        setButtons(sectionData.buttons);
      }
    } catch (error: any) {
      if (error.response) {
        console.error(
          "Error fetching data:",
          `Status: ${error.response.status}, Response:`,
          error.response.data
        );
      } else {
        console.error("Error fetching data:", error.message);
      }
    } finally {
      setDataFetched(true);
    }
  }

  useEffect(() => {
    fetchcard4Data();
  }, []);

  const { updateSection } = usePageContent();

  useEffect(() => {
    if (!dataFetched) return;
    updateSection("homepage", "card4", {
      imageSrc,
      text,
      buttons,
    });
  }, [imageSrc, text, buttons]);

  return (
    <div
      className="relative container mx-auto px-5 pt-15"
      style={{ color: theme["--text"] }}
    >
      <div className="relative mx-auto">
        <div className="absolute right-0 flex bg-orange-500 rounded z-30">
          {[
            {
              icon: <FilePlus2 size={15} />,
              tooltip: "Add Section",
              onClick: () => openModalButton("card4"),
            },
            {
              icon: <ArrowUp size={15} />,
              tooltip: "Move Up",
              onClick: () => movePosition("card4", "up"),
            },
            {
              icon: <ArrowDown size={15} />,
              tooltip: "Move Down",
              onClick: () => movePosition("card4", "down"),
            },
            {
              icon: <Trash size={15} />,
              tooltip: "Delete",
              onClick: () => deleteComponent("card4"),
            },
            {
              icon: <WandSparkles size={15} />,
              tooltip: "Edit With Ai",
              // onClick: () => setShowEditWithAI(true),
            },
            {
              icon: <Plus size={15} />,
              tooltip: "Add Button",
              onClick: () => handleAddButton(),
            },
          ].map(({ icon, tooltip, onClick }, idx) => (
            <button
              key={idx}
              onClick={onClick}
              className="relative text-white text-[.8rem] sm:text-[.9rem] px-2 py-2 shadow-lg hover:bg-orange-600 transition cursor-pointer group flex items-center justify-center"
            >
              {icon}
              <span className="absolute -top-7 right-0 px-3 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                {tooltip}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="pt-15">
        <div className="relative container mx-auto w-full min-h-[250px] flex items-center justify-center py-10">
          <Image
            fill
            src={imageSrc}
            alt="About Us"
            className="object-cover w-full h-full brightness-70 cursor-pointer rounded-2xl"
          />
          <div className="relative z-10 flex flex-col items-center text-center px-6 text-white">
            <div className={`${availableFonts[secondary].className} relative group`}>
              <p
                className="text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-xl"
                onClick={() => handleEditClick()}
                dangerouslySetInnerHTML={{ __html: text }}
              />
              <SquarePen
                size={24}
                className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick()}
              />
            </div>
          </div>
          <div className="absolute inset-0 bg-black/40 rounded-2xl group">
            <div className="absolute top-1 sm:top-5 left-1/2 transform -translate-x-1/2 flex items-center justify-center">
              <div
                className="bg-orange-500 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer shadow-lg"
                onClick={() => setIsImageModalOpen(true)}
              >
                <Upload size={28} className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-5">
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

      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        value={text || ""}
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
    </div>
  );
}
