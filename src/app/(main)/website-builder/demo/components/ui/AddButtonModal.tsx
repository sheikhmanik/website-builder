"use client";

import { useState } from "react";
import { X, Book, Utensils, Images, Mail, HelpCircle, Handshake, Sparkle, LocateFixed, Settings, Star, Quote, Edit3, CalendarClock, UserPlus } from "lucide-react";
import { Comp } from "../home/Homepage";
import { usePages } from "../store/usePages";
import { useRouter } from "next/navigation";
import { useWebsiteHistory } from "../store/websiteHistory";
import { usePageContent } from "../store/PageContent";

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

  const { current } = useWebsiteHistory();
  const { updateSection } = usePageContent();

  const [selectedName, setSelectedName] = useState<Comp | null>(null);
  const [addSection, setAddSection] = useState<"name" | "layout" | "page">("name");
  const [selectedLayout, setSelectedLayout] = useState<Comp | null>(null);
  
  const { addPage } = usePages();
  const router = useRouter();
  const [isCreated, setIsCreated] = useState(false);
  const [pageData, setPageData] = useState({
    name: "",
    label: "",
    title: "",
    description: "",
    keywords: "",
  });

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
  }

  const handleCreatePage = () => {
    if (!pageData.name.trim()) return alert("Please enter a page name.");
    addPage(pageData.name);
    setIsCreated(true);
  };

  const handleChange = (key: string, value: string) => {
    setPageData((prev) => ({ ...prev, [key]: value }));
  };

  const handleBuildPage = async () => {
    try {
      
      const pageUrl = pageData.name.toLowerCase().replace(/\s+/g, "-");

      const commonPages = [
        "about",
        "contact",
        "home",
        "services",
        "blog",
        "gallery",
        "menu",
        "testimonial",
        "map",
      ];

      const existingPage = current?.find(
        (sec: any) =>
          sec.sectionName.toLowerCase() === pageUrl.toLowerCase() ||
          commonPages.includes(sec.sectionName.toLowerCase())
      );

      if (existingPage) {
        alert(`Page "${pageData.name}" already exists. Opening it now.`);
        router.push(`/website-builder/demo/${pageUrl}`);
        return;
      }

      updateSection(pageUrl, "data", {
        name: pageData.name,
        slug: pageUrl,
        label: pageData.label || "",
        title: pageData.title || "",
        description: pageData.description || "",
        keywords: pageData.keywords || "",
        createdAt: new Date().toISOString(),
        Hero: {
          layout: 3,
          header: "Welcome to " + pageData.name,
          subHeader: "This is your new page.",
          heroImg:
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/58bd0e556e7c491caf167e61881c2758.jpg",
        },
        Comp1: {
          layout: 1,
          header: "Echoes Beyond the Horizon",
          subHeader:
            "No one remembers when the signal first appeared — faint, rhythmic, and older than language itself. Some say it’s a call, others think it’s a memory of something that never happened.",
          image:
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/450466fbbc4247bab020f44c4d8570b8.jpg",
          foundingHeader: "The Awakening of Dust",
          foundingStory1:
            "In the forgotten district of Vehlis, long after the skies turned copper, a handful of wanderers gathered around an obsidian monument humming with static. They claimed the monument responded to thought — bending faint echoes of time into visible strands of light. No record remains of their language, but the inscriptions left behind seem to describe a moment where silence itself began to pulse.",
          foundingStory2:
            "Centuries later, explorers rediscovered the monument buried beneath glass dunes. When they touched its surface, the surrounding air resonated with patterns identical to a heartbeat. Some believed it was the world’s memory rebooting — others, that something ancient was finally waking. Whatever it was, the story of Vehlis became the first known trace of the Resonant Age — an age where even shadows could dream.",
        }
      });

      const navbarData = current?.find((section: any) => section.sectionName === "navbar")?.data?.navbarData;
      const existingNavItem = navbarData?.navbarItems;

      updateSection("navbar", "navbarData", {
        ...navbarData,
        navbarItems: [
          ...existingNavItem,
          {
            href: "/" + pageUrl,
            label: pageData.label,
            title: pageData.title,
            description: pageData.description,
            keywords: pageData.keywords
          }
        ]
      });
      
      router.push(`/website-builder/demo/${pageUrl}`);

      setSelectedName(null);
      setSelectedLayout(null);
      isOpen = false;

    } catch (error) {
      console.error("Failed to create page:", error);
      alert("Something went wrong while building the page.");
      
      setSelectedName(null);
      setSelectedLayout(null);
      isOpen = false;

    } finally {
      setSelectedName(null);
      setSelectedLayout(null);
      isOpen = false;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-3">
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl w-[520px] max-w-full p-6">

        <div className="flex items-center justify-between">
          <p className="text-xl font-semibold text-gray-800 text-center flex items-center justify-center rounded-l-md">
            Add a New Page/Section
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
            className={`${addSection === "layout" ? "bg-blue-500 text-white" : "bg-white text-blue-500"} text-lg font-semibold text-center tracking-wide w-full py-2 cursor-pointer`}
            onClick={() => {setAddSection("layout"); setSelectedName(null)}}
          >
            By Layout
          </button>
          <button
            className={`${addSection === "page" ? "bg-blue-500 text-white" : "bg-white text-blue-500"} text-lg font-semibold text-center tracking-wide w-full py-2 cursor-pointer rounded-r-md`}
            onClick={() => {setAddSection("page"); setSelectedName(null)}}
          >
            + Pages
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
                    <div className="flex flex-col w-1/2">
                      <div className="w-full h-24 border border-gray-400 rounded-lg flex items-center justify-center">
                        <p className="text-xs">text</p>
                      </div>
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
                    <div className="flex flex-col w-1/2">
                      <div className="w-full h-24 border border-gray-400 rounded-lg flex items-center justify-center">
                        <p className="text-xs">text</p>
                      </div>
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
                    <div className="flex flex-col w-full">
                      <div className="w-full h-12 border border-gray-400 rounded-lg flex items-center justify-center">
                        <p className="text-xs">text</p>
                      </div>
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
                      <div className="flex flex-col w-full">
                        <div className="w-full h-20 border border-gray-400 rounded-lg flex items-center justify-center">
                          <p className="text-xs">text</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          
          </div>
        )}

        {addSection === "page" && (
          <div className="w-full space-y-5 max-h-[60vh] overflow-y-auto p-2 text-black">
            <div className="w-full space-y-5 max-h-[60vh] overflow-y-auto p-2 text-black">
              {!isCreated ? (
                // ===== BEFORE PAGE CREATION =====
                <div className="flex flex-col gap-3 bg-white border p-3 rounded shadow-sm">
                  <h3 className="font-semibold text-lg">Create a new page</h3>
                  <input
                    type="text"
                    value={pageData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Enter new page name"
                    className="border px-3 py-2 rounded"
                  />
                  <button
                    onClick={handleCreatePage}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    + Create Page
                  </button>
                </div>
              ) : (
                // ===== AFTER PAGE CREATION =====
                <div className="space-y-4">
                  <div className="mt-2 flex flex-col gap-2 bg-white border p-3 rounded shadow-sm w-full">
                    <div className="flex flex-col gap-1">
                      <p className="text-sm">Page Display Name</p>
                      <input
                        type="text"
                        value={pageData.label}
                        onChange={(e) => handleChange("label", e.target.value)}
                        className="border px-2 py-1 rounded"
                        placeholder="Enter menu display name"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <p className="text-sm">Page Title</p>
                      <input
                        type="text"
                        value={pageData.title}
                        onChange={(e) => handleChange("title", e.target.value)}
                        className="border px-2 py-1 rounded"
                        placeholder="Enter page title"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <p className="text-sm">Meta / Page Description (optional)</p>
                      <textarea
                        value={pageData.description}
                        onChange={(e) => handleChange("description", e.target.value)}
                        className="border px-2 py-1 rounded min-h-[80px] resize-y"
                        placeholder="Enter page description"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <p className="text-sm">Meta / Page Keywords (optional)</p>
                      <textarea
                        value={pageData.keywords}
                        onChange={(e) => handleChange("keywords", e.target.value)}
                        className="border px-2 py-1 rounded min-h-[60px] resize-y"
                        placeholder="Enter keywords (comma separated)"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleBuildPage}
                    className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    🚀 Build Page
                  </button>
                </div>
              )}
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
