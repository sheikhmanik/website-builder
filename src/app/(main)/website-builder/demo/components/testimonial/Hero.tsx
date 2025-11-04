"use client";

import { useEffect, useState } from "react";
import AddDashedButton from "../ui/CustomButton";
import EditModal from "../ui/EditModal";
import { RotateCw, Upload } from "lucide-react";
import { usePageContent } from "../store/PageContent";
import axios from "axios";
import { testimonialMetadata } from "../metadata/testimonial";
import { useFont, availableFonts } from "../store/FontContext";
import Image from "next/image";
import ImageBoard from "../ui/ImageBoard";

export default function Hero() {

  const { primary, secondary } = useFont();
  const [metadata, setMetadata] = useState(testimonialMetadata);

  const [layout, setLayout] = useState<number>(1);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 3) + 1);
  }

  const [header, setHeader] = useState("Customer testimonials");
  const [subHeader, setSubHeader] = useState("Happy Customer Speak");
  const [heroImg, setHeroImg] = useState<string>(
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6cd45e20265b43f7aca473fdaf655ff1.jpg"
  );
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  const [editingField, setEditingField] = useState<
    "header" | "subHeader" | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const { updateSection } = usePageContent();

  const [dataFetched, setDataFetched] = useState(false);

  async function fetchReviewData() {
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

      const testimonial = res.data.find(
        (section: any) => section.sectionName === "testimonial"
      );

      const heroSection = testimonial?.data?.heroSection;

      if (heroSection) {
        setLayout(heroSection.layout);
        setHeader(heroSection.header);
        setSubHeader(heroSection.subHeader);
        setHeroImg(heroSection.heroImg);
      }
    } catch (error: any) {
      if (error.response) {
        console.error(
          "Error fetching data:",
          `Status: ${error.response.status}, Response:`,
          error.response.data
        );
      } else {
        console.error("Error fetching data:", error.message);
      }
    }

    setDataFetched(true);
  }

  useEffect(() => {
    fetchReviewData();
  }, []);

  useEffect(() => {
    if (!dataFetched) return;
    updateSection("testimonial", "heroSection", {
      layout,
      header,
      subHeader,
      heroImg,
    });
  }, [layout, header, subHeader, heroImg]);

  return (
    <div className="relative">

      <div className="relative container mx-auto top-10">
        <div className="absolute top-15 right-3 flex bg-fuviiblue rounded z-30">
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

      {layout === 1 && (
        <div className="relative w-full h-[350px]">
          <div className="relative w-full">
            <div className="relative w-full h-[350px] overflow-hidden">
              <Image
                width={1000}
                height={1000}
                alt="Testimonial Banner"
                src={heroImg}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
              <div
                className="z-10 bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                onClick={() => setIsImageModalOpen(true)}
              >
                <Upload size={28} className="text-white" />
              </div>
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent"></div>

          <div className="absolute container mx-auto inset-0 flex flex-col items-start justify-center text-white gap-2 sm:gap-3 px-5 w-full">
            <h1
              className={`${availableFonts[primary].className} w-full text-orange-400 text-md border border-transparent hover:border-dashed hover:border-gray-300 p-1`}
              onClick={() => handleEditClick("header")}
              dangerouslySetInnerHTML={{ __html: header }}
            />
            <h2
              className={`${availableFonts[secondary].className} w-full text-2xl sm:text-3xl font-bold border border-transparent hover:border-dashed hover:border-gray-300 p-1`}
              onClick={() => handleEditClick("subHeader")}
              dangerouslySetInnerHTML={{ __html: subHeader }}
            />
            <AddDashedButton
              isOpen={false}
              onClose={() => {}}
              onSave={() => {}}
            />
          </div>
        </div>
      )}

      {layout === 2 && (
        <div className="relative w-full h-[350px]">
          <div className="relative w-full">
            <div className="w-full h-[350px] overflow-hidden">
              <Image
                width={1000}
                height={1000}
                alt="Testimonial Banner"
                src={heroImg}
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="z-10 absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center justify-center">
              <div
                className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                onClick={() => setIsImageModalOpen(true)}
              >
                <Upload size={28} className="text-white" />
              </div>
            </div>
          </div>

          <div className="absolute container mx-auto inset-0 flex items-center justify-center">
            <div className="bg-black/50 backdrop-blur-sm text-white max-w-md px-5 py-4">
              <div className="flex">
                <h1
                  className={`${availableFonts[primary].className} text-sm uppercase tracking-widest text-orange-300 border border-transparent hover:border-dashed hover:border-gray-300 p-1`}
                  onClick={() => handleEditClick("header")}
                  dangerouslySetInnerHTML={{ __html: header }}
                />
              </div>
              <h2
                className={`${availableFonts[secondary].className} text-2xl sm:text-3xl font-bold mb-4 border border-transparent hover:border-dashed hover:border-gray-300 p-1`}
                onClick={() => handleEditClick("subHeader")}
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
              <AddDashedButton
                isOpen={false}
                onClose={() => {}}
                onSave={() => {}}
              />
            </div>
          </div>
        </div>
      )}

      {layout === 3 && (
        <div className="relative w-full h-screen">
          <img
            src={heroImg}
            alt="Testimonial Image"
            className="w-full h-full object-cover border-b-2 border-orange-300"
          />
          <div className="z-10 absolute bottom-52 left-1/2 -translate-x-1/2 flex items-center justify-center">
            <div
              className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
              onClick={() => setIsImageModalOpen(true)}
            >
              <Upload size={28} className="text-white" />
            </div>
          </div>

          <div className="absolute inset-0 bg-black/50"></div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-3">
            <h1
              className={`${availableFonts[primary].className} text-orange-300 text-center border border-transparent hover:border-dashed hover:border-gray-300 p-1`}
              onClick={() => handleEditClick("header")}
              dangerouslySetInnerHTML={{ __html: header }}
            />
            <h2
              className={`${availableFonts[secondary].className} text-2xl sm:text-3xl font-bold max-w-sm text-center border border-transparent hover:border-dashed hover:border-gray-300 p-1`}
              onClick={() => handleEditClick("subHeader")}
              dangerouslySetInnerHTML={{ __html: subHeader }}
            />
            <AddDashedButton
              isOpen={false}
              onClose={() => {}}
              onSave={() => {}}
            />
          </div>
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
        onClose={() => setIsImageModalOpen(false)}
        onSelectImage={(imgUrl: string) => setHeroImg(imgUrl)}
      />

    </div>
  );
}
