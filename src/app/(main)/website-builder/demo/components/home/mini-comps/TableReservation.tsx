"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ArrowDown, ArrowUp, FilePlus2, Plus, RotateCw, SquarePen, Trash, Upload, WandSparkles } from "lucide-react";
import { useTheme } from "../../theme/ThemeContext";
import { availableFonts, useFont } from "../../store/FontContext";
import { SectionProps } from "../Homepage";
import EditButtonModal from "../../ui/EditButtonModal";
import EditModal from "../../ui/EditModal";
import ImageBoard from "../../ui/ImageBoard";
import { usePageContent } from "../../store/PageContent";
import axios from "axios";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
};

export default function TableReservation({  openModalButton, movePosition, deleteComponent }: SectionProps) {

  const { theme } = useTheme();
  const { primary, secondary } = useFont();

  const [layout, setLayout] = useState<number>(1);
  const [address, setAddress] = useState("97, 3rd Ave, Block Q, Anna Nagar, Chennai, Tamil Nadu 600040");
  const [image, setImage] = useState("https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/5dd934ee398246c8ba789e17844b6872.jpg");

  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isButtonModification, setIsButtonModification] = useState(false);
  const [buttons, setButtons] = useState<CustomButton[]>([]);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);
  
  const { updateSection } = usePageContent();
  const [dataFetched, setDataFetched] = useState(false);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 1) + 1);
  }
  
  const [isDateTimeOpen, setIsDateTimeOpen] = useState(false);
  const hourlyTimes = Array.from({ length: 24 }, (_, i) => {
    const hour = i % 12 === 0 ? 12 : i % 12;
    const period = i < 12 ? "AM" : "PM";
    return `${hour}:00 ${period}`;
  });

  function handleAddButton() {
    const newButton: CustomButton = {
      id: Date.now(),
      text: "New Button",
      bgColor: "#3B82F6",
      textColor: "#FFFFFF",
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

  type EditingField =
    | "address"
  ;

  const [editingField, setEditingField] = useState<EditingField | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleEditClick(field: EditingField) {
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (!editingField) return;

    switch (editingField) {
      case "address":
        setAddress(newValue);
        break;
    }

    setIsModalOpen(false);
  }

  async function fetchTableReservationData() {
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
      const tableReserveSection = homepage.data.tableReservation;

      if (tableReserveSection) {
        setLayout(tableReserveSection.layout);
        setAddress(tableReserveSection.address);
        setImage(tableReserveSection.image);
        setButtons(tableReserveSection.buttons);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }

    setDataFetched(true);
  }

  useEffect(() => {
    fetchTableReservationData();
  }, []);
  
  useEffect(() => {
    if (!dataFetched) return;
    updateSection("homepage", "tableReservation", {
      layout,
      address,
      image,
      buttons,
    });
  }, [layout, address, image, buttons]);

  return (
    <div className="relative container mx-auto pt-15 px-5">
      
      <div className="relative container mx-auto">
        <div className="absolute right-0 flex bg-orange-500 rounded z-30">
          {[
            {
              icon: <RotateCw size={15} />,
              tooltip: "Regenerate",
              onClick: regenerate,
            },
            {
              icon: <FilePlus2 size={15} />,
              tooltip: "Add Section",
              onClick: () => openModalButton("tableReservation"),
            },
            {
              icon: <ArrowUp size={15} />,
              tooltip: "Move Up",
              onClick: () => movePosition("tableReservation", "up"),
            },
            {
              icon: <ArrowDown size={15} />,
              tooltip: "Move Down",
              onClick: () => movePosition("tableReservation", "down"),
            },
            {
              icon: <Trash size={15} />,
              tooltip: "Delete",
              onClick: () => deleteComponent("tableReservation"),
            },
            {
              icon: <WandSparkles size={15} />,
              tooltip: "Edit With Ai",
              onClick: () => console.log("This button is for Ai"),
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
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-[#2A514E] flex flex-col items-center justify-center py-10 px-5  xl:px-15 text-white gap-5">
            <p className="font-bold text-white text-xl sm:text-2xl md:text-3xl">Make a Reservation</p>
            <div className="flex flex-col items-start justify-start w-full gap-1 pt-5">
              <label className="font-medium pl-1">Choose outlet</label>
              <select className="w-full px-4 py-[14px] rounded-lg bg-[#417f79]">
                <option value="Select outlet" disabled>Select outlet</option>
                <option value="Anna Nagar">Anna Nagar</option>
                <option value="XYZ outlet">XYZ outlet</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Your name"
              className="px-4 py-3 bg-[#417f79] rounded-lg w-full mt-4"
            />
            <input
              type="text"
              placeholder="Your mobile number"
              className="px-4 py-3 bg-[#417f79] rounded-lg w-full mt-4"
            />
            <select className="w-full px-4 py-[14px] rounded-lg bg-[#417f79] mt-4">
              <option value="Select outlet" disabled>No. of guests</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
            <div className="relative w-full mt-4">
              <button
                onClick={() => setIsDateTimeOpen(!isDateTimeOpen)}
                className="bg-[#417f79] font-medium px-6 py-3 rounded-lg w-full">
                Select Date & Time
              </button>
              {isDateTimeOpen && (
                <div className="absolute z-10 flex flex-col top-13 w-full gap-3 bg-[#417f79] p-5 rounded-lg">
                  <div className="flex flex-col lg:flex-row justify-around w-full gap-5">
                    <div className="w-full lg:w-[50%]">
                      <DatePicker
                        inline // shows the calendar inline instead of a popup
                      />
                    </div>
                    <div className="w-full lg:w-[35%] overflow-y-auto bg-white max-h-[238px] rounded-sm">
                      {hourlyTimes.map((time) => (
                        <button
                          key={time}
                          className="w-full text-left px-4 py-2 bg-white text-gray-700 hover:bg-[#1E73E8] hover:text-white"
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="w-full flex items-end justify-end gap-3">
                    <button onClick={() => setIsDateTimeOpen(false)} className="bg-gray-500 text-white font-semibold text-lg px-4 py-2 rounded-md cursor-pointer">Cancel</button>
                    <button onClick={() => setIsDateTimeOpen(false)} className="bg-blue-500 text-white font-semibold text-lg px-4 py-2 rounded-md cursor-pointer">Save</button>
                  </div>
                </div>
              )}
            </div>
            <button className="bg-white text-black px-6 py-3 rounded-lg w-full font-bold text-xl mt-4">
              Reserve Table
            </button>
          </div>
          <div className="flex flex-col items-center justify-end gap-5">
            <button className="bg-[#2A514E] text-white rounded-lg px-8 py-2 text-2xl font-bold">Order Online</button>
            <div className="flex items-center justify-center gap-2 max-w-[400px]">
              <Image alt="" width={72} height={72} src="/images/map-pin.png" className="w-8" />
              <div className="relative group">
                <p
                  className="text-sm sm:text-base font-medium border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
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
            <div className="relative group w-full max-w-[400px]">
              <Image alt="" width={500} height={500} src={image} className="object-cover rounded-xl"/>
              <div
                className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer rounded-xl"
                onClick={() => setIsImageModalOpen(true)}
              >
                <div className="bg-orange-500 p-3 rounded-full shadow-lg">
                  <Upload size={28} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-10">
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
        value={
          editingField === "address"
            ? address
            : ""
        }
      />

      <ImageBoard
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onSelectImage={(url) => setImage(url)}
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
  )
}
