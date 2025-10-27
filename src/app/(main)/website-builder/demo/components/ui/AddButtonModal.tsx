"use client";

import { useEffect, useState } from "react";
import { X, Book, Utensils, Images, Mail, HelpCircle, Handshake, Sparkle, LocateFixed, Settings, Star, Quote, Edit3, CalendarClock, UserPlus } from "lucide-react";
import { Comp } from "../home/Homepage";

interface ButtonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectItem: (arg: Comp) => void;
  onGenerate: () => void;
};

const sections: { label: string; value: Comp; icon: React.ElementType }[] = [
  { label: "About Us", value: "aboutus", icon: Book },
  { label: "Highlights", value: "highlights", icon: Sparkle },
  { label: "Menu", value: "homemenu", icon: Utensils },
  { label: "Gallery", value: "homegallery", icon: Images },
  { label: "Contact", value: "miniContact", icon: Mail },
  { label: "FAQ", value: "faq", icon: HelpCircle },
  { label: "Vision/Mision", value: "commitment", icon: Handshake },
  { label: "Maps", value: "homepagemap", icon: LocateFixed },
  { label: "Services", value: "services", icon: Settings },
  { label: "Reviews", value: "reviews", icon: Star },
  { label: "Testimonials", value: "testimonials", icon: Quote },
  { label: "Blogs", value: "blogs", icon: Edit3 },
  { label: "Table Reservation", value: "tableReservation", icon: CalendarClock },
  { label: "Referral", value: "referral", icon: UserPlus },
];

export default function AddButtonModal({
  isOpen,
  onClose,
  onSelectItem,
  onGenerate,
}: ButtonModalProps) {

  const [selectedName, setSelectedName] = useState<Comp | null>(null);
  const [addSection, setAddSection] = useState<"name" | "layout">("name");
  const [selectedLayout, setSelectedLayout] = useState<Comp | null>(null);

  if (!isOpen) return null;

  function handleSave() {
    if (selectedName) {
      onSelectItem(selectedName);
    } else if (selectedLayout) {
      onSelectItem(selectedLayout);
    }
    onGenerate();
    setSelectedName(null);
    setSelectedLayout(null);
    console.log("layout selected:", selectedLayout, ";", "Comp selected:", selectedName);
  }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-3">
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl w-[520px] max-w-full p-6">

        <div className="flex items-center justify-between">
          <p className="text-xl font-semibold text-gray-800 text-center flex items-center justify-center rounded-l-md">
            Add Section
          </p>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition cursor-pointer rounded-r-md"
          >
            <X size={25} />
          </button>
        </div>

        <div className="flex items-center justify-between pb-2 pt-7">
          <button
            className={`${addSection === "name" ? "bg-blue-500 text-white" : "bg-white text-blue-500"} text-lg font-semibold text-center tracking-wide w-full py-2 cursor-pointer rounded-l-md`}
            onClick={() => {setAddSection("name"); setSelectedLayout(null)}}
          >
            By Name
          </button>
          <button
            className={`${addSection === "layout" ? "bg-blue-500 text-white" : "bg-white text-blue-500"} text-lg font-semibold text-center tracking-wide w-full py-2 cursor-pointer rounded-r-md`}
            onClick={() => {setAddSection("layout"); setSelectedName(null)}}
          >
            By Layout
          </button>
        </div>

        {addSection === "name" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[60vh] p-5 border border-gray-300 rounded-lg overflow-y-auto">
            {sections.map(({ label, value, icon: Icon }) => (
              <button
                key={value}
                onClick={() => {
                  if (selectedName === value) {
                    // if already selected, deselect
                    setSelectedName(null);
                    onSelectItem(null as any); // <-- if onSelectItem must handle deselect
                  } else {
                    setSelectedName(value);
                    onSelectItem(value);
                  }
                }}
                className={`flex flex-col items-center justify-center gap-2 p-2 rounded-xl border transition-all shadow-sm text-sm
                  ${
                    selectedName === value
                      ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-transparent shadow-md scale-105"
                      : "bg-white hover:bg-gray-50 border-gray-200 text-gray-600"
                  }`}
              >
                <Icon
                  size={22}
                  className={`transition ${
                    selectedName === value ? "text-white" : "text-blue-500"
                  }`}
                />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>
        )}

        {addSection === "layout" && (
          <div className="w-full space-y-5 max-h-[60vh] overflow-y-auto p-2 text-black">

            {/* Basic */}
            <div>
              <p className="border border-gray-400 border-x-0 border-t-0 border-b pt-5 pb-3 font-bold">Basic</p>
              <div className="grid grid-cols-3 w-full gap-2 pt-5">

                <div className="flex flex-col gap-1">
                  <p className="text-xs">Hero</p>
                  <div
                    className={`${selectedLayout === "layout1" ? "ring-2 ring-blue-500" : ""} w-full border border-gray-400 flex flex-col items-center justify-center p-2 rounded-lg gap-2 cursor-pointer`}
                    onClick={() => {
                      if (selectedLayout === "layout1") {
                        setSelectedLayout(null);
                        onSelectItem(null as any);
                      } else {
                        setSelectedLayout("layout1");
                        onSelectItem("layout1");
                      }
                    }}
                  >
                    <div className="w-full h-10 border border-gray-400 rounded-lg bg-gray-100 flex items-center justify-center">
                      <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                    </div>
                    <div className="flex items-center justify-center gap-2 w-full">
                      <div className="w-full h-10 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-10 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-10 border border-gray-400 rounded-lg"></div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="text-xs">Sidebar</p>
                  <div
                    className={`${selectedLayout === "layout2" ? "ring-2 ring-blue-500" : ""} w-full border border-gray-400 flex flex-row items-center justify-center p-2 rounded-lg gap-2 cursor-pointer`}
                    onClick={() => {
                      if (selectedLayout === "layout2") {
                        setSelectedLayout(null);
                        onSelectItem(null as any);
                      } else {
                        setSelectedLayout("layout2");
                        onSelectItem("layout2");
                      }
                    }}
                  >
                    <div className="w-1/3 h-24 border border-gray-400 rounded-lg bg-gray-100 flex items-center justify-center">
                      <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                    </div>
                    <div className="flex flex-col gap-2 w-2/3">
                      <div className="w-full h-6 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-6 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-6 border border-gray-400 rounded-lg"></div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="text-xs">Split</p>
                  <div
                    className={`${selectedLayout === "layout3" ? "ring-2 ring-blue-500" : ""} w-full border border-gray-400 flex flex-row items-center justify-center p-2 rounded-lg gap-2 cursor-pointer`}
                    onClick={() => {
                      if (selectedLayout === "layout3") {
                        setSelectedLayout(null);
                        onSelectItem(null as any);
                      } else {
                        setSelectedLayout("layout3");
                        onSelectItem("layout3");
                      }
                    }}
                  >
                    <div className="flex flex-col gap-2 w-2/3">
                      <div className="w-full h-6 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-6 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-6 border border-gray-400 rounded-lg"></div>
                    </div>
                    <div className="w-1/3 h-24 border border-gray-400 rounded-lg bg-gray-100 flex items-center justify-center">
                      <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="text-xs">Stacked</p>
                  <div
                    className={`${selectedLayout === "layout4" ? "ring-2 ring-blue-500" : ""} w-full border border-gray-400 flex flex-col items-center justify-center p-2 rounded-lg gap-2 cursor-pointer`}
                    onClick={() => {
                      if (selectedLayout === "layout4") {
                        setSelectedLayout(null);
                        onSelectItem(null as any);
                      } else {
                        setSelectedLayout("layout4");
                        onSelectItem("layout4");
                      }
                    }}
                  >
                    <div className="w-full h-10 border border-gray-400 rounded-lg bg-gray-100 flex items-center justify-center">
                      <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                    </div>
                    <div className="flex flex-col items-center justify-center w-full gap-1">
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="text-xs">Grid</p>
                  <div
                    className={`${selectedLayout === "layout5" ? "ring-2 ring-blue-500" : ""} w-full border border-gray-400 flex flex-col items-center justify-center p-2 rounded-lg gap-2 cursor-pointer`}
                    onClick={() => {
                      if (selectedLayout === "layout5") {
                        setSelectedLayout(null);
                        onSelectItem(null as any);
                      } else {
                        setSelectedLayout("layout5");
                        onSelectItem("layout5");
                      }
                    }}
                  >
                    <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                    <div className="flex items-center justify-center w-full gap-1">
                      <div className="w-1/3 flex flex-col items-center justify-center gap-1">
                        <div className="bg-gray-100 h-10 w-full border border-gray-400 rounded-lg flex items-center justify-center">
                          <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                        </div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                      </div>
                      <div className="w-1/3 flex flex-col items-center justify-center gap-1">
                        <div className="bg-gray-100 h-10 w-full border border-gray-400 rounded-lg flex items-center justify-center">
                          <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                        </div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                      </div>
                      <div className="w-1/3 flex flex-col items-center justify-center gap-1">
                        <div className="bg-gray-100 h-10 w-full border border-gray-400 rounded-lg flex items-center justify-center">
                          <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                        </div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="text-xs">Columns</p>
                  <div
                    className={`${selectedLayout === "layout6" ? "ring-2 ring-blue-500" : ""} w-full border border-gray-400 flex flex-col items-center justify-center p-2 rounded-lg gap-2 cursor-pointer`}
                    onClick={() => {
                      if (selectedLayout === "layout6") {
                        setSelectedLayout(null);
                        onSelectItem(null as any);
                      } else {
                        setSelectedLayout("layout6");
                        onSelectItem("layout6");
                      }
                    }}
                  >
                    <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                    <div className="flex items-center justify-center w-full gap-1">
                      <div className="w-1/4 flex flex-col items-center justify-center gap-1">
                        <div className="bg-gray-100 h-10 w-full border border-gray-400 rounded-lg flex items-center justify-center">
                          <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                        </div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                      </div>
                      <div className="w-1/4 flex flex-col items-center justify-center gap-1">
                        <div className="bg-gray-100 h-10 w-full border border-gray-400 rounded-lg flex items-center justify-center">
                          <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                        </div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                      </div>
                      <div className="w-1/4 flex flex-col items-center justify-center gap-1">
                        <div className="bg-gray-100 h-10 w-full border border-gray-400 rounded-lg flex items-center justify-center">
                          <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                        </div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                      </div>
                      <div className="w-1/4 flex flex-col items-center justify-center gap-1">
                        <div className="bg-gray-100 h-10 w-full border border-gray-400 rounded-lg flex items-center justify-center">
                          <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                        </div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1 h-full w-full">
                  <p className="text-xs">Timeline</p>
                  <div
                    className={`${selectedLayout === "layout7" ? "ring-2 ring-blue-500" : ""} w-full border border-gray-400 flex flex-col items-center justify-center p-2 rounded-lg gap-2 cursor-pointer h-full`}
                    onClick={() => {
                      if (selectedLayout === "layout7") {
                        setSelectedLayout(null);
                        onSelectItem(null as any);
                      } else {
                        setSelectedLayout("layout7");
                        onSelectItem("layout7");
                      }
                    }}
                  >
                    <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                    <div className="flex flex-col items-center justify-center w-full gap-1">
                      <div className="w-full flex items-center justify-center gap-1">
                        <div className="bg-gray-300 h-3 w-3 border border-gray-400 rounded-full"></div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                      </div>
                      <div className="w-full flex items-center justify-center gap-1">
                        <div className="bg-gray-300 h-3 w-3 border border-gray-400 rounded-full"></div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                      </div>
                      <div className="w-full flex items-center justify-center gap-1">
                        <div className="bg-gray-300 h-3 w-3 border border-gray-400 rounded-full"></div>
                        <div className="border border-gray-400 rounded-lg h-3 w-full"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="text-xs">Showcase</p>
                  <div
                    className={`${
                      selectedLayout === "layout8" ? "ring-2 ring-blue-500" : ""
                    } w-full border border-gray-400 flex flex-col items-center justify-center p-2 rounded-lg gap-2 cursor-pointer`}
                    onClick={() => {
                      if (selectedLayout === "layout8") {
                        setSelectedLayout(null);
                        onSelectItem(null as any);
                      } else {
                        setSelectedLayout("layout8");
                        onSelectItem("layout8");
                      }
                    }}
                  >
                    {/* Text section */}
                    <div className="w-full flex flex-col items-start gap-1">
                      <div className="w-1/2 mx-auto h-3 border border-gray-400 rounded-full bg-gray-100"></div>
                      <div className="w-full h-3 border border-gray-400 rounded-full bg-gray-100"></div>
                    </div>

                    {/* Image section */}
                    <div className="w-full py-3 border border-gray-400 rounded-lg bg-gray-100 flex items-center justify-center">
                      <img src="/images/img-icon.png" alt="" className="w-6 p-[1px]" />
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-1">
                  <p className="text-xs">Spotlight</p>
                  <div
                    className={`${
                      selectedLayout === "layout9" ? "ring-2 ring-blue-500" : ""
                    } w-full border border-gray-400 flex flex-col items-center justify-center p-2 rounded-lg gap-2 cursor-pointer`}
                    onClick={() => {
                      if (selectedLayout === "layout9") {
                        setSelectedLayout(null);
                        onSelectItem(null as any);
                      } else {
                        setSelectedLayout("layout9");
                        onSelectItem("layout9");
                      }
                    }}
                  >
                    {/* Text section */}
                    <div className="w-full flex flex-col items-start gap-1">
                      <div className="w-full h-3 border border-gray-400 rounded-full bg-gray-100"></div>
                      <div className="w-1/2 mx-auto h-3 border border-gray-400 rounded-full bg-gray-100"></div>
                    </div>

                    {/* Image section */}
                    <div className="w-full py-3 border border-gray-400 rounded-lg bg-gray-100 flex items-center justify-center">
                      <img src="/images/img-icon.png" alt="" className="w-6 p-[1px]" />
                    </div>
                  </div>
                </div>

              </div>
            </div>
            
            {/* Cards */}
            <div>
              <p className="border border-gray-400 border-x-0 border-t-0 border-b pt-5 pb-3 font-bold">Cards</p>
              <div className="grid grid-cols-3 w-full gap-2 pt-5">
                
                <div className="flex flex-col gap-1">
                  <p className="text-xs">Classic</p>
                  <div
                    className={`${selectedLayout === "card1" ? "ring-2 ring-blue-500" : ""} w-full border border-gray-400 flex flex-row items-center justify-center p-2 rounded-lg gap-2 cursor-pointer`}
                    onClick={() => {
                      if (selectedLayout === "card1") {
                        setSelectedLayout(null);
                        onSelectItem(null as any);
                      } else {
                        setSelectedLayout("card1");
                        onSelectItem("card1");
                      }
                    }}
                  >
                    <div className="w-1/2 h-24 border border-gray-400 rounded-tl-lg rounded-bl-lg bg-gray-100 flex items-center justify-center">
                      <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                    </div>
                    <div className="flex flex-col gap-2 w-1/2">
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-1">
                  <p className="text-xs">Reverse</p>
                  <div
                    className={`${selectedLayout === "card2" ? "ring-2 ring-blue-500" : ""} w-full border border-gray-400 flex flex-row items-center justify-center p-2 rounded-lg gap-2 cursor-pointer`}
                    onClick={() => {
                      if (selectedLayout === "card2") {
                        setSelectedLayout(null);
                        onSelectItem(null as any);
                      } else {
                        setSelectedLayout("card2");
                        onSelectItem("card2");
                      }
                    }}
                  >
                    <div className="flex flex-col gap-2 w-1/2">
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                    </div>
                    <div className="w-1/2 h-24 border border-gray-400 rounded-tr-lg rounded-br-lg bg-gray-100 flex items-center justify-center">
                      <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="text-xs">TopBar</p>
                  <div
                    className={`${selectedLayout === "card3" ? "ring-2 ring-blue-500" : ""} w-full border border-gray-400 flex flex-col items-center justify-center p-2 rounded-lg gap-2 cursor-pointer`}
                    onClick={() => {
                      if (selectedLayout === "card3") {
                        setSelectedLayout(null);
                        onSelectItem(null as any);
                      } else {
                        setSelectedLayout("card3");
                        onSelectItem("card3");
                      }
                    }}
                  >
                    <div className="w-full h-10 border border-gray-400 rounded-tl-lg rounded-tr-lg bg-gray-100 flex items-center justify-center">
                      <img src="/images/img-icon.png" alt="" className="w-5 p-[1px]" />
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                      <div className="w-full h-12 flex items-center justify-center text-xs">text</div>
                      {/* <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                      <div className="w-full h-3 border border-gray-400 rounded-lg"></div> */}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="text-xs">Highlight</p>
                  <div
                    className={`${selectedLayout === "card4" ? "ring-2 ring-blue-500" : ""} w-full border border-gray-400 flex flex-col items-center justify-center p-2 rounded-lg gap-2 cursor-pointer`}
                    onClick={() => {
                      if (selectedLayout === "card4") {
                        setSelectedLayout(null);
                        onSelectItem(null as any);
                      } else {
                        setSelectedLayout("card4");
                        onSelectItem("card4");
                      }
                    }}
                  >
                    <div className="w-full h-24 border border-gray-400 rounded-lg bg-gray-100 p-2 flex items-center justify-center">
                      <div className="flex flex-col gap-2 w-full">
                        <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                        <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                        <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                        <div className="w-full h-3 border border-gray-400 rounded-lg"></div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-8 flex justify-end gap-3">
          <button
            className="px-4 py-1.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition text-sm"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            disabled={!selectedName && !selectedLayout}
            className={`px-4 py-1.5 rounded-lg text-white font-medium text-sm transition
              ${
                selectedName || selectedLayout
                  ? "bg-blue-600 hover:bg-blue-700 shadow-sm"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
