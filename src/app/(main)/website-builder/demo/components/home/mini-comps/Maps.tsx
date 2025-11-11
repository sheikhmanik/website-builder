"use client";

import { useEffect, useRef, useState } from "react";
import {
  RotateCw,
  SquarePen,
  Save,
  LocateFixed,
  Trash,
  Plus,
  ArrowUp,
  ArrowDown,
  FilePlus2,
  WandSparkles,
} from "lucide-react";
import Maps from "../../map/address.json";
import { useTheme } from "../../store/ThemeContext";
import { SectionProps } from "../Homepage";
import EditModal from "../../ui/EditModal";
import EditButtonModal from "../../ui/EditButtonModal";
import { usePageContent } from "../../store/PageContent";
import { useFont, availableFonts } from "../../store/FontContext";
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
  header: "Where to Find Us",
  addressData: [
    {
      "id": 1,
      "street": "123 Food Street",
      "location": "Bhilai, Chhattisgarh, India",
      "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.8831059005!2d81.640!3d21.230!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2922b12d4e4b8d%3A0x2f2!2sBhilai!5e0!3m2!1sen!2sin!4v1698234567890"
    },
    {
      "id": 2,
      "street": "456 Spice Avenue",
      "location": "Raipur, Chhattisgarh, India",
      "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.123456!2d81.633!3d21.250!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2922b12d4e4b8d%3A0x3f3!2sRaipur!5e0!3m2!1sen!2sin!4v1698234567891"
    },
    {
      "id": 3,
      "street": "789 River Road",
      "location": "Durg, Chhattisgarh, India",
      "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3678.567890!2d81.320!3d21.190!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2922b12d4e4b8d%3A0x4a4!2sDurg!5e0!3m2!1sen!2sin!4v1698234567892"
    },
    {
      "id": 4,
      "street": "12 Park Street",
      "location": "Kolkata, West Bengal, India",
      "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3689.123456!2d88.363!3d22.572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027d5e1f4e4b8d%3A0x5b5!2sKolkata!5e0!3m2!1sen!2sin!4v1698234567893"
    },
    {
      "id": 5,
      "street": "34 Connaught Place",
      "location": "Delhi, India",
      "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.987654!2d77.216!3d28.635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1e4f4e4b8d%3A0x6c6!2sDelhi!5e0!3m2!1sen!2sin!4v1698234567894"
    },
    {
      "id": 6,
      "street": "56 Lake View Road",
      "location": "Bangalore, Karnataka, India",
      "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.123456!2d77.594!3d12.971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae123456789abc%3A0x7d7!2sBangalore!5e0!3m2!1sen!2sin!4v1698234567895"
    },
    {
      "id": 7,
      "street": "78 Ocean Drive",
      "location": "Mumbai, Maharashtra, India",
      "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.123456!2d72.877!3d19.076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be123456789abc%3A0x8e8!2sMumbai!5e0!3m2!1sen!2sin!4v1698234567896"
    }
  ],
  buttons: [],
};

export default function HomeMap({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, updateSection, current } = usePageContent();

  const Homepage = current?.find((section: any) => section.sectionName === "homepage");
  const Map = Homepage?.data?.map;

  const [layout, setLayout] = useState<number>(1);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 1) + 1);
  }

  const [addressData, setAddressData] = useState(Maps);
  const [selectedMapUrl, setSelectedMapUrl] = useState(addressData[0].mapUrl);

  const [header, setHeader] = useState("Where to Find Us");
  const [street, setStreet] = useState("");
  const [location, setLocation] = useState("");
  const [url, setUrl] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingField, setEditingField] = useState<
    "header" | "subHeader" | "street" | "location" | "url" | null
  >(null);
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

  type EditingField = "header" | "subHeader" | "street" | "location" | "url";

  function handleEditClick(field: EditingField, id?: number) {
    if (id !== undefined) {
      const mapData = addressData.find((m) => m.id === id);
      if (mapData) {
        setStreet(mapData.street);
        setLocation(mapData.location);
        setUrl(mapData.mapUrl);
        setEditingId(id);
      }
    }
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (editingField === "header") {
      setHeader(newValue);
    } else if (editingField === "street") {
      const updatedMaps = addressData.map((map) =>
        map.id === editingId ? { ...map, street: newValue } : map
      );
      setAddressData(updatedMaps);
      setEditingId(null);
    } else if (editingField === "location") {
      const updatedMaps = addressData.map((map) =>
        map.id === editingId ? { ...map, location: newValue } : map
      );
      setAddressData(updatedMaps);
      setEditingId(null);
    } else if (editingField === "url") {
      // helper function to convert Google Maps URL -> embed URL
      const convertToEmbedUrl = (url: string) => {
        try {
          // Case 1: URL contains lat/lng after "@"
          const atIndex = url.indexOf("@");
          if (atIndex !== -1) {
            const coordsPart = url.substring(atIndex + 1).split(",");
            const lat = coordsPart[0];
            const lng = coordsPart[1];
            return `https://www.google.com/maps?q=${lat},${lng}&output=embed`;
          }

          // Case 2: URL is already an embed
          if (url.includes("/maps/embed")) {
            return url;
          }

          // Fallback: just return original
          return url;
        } catch {
          return url;
        }
      };

      const embedUrl = convertToEmbedUrl(newValue);

      const updatedMaps = addressData.map((map) =>
        map.id === editingId ? { ...map, mapUrl: embedUrl } : map
      );
      setAddressData(updatedMaps);
      setEditingId(null);
    }
    setIsModalOpen(false);
  }

  function handleDeleteMap(id: number) {
    if (addressData.length > 1) {
      const updatedMaps = addressData.filter((m) => m.id !== id);
      setAddressData(updatedMaps);

      // Also update selectedMapUrl if the deleted one was currently active
      if (
        updatedMaps.length > 0 &&
        selectedMapUrl === addressData.find((m) => m.id === id)?.mapUrl
      ) {
        setSelectedMapUrl(updatedMaps[0].mapUrl);
      }
    }
  }

  function handleAddMap() {
    const newId =
      addressData.length > 0
        ? Math.max(...addressData.map((m) => m.id)) + 1
        : 1;
    const newMap = {
      id: newId,
      street: "New Street",
      location: "New City, New Country",
      mapUrl: "https://www.google.com/maps/embed?pb=", // placeholder
    };

    setAddressData([...addressData, newMap]);
    setSelectedMapUrl(newMap.mapUrl); // auto-select the newly added map
  }

  // useEffect(() => {
  //   if (!homepageDataFetched || !Map) return;
  
  //   const data = { ...fallbackData, ...Map };
  
  //   setLayout(data.layout);
  //   setHeader(data.header);
  //   setAddressData(data.addressData);
  //   setButtons(data.buttons ?? []);
  // }, [Map]);

  // useEffect(() => {
  //   if (!homepageDataFetched) return;
  //   updateSection("homepage", "map", {
  //     layout,
  //     header,
  //     addressData,
  //     buttons,
  //   });
  // }, [layout, header, addressData, buttons]);

  const isUpdatingRef = useRef(false);

  // ✅ Sync DB → Local state
  useEffect(() => {
    if (!homepageDataFetched || !Map) return;

    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const data = { ...fallbackData, ...Map };

    setLayout(data.layout);
    setHeader(data.header);
    setAddressData(data.addressData);
    setButtons(data.buttons ?? []);
  }, [Map, homepageDataFetched]);

  // ✅ Sync Local → DB
  useEffect(() => {
    if (!homepageDataFetched) return;

    const newData = {
      layout,
      header,
      addressData,
      buttons,
    };

    if (!isEqual(Map, newData)) {
      isUpdatingRef.current = true;
      updateSection("homepage", "map", newData);
    }
  }, [layout, header, addressData, buttons, homepageDataFetched]);


  return (
    <div>
      <div className="relative container mx-auto px-5 mt-15">
        
        <div className="relative container mx-auto pb-5 pt-15">
          <div className="absolute right-0 bg-fuviiblue flex flex-col">
            <p className="text-white font-medium px-2 pt-1 text-sm">Manage Map</p>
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
                  onClick: () => openModalButton("homepagemap"),
                },
                {
                  icon: <WandSparkles size={15} />,
                  tooltip: "Edit content with Ai",
                  onClick: () => console.log("This button is for Ai"),
                },
                {
                  icon: <ArrowUp size={15} />,
                  tooltip: "Move Up",
                  onClick: () => movePosition("homepagemap", "up"),
                },
                {
                  icon: <ArrowDown size={15} />,
                  tooltip: "Move Down",
                  onClick: () => movePosition("homepagemap", "down"),
                },
                {
                  icon: <Trash size={15} />,
                  tooltip: "Delete",
                  onClick: () => deleteComponent("homepagemap"),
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

        <div className="flex items-center justify-center">
          <div className="text-center mb-8 pt-15 max-w-2xl">
            <div className="relative group">
              <h1
                className="text-2xl sm:text-4xl font-semibold border border-transparent hover:border-dashed group-hover:border-[var(--foreground)] p-1"
                style={{ color: theme["--text"] }}
                onClick={() => handleEditClick("header")}
                dangerouslySetInnerHTML={{ __html: header }}
              />
              <SquarePen
                size={24}
                className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("header")}
              />
            </div>
          </div>
        </div>

        {layout === 1 && (
          <div className={`${availableFonts[secondary].className} flex flex-col-reverse md:flex-row gap-6`}>
            <div
              className="w-full md:w-96 max-h-64 md:max-h-96 overflow-y-auto space-y-4 border border-[var(--border)] p-3 shadow-2xl"
              style={{
                backgroundColor: theme["--card"],
                color: theme["--card-text"],
              }}
            >
              {addressData.map((addr) => (
                <div
                  key={addr.id}
                  className="p-3 rounded border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0"
                  onClick={() => setSelectedMapUrl(addr.mapUrl)}
                >
                  <div
                    style={{ color: theme["--card-text"] }}
                  >
                    <div className="relative group">
                      <p
                        className="font-semibold border border-transparent hover:border-dashed group-hover:border-[var(--foreground)]"
                        style={{
                          color: theme["--card-text"],
                        }}
                        onClick={() => handleEditClick("street", addr.id)}
                        dangerouslySetInnerHTML={{ __html: addr.street }}
                      />
                      <SquarePen
                        size={20}
                        className="absolute -left-5 top-0 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("street")}
                      />
                    </div>
                    <div className="relative group">
                      <p
                        className="text-sm border border-transparent hover:border-dashed group-hover:border-[var(--foreground)]"
                        style={{
                          color: theme["--card-text"],
                        }}
                        onClick={() => handleEditClick("location", addr.id)}
                        dangerouslySetInnerHTML={{ __html: addr.location }}
                      />
                      <SquarePen
                        size={20}
                        className="absolute -left-5 top-0 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("location", addr.id)}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-4">
                    <div
                      className="flex items-center justify-center"
                      onClick={() => handleEditClick("url", addr.id)}
                      style={{ color: theme["--card-text"] }}
                    >
                      <div className="relative group">
                        <div className="border border-transparent hover:border-dashed group-hover:border-[var(--foreground)] flex items-center justify-center gap-1">
                          <span className="text-xs">URL</span>
                          <LocateFixed size={16} />
                        </div>
                        <SquarePen
                          size={20}
                          className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100"
                        />
                      </div>
                    </div>
                    <div
                      className="cursor-pointer"
                      onClick={() => handleDeleteMap(addr.id)}
                    >
                      <Trash size={18} />
                    </div>
                  </div>
                </div>
              ))}

              <div
                className="flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-sm"
                onClick={() => handleAddMap()}
              >
                <Plus />
                <p>Add Address</p>
              </div>
            </div>

            {/* Map Section */}
            <div className="w-full md:flex-1 h-64 md:h-96">
              <iframe
                src={selectedMapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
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

        <EditModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
          value={
            editingField === "header"
              ? header
              : editingField === "street"
              ? street
              : editingField === "location"
              ? location
              : editingField === "url"
              ? url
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
    </div>
  );
}
