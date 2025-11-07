"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { RotateCw, SquarePen, Upload } from "lucide-react";
import { useTheme } from "../../components/store/ThemeContext";
import { availableFonts, useFont } from "../../components/store/FontContext";
import { usePageContent } from "../../components/store/PageContent";
import { useWebsiteHistory } from "../../components/store/websiteHistory";
import EditModal from "../../components/ui/EditModal";
import ImageBoard from "../../components/ui/ImageBoard";

const fallbackData = {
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
};

interface Comp1Props {
  Comp1: any,
  PageName: string,
}

export default function CompOne({ Comp1, PageName }: Comp1Props) {

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, updateSection } = usePageContent();

  // const { current } = useWebsiteHistory();
  // const AboutPage = current?.find((section: any) => section.sectionName === "about");
  // const About = AboutPage?.data?.aboutus;

  const [layout, setLayout] = useState<number>(Comp1.layout ?? fallbackData.layout);
  const [header, setHeader] = useState(Comp1.header ?? fallbackData.header);
  const [subHeader, setSubHeader] = useState(Comp1.subHeader ?? fallbackData.subHeader);
  const [foundingHeader, setFoundingHeader] = useState(Comp1.foundingHeader ?? fallbackData.foundingHeader);
  const [foundingStory1, setFoundingStory1] = useState<string>(Comp1.foundingStory1 ?? fallbackData.foundingStory1);
  const [foundingStory2, setFoundingStory2] = useState<string>(Comp1.foundingStory2 ?? fallbackData.foundingStory2);
  const [image, setImage] = useState<string>(Comp1.image ?? fallbackData.image);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 3) + 1);
  }

  const [editingField, setEditingField] = useState<
    | "header"
    | "subHeader"
    | "foundingHeader"
    | "foundingStory1"
    | "foundingStory2"
    | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  function handleEditClick(
    field:
      | "header"
      | "subHeader"
      | "foundingHeader"
      | "foundingStory1"
      | "foundingStory2"
  ) {
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (editingField === "header") {
      setHeader(newValue);
    } else if (editingField === "subHeader") {
      setSubHeader(newValue);
    } else if (editingField === "foundingHeader") {
      setFoundingHeader(newValue);
    } else if (editingField === "foundingStory1") {
      setFoundingStory1(newValue);
    } else if (editingField === "foundingStory2") {
      setFoundingStory2(newValue);
    }
    setIsModalOpen(false);
    setEditingField(null);
  }

  // useEffect(() => {
  //   if (homepageDataFetched && About) {

  //     setLayout(About.layout);
  //     setHeader(About.header);
  //     setSubHeader(About.subHeader);
  //     setImage(About.image);
  //     setFoundingHeader(About.foundingHeader);
  //     setFoundingStory1(About.foundingStory1);
  //     setFoundingStory2(About.foundingStory2);
  //   }
  // }, [About]);

  useEffect(() => {
    if (homepageDataFetched) {
      updateSection(PageName, "data", {
        Comp1: {
          layout,
          header,
          subHeader,
          image,
          foundingHeader,
          foundingStory1,
          foundingStory2,
        }
      });
    }
  }, [
    layout,
    header,
    subHeader,
    image,
    foundingHeader,
    foundingStory1,
    foundingStory2,
    homepageDataFetched
  ]);

  return (
    <div
      style={{ backgroundColor: theme["--background"], color: theme["--text"] }}
    >
      <div className="relative container mx-auto py-15 px-5 max-w-[1280px]">
        
        <div className="relative container mx-auto top-10">
          <div className="absolute right-0 flex bg-fuviiblue rounded z-30">
            {[
              {
                icon: <RotateCw size={15} />,
                tooltip: "Regenerate new design",
                onClick: regenerate,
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

        <div className="pt-20">
          
          {layout === 1 && (
            <>
              <div className="relative  w-full min-h-[400px] flex items-center justify-center py-10">
                <Image
                  fill
                  src={image}
                  alt="About Us"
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
              <div
                className="mt-20 my-12 px-10 py-14 rounded-3xl shadow-lg mx-auto"
                style={{
                  backgroundColor: theme["--card"],
                  color: theme["--card-text"],
                }}
              >
                <div className="relative group">
                  <h2
                    className="text-3xl font-bold text-center mb-8 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                    dangerouslySetInnerHTML={{ __html: foundingHeader }}
                    onClick={() => handleEditClick("foundingHeader")}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick("foundingHeader")}
                  />
                </div>
                <div className={`${availableFonts[secondary].className} border-l-4 border-orange-500 pl-8 space-y-12`}>
                  <div className="p-4 bg-black/5 rounded-xl">
                    <div className="relative group">
                      <p
                        className="leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                        dangerouslySetInnerHTML={{ __html: foundingStory1 }}
                        onClick={() => handleEditClick("foundingStory1")}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("foundingStory1")}
                      />
                    </div>
                  </div>
                  <div className="p-4 bg-black/5 rounded-xl">
                    <div className="relative group">
                      <p
                        className="leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                        dangerouslySetInnerHTML={{ __html: foundingStory2 }}
                        onClick={() => handleEditClick("foundingStory2")}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("foundingStory2")}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {layout === 2 && (
            <>
              <div className="flex flex-col lg:flex-row items-center gap-10">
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
                  </div>
                </div>
                <div className="w-full flex-1 relative overflow-hidden">
                  <div className="relative group w-full min-h-[300px] lg:min-h-[400px]">
                    <Image
                      fill
                      src={image}
                      alt="About Us"
                      className="object-cover w-full h-full border border-transparent group-hover:border-dashed group-hover:border-gray-500"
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
              </div>
              <div
                className="mt-20 my-12 px-6 py-10 rounded-2xl shadow-lg w-full mx-auto"
                style={{
                  backgroundColor: theme["--card"],
                  color: theme["--card-text"],
                }}
              >
                <div className="relative group">
                  <h2
                    className="text-3xl font-bold text-center mb-8 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                    dangerouslySetInnerHTML={{ __html: foundingHeader }}
                    onClick={() => handleEditClick("foundingHeader")}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick("foundingHeader")}
                  />
                </div>

                <div
                  className={`${availableFonts[secondary].className} bg-black/5 mb-8 p-6 rounded-lg shadow-inner hover:shadow-md transition-shadow`}
                >
                  <div className="relative group">
                    <p
                      className="leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                      dangerouslySetInnerHTML={{ __html: foundingStory1 }}
                      onClick={() => handleEditClick("foundingStory1")}
                    />
                    <SquarePen
                      size={24}
                      className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("foundingStory1")}
                    />
                  </div>
                </div>

                <div className={`${availableFonts[secondary].className} bg-black/5 p-6 rounded-lg shadow-inner hover:shadow-md transition-shadow`}>
                  <div className="relative group">
                    <p
                      className="leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1"
                      dangerouslySetInnerHTML={{ __html: foundingStory2 }}
                      onClick={() => handleEditClick("foundingStory2")}
                    />
                    <SquarePen
                      size={24}
                      className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("foundingStory2")}
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {layout === 3 && (
            <>
              <div className="flex flex-col items-stretch lg:flex-row gap-10">
                <div className="flex-1 relative overflow-hidden min-h-[400px] group">
                  <Image
                    fill
                    src={image}
                    alt="About Us"
                    className="object-cover w-full h-full border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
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
                  </div>
                </div>
              </div>
              <div
                className="my-12 px-10 py-14 rounded-3xl shadow-lg mx-auto"
                style={{
                  backgroundColor: theme["--card"],
                  color: theme["--card-text"],
                }}
              >
                <div className="relative group">
                  <h2
                    className="text-3xl font-bold text-center mb-8 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                    dangerouslySetInnerHTML={{ __html: foundingHeader }}
                    onClick={() => handleEditClick("foundingHeader")}
                  />
                  <SquarePen
                    size={24}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() => handleEditClick("foundingHeader")}
                  />
                </div>
                <div className={`${availableFonts[secondary].className} border-l-4 border-orange-500 pl-8 space-y-12`}>
                  <div className="p-4 bg-black/5 rounded-xl">
                    <div className="relative group">
                      <p
                        className="leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                        dangerouslySetInnerHTML={{ __html: foundingStory1 }}
                        onClick={() => handleEditClick("foundingStory1")}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("foundingStory1")}
                      />
                    </div>
                  </div>
                  <div className="p-4 bg-black/5 rounded-xl">
                    <div className="relative group">
                      <p
                        className="leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                        dangerouslySetInnerHTML={{ __html: foundingStory2 }}
                        onClick={() => handleEditClick("foundingStory2")}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("foundingStory2")}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </>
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
              : editingField === "foundingHeader"
              ? foundingHeader
              : editingField === "foundingStory1"
              ? foundingStory1
              : editingField === "foundingStory2"
              ? foundingStory2
              : ""
          }
        />

        <ImageBoard
          isOpen={isImageModalOpen}
          onClose={() => setIsImageModalOpen(false)}
          onSelectImage={(imgUrl: string) => setImage(imgUrl)}
        />
      </div>
    </div>
  );
}
