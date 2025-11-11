"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  RotateCw,
  SquarePen,
  Upload,
  ArrowUp,
  ArrowDown,
  Trash,
  WandSparkles,
  FilePlus2,
  Plus,
} from "lucide-react";
import EditModal from "../../ui/EditModal";
import { useTheme } from "../../store/ThemeContext";
import { SectionProps } from "../Homepage";
import ImageBoard from "../../ui/ImageBoard";
import { usePageContent } from "../../store/PageContent";
import { useFont, availableFonts } from "../../store/FontContext";
import EditButtonModal from "../../ui/EditButtonModal";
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

const fallbackCommitmentData = {
  layout: 4,
  header: "Our Story",
  subHeader: "Our love for quality food led us to expand to Besant Nagar in 2016, and now, in 2024, we are excited to welcome you to our newest location in Anna Nagar. Thank you to our valued guests for being part of our journey. We deeply appreciate your continued patronage.",
  image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/effe68a16a1b4daf85c39b5f592e9ab4.jpg",
  images: [
    {
        id: 1,
        src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c403455083d1429e8e3203cb7382dba9.jpg",
    },
    {
        id: 2,
        src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/ef893c1c9b4d4f4980ae93d3d99212c9.jpg",
    },
    {
        id: 3,
        src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/1298593a19c14f72a6eaa64b95947459.jpg",
    },
  ],
  buttons: [] as CustomButton[],
};

export default function Commitment({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, updateSection, current } = usePageContent();

  const Homepage = current?.find((section: any) => section.sectionName === "homepage");
  const Commitment = Homepage?.data?.commitment;

  const [layout, setLayout] = useState<number>(4);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 4) + 1);
  }

  const [header, setHeader] = useState("Our Story");
  const [subHeader, setSubHeader] = useState("Our love for quality food led us to expand to Besant Nagar in 2016, and now, in 2024, we are excited to welcome you to our newest location in Anna Nagar. Thank you to our valued guests for being part of our journey. We deeply appreciate your continued patronage.");
  const [image, setImage] = useState<string>(
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/effe68a16a1b4daf85c39b5f592e9ab4.jpg"
  );
  const [images, setImages] = useState([
    {
      id: 1,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c403455083d1429e8e3203cb7382dba9.jpg",
    },
    {
      id: 2,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/ef893c1c9b4d4f4980ae93d3d99212c9.jpg",
    },
    {
      id: 3,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/1298593a19c14f72a6eaa64b95947459.jpg",
    },
  ]);
  const [editingImageId, setEditingImageId] = useState<number | null>(null);
  function imageClicked(id: number) {
    setIsImageModalOpen(true);
    setEditingImageId(id);
  }

  const [editingField, setEditingField] = useState<
    "header" | "subHeader" | "email" | "address" | "number" | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  const [isButtonModification, setIsButtonModification] = useState(false);
  const [buttons, setButtons] = useState<CustomButton[]>([]);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);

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

  // useEffect(() => {
  //   if (!homepageDataFetched || !Commitment) return;
  
  //   const data = Commitment || fallbackCommitmentData;
  
  //   setLayout(data.layout);
  //   setHeader(data.header);
  //   setSubHeader(data.subHeader);
  //   setImage(data.image);
  //   setImages(data.images ?? []);
  //   setButtons(data.buttons ?? []);
  // }, [Commitment]);

  // useEffect(() => {
  //   if (!homepageDataFetched) return;
  //   updateSection("homepage", "commitment", {
  //     layout,
  //     header,
  //     subHeader,
  //     image,
  //     images,
  //     buttons,
  //   });
  // }, [layout, header, subHeader, image, images, buttons]);

  const isUpdatingRef = useRef(false);

  // ✅ Sync from DB → local state
  useEffect(() => {
    if (!homepageDataFetched || !Commitment) return;

    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const data = Commitment || fallbackCommitmentData;

    setLayout(data.layout);
    setHeader(data.header);
    setSubHeader(data.subHeader);
    setImage(data.image);
    setImages(data.images ?? []);
    setButtons(data.buttons ?? []);
  }, [Commitment, homepageDataFetched]);

  // ✅ Sync from local → DB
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

    if (!isEqual(Commitment, newData)) {
      isUpdatingRef.current = true;
      updateSection("homepage", "commitment", newData);
    }
  }, [layout, header, subHeader, image, images, buttons, homepageDataFetched]);

  return (
    <div className="relative text-[var(--text)] px-5 pt-15">
      
      <div className="relative container mx-auto pb-5">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage Vision/Mission</p>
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
                onClick: () => openModalButton("commitment"),
              },
              {
                icon: <WandSparkles size={15} />,
                tooltip: "Edit content with Ai",
              },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("commitment", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("commitment", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("commitment"),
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

      <div className="pt-15">
        
        {layout === 1 && (
          <div
            style={{
              backgroundColor: theme["--card"],
              color: theme["--card-text"],
            }}
            className="relative container mx-auto w-full flex items-center justify-center py-15 rounded-2xl"
          >
            <div className="relative z-10 flex flex-col items-center text-center px-6 ">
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

              <div className={`${availableFonts[secondary].className} relative group`}>
                <p
                  className="text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-xl"
                  onClick={() => handleEditClick("subHeader")}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
                <SquarePen
                  size={24}
                  className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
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
            <div className="absolute inset-0 bg-[var(--card)] rounded-2xl" />
          </div>
        )}

        {layout === 2 && (
          <div className="relative container mx-auto w-full min-h-[400px] flex items-center justify-center py-10">
            <Image
              fill
              src={image}
              alt="About Us"
              loading="lazy"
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

              <div className={`${availableFonts[secondary].className} relative group`}>
                <p
                  className="text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-xl"
                  onClick={() => handleEditClick("subHeader")}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
                <SquarePen
                  size={24}
                  className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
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
            <div
              className="absolute inset-0 bg-black/40 rounded-2xl group"
              onClick={() => document.getElementById("commitmentImg")?.click()}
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
        )}

        {layout === 3 && (
          <div className="container mx-auto flex flex-col lg:flex-row items-center gap-5 lg:gap-10 px-3">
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

                <div className={`${availableFonts[secondary].className} relative group`}>
                  <p
                    className="text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start"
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
                  loading="lazy"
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

        {layout === 4 && (
          <div className="container mx-auto pt-15 grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-0">
            <div className="w-full lg:col-span-3 relative overflow-hidden lg:-ml-[12%]">
              <div className="grid grid-cols-2 gap-x-1 sm:gap-x-2 w-full sm:w-auto">
                <div className="flex items-end justify-end">
                  <div className="flex flex-col gap-1 sm:gap-2 w-full sm:w-[75%]">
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
                          loading="lazy"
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
                <div className="relative row-span-2 w-full sm:w-[75%] h-full transform transition-transform duration-500">
                  {images[2] && (
                    <>
                      <Image
                        alt=""
                        src={images[2].src}
                        width={300}
                        height={600}
                        loading="lazy"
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
            <div className="w-full lg:col-span-2 lg:-ml-[12%] h-full flex flex-col items-center justify-center">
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
          </div>
        )}

      </div>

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

    </div>
  );
}
