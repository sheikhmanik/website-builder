"use client";

import { useCallback, useEffect, useState } from "react";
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
import axios from "axios";
import Maps from "../../map/address.json";
import { useTheme } from "../../theme/ThemeContext";
import { SectionProps } from "../Homepage";
import EditModal from "../../ui/EditModal";
import EditButtonModal from "../../ui/EditButtonModal";
import { usePageContent } from "../../store/PageContent";
import { useFont, availableFonts } from "../../store/FontContext";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
};

export default function HomeMap({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {
  const { theme } = useTheme();
  const { primary, secondary } = useFont();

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
  const [dataFetched, setDataFetched] = useState(false);

  async function fetchMapData() {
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
      const mapSection = homepage.data.map;

      if (mapSection) {
        setLayout(mapSection.layout);
        setHeader(mapSection.header);
        setAddressData(mapSection.addressData);
        setButtons(mapSection.buttons);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }

    setDataFetched(true);
  }

  useEffect(() => {
    fetchMapData();
  }, []);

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

  const { updateSection } = usePageContent();

  useEffect(() => {
    if (!dataFetched) return;
    updateSection("homepage", "map", {
      layout,
      header,
      addressData,
      buttons,
    });
  }, [layout, header, addressData, buttons]);

  return (
    <div>
      <div className="relative container mx-auto px-5">
        
        <div className="relative container mx-auto">
          <div className="absolute top-15 right-0 flex bg-orange-500 rounded z-30">
            {[
              {
                icon: <RotateCw size={15} />,
                tooltip: "Regenerate",
                onClick: regenerate,
              },
              {
                icon: <FilePlus2 size={15} />,
                tooltip: "Add Section",
                onClick: () => openModalButton("homepagemap"),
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

        <div className="flex items-center justify-center pt-15">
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
