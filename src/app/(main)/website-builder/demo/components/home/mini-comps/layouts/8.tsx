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
import axios from "axios";
import { SectionProps } from "../../Homepage";
import { usePageContent } from "../../../store/PageContent";
import EditModal from "../../../ui/EditModal";
import EditWithAIModal from "../../../ui/EditWithAIModal";
import ImageBoard from "../../../ui/ImageBoard";
import EditButtonModal from "../../../ui/EditButtonModal";
import { useFont, availableFonts } from "../../../store/FontContext";
import AddDashedButton from "../../../ui/AddDashedButton";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
};

export default function LayoutEight({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const fallbackData = {
    imageSrc:
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/dd7b0fd01d5f4ba3b8dfcb3f3f3a01fb.jpg",
    texts: [
      {
        id: 1,
        text: "Discover a world of inspiration and creativity. Showcase your best work and let your visuals speak louder than words.",
      },
      {
        id: 2,
        text: "Your story deserves to be seen — display your talent with elegance and clarity.",
      },
    ],
    buttons: [] as CustomButton[],
  };

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, homepageData, updateSection } = usePageContent();

  const [imageSrc, setImageSrc] = useState<string>(
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/dd7b0fd01d5f4ba3b8dfcb3f3f3a01fb.jpg"
  );

  const [texts, setTexts] = useState([
    {
      id: 1,
      text: "Discover a world of inspiration and creativity. Showcase your best work and let your visuals speak louder than words.",
    },
    {
      id: 2,
      text: "Your story deserves to be seen — display your talent with elegance and clarity.",
    },
  ]);

  const [buttons, setButtons] = useState<CustomButton[]>([]);
  const [editingTextId, setEditingTextId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isButtonModification, setIsButtonModification] = useState(false);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);
  const [showEditWithAI, setShowEditWithAI] = useState(false);

  // ---------- Text Editing ----------
  const handleEditClick = (textId: number) => {
    setEditingTextId(textId);
    setIsModalOpen(true);
  };

  const handleSave = (newValue: string) => {
    if (editingTextId === null) return;
    setTexts((prev) =>
      prev.map((t) => (t.id === editingTextId ? { ...t, text: newValue } : t))
    );
    setEditingTextId(null);
    setIsModalOpen(false);
  };

  // ---------- Buttons ----------
  function handleAddButton() {
    const id = Date.now();
    setEditingButtonId(id);
    setIsButtonModification(true);
    const newButton: CustomButton = {
      id,
      text: "New Button",
      bgColor: "#3B82F6",
      textColor: "#FFFFFF",
      url: "#",
    };
    setButtons((prev) => [...prev, newButton]);
  };

  const handleDeleteButton = (id: number | null) => {
    if (id === null) return;
    setButtons((prev) => prev.filter((b) => b.id !== id));
    setIsButtonModification(false);
    setEditingButtonId(null);
  };

  useEffect(() => {
    if (!homepageDataFetched || !homepageData) return;
  
    const sectionData = homepageData.data?.layout8;
  
    const data = { ...fallbackData, ...sectionData };
  
    setImageSrc(data.imageSrc);
    setTexts(data.texts);
    setButtons(data.buttons ?? []);
  }, [homepageDataFetched, homepageData]);

  useEffect(() => {
    if (!homepageDataFetched) return;
    updateSection("homepage", "layout8", {
      imageSrc,
      texts,
      buttons,
    });
  }, [imageSrc, texts, buttons]);

  return (
    <div className="relative pt-15 mt-5" style={{ color: theme["--text"] }}>
      
      <div className="relative container mx-auto pb-5">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage Showcase Layout</p>
          <div className="flex rounded z-30 mr-5">
            {[
              // {
              //   icon: <Plus size={15} />,
              //   tooltip: "Add a new Section / Page",
              //   onClick: () => openModalButton("layout8"),
              // },
              // {
              //   icon: <WandSparkles size={15} />,
              //   tooltip: "Edit content with Ai",
              // },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("layout8", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("layout8", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("layout8"),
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
              onClick={() => openModalButton("layout8")}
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

      {/* Text Section */}
      <div className={`${availableFonts[secondary].className} container mx-auto px-5 flex flex-col mt-12 text-center max-w-3xl`}>
        {texts.map((t) => (
          <div key={t.id} className="relative group">
            <p
              className={`${t.id === 1 ? "text-md sm:text-lg font-light border border-transparent hover:border-dashed group-hover:border-[var(--text)] uppercase" : "text-3xl sm:text-5xl xl:text-6xl font-bold border border-transparent hover:border-dashed group-hover:border-[var(--text)]"}`}
              onClick={() => handleEditClick(t.id)}
              dangerouslySetInnerHTML={{ __html: t.text }}
            />
            <SquarePen
              size={22}
              className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
              onClick={() => handleEditClick(t.id)}
            />
            <WandSparkles
              size={22}
              className="absolute -top-5 left-8 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
              onClick={() => {
                setEditingTextId(t.id);
                setShowEditWithAI(true);
              }}
            />
          </div>
        ))}
      </div>

      {/* Image Section */}
      <div className="relative group w-[95%] mx-auto mt-4 md:mt-8 h-80 md:h-[500px] flex items-center justify-center overflow-hidden">
        <Image
          src={imageSrc}
          alt="Showcase Image"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              onClick={() => setIsImageModalOpen(true)}
            >
              <Upload size={28} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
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

      {/* Modals */}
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

      {/* <EditWithAIModal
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
      )} */}
    </div>
  );
}