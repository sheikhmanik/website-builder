"use client";

import Image from "next/image";
//import food from "@/public/images/foods.png";
import { useState } from "react";
import AddDashedButton from "../ui/AddDashedButton";
import { RotateCw } from "lucide-react";

export default function Hero() {
  const [layout, setLayout] = useState<number>(1);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 3) + 1);
  }

  const [header1, setHeader1] = useState("Customer testimonials");
  const [header2, setHeader2] = useState("Happy Customer Speak");
  const [editingField, setEditingField] = useState<
    "header1" | "header2" | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleEditClick(field: "header1" | "header2") {
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (editingField === "header1") {
      setHeader1(newValue);
    } else if (editingField === "header2") {
      setHeader2(newValue);
    }
  }

  return (
    <div className="relative">
      <div className="absolute top-4 left-0 right-9 z-40">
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
              className="text-orange-400 text-md border border-transparent hover:border-dashed hover:border-gray-300 p-1"
              onClick={() => handleEditClick("header1")}
              dangerouslySetInnerHTML={{ __html: header1 }}
            />
            <h2
              className="text-2xl sm:text-3xl font-bold max-w-sm border border-transparent hover:border-dashed hover:border-gray-300 p-1"
              onClick={() => handleEditClick("header2")}
              dangerouslySetInnerHTML={{ __html: header2 }}
            />
            <AddDashedButton />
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
                  className="text-sm uppercase tracking-widest text-orange-300 border border-transparent hover:border-dashed hover:border-gray-300 p-1"
                  onClick={() => handleEditClick("header1")}
                  dangerouslySetInnerHTML={{ __html: header1 }}
                />
              </div>
              <h2
                className="text-2xl sm:text-3xl font-bold mb-4 border border-transparent hover:border-dashed hover:border-gray-300 p-1"
                onClick={() => handleEditClick("header2")}
                dangerouslySetInnerHTML={{ __html: header2 }}
              />
              <AddDashedButton />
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
              className="text-orange-300 text-center border border-transparent hover:border-dashed hover:border-gray-300 p-1"
              onClick={() => handleEditClick("header1")}
              dangerouslySetInnerHTML={{ __html: header1 }}
            />
            <h2
              className="text-2xl sm:text-3xl font-bold max-w-sm text-center border border-transparent hover:border-dashed hover:border-gray-300 p-1"
              onClick={() => handleEditClick("header2")}
              dangerouslySetInnerHTML={{ __html: header2 }}
            />
            <AddDashedButton />
          </div>
        </div>
      )}
    </div>
  );
}
