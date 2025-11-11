"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  RotateCw,
  SquarePen,
  Upload,
  Plus,
  ArrowUp,
  ArrowDown,
  Trash,
  WandSparkles,
} from "lucide-react";
import axios from "axios";
import EditModal from "../../components/ui/EditModal";
import { useTheme } from "../../components/store/ThemeContext";
import { SectionProps } from "../page";
import ImageBoard from "../../components/ui/ImageBoard";
import CustomButton from "../../components/ui/CustomButton";
import EditButtonModal from "../../components/ui/EditButtonModal";
import { usePageContent } from "../../components/store/PageContent";
import EditWithAIModal from "../../components/ui/EditWithAIModal";
import { useFont, availableFonts } from "../../components/store/FontContext";
import AddDashedButton from "../../components/ui/AddDashedButton";
import { useWebsiteHistory } from "../../components/store/websiteHistory";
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
  layout: 4,
  header: "About Us",
  subHeader: "Haven offers a delightful vegetarian dining experience, blending global flavours in an elegant and comfortable setting We began our journey in 2007 with corporate catering and opened our first restaurant in Velachery in 2009.",
  image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/16848d539b724b2bb71100f0523eeb04.jpg",
  images: [
    {
      id: 1,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/1ecbcfd289df4c07bfc395cb88e8fda6.jpg",
    },
    {
      id: 2,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f9443dccd5d42869a87ae1e2e1622b0.jpg",
    },
    {
      id: 3,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/50c236a2d4ae4a5792bd82ae62ada2f8.jpg",
    },
  ],
  buttons: [] as CustomButton[],
};

export default function AboutUs({
  openModalButton,
  movePosition,
  deleteComponent,
  pageSlug,
}: SectionProps) {
  
  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, updateSection, current } = usePageContent();

  const Homepage = current?.find((section: any) => section.sectionName.toLowerCase() === pageSlug.toLowerCase());
  const AboutData = Homepage?.data?.about;
  
  const [layout, setLayout] = useState<number>(4);
  const [header, setHeader] = useState("About Us");
  const [subHeader, setSubHeader] = useState("Haven offers a delightful vegetarian dining experience, blending global flavours in an elegant and comfortable setting We began our journey in 2007 with corporate catering and opened our first restaurant in Velachery in 2009.");
  const [image, setImage] = useState<string>(
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/16848d539b724b2bb71100f0523eeb04.jpg"
  );
  const [images, setImages] = useState([
    {
      id: 1,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/1ecbcfd289df4c07bfc395cb88e8fda6.jpg",
    },
    {
      id: 2,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f9443dccd5d42869a87ae1e2e1622b0.jpg",
    },
    {
      id: 3,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/50c236a2d4ae4a5792bd82ae62ada2f8.jpg",
    },
  ]);
  
  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 4) + 1);
  }

  const [editingImageId, setEditingImageId] = useState<number | null>(null);
  function imageClicked(id: number) {
    setIsImageModalOpen(true);
    setEditingImageId(id);
  }

  const [editingField, setEditingField] = useState<
    "header" | "subHeader" | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [showEditWithAI, setShowEditWithAI] = useState(false);
  const [loading, setLoading] = useState(false);

  const [isButtonModification, setIsButtonModification] = useState(false);
  const [buttons, setButtons] = useState<CustomButton[]>([]);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);

  function handleAddButton() {
    const id = Date.now();
    setEditingButtonId(id);
    setIsButtonModification(true);
    const newButton: CustomButton = {
      id,
      text: "New Button",
      bgColor: "#3B82F6",
      textColor: "#000000",
      url: "#",
      buttonStyle: "filled",
    };
    setButtons((prevButtons) => [...prevButtons, newButton]);
  };

  function handleDeleteButton(id: number | null) {
    if (id === null) return;
    setButtons((prevButtons) => prevButtons.filter((btn) => btn.id !== id));
    setIsButtonModification(false);
    setEditingButtonId(null);
  }

  function handleEditClick(field: "header" | "subHeader") {
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (editingField === "header") {
      setHeader(newValue);
    } else if (editingField === "subHeader") {
      setSubHeader(newValue);
    }
    setIsModalOpen(false);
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
      setSubHeader(newdata.data.additional_info.what_we_stand_for);
    }
    setLoading(false);
  };

  const isUpdatingRef = useRef(false);

  // ✅ Sync from DB → Local state
  useEffect(() => {
    if (!homepageDataFetched || !AboutData) return;

    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const data = AboutData || fallbackData;

    setLayout(data.layout);
    setHeader(data.header);
    setSubHeader(data.subHeader);
    setImage(data.image);
    setImages(data.images ?? []);
    setButtons(data.buttons ?? []);
  }, [AboutData, homepageDataFetched]);

  // ✅ Sync from Local → DB
  useEffect(() => {
    if (!homepageDataFetched) return;

    const newData = {
      layout,
      header,
      subHeader,
      image,
      images,
      buttons,
    };

    if (!isEqual(AboutData, newData)) {
      isUpdatingRef.current = true;
      updateSection(pageSlug, "about", newData);
    }
  }, [layout, header, subHeader, image, images, buttons, homepageDataFetched]);

  return (
    <div className="relative px-5 pt-15" style={{ color: theme["--text"] }}>
      
      <div className="relative container mx-auto pb-5">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage About Us</p>
          <div className="flex rounded z-30">
            {[
              {
                icon: <RotateCw size={15} />,
                tooltip: "Regenerate new design",
                onClick: regenerate,
              },
              {
                icon: <Plus size={15} />,
                tooltip: "Add a new Section / Page",
                onClick: () => openModalButton("aboutus"),
              },
              {
                icon: <WandSparkles size={15} />,
                tooltip: "Edit content with Ai",
                onClick: () => setShowEditWithAI(true),
              },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("aboutus", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("aboutus", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("aboutus"),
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

      {/* <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full">
        <div className="flex items-center justify-center w-full">
          <div className="bg-fuviiblue text-white rounded-md flex items-center">
            <button
              className="flex items-center hover:bg-blue-700 hover:rounded-l-md px-2 md:px-4 py-2 gap-1 text-sm md:text-base"
              onClick={() => openModalButton("aboutus")}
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
      </div> */}

      {layout === 1 && (
        <div className="container mx-auto pt-15 flex flex-col lg:flex-row items-center gap-5 lg:gap-10">
          <div className="flex-1 h-full">
            <div className="flex flex-col items-center lg:items-start justify-center">
              <div className="relative group">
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

              <div className="relative group">
                <p
                  className={`${availableFonts[secondary].className} text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start`}
                  onClick={() => handleEditClick("subHeader")}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
                <SquarePen
                  size={24}
                  className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                  onClick={() => handleEditClick("subHeader")}
                />
              </div>
              <div className={`${availableFonts[secondary].className} flex flex-wrap items-center justify-center gap-4 mt-3`}>
                {buttons.map((button) => (
                  <div key={button.id} className="relative">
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
            </div>
          </div>
          <div className="w-full flex-1 relative overflow-hidden">
            <div className="relative group w-full min-h-[300px] lg:min-h-[400px] rounded-xl">
              <Image
                fill
                src={image}
                alt="About Us"
                className="object-cover w-full h-full rounded-xl"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-xl">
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
          </div>
        </div>
      )}

      {layout === 2 && (
        <div className="pt-15">
          <div className="relative container mx-auto w-full min-h-[400px] flex items-center justify-center py-10">
            <Image
              fill
              src={image}
              alt="About Us"
              className="object-cover w-full h-full brightness-70 cursor-pointer rounded-2xl"
            />
            <div className="relative z-10 flex flex-col items-center text-center px-6 text-white">
              <div className="relative group">
                <p
                  className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center"
                  onClick={() => handleEditClick("header")}
                  dangerouslySetInnerHTML={{ __html: header }}
                />
                <SquarePen
                  size={24}
                  className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                  onClick={() => handleEditClick("header")}
                />
              </div>

              <div className="relative group">
                <p
                  className={`${availableFonts[secondary].className} text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-xl`}
                  onClick={() => handleEditClick("subHeader")}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
                <SquarePen
                  size={24}
                  className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                  onClick={() => handleEditClick("subHeader")}
                />
              </div>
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
            </div>
            <div
              className="absolute inset-0 bg-black/40 rounded-2xl group"
              onClick={() => document.getElementById("philosophyImg")?.click()}
            >
              <div className="absolute rigth-1/2 left-1/2 top-5 flex items-center justify-center">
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
      )}

      {layout === 3 && (
        <div className="pt-15">
          <div className="relative container mx-auto w-full flex items-center justify-center py-10">
            <div className="relative z-10 flex flex-col items-center text-center ">
              <div className="relative group">
                <p
                  className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center"
                  onClick={() => handleEditClick("header")}
                  dangerouslySetInnerHTML={{ __html: header }}
                />
                <SquarePen
                  size={24}
                  className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                  onClick={() => handleEditClick("header")}
                />
              </div>

              <div className="relative group">
                <p
                  className={`${availableFonts[secondary].className} text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-xl`}
                  onClick={() => handleEditClick("subHeader")}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
                <SquarePen
                  size={24}
                  className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                  onClick={() => handleEditClick("subHeader")}
                />
              </div>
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
            </div>
            <div
              className="absolute inset-0 rounded-2xl"
              style={{ backgroundColor: theme["--card"] }}
            />
          </div>
        </div>
      )}

      {layout === 4 && (
        <div className="container mx-auto pt-15 grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-10">
          <div className="w-full lg:col-span-2 h-full flex flex-col items-center justify-center">
            <div className="flex flex-col items-center lg:items-start justify-center">
              <div className="relative group">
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

              <div className="relative group">
                <p
                  className={`${availableFonts[secondary].className} text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start`}
                  onClick={() => handleEditClick("subHeader")}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
                <SquarePen
                  size={24}
                  className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                  onClick={() => handleEditClick("subHeader")}
                />
              </div>
              <div className={`${availableFonts[secondary].className} flex flex-wrap items-center justify-center gap-4 mt-3`}>
                {buttons.map((button) => (
                  <div key={button.id} className="relative">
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
            </div>
          </div>
          <div className="w-full lg:col-span-3 relative overflow-hidden">
            <div className="grid grid-cols-2 gap-x-1 sm:gap-x-2 w-full sm:w-auto lg:-mr-[12%]">
              <div className="flex items-end justify-end">
                <div className="flex flex-col items-end justify-end gap-1 sm:gap-2 w-full sm:w-[68%]">
                  {images.slice(0, 2).map((img) => (
                    <div
                      key={img.id}
                      className="relative aspect-square w-full transform transition-transform duration-500"
                    >
                      <Image
                        alt=""
                        src={img.src}
                        width={300}
                        height={300}
                        className="absolute inset-0 w-full h-full object-cover rounded-xl"
                      />
                      <div className="z-10 absolute inset-0 flex items-center justify-center">
                        <div
                          className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                          onClick={() => imageClicked(img.id)}
                        >
                          <Upload size={28} className="text-white" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative row-span-2 sm:w-[68%] h-full transform transition-transform duration-500">
                {images[2] && (
                  <>
                    <Image
                      alt=""
                      src={images[2].src}
                      width={300}
                      height={600}
                      className="absolute inset-0 w-full h-full object-cover rounded-xl"
                    />
                    <div className="z-10 absolute inset-0 flex items-center justify-center">
                      <div
                        className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                        onClick={() => imageClicked(images[2].id)}
                      >
                        <Upload size={28} className="text-white" />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        value={
          editingField === "header"
            ? header
            : editingField === "subHeader"
            ? subHeader
            : ""
        }
      />

      <ImageBoard
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onSelectImage={(img) => {
          if (editingImageId) {
            setImages((prevImages) =>
              prevImages.map((image) =>
                image.id === editingImageId ? { ...image, src: img } : image
              )
            );
            setEditingImageId(null);
          } else {
            setImage(img);
          }
          setIsImageModalOpen(false);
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
