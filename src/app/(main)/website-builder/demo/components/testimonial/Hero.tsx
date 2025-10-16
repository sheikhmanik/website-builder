"use client";

import { useEffect, useState } from "react";
import AddDashedButton from "../ui/CustomButton";
import EditModal from "../ui/EditModal";
import { RotateCw } from "lucide-react";
import { usePageContent } from "../store/PageContent";
import axios from "axios";
import { testimonialMetadata } from "../metadata/testimonial";
import { useFont, availableFonts } from "../store/FontContext";

export default function Hero() {

  const { primary, secondary } = useFont();
  const [metadata, setMetadata] = useState(testimonialMetadata);

  const [layout, setLayout] = useState<number>(1);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 3) + 1);
  }

  const [header, setHeader] = useState("Customer testimonials");
  const [subHeader, setSubHeader] = useState("Happy Customer Speak");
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
    });
  }, [layout, header, subHeader]);

  return (
    <div className="relative">
      <div className="absolute top-4 left-0 right-9 z-30">
        <div className="container mx-auto flex justify-end">
          <button
            onClick={regenerate}
            className="bg-orange-500 text-white text-[.8rem] sm:text-[.9rem] px-2 py-1 sm:px-4 sm:py-2 rounded shadow-lg hover:bg-orange-600 transition cursor-pointer"
          >
            <RotateCw size={16} />
          </button>
        </div>
      </div>

      {layout === 1 && (
        <div className="relative w-full h-[300px]">
          <img
            src={"/images/foods.png"}
            alt="Testimonial Image"
            className="w-full h-full object-cover blur-xs border-b-2 border-orange-300"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent"></div>

          <div className="absolute container mx-auto inset-0 flex flex-col items-start justify-center text-white gap-2 sm:gap-3 px-5">
            <h1
              className={`${availableFonts[primary].className} text-orange-400 text-md border border-transparent hover:border-dashed hover:border-gray-300 p-1`}
              onClick={() => handleEditClick("header")}
              dangerouslySetInnerHTML={{ __html: header }}
            />
            <h2
              className={`${availableFonts[secondary].className} text-2xl sm:text-3xl font-bold max-w-sm border border-transparent hover:border-dashed hover:border-gray-300 p-1`}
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
        <div className="relative w-full h-[300px]">
          <img
            src={"/images/foods.png"}
            alt="Testimonial Image"
            className="w-full h-full object-cover border-b-2 border-orange-300"
          />
          <div className="absolute inset-0 bg-black/40"></div>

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
            src={"/images/foods.png"}
            alt="Testimonial Image"
            className="w-full h-full object-cover border-b-2 border-orange-300"
          />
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
    </div>
  );
}
