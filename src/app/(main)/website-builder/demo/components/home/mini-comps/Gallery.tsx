"use client";

import axios from "axios";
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
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import EditModal from "../../ui/EditModal";
import { useTheme } from "../../store/ThemeContext";
import { SectionProps } from "../Homepage";
import ImageBoard from "../../ui/ImageBoard";
import EditButtonModal from "../../ui/EditButtonModal";
import { usePageContent } from "../../store/PageContent";
import { useFont, availableFonts } from "../../store/FontContext";
import LargeImageModal from "../../ui/LargeImageModal";
import AddDashedButton from "../../ui/AddDashedButton";
import { useWebsiteHistory } from "../../store/websiteHistory";
import { isEqual } from "lodash";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
  buttonStyle: "filled" | "bordered";
};

const fallbackHomepageGalleryData = {
  layout: 3,
  header: "Our Gallery",
  subHeader: "Discover the visual feast at Haven Gallery with a curated selection of stunning images showcasing our Spanish oriented restaurant and delightful Continental and Fusion dishes.",
  photos: [
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6a85968f74444a26bcb747c707968828.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c99f825fddb544b0b97bcc6714b39e84.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/b3f8cb17b6774082bd72f777bf8ee9c5.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/2b783b649a054ae2b04b90934f5d16ad.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/64732e993d5a49558b20c93930fbb125.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/17938dbe09e34af0977307ec9f8bce2e.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/57031f6faef44a9891338cd175852808.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/bd24cc8ab9e7457a92b2069a27ff4e25.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/0a6a0037b7f64084b33b2f2571ab00bd.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/073d34c16d4341c287432ad859c2434e.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/65cdf9c1ec334a88a166bf2466b6bd5b.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/dd7b0fd01d5f4ba3b8dfcb3f3f3a01fb.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/59414d5d1b5b4b27be64fb5781e4b79a.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/8099a33e9e504ab99b29e47bc07ea556.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/b94d93d095be4a5b9acb076eac919378.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/04cda7c16b5b41839ab5d62dc6f8757b.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/9c07ffa3e81b475395d133c69d6dc114.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/322c0c1a46ea48dfabb8c6db0cae00cc.jpg",
  ],
  buttons: [],
};

export default function HomepageGallery({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, updateSection, current } = usePageContent();

  const Homepage = current?.find((section: any) => section.sectionName === "homepage");
  const Gallery = Homepage?.data?.gallery;

  const [photos, setPhotos] = useState<string[]>([
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6a85968f74444a26bcb747c707968828.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c99f825fddb544b0b97bcc6714b39e84.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/b3f8cb17b6774082bd72f777bf8ee9c5.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/2b783b649a054ae2b04b90934f5d16ad.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/64732e993d5a49558b20c93930fbb125.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/17938dbe09e34af0977307ec9f8bce2e.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/57031f6faef44a9891338cd175852808.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/bd24cc8ab9e7457a92b2069a27ff4e25.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/0a6a0037b7f64084b33b2f2571ab00bd.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/073d34c16d4341c287432ad859c2434e.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/65cdf9c1ec334a88a166bf2466b6bd5b.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/dd7b0fd01d5f4ba3b8dfcb3f3f3a01fb.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/59414d5d1b5b4b27be64fb5781e4b79a.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/8099a33e9e504ab99b29e47bc07ea556.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/b94d93d095be4a5b9acb076eac919378.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/04cda7c16b5b41839ab5d62dc6f8757b.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/9c07ffa3e81b475395d133c69d6dc114.jpg",
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/322c0c1a46ea48dfabb8c6db0cae00cc.jpg",
  ]);

  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImg, setSelectedImg] = useState<number | null>(null);
  const [dataFetched, setDataFetched] = useState(false);

  const [isLargeImageOpen, setIsLargeImageOpen] = useState(false);
  const [largeImageIndex, setLargeImageIndex] = useState(0);
  function openLargeImage(index: number) {
    setLargeImageIndex(index);
    setIsLargeImageOpen(true);
  }


  function imageClicked(comp: number) {
    setIsImageModalOpen(true);
    setSelectedImg(comp);
  }

  const [layout, setLayout] = useState<number>(3);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 3) + 1);
  }

  type EditingField = "header" | "subHeader" | null;

  const [header, setHeader] = useState("Our Gallery");
  const [subHeader, setSubHeader] = useState("Discover the visual feast at Haven Gallery with a curated selection of stunning images showcasing our Spanish oriented restaurant and delightful Continental and Fusion dishes.");
  const [editingField, setEditingField] = useState<EditingField | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  function handleEditClick(field: EditingField) {
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (!editingField) return;
    switch (editingField) {
      case "header":
        setHeader(newValue);
      case "subHeader":
        setSubHeader(newValue);
    }
    setIsModalOpen(false);
  }

  function handleDeletePhoto(index: number) {
    if (photos.length > 1) {
      const updatedPhotos = photos.filter((p, idx) => idx !== index);
      setPhotos(updatedPhotos);
    }
  }

  function handleAddImage() {
    setSelectedImg(null);
    setIsImageModalOpen(true);
  }

  // useEffect(() => {
  //   if (!homepageDataFetched || !Gallery) return;
  
  //   const data = { ...fallbackHomepageGalleryData, ...Gallery };
  
  //   setLayout(data.layout);
  //   setHeader(data.header);
  //   setSubHeader(data.subHeader);
  //   setPhotos(data.photos);
  //   setButtons(data.buttons ?? []);
  // }, [Gallery]);

  // useEffect(() => {
  //   if (!homepageDataFetched) return;
  //   updateSection("homepage", "gallery", {
  //     layout,
  //     header,
  //     subHeader,
  //     photos,
  //     buttons,
  //   });
  // }, [layout, header, subHeader, photos, buttons, dataFetched]);

  const isUpdatingRef = useRef(false);

  // ✅ Sync from DB → Local state
  useEffect(() => {
    if (!homepageDataFetched || !Gallery) return;

    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const data = { ...fallbackHomepageGalleryData, ...Gallery };

    setLayout(data.layout);
    setHeader(data.header);
    setSubHeader(data.subHeader);
    setPhotos(data.photos);
    setButtons(data.buttons ?? []);
  }, [Gallery, homepageDataFetched]);

  // ✅ Sync from Local → DB
  useEffect(() => {
    if (!homepageDataFetched) return;

    const newData = {
      layout,
      header,
      subHeader,
      photos,
      buttons,
    };

    if (!isEqual(Gallery, newData)) {
      isUpdatingRef.current = true;
      updateSection("homepage", "gallery", newData);
    }
  }, [layout, header, subHeader, photos, buttons, homepageDataFetched]);


  return (
    <div
      className="relative container mx-auto pt-15 px-5"
      style={{ color: theme["--text"] }}
    >
      
      <div className="relative container mx-auto pb-5">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage Gallery</p>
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
                onClick: () => openModalButton("homegallery"),
              },
              {
                icon: <WandSparkles size={15} />,
                tooltip: "Edit content with Ai",
                onClick: () => console.log("This button is for Ai"),
              },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("homegallery", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("homegallery", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("homegallery"),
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

      <div className="pt-10">
        
        <div className="flex flex-col items-center justify-center py-5">
          <div className="relative group">
            <p
              className="text-3xl sm:text-4xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start"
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
            <h1
              className={`${availableFonts[secondary].className} text-md sm:text-lg font-light border border-transparent hover:border-dashed group-hover:border-[var(--text)] max-w-4xl text-center`}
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

        {layout === 1 && (
          <>
            {photos.length > 0 && (
              <div className="max-w-5xl mx-auto flex flex-col gap-4">
                {/* Big Featured Image */}
                <div
                  className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-xl group"
                  onClick={() => openLargeImage(0)}
                >
                  <Image
                    fill
                    src={photos[0]}
                    alt="Featured Photo"
                    loading="eager"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />

                  {/* Upload Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div
                      className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        imageClicked(0)
                      }}
                    >
                      <Upload size={28} className="text-white" />
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent text-white p-4 text-lg">
                    Featured Photo
                  </div>
                </div>

                {/* Thumbnails Grid */}
                {photos.length > 1 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {photos.slice(1).map((p, idx) => (
                      <div
                        key={idx + 1}
                        className="relative w-full h-40 rounded-xl overflow-hidden shadow-md group"
                      >
                        <Image
                          fill
                          src={p}
                          alt={`Photo ${idx + 2}`}
                          loading="eager"
                          className="object-cover hover:scale-105 transition-transform duration-300"
                        />

                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300  gap-1 bg-black/40"
                        onClick={() => openLargeImage(idx+1)}>
                          <div
                            className="bg-orange-500 p-2 rounded-full cursor-pointer shadow-md"
                            onClick={(e) => {
                              e.stopPropagation();
                              imageClicked(idx + 1)
                            }}
                          >
                            <Upload size={22} className="text-white" />
                          </div>
                          <div
                            className="bg-orange-500 text-white p-2 rounded-full cursor-pointer shadow-md"
                            onClick={(e) => {
                              e.stopPropagation();
                              photos.length > 2 && handleDeletePhoto(idx + 1);
                            }}
                          >
                            <Trash size={22} className="text-white" />
                          </div>
                        </div>
                      </div>
                    ))}
                    <div
                      className="bg-[var(--card)] text-[var(--card-text)] rounded-lg flex items-center justify-center gap-1 cursor-pointer transition duration-300 w-full h-40"
                      onClick={() => handleAddImage()}
                    >
                      <Plus /> Add photo
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {layout === 2 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {photos.map((p, idx) => (
              <div
                key={idx}
                className="relative w-full h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-md group"
                onClick={() => openLargeImage(idx)}
              >
                <Image
                  fill
                  src={p}
                  alt={`Gallery Photo ${idx + 1}`}
                  loading="eager"
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 gap-1">
                  <div
                    className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                    onClick={(e) => {
                      e.stopPropagation();
                      imageClicked(idx);
                    }}
                  >
                    <Upload size={28} className="text-white" />
                  </div>
                  <div
                    className="bg-orange-500 text-white p-3 rounded-full cursor-pointer shadow-md"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeletePhoto(idx)
                    }}
                  >
                    <Trash size={28} className="text-white" />
                  </div>
                </div>
              </div>
            ))}
            <div
              className="bg-[var(--card)] text-[var(--card-text)] rounded-lg flex items-center justify-center gap-1 cursor-pointer transition duration-300 h-48 sm:h-56 md:h-64"
              onClick={() => handleAddImage()}
            >
              <Plus /> Add photo
            </div>
          </div>
        )}
        
        {layout === 3 && (
          <div className="max-w-6xl mx-auto px-2 sm:px-4 md:px-6">
            <div className="columns-2 sm:columns-3 md:columns-4 gap-3 sm:gap-4">
              {photos.map((p, idx) => (
                <div
                  key={idx}
                  className="relative mb-3 break-inside-avoid group rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                  onClick={() => openLargeImage(idx)}
                >
                  <Image
                    src={p}
                    alt={`Gallery ${idx + 1}`}
                    width={500}
                    height={500}
                    loading="eager"
                    className="w-full h-auto rounded-lg object-cover hover:scale-105 transition-transform duration-500"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 transition-opacity duration-300 rounded-xl">
                    <div
                      className="bg-orange-500 p-2 sm:p-3 rounded-full cursor-pointer shadow-md hover:scale-110 transition-transform"
                      onClick={(e) => {
                        e.stopPropagation();
                        imageClicked(idx)
                      }}
                    >
                      <Upload size={22} className="text-white" />
                    </div>
                    <div
                      className="bg-orange-500 p-2 sm:p-3 rounded-full cursor-pointer shadow-md hover:scale-110 transition-transform"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeletePhoto(idx)
                      }}
                    >
                      <Trash size={22} className="text-white" />
                    </div>
                  </div>
                </div>
              ))}

              {/* Add Photo Tile */}
              <div
                className="mb-3 break-inside-avoid bg-[var(--card)] text-[var(--card-text)] rounded-xl flex items-center justify-center gap-2 sm:gap-3 cursor-pointer hover:opacity-90 hover:shadow-lg transition-all duration-300 h-[180px] sm:h-[220px] md:h-[250px]"
                onClick={handleAddImage}
              >
                <Plus size={22} />
                <span className="text-sm sm:text-base font-medium">Add photo</span>
              </div>
            </div>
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

      </div>

      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        value={editingField === "header" ? header : editingField === "subHeader" ? subHeader : ""}
      />

      <ImageBoard
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onSelectImage={(photoUrl) => {
          if (selectedImg !== null) {
            setPhotos((prev) =>
              prev.map((photo, i) => (i === selectedImg ? photoUrl : photo))
            );
          } else {
            setPhotos([...photos, photoUrl]);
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
      
      <LargeImageModal
        isOpen={isLargeImageOpen}
        images={photos}
        currentIndex={largeImageIndex}
        onClose={() => setIsLargeImageOpen(false)}
        setCurrentIndex={setLargeImageIndex}
      />

    </div>
  );
}
