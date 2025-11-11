"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import EditModal from "../../ui/EditModal";
import {
  FilePlus2,
  Plus,
  RotateCw,
  SquarePen,
  Upload,
  WandSparkles,
} from "lucide-react";
import ImageBoard from "../../ui/ImageBoard";
import CustomButton from "../../ui/CustomButton";
import EditButtonModal from "../../ui/EditButtonModal";
import { usePageContent } from "../../store/PageContent";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
  buttonStyle: "filled" | "bordered";
};

import { homepageMetadata } from "../../metadata/homepage";
import { useFont, availableFonts } from "../../store/FontContext";
import { useTheme } from "../../store/ThemeContext";
import AddDashedButton from "../../ui/AddDashedButton";
import { isEqual } from "lodash";

const fallbackHeroData = {
  layout: 7,
  header: "Welcome to your restaurant!",
  subHeader:
    "Step into a world of natural bliss and culinary delight at Haven Sampoorna, where each dish tells a story of fusion flavors. Experience the harmony of nature-inspired cuisine.",
  image:
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3a1a43c8a96d4d118e4fd9b37d595f33.jpg",
  images: [
    {
      id: 1,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6369fce945434448a23f013a979dc6a9.jpg",
    },
    {
      id: 2,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/528e508d467d49b5bfc8c63fa8e4a3be.jpg",
    },
    {
      id: 3,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/4b77ad6dde634993a4f41f2deb5414eb.jpg",
    },
  ],
  buttons: [],
};

export default function Hero({
  openModalButton,
}: {
  openModalButton: () => void;
}) {
  const { theme } = useTheme();
  const { primary, secondary } = useFont();
  const { homepageDataFetched, updateSection, current } = usePageContent();
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  
  const isUpdatingRef = useRef(false);
  const Homepage = current?.find( (section: any) => section.sectionName === "homepage" );
  const HeroData = Homepage?.data?.hero;

  // Metadata is editable here, hero section will decide metadata for the homepage
  const [metadata, setMetadata] = useState(homepageMetadata);

  const [layout, setLayout] = useState<number>(7);
  const [header, setHeader] = useState("Welcome to your restaurant!");
  const [subHeader, setSubHeader] = useState(
    "Step into a world of natural bliss and culinary delight at Haven Sampoorna, where each dish tells a story of fusion flavors. Experience the harmony of nature-inspired cuisine."
  );
  const [image, setImage] = useState<string>(
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3a1a43c8a96d4d118e4fd9b37d595f33.jpg"
  );
  const [images, setImages] = useState([
    {
      id: 1,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6369fce945434448a23f013a979dc6a9.jpg",
    },
    {
      id: 2,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/528e508d467d49b5bfc8c63fa8e4a3be.jpg",
    },
    {
      id: 3,
      src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/4b77ad6dde634993a4f41f2deb5414eb.jpg",
    },
  ]);
  const [buttons, setButtons] = useState<CustomButton[]>([]);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 11) + 1);
  }
  const [editingImageId, setEditingImageId] = useState<number | null>(null);

  const [editingField, setEditingField] = useState<
    "header" | "subHeader" | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isButtonModification, setIsButtonModification] = useState(false);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);
  // const [dataFetched, setDataFetched] = useState(false);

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
  }

  function imageClicked(id: number) {
    setIsImageModalOpen(true);
    setEditingImageId(id);
  }

  // useEffect(() => {
  //   if (!homepageDataFetched) return;
  //   updateSection("homepage", "hero", {
  //     layout,
  //     header,
  //     subHeader,
  //     image,
  //     images,
  //     buttons,
  //   });
  // }, [layout, header, subHeader, image, images, buttons]);

  // useEffect(() => {
  //   if (homepageDataFetched && HeroData) {
  //     setLayout(HeroData?.layout || fallbackHeroData.layout);
  //     setHeader(HeroData?.header || fallbackHeroData.header);
  //     setSubHeader(HeroData?.subHeader || fallbackHeroData.subHeader);
  //     setImage(HeroData?.image || fallbackHeroData.image);
  //     setImages(HeroData?.images || fallbackHeroData.images);
  //     setButtons(HeroData?.buttons || fallbackHeroData.buttons);
  //   }
  // }, [HeroData]);

  useEffect(() => {
    if (!homepageDataFetched || !HeroData) return;

    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const newData = {
      layout: HeroData?.layout || fallbackHeroData.layout,
      header: HeroData?.header || fallbackHeroData.header,
      subHeader: HeroData?.subHeader || fallbackHeroData.subHeader,
      image: HeroData?.image || fallbackHeroData.image,
      images: HeroData?.images || fallbackHeroData.images,
      buttons: HeroData?.buttons || fallbackHeroData.buttons,
    };

    const oldData = { layout, header, subHeader, image, images, buttons };

    if (!isEqual(newData, oldData)) {
      setLayout(newData.layout);
      setHeader(newData.header);
      setSubHeader(newData.subHeader);
      setImage(newData.image);
      setImages(newData.images);
      setButtons(newData.buttons);
    }
  }, [HeroData, homepageDataFetched]);

  useEffect(() => {
    if (!homepageDataFetched) return;

    const oldData = HeroData ?? fallbackHeroData;
    const newData = { layout, header, subHeader, image, images, buttons };

    if (!isEqual(oldData, newData)) {
      isUpdatingRef.current = true;
      updateSection("homepage", "hero", newData);
    }
  }, [layout, header, subHeader, image, images, buttons, homepageDataFetched]);


  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (homepageDataFetched) {
      const timer = setTimeout(() => setReady(true), 50);
      return () => clearTimeout(timer);
    }
  }, [homepageDataFetched]);

  if (!homepageDataFetched || !ready) {
    return null;
  }

  return (
    <div className="">

      <div className="relative container mx-auto">
        <div className="absolute top-24 sm:top-32 right-3 flex flex-col bg-fuviiblue rounded z-30">
          <p className="text-white font-medium px-2 pt-1 text-sm">
            Manage Banner
          </p>
          <div className="flex">
            {[
              {
                icon: <RotateCw size={15} />,
                tooltip: "Regenerate new design",
                onClick: regenerate,
              },
              {
                icon: <Plus size={15} />,
                tooltip: "Add a new Section / Page",
                onClick: () => openModalButton(),
              },
              {
                icon: <WandSparkles size={15} />,
                tooltip: "Edit content with Ai",
                onClick: () => console.log("This button is for Ai"),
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

      {layout === 1 && (
        <div className="relative w-full h-[calc(100vh+50px)]">
          <Image
            fill
            src={image}
            alt="Testimonial Image"
            loading="eager"
            className="w-full h-full object-cover"
          />

          <div className="absolute top-40 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center gap-3 w-full text-white">
            <div className="relative group px-8">
              <h1
                className="text-3xl sm:text-4xl xl:text-5xl font-bold border border-transparent hover:border-dashed hover:border-white p-1 text-center"
                onClick={() => handleEditClick("header")}
                dangerouslySetInnerHTML={{ __html: header }}
              />
              <SquarePen
                size={24}
                className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("header")}
              />
            </div>
            <div className="relative group px-8 max-w-4xl">
              <h2
                className={`${availableFonts[secondary].className} text-md sm:text-xl font-semibold border border-transparent hover:border-dashed hover:border-white text-center`}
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
                <div
                  key={button.id}
                  className={`${availableFonts[secondary].className} relative`}
                >
                  <a
                    style={{
                      backgroundColor:
                        button.buttonStyle === "filled"
                          ? button.bgColor
                          : "transparent",
                      color: button.textColor,
                      border:
                        button.buttonStyle === "bordered"
                          ? `2px solid ${button.textColor}`
                          : "none",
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
              <AddDashedButton />
            </button>
          </div>
          <div className="absolute bottom-52 left-1/2 -translate-x-1/2 flex items-center justify-center">
            <div
              className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
              onClick={() => setIsImageModalOpen(true)}
            >
              <Upload size={28} className="text-white" />
            </div>
          </div>
        </div>
      )}

      {layout === 2 && (
        <div className="relative w-full h-[450px]">
          <Image
            fill
            src={image}
            alt="Testimonial Image"
            loading="eager"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

          <div className="absolute inset-x-0 bottom-4 container mx-auto px-5 text-white flex flex-col gap-3 pb-5">
            <div className="relative group">
              <p
                className={`${availableFonts[primary].className} text-orange-400 text-md border border-transparent hover:border-dashed hover:border-white p-1`}
                onClick={() => handleEditClick("header")}
                dangerouslySetInnerHTML={{ __html: header }}
              />
              <SquarePen
                size={22}
                className="absolute -top-6 left-0 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("header")}
              />
            </div>

            <div className="relative group">
              <p
                className={`${availableFonts[secondary].className} text-xl sm:text-2xl font-bold max-w-4xl border border-transparent hover:border-dashed hover:border-white p-1`}
                onClick={() => handleEditClick("subHeader")}
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
              <SquarePen
                size={22}
                className="absolute -top-6 left-0 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("subHeader")}
              />
            </div>

            <div className="flex flex-wrap items-start gap-4">
              {buttons.map((button) => (
                <div key={button.id} className="relative">
                  <a
                    style={{
                      backgroundColor:
                        button.buttonStyle === "filled"
                          ? button.bgColor
                          : "transparent",
                      color: button.textColor,
                      border:
                        button.buttonStyle === "bordered"
                          ? `2px solid ${button.textColor}`
                          : "none",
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
            <div>
              <button
                className={`${buttons.length > 0 && "mt-5"}`}
                onClick={() => handleAddButton()}
              >
                <AddDashedButton />
              </button>
            </div>
          </div>

          <div className="absolute right-1/2 left-1/2 top-30 sm:top-36 flex items-center justify-center">
            <div
              className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
              onClick={() => setIsImageModalOpen(true)}
            >
              <Upload size={28} className="text-white" />
            </div>
          </div>
        </div>
      )}

      {layout === 3 && (
        <div className="relative w-full h-[550px] flex items-center justify-center">
          <Image
            fill
            src={image}
            alt="Image"
            loading="eager"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

          <div className="absolute z-10 bg-black/50 backdrop-blur-md rounded-2xl p-6 text-center max-w-lg mx-auto">
            <div className="relative group">
              <h1
                className={`${availableFonts[primary].className} text-orange-400 text-lg font-semibold border border-transparent hover:border-dashed hover:border-gray-300`}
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
              <h2
                className={`${availableFonts[secondary].className} text-xl font-bold text-white mt-1 border border-transparent hover:border-dashed hover:border-gray-300`}
                onClick={() => handleEditClick("subHeader")}
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
              <SquarePen
                size={24}
                className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("subHeader")}
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
              {buttons.map((button) => (
                <div key={button.id} className="relative">
                  <a
                    style={{
                      backgroundColor:
                        button.buttonStyle === "filled"
                          ? button.bgColor
                          : "transparent",
                      color: button.textColor,
                      border:
                        button.buttonStyle === "bordered"
                          ? `2px solid ${button.textColor}`
                          : "none",
                    }}
                    className={`${availableFonts[secondary].className} px-4 py-2 rounded-md font-medium shadow hover:opacity-90 transition cursor-pointer`}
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
              <AddDashedButton />
            </button>
          </div>
          <div className="absolute right-1/2 left-1/2 bottom-5 sm:bottom-10 flex items-center justify-center">
            <div
              className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
              onClick={() => setIsImageModalOpen(true)}
            >
              <Upload size={28} className="text-white" />
            </div>
          </div>
        </div>
      )}

      {layout === 4 && (
        <div className="relative w-full h-[calc(100vh+50px)]">
          <Image
            fill
            src={image}
            alt="Testimonial Image"
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div
            style={{
              backgroundColor: theme["--card"],
              color: theme["--card-text"],
            }}
            className="absolute top-28 sm:top-36 lg:top-40 left-9 sm:left-15 lg:left-20 flex flex-col items-start justify-start gap-3 w-[300px] sm:w-[450px] lg:w-[600px] py-10 rounded-2xl px-5"
          >
            <div className="relative group">
              <h1
                className={`${availableFonts[primary].className} text-emerald-900 text-3xl sm:text-4xl xl:text-5xl font-bold border border-transparent hover:border-dashed hover:border-white p-1`}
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
              <h2
                className={`${availableFonts[secondary].className} text-md sm:text-lg font-semibold text-green-900 border border-transparent hover:border-dashed hover:border-white`}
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
                <div
                  key={button.id}
                  className={`${availableFonts[secondary].className} relative`}
                >
                  <a
                    style={{
                      backgroundColor:
                        button.buttonStyle === "filled"
                          ? button.bgColor
                          : "transparent",
                      color: button.textColor,
                      border:
                        button.buttonStyle === "bordered"
                          ? `2px solid ${button.textColor}`
                          : "none",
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
              <AddDashedButton />
            </button>
          </div>
          <div className="absolute right-1/2 left-1/2 bottom-20 flex items-center justify-center">
            <div
              className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
              onClick={() => setIsImageModalOpen(true)}
            >
              <Upload size={28} className="text-white" />
            </div>
          </div>
        </div>
      )}

      {layout === 5 && (
        <div className="relative w-full h-[calc(100vh+50px)]">
          <Image
            fill
            src={image}
            alt="Testimonial Image"
            loading="eager"
            className="w-full h-full object-cover"
          />

          <div className="absolute top-28 sm:top-36 lg:top-40 left-9 sm:left-15 lg:left-20 flex flex-col items-start justify-start gap-3 w-[300px] sm:w-[450px] lg:w-[600px] py-10 rounded-4xl px-5 backdrop-blur-xs text-white">
            <div className="relative group">
              <h1
                className={`${availableFonts[primary].className} text-3xl sm:text-4xl xl:text-5xl font-bold border border-transparent hover:border-dashed hover:border-black p-1`}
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
              <h2
                className={`${availableFonts[secondary].className} text-md sm:text-lg font-semibold border border-transparent hover:border-dashed hover:border-black`}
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
                <div
                  key={button.id}
                  className={`${availableFonts[secondary].className} relative`}
                >
                  <a
                    style={{
                      backgroundColor:
                        button.buttonStyle === "filled"
                          ? button.bgColor
                          : "transparent",
                      color: button.textColor,
                      border:
                        button.buttonStyle === "bordered"
                          ? `2px solid ${button.textColor}`
                          : "none",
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
              <AddDashedButton />
            </button>
          </div>
          <div className="absolute right-1/2 left-1/2 bottom-20 flex items-center justify-center">
            <div
              className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
              onClick={() => setIsImageModalOpen(true)}
            >
              <Upload size={28} className="text-white" />
            </div>
          </div>
        </div>
      )}

      {layout === 6 && (
        <div className="relative w-full h-[calc(100vh+50px)]">
          <div className="z-10 absolute inset-0 flex flex-col items-center justify-center text-white gap-3 w-full">
            <div className="relative group px-8">
              <div className="border-b pb-3">
                <h1
                  className={`${availableFonts[primary].className} text-3xl sm:text-4xl xl:text-5xl font-bold border border-transparent hover:border-dashed hover:border-white p-1 text-center`}
                  onClick={() => handleEditClick("header")}
                  dangerouslySetInnerHTML={{ __html: header }}
                />
              </div>
              <SquarePen
                size={24}
                className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("header")}
              />
            </div>
            <div className="relative group px-8">
              <h2
                className={`${availableFonts[secondary].className} text-md sm:text-lg font-medium border border-transparent hover:border-dashed hover:border-white text-center max-w-4xl`}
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
                <div
                  key={button.id}
                  className={`${availableFonts[secondary].className} relative`}
                >
                  <a
                    style={{
                      backgroundColor:
                        button.buttonStyle === "filled"
                          ? button.bgColor
                          : "transparent",
                      color: button.textColor,
                      border:
                        button.buttonStyle === "bordered"
                          ? `2px solid ${button.textColor}`
                          : "none",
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
              <AddDashedButton />
            </button>
          </div>
          {/* <div className="absolute inset-0" style={{ backgroundColor: theme["--button-bg"] }} ></div> */}
          <div className="absolute inset-0 bg-green-600"></div>
        </div>
      )}

      {layout === 7 && (
        <div className="relative w-full h-[calc(100vh+125px)]">
          <div
            style={{
              background:
                "linear-gradient(to bottom, #2A514E 0%, #FFF9EF 100%)",
            }}
            className="absolute inset-0 group"
          ></div>

          <div className="absolute inset-0 sm:pt-10 md:pt-15 flex flex-col items-center justify-center gap-5">
            <div className="z-10 flex flex-col items-center justify-center text-white gap-3 w-full">
              <div className="relative group px-8 w-full">
                <div className="pb-3 w-full">
                  <h1
                    className={`${availableFonts[primary].className} text-3xl sm:text-4xl xl:text-5xl font-bold border border-transparent hover:border-dashed hover:border-white p-1 text-center`}
                    onClick={() => handleEditClick("header")}
                    dangerouslySetInnerHTML={{ __html: header }}
                  />
                </div>
                <SquarePen
                  size={24}
                  className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                  onClick={() => handleEditClick("header")}
                />
              </div>
              <div className="relative group px-8">
                <h2
                  className={`${availableFonts[secondary].className} text-md sm:text-lg font-medium border border-transparent hover:border-dashed hover:border-white text-center max-w-4xl`}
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
                  <div
                    key={button.id}
                    className={`${availableFonts[secondary].className} relative`}
                  >
                    <a
                      style={{
                        backgroundColor:
                          button.buttonStyle === "filled"
                            ? button.bgColor
                            : "transparent",
                        color: button.textColor,
                        border:
                          button.buttonStyle === "bordered"
                            ? `2px solid ${button.textColor}`
                            : "none",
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
                <AddDashedButton />
              </button>
            </div>
            <div className="z-10 grid grid-cols-3 gap-2 sm:gap-3 md:gap-5 pt-5">
              {images.map((img, index) => {
                // Slightly tilt first and last image
                const rotation =
                  index === 0
                    ? "rotate-6"
                    : index === images.length - 1
                    ? "-rotate-6"
                    : "rotate-0";

                return (
                  <div
                    key={img.id}
                    className={`relative w-[110px] h-[150px] sm:w-[180px] sm:h-[250px] md:w-[220px] md:h-[300px] lg:w-[290px] lg:h-[350px] transform ${rotation} transition-transform duration-500`}
                  >
                    <Image
                      alt=""
                      src={img.src}
                      width={300}
                      height={500}
                      loading="eager"
                      className="absolute inset-0 w-full h-full object-cover rounded-lg sm:rounded-xl lg:rounded-2xl shadow-xl"
                    />
                    <div className="z-10 absolute right-1/2 left-1/2 top-9 flex items-center justify-center scale-75 md:scale-100">
                      <div
                        className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                        onClick={() => imageClicked(img.id)}
                      >
                        <Upload size={28} className="text-white" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {layout === 8 && (
        <div className="relative w-full h-[calc(100vh+50px)]">
          <div
            style={{ backgroundColor: theme["--card"] }}
            className="absolute inset-0 bg-black/40 group"
          ></div>

          <div className="z-10 absolute inset-0 flex flex-col md:flex-row items-center justify-center px-5 sm:px-7 md:px-10 gap-5">
            <div className="flex flex-col items-start justify-start text-white gap-3 md:w-1/2">
              <div className="relative group">
                <h1
                  className="text-3xl sm:text-4xl xl:text-5xl font-bold border border-transparent hover:border-dashed hover:border-white p-1"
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
                <h2
                  className={`${availableFonts[secondary].className} text-md sm:text-lg font-medium border border-transparent hover:border-dashed hover:border-white`}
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
                  <div
                    key={button.id}
                    className={`${availableFonts[secondary].className} relative`}
                  >
                    <a
                      style={{
                        backgroundColor:
                          button.buttonStyle === "filled"
                            ? button.bgColor
                            : "transparent",
                        color: button.textColor,
                        border:
                          button.buttonStyle === "bordered"
                            ? `2px solid ${button.textColor}`
                            : "none",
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
                <AddDashedButton />
              </button>
            </div>
            <div className="relative w-full h-[300px] md:w-1/2 md:h-7/10">
              <Image
                src={image}
                alt="Testimonial Image"
                width={500}
                height={500}
                loading="eager"
                className="absolute object-cover w-full h-full"
              />
              <div className="z-10 absolute inset-0 flex items-center justify-center">
                <div
                  className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                  onClick={() => setIsImageModalOpen(true)}
                >
                  <Upload size={28} className="text-white" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
      )}

      {layout === 9 && (
        <div className="relative w-full h-[calc(100vh+50px)]">
          <div
            style={{ backgroundColor: theme["--card"] }}
            className="absolute inset-0 bg-black/40 group"
          ></div>

          <div className="z-10 absolute inset-0 flex flex-col md:flex-row items-center justify-center px-5 sm:px-7 md:px-10 gap-5">
            <div
              style={{
                backgroundColor: theme["--button-bg"],
                color: theme["button-text"],
              }}
              className="flex flex-col items-center justify-center text-white gap-3 md:w-1/2 py-15 px-10 rounded-2xl text-center"
            >
              <div className="relative group">
                <h1
                  className={`${availableFonts[primary].className} text-3xl sm:text-4xl xl:text-5xl font-bold border border-transparent hover:border-dashed hover:border-white p-1`}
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
                <h2
                  className={`${availableFonts[secondary].className} text-md sm:text-lg font-medium border border-transparent hover:border-dashed hover:border-white`}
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
                  <div
                    key={button.id}
                    className={`${availableFonts[secondary].className} relative`}
                  >
                    <a
                      style={{
                        backgroundColor:
                          button.buttonStyle === "filled"
                            ? button.bgColor
                            : "transparent",
                        color: button.textColor,
                        border:
                          button.buttonStyle === "bordered"
                            ? `2px solid ${button.textColor}`
                            : "none",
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
                <AddDashedButton />
              </button>
            </div>
          </div>
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
      )}

      {layout === 10 && (
        <div className="relative w-full h-[calc(100vh+50px)]">
          <div
            style={{ backgroundColor: theme["--card"] }}
            className="absolute inset-0 bg-black/40 group"
          ></div>

          <div className="z-10 absolute inset-0 flex flex-col md:flex-row items-center justify-center px-5 sm:px-7 md:px-10 gap-5">
            <div className="relative w-full h-[300px] md:w-1/2 md:h-7/10">
              <Image
                src={image}
                alt="Testimonial Image"
                width={500}
                height={500}
                loading="eager"
                className="absolute object-cover w-full h-full"
              />
              <div className="z-10 absolute inset-0 flex items-center justify-center">
                <div
                  className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                  onClick={() => setIsImageModalOpen(true)}
                >
                  <Upload size={28} className="text-white" />
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start justify-start text-white gap-3 md:w-1/2">
              <div className="relative group">
                <h1
                  className={`${availableFonts[primary].className} text-3xl sm:text-4xl xl:text-5xl font-bold border border-transparent hover:border-dashed hover:border-white p-1`}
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
                <h2
                  className={`${availableFonts[secondary].className} text-md sm:text-lg font-medium border border-transparent hover:border-dashed hover:border-white`}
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
                  <div
                    key={button.id}
                    className={`${availableFonts[secondary].className} relative`}
                  >
                    <a
                      style={{
                        backgroundColor:
                          button.buttonStyle === "filled"
                            ? button.bgColor
                            : "transparent",
                        color: button.textColor,
                        border:
                          button.buttonStyle === "bordered"
                            ? `2px solid ${button.textColor}`
                            : "none",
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
                <AddDashedButton />
              </button>
            </div>
          </div>
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
      )}

      {layout === 11 && (
        <div className="relative w-full h-[calc(100vh+50px)]">
          <div
            style={{ backgroundColor: theme["--card"] }}
            className="absolute inset-0 bg-black/40 group"
          ></div>

          <div className="z-10 absolute inset-0 flex flex-col md:flex-row items-center justify-center px-5 sm:px-7 md:px-10 md:gap-10">
            <div className="flex flex-col items-center justify-center text-center md:text-start md:items-start md:justify-start text-white gap-3 md:w-1/2">
              <div className="relative group">
                <h1
                  className="text-3xl sm:text-4xl xl:text-5xl font-bold border border-transparent hover:border-dashed hover:border-white p-1"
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
                <h2
                  className={`${availableFonts[secondary].className} text-md sm:text-lg font-medium border border-transparent hover:border-dashed hover:border-white`}
                  onClick={() => handleEditClick("subHeader")}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
                <SquarePen
                  size={24}
                  className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                  onClick={() => handleEditClick("subHeader")}
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                {buttons.map((button) => (
                  <div
                    key={button.id}
                    className={`${availableFonts[secondary].className} relative`}
                  >
                    <a
                      style={{
                        backgroundColor:
                          button.buttonStyle === "filled"
                            ? button.bgColor
                            : "transparent",
                        color: button.textColor,
                        border:
                          button.buttonStyle === "bordered"
                            ? `2px solid ${button.textColor}`
                            : "none",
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
                <AddDashedButton />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-x-1 sm:gap-x-2 w-full sm:w-auto pt-5 sm:pt-0">
              <div className="flex flex-col items-end justify-end gap-1 sm:gap-2 w-full sm:w-auto">
                {images.slice(0, 2).map((img) => (
                  <div
                    key={img.id}
                    className="relative aspect-square w-[75%] sm:w-[150px] md:w-[200px] lg:w-[250px] transform transition-transform duration-500"
                  >
                    <Image
                      alt=""
                      src={img.src}
                      width={300}
                      height={300}
                      loading="eager"
                      className="absolute inset-0 w-full h-full object-cover rounded-xl shadow-xl"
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
              <div className="relative row-span-2 w-[75%] sm:w-[150px] md:w-[200px] lg:w-[250px] h-full transform transition-transform duration-500">
                {images[2] && (
                  <>
                    <Image
                      alt=""
                      src={images[2].src}
                      width={300}
                      height={600}
                      loading="eager"
                      className="absolute inset-0 w-full h-full object-cover rounded-xl shadow-xl"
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
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
      )}

      <EditModal
        isOpen={isModalOpen}
        value={editingField === "header" ? header : subHeader}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
      />

      <ImageBoard
        isOpen={isImageModalOpen}
        onClose={() => {
          setIsImageModalOpen(false);
          setEditingImageId(null);
        }}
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
