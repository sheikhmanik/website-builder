"use client";

import { useEffect, useRef, useState } from "react";

import {
  ArrowDown,
  ArrowUp,
  Mail,
  MapPin,
  Phone,
  Plus,
  RotateCw,
  SquarePen,
  Trash,
  WandSparkles,
} from "lucide-react";
import { useTheme } from "../../store/ThemeContext";
import EditModal from "../../ui/EditModal";
import { SectionProps } from "../Homepage";
import { usePageContent } from "../../store/PageContent";
import { useFont, availableFonts } from "../../store/FontContext";
import CustomButton from "../../ui/CustomButton";
import EditButtonModal from "../../ui/EditButtonModal";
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

const fallbackData = {
  layout: 1,
  header: "Get in Touch With Us",
  subHeader:
    "Contact for a delightful dining experience. We are here to answer your queries.",
  email: "info@restaurant.com",
  address: "123, ABC Street, Surat, India",
  number: "+91 1234567890",
  image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/57031f6faef44a9891338cd175852808.jpg",
  buttons: [] as CustomButton[],
};

export default function MiniContactDetails({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, updateSection, current } = usePageContent();

  const Homepage = current?.find((section: any) => section.sectionName === "homepage");
  const Contact = Homepage?.data?.contactus;

  const [layout, setLayout] = useState<number>(1);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 4) + 1);
  }

  const [header, setHeader] = useState("Get in Touch With Us");
  const [subHeader, setSubHeader] = useState(
    "Contact for a delightful dining experience. We are here to answer your queries."
  );
  const [email, setEmail] = useState("info@restaurant.com");
  const [address, setAddress] = useState("123, ABC Street, Surat, India");
  const [number, setNumber] = useState("+91 1234567890");
  const [image, setImage] = useState<string>(
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/57031f6faef44a9891338cd175852808.jpg"
  );
  const [isButtonModification, setIsButtonModification] = useState(false);
  const [buttons, setButtons] = useState<CustomButton[]>([]);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);

  const [editingField, setEditingField] = useState<
    "header" | "subHeader" | "email" | "address" | "number" | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleEditClick(
    field: "header" | "subHeader" | "email" | "address" | "number"
  ) {
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (editingField === "header") {
      setHeader(newValue);
    } else if (editingField === "subHeader") {
      setSubHeader(newValue);
    } else if (editingField === "email") {
      setEmail(newValue);
    } else if (editingField === "address") {
      setAddress(newValue);
    } else if (editingField === "number") {
      setNumber(newValue);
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
      bgColor: "#3B82F6",
      textColor: "#000000",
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
  //   if (!homepageDataFetched || !Contact) return;
  
  //   const data = { ...fallbackData, ...Contact };
  
  //   setLayout(data.layout);
  //   setHeader(data.header);
  //   setSubHeader(data.subHeader);
  //   setEmail(data.email);
  //   setAddress(data.address);
  //   setNumber(data.number);
  //   setImage(data.image);
  // }, [Contact]);

  // useEffect(() => {
  //   if (!homepageDataFetched) return;
  //   updateSection("homepage", "contactus", {
  //     layout,
  //     header,
  //     subHeader,
  //     email,
  //     address,
  //     number,
  //     image,
  //     buttons,
  //   });
  // }, [layout, header, subHeader, email, address, number, image, buttons]);

  const isUpdatingRef = useRef(false);

  // ✅ Sync from DB → local state
  useEffect(() => {
    if (!homepageDataFetched || !Contact) return;

    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const data = { ...fallbackData, ...Contact };

    setLayout(data.layout);
    setHeader(data.header);
    setSubHeader(data.subHeader);
    setEmail(data.email);
    setAddress(data.address);
    setNumber(data.number);
    setImage(data.image);
    setButtons(data.buttons ?? []);
  }, [Contact, homepageDataFetched]);

  // ✅ Sync from local → DB
  useEffect(() => {
    if (!homepageDataFetched) return;

    const newData = {
      layout,
      header,
      subHeader,
      email,
      address,
      number,
      image,
      buttons,
    };

    if (!isEqual(Contact, newData)) {
      isUpdatingRef.current = true;
      updateSection("homepage", "contactus", newData);
    }
  }, [layout, header, subHeader, email, address, number, image, buttons, homepageDataFetched]);

  return (
    <div
      className="relative container mx-auto mt-15 px-5"
      style={{ backgroundColor: theme["--background"], color: theme["--text"] }}
    >
      <div className="relative container mx-auto pb-5 pt-15">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage Contact Us</p>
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
                onClick: () => openModalButton("miniContact"),
              },
              {
                icon: <WandSparkles size={15} />,
                tooltip: "Edit content with Ai",
              },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("miniContact", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("miniContact", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("miniContact"),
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
            className="flex flex-col items-center justify-center rounded-2xl py-10 shadow-lg"
            style={{
              backgroundColor: theme["--card"],
              color: theme["--card-text"],
            }}
          >
            <div className="gap-4 flex flex-col items-center justify-center">
              <div className="relative group">
                <p
                  className="text-3xl sm:text-4xl border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start"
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
                  className="text-lg sm:text-xl border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-md px-5"
                  onClick={() => handleEditClick("subHeader")}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
                <SquarePen
                  size={24}
                  className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                  onClick={() => handleEditClick("subHeader")}
                />
              </div>
            </div>
            <div className={`${availableFonts[secondary].className} flex flex-wrap items-center justify-center gap-4 mt-6`}>
              <div className="flex items-center justify-center gap-1">
                <Mail className="w-6 h-6 text-orange-500" />
                <div className="relative group">
                  <p
                    className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                    onClick={() => handleEditClick("email")}
                    dangerouslySetInnerHTML={{ __html: email }}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick("email")}
                  />
                </div>
              </div>
              <div className="flex items-center justify-center gap-1">
                <MapPin className="w-6 h-6 text-orange-500" />
                <div className="relative group">
                  <p
                    className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                    onClick={() => handleEditClick("address")}
                    dangerouslySetInnerHTML={{ __html: address }}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick("address")}
                  />
                </div>
              </div>
              <div className="flex items-center justify-center gap-1">
                <Phone className="w-6 h-6 text-orange-500" />
                <div className="relative group">
                  <p
                    className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                    onClick={() => handleEditClick("number")}
                    dangerouslySetInnerHTML={{ __html: number }}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick("number")}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {layout === 2 && (
          <div
            style={{
              backgroundColor: theme["--card"],
              color: theme["--card-text"],
            }}
            className="flex items-center justify-center py-10 rounded-2xl shadow-lg px-5"
          >
            <div className="flex flex-col md:flex-row items-start gap-5 md:gap-10">
              <div>
                <div className="relative group">
                  <p
                    className="text-3xl sm:text-4xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1"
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
                    className="text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 max-w-md"
                    onClick={() => handleEditClick("subHeader")}
                    dangerouslySetInnerHTML={{ __html: subHeader }}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick("subHeader")}
                  />
                </div>
              </div>
              <div className={`${availableFonts[secondary].className} flex flex-col items-start justify-center mt-6`}>
                <div className="flex items-center justify-center gap-1">
                  <Mail className="w-6 h-6 text-orange-500" />
                  <div className="relative group">
                    <p
                      className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                      onClick={() => handleEditClick("email")}
                      dangerouslySetInnerHTML={{ __html: email }}
                    />
                    <SquarePen
                      size={24}
                      className="absolute -right-5 top-2 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("email")}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <MapPin className="w-6 h-6 text-orange-500" />
                  <div className="relative group">
                    <p
                      className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                      onClick={() => handleEditClick("address")}
                      dangerouslySetInnerHTML={{ __html: address }}
                    />
                    <SquarePen
                      size={24}
                      className="absolute -right-5 top-2 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("address")}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <Phone className="w-6 h-6 text-orange-500" />
                  <div className="relative group">
                    <p
                      className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                      onClick={() => handleEditClick("number")}
                      dangerouslySetInnerHTML={{ __html: number }}
                    />
                    <SquarePen
                      size={24}
                      className="absolute -right-5 top-2 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("number")}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {layout === 3 && (
          <div
            style={{
              backgroundColor: theme["--card"],
              color: theme["--card-text"],
            }}
            className="flex flex-col items-center justify-center py-10 rounded-2xl shadow-lg"
          >
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="relative group">
                <p
                  className="text-3xl sm:text-4xl border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center"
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
                  className="text-lg sm:text-xl border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-md"
                  onClick={() => handleEditClick("subHeader")}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
                <SquarePen
                  size={24}
                  className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                  onClick={() => handleEditClick("subHeader")}
                />
              </div>
            </div>
            <div className={`${availableFonts[secondary].className} flex flex-wrap items-center justify-center w-full gap-5 md:gap-10 mt-6`}>
              <div className="flex flex-col items-center justify-start gap-1">
                <Mail className="w-6 h-6 text-orange-500" />
                <div className="relative group">
                  <p
                    className="text-lg sm:text-xl max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                    onClick={() => handleEditClick("email")}
                    dangerouslySetInnerHTML={{ __html: email }}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick("email")}
                  />
                </div>
              </div>
              <div className="flex flex-col items-center justify-center gap-1">
                <MapPin className="w-6 h-6 text-orange-500" />
                <div className="relative group">
                  <p
                    className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                    onClick={() => handleEditClick("address")}
                    dangerouslySetInnerHTML={{ __html: address }}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick("address")}
                  />
                </div>
              </div>
              <div className="flex flex-col items-center justify-center gap-1">
                <Phone className="w-6 h-6 text-orange-500" />
                <div className="relative group">
                  <p
                    className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                    onClick={() => handleEditClick("number")}
                    dangerouslySetInnerHTML={{ __html: number }}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick("number")}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
        
        {layout === 4 && (
          <div className="flex flex-col py-10 px-3">
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="relative group">
                <p
                  className="text-3xl sm:text-4xl border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center"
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
                  className="text-lg sm:text-xl border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-md"
                  onClick={() => handleEditClick("subHeader")}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
                <SquarePen
                  size={24}
                  className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                  onClick={() => handleEditClick("subHeader")}
                />
              </div>
            </div>
            <div className={`${availableFonts[secondary].className} flex flex-col w-full gap-5 md:gap-10 pt-10`}>
              <div className="flex items-center justify-start gap-3 sm:gap-5">
                <div className="w-6 h-6">
                  <MapPin className="w-6 h-6 text-orange-500" />
                </div>
                <div className="relative group">
                  <p
                    className="text-lg sm:text-xl max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                    onClick={() => handleEditClick("email")}
                    dangerouslySetInnerHTML={{ __html: email }}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick("email")}
                  />
                </div>
              </div>
              <div className="flex items-center justify-start gap-3 sm:gap-5">
                <div className="w-6 h-6">
                  <MapPin className="w-6 h-6 text-orange-500" />
                </div>
                <div className="relative group">
                  <p
                    className="text-lg sm:text-xl max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                    onClick={() => handleEditClick("address")}
                    dangerouslySetInnerHTML={{ __html: address }}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick("address")}
                  />
                </div>
              </div>
              <div className="flex items-center justify-start gap-3 sm:gap-5">
                <div className="w-6 h-6">
                  <MapPin className="w-6 h-6 text-orange-500" />
                </div>
                <div className="relative group">
                  <p
                    className="text-lg sm:text-xl max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                    onClick={() => handleEditClick("number")}
                    dangerouslySetInnerHTML={{ __html: number }}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick("number")}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      <div className={`${availableFonts[secondary].className} flex flex-wrap items-center justify-center gap-4 mt-5`}>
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

      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        value={
          editingField === "header"
            ? header
            : editingField === "subHeader"
            ? subHeader
            : editingField === "email"
            ? email
            : editingField === "address"
            ? address
            : editingField === "number"
            ? number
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
