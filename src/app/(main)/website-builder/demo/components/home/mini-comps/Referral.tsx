"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  RotateCw,
  SquarePen,
  Save,
  Upload,
  Plus,
  ArrowUp,
  ArrowDown,
  Trash,
  FilePlus2,
  WandSparkles,
  Clipboard,
  Share2,
  Copy,
} from "lucide-react";
import EditModal from "../../ui/EditModal";
import { useTheme } from "../../store/ThemeContext";
import { SectionProps } from "../Homepage";
import ImageBoard from "../../ui/ImageBoard";
import CustomButton from "../../ui/CustomButton";
import EditButtonModal from "../../ui/EditButtonModal";
import { usePageContent } from "../../store/PageContent";
import EditWithAIModal from "../../ui/EditWithAIModal";
import { useFont, availableFonts } from "../../store/FontContext";
import { useUser } from "@/context/customer_auth_context";
import { getShareUrl } from "@/api";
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
  layout: 2,
  header: "Refer a friend and get rewarded",
  subHeader: "Share the joy with your friends and unlock exclusive rewards. Our referral program is designed to make it easy and rewarding to invite others, helping your friends discover our services while you enjoy special perks and benefits along the way.",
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
  referralLink: "https://yourapp.com/referral/dummy",
};

export default function Referral({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { userId, setPopupLogin } = useUser();
  const { homepageDataFetched, updateSection, current } = usePageContent();

  const Homepage = current?.find((section: any) => section.sectionName === "homepage");
  const Referral = Homepage?.data?.referral;
  
  const [layout, setLayout] = useState<number>(2);
  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 4) + 1);
  }

  const [header, setHeader] = useState("Refer a friend and get rewarded");
  const [subHeader, setSubHeader] = useState("Share the joy with your friends and unlock exclusive rewards. Our referral program is designed to make it easy and rewarding to invite others, helping your friends discover our services while you enjoy special perks and benefits along the way.");
  const [image, setImage] = useState<string>(
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/9d9a72169dd040c8abacdfb25c80cd9b.jpg"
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
  const [editingImageId, setEditingImageId] = useState<number | null>(null);
  function imageClicked(id: number) {
    setIsImageModalOpen(true);
    setEditingImageId(id);
  }

  const [editingField, setEditingField] = useState<
    "header" | "subHeader" | "referralLink" | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [showEditWithAI, setShowEditWithAI] = useState(false);
  const [loading, setLoading] = useState(false);

  const [isButtonModification, setIsButtonModification] = useState(false);
  const [buttons, setButtons] = useState<CustomButton[]>([]);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);

  const [copied, setCopied] = useState(false);
  const [referralLink, setReferralLink] = useState("https://yourapp.com/referral/dummy");

  const handleCopy = async () => {
    if (!userId) {
      setPopupLogin({
        popLogin: true,
        onComplete: (userId) => {
          console.log("User logged in:", userId);
        },
      });
      return;
    }
    await navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  const handleShare = async () => {
    if (!userId) {
      setPopupLogin({
        popLogin: true,
        onComplete: (userId) => {
          console.log("User logged in:", userId);
        },
      });
      return;
    }
    try {
      const response = await getShareUrl({
        userId,
        content: "website",
        restaurantId: "cm2yr7k0b05lzu078hao7ngxv"
      });
      let shareUrl = response?.url || "";
      if (!shareUrl) {
        console.error("Share URL not found in response:", response);
        return;
      }

      const currentHost = window.location.origin;
      shareUrl = shareUrl.replace("fuvii.com", currentHost);

      // Use Web Share API if available
      if (navigator.share) {
        await navigator.share({
          title: "Check out my website!",
          text: "Here’s something cool I built:",
          url: shareUrl,
        });
      } else {
        // Fallback — copy link to clipboard if Share API not supported
        await navigator.clipboard.writeText(shareUrl);
        alert("Share not supported on this browser. Link copied!");
      }

    } catch (error) {
      console.error("Something went wrong..", error);
    }
  };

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

  function handleEditClick(field: "header" | "subHeader" | "referralLink") {
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (editingField === "header") {
      setHeader(newValue);
    } else if (editingField === "subHeader") {
      setSubHeader(newValue);
    } else if (editingField === "referralLink") {
      setReferralLink(newValue);
    }
    setIsModalOpen(false);
  }

  const handleGenerate = async (newValue: string) => {
    // setShowEditWithAI(false);
    // setLoading(true);
    // const placeinfo = await axios.post(
    //   "https://api.fuvii.com/website/placesinfo/get",
    //   {}
    // );

    // const newdata = await axios.post(
    //   "https://aiagent.fuvii.com/regenerate-section",
    //   {
    //     section: "what_we_stand_for",
    //     user_input: newValue,
    //     input_data: placeinfo.data,
    //   }
    // );

    // if (
    //   newdata.data &&
    //   newdata.data?.additional_info &&
    //   newdata.data?.additional_info?.what_we_stand_for
    // ) {
    //   setSubHeader(newdata.data.additional_info.what_we_stand_for);
    // }
    // setLoading(false);
  };

  // useEffect(() => {
  //   if (!homepageDataFetched || !Referral) return;
  
  //   const data = { ...fallbackData, ...Referral };
  
  //   setLayout(data.layout);
  //   setHeader(data.header);
  //   setSubHeader(data.subHeader);
  //   setImage(data.image);
  //   setImages(data.images ?? []);
  //   setButtons(data.buttons ?? []);
  //   setReferralLink(data.referralLink);
  // }, [Referral]);

  // useEffect(() => {
  //   if (!homepageDataFetched) return;
  //   updateSection("homepage", "referral", {
  //     layout,
  //     header,
  //     subHeader,
  //     image,
  //     images,
  //     buttons,
  //     referralLink,
  //   });
  // }, [layout, header, subHeader, image, images, buttons, referralLink]);

  const isUpdatingRef = useRef(false);

  // ✅ Sync DB → Local state
  useEffect(() => {
    if (!homepageDataFetched || !Referral) return;

    // Prevent loop after updating DB
    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const data = { ...fallbackData, ...Referral };

    setLayout(data.layout);
    setHeader(data.header);
    setSubHeader(data.subHeader);
    setImage(data.image);
    setImages(data.images ?? []);
    setButtons(data.buttons ?? []);
    setReferralLink(data.referralLink);
  }, [Referral, homepageDataFetched]);

  // ✅ Sync Local → DB
  useEffect(() => {
    if (!homepageDataFetched) return;

    const newData = {
      layout,
      header,
      subHeader,
      image,
      images,
      buttons,
      referralLink,
    };

    if (!isEqual(Referral, newData)) {
      isUpdatingRef.current = true;
      updateSection("homepage", "referral", newData);
    }
  }, [
    layout,
    header,
    subHeader,
    image,
    images,
    buttons,
    referralLink,
    homepageDataFetched,
  ]);

  return (
    <div className="relative px-5 pt-15" style={{ color: theme["--text"] }}>
      
      <div className="relative container mx-auto pb-5">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage Referral</p>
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
                onClick: () => openModalButton("referral"),
              },
              {
                icon: <WandSparkles size={15} />,
                tooltip: "Edit content with Ai",
                onClick: () => setShowEditWithAI(true),
              },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("referral", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("referral", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("referral"),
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
        <div className="container mx-auto pt-15 flex flex-col lg:flex-row items-center gap-5 lg:gap-10">
          <div className="w-full flex-1 relative overflow-hidden">
            <div className="relative group w-full min-h-[300px] lg:min-h-[400px]">
              <Image
                fill
                src={image}
                alt="About Us"
                loading="lazy"
                className="object-cover w-full h-full"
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
          </div>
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
              
              <div className={`${availableFonts[secondary].className} ${buttons?.length > 1 && "mt-3"} flex flex-wrap items-center justify-center gap-4`}>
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

              <div className="w-full max-w-[500px] flex flex-col sm:flex-row items-center gap-3 bg-gray-50 border border-gray-200 p-4 rounded-lg shadow-sm mt-8">
                {/* Textbox */}
                <input
                  type="text"
                  readOnly
                  value={referralLink}
                  className="w-full sm:flex-1 px-3 py-2 border rounded-md text-gray-700 bg-white cursor-text"
                  onClick={() => handleEditClick("referralLink")}
                />

                {/* Copy & Share Buttons */}
                <div className="flex items-center gap-2 relative">
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 transition"
                  >
                    <Copy size={18} />
                    Copy
                  </button>

                  <button
                    onClick={handleShare}
                    className="flex items-center gap-1 bg-green-500 text-white px-3 py-2 rounded-md hover:bg-green-600 transition"
                  >
                    <Share2 size={18} />
                    Share
                  </button>

                  {/* Tooltip */}
                  {copied && (
                    <span className="absolute -top-8 left-2 bg-black text-white text-sm px-2 py-1 rounded-md">
                      Copied!
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {layout === 2 && (
        <div className="pt-15">
          <div className="relative container mx-auto w-full min-h-[450px] flex items-center justify-center py-10">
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
              <div className={`${buttons?.length > 1 && "mt-3"} flex flex-wrap items-center justify-center gap-4`}>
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
              <div className="w-full max-w-[500px] flex flex-col sm:flex-row items-center gap-3 bg-gray-50 border border-gray-200 p-4 rounded-lg shadow-sm mt-8">
                {/* Textbox */}
                <input
                  type="text"
                  readOnly
                  value={referralLink}
                  className="w-full sm:flex-1 px-3 py-2 border rounded-md text-gray-700 bg-white cursor-text"
                  onClick={() => handleEditClick("referralLink")}
                />
                
                {/* Copy & Share Buttons */}
                <div className="flex items-center gap-2 relative">
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 transition"
                  >
                    <Copy size={18} />
                    Copy
                  </button>

                  <button
                    onClick={handleShare}
                    className="flex items-center gap-1 bg-green-500 text-white px-3 py-2 rounded-md hover:bg-green-600 transition"
                  >
                    <Share2 size={18} />
                    Share
                  </button>

                  {/* Tooltip */}
                  {copied && (
                    <span className="absolute -top-8 left-2 bg-black text-white text-sm px-2 py-1 rounded-md">
                      Copied!
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-black/40 rounded-2xl group">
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
              <div className={`${buttons?.length > 1 && "mt-3"} flex flex-wrap items-center justify-center gap-4`}>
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
              <div className="w-full max-w-[500px] flex flex-col sm:flex-row items-center gap-3 bg-gray-50 border border-gray-200 p-4 rounded-lg shadow-sm mt-8">
                {/* Textbox */}
                <input
                  type="text"
                  readOnly
                  value={referralLink}
                  className="w-full sm:flex-1 px-3 py-2 border rounded-md text-gray-700 bg-white cursor-text"
                  onClick={() => handleEditClick("referralLink")}
                />
                
                {/* Copy & Share Buttons */}
                <div className="flex items-center gap-2 relative">
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 transition"
                  >
                    <Copy size={18} />
                    Copy
                  </button>

                  <button
                    onClick={handleShare}
                    className="flex items-center gap-1 bg-green-500 text-white px-3 py-2 rounded-md hover:bg-green-600 transition"
                  >
                    <Share2 size={18} />
                    Share
                  </button>

                  {/* Tooltip */}
                  {copied && (
                    <span className="absolute -top-8 left-2 bg-black text-white text-sm px-2 py-1 rounded-md">
                      Copied!
                    </span>
                  )}
                </div>
              </div>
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
              <div className={`${availableFonts[secondary].className} ${buttons?.length > 1 && "mt-3"} flex flex-wrap items-center justify-center gap-4`}>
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
            <div className="w-full max-w-[500px] flex flex-col sm:flex-row items-center gap-3 bg-gray-50 border border-gray-200 p-4 rounded-lg shadow-sm mt-8">
              {/* Textbox */}
              <input
                type="text"
                readOnly
                value={referralLink}
                className="w-full sm:flex-1 px-3 py-2 border rounded-md text-gray-700 bg-white cursor-text"
                onClick={() => handleEditClick("referralLink")}
              />
              
              {/* Copy & Share Buttons */}
              <div className="flex items-center gap-2 relative">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 transition"
                >
                  <Copy size={18} />
                  Copy
                </button>

                <button
                  onClick={handleShare}
                  className="flex items-center gap-1 bg-green-500 text-white px-3 py-2 rounded-md hover:bg-green-600 transition"
                >
                  <Share2 size={18} />
                  Share
                </button>

                {/* Tooltip */}
                {copied && (
                  <span className="absolute -top-8 left-2 bg-black text-white text-sm px-2 py-1 rounded-md">
                    Copied!
                  </span>
                )}
              </div>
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
              <div className="relative row-span-2 sm:w-[68%] h-full transform transition-transform duration-500">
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
            : editingField === "referralLink"
            ? referralLink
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
