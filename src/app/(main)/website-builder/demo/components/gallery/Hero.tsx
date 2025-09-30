"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import EditModal from "../ui/EditModal";
import { ArrowDown, ArrowUp, Plus, RotateCw, Save, SquarePen, Trash, Upload } from "lucide-react";
import { debounce } from "lodash";
import ImageBoard from "../ui/ImageBoard";
import { usePageContent } from "../store/PageContent";
import axios from "axios";
import { Metadata } from "next";

export const galleryMetadata: Metadata = {
    title: "Gallery",
    description: "Learn more about our company and team.",
    keywords: "about, company, team",
};

export default function Hero() {

    const [layout, setLayout] = useState<number>(1);

    function regenerate() {
        setLayout(prevLayout => (prevLayout % 3) + 1);
    }

    const [header, setHeader] = useState("culinary delights");
    const [subHeader, setSubHeader] = useState("Explore Exquisite Cuisine");
    const [image, setImage] = useState<string>("https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c403455083d1429e8e3203cb7382dba9.jpg");
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);
    const [editingField, setEditingField] = useState<"header" | "subHeader" | null>(null);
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

    async function fetchHeroData() {
        try {
            const res = await axios.post("https://api.fuvii.com/website/content/get", {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            const gallery = res.data.find(
                (section: any) => section.sectionName === "gallery"
            );

            const heroData = gallery?.data.hero;
            console.log(heroData);

            if (heroData) {
                setLayout(heroData.layout);
                setHeader(heroData.header);
                setSubHeader(heroData.subHeader);
                setImage(heroData.image);
            }
        } catch (error: any) {
            if (error.response) {
                console.error(
                    "Error fetching hero data:",
                    `Status: ${error.response.status}, Response:`,
                    error.response.data
                );
            } else {
                console.error("Error fetching hero data:", error.message);
            }
        }

        setDataFetched(true);
    }

    useEffect(() => {
        fetchHeroData();
    }, []);

    useEffect(() => {
        if (!dataFetched) return;
        updateSection("gallery", "hero", { 
            layout, header, subHeader, image 
        });
    }, [layout, header, subHeader, image]);

    return (
        <>

            <div className="relative container mx-auto">
                <div className="absolute top-15 right-4 flex bg-orange-500 rounded z-30">
                    {[
                        { icon: <RotateCw size={15} />, tooltip: "Regenerate", onClick: regenerate },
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

            {layout === 1 && (
                <div className="relative w-full h-[350px] flex items-center justify-center">
                    <Image
                        fill
                        src={image}
                        alt="Testimonial Image"
                        className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

                    <div className="absolute z-10 bg-black/50 backdrop-blur-md rounded-2xl p-6 text-center max-w-lg mx-auto">
                        <div className="relative group">
                            <h1
                                className="text-orange-400 text-lg font-semibold border border-transparent hover:border-dashed hover:border-gray-300"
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
                            <h2
                                className="text-xl font-bold text-white mt-1 border border-transparent hover:border-dashed hover:border-gray-300"
                                onClick={() => handleEditClick("subHeader")}
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                            <SquarePen
                                size={24}
                                className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                onClick={() => handleEditClick("header")}
                            />
                        </div>
                    </div>
                    <div className="absolute right-1/2 left-1/2 top-10 flex items-center justify-center">
                        <div
                            className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                            onClick={() => setIsImageModalOpen(true)}
                        >
                            <Upload size={28} className="text-white" />
                        </div>
                    </div>
                </div>
            )}

            {layout === 2 && (
            <div className="relative w-full h-[300px]">
                
                <Image
                    fill
                    src={image}
                    alt="Testimonial Image"
                    className="w-full h-full object-cover border-b-2 border-orange-300"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

                <div className="absolute inset-x-0 bottom-4 container mx-auto px-5 text-white flex flex-col gap-3">
                    <div className="relative group">
                        <p
                            className="text-orange-400 text-md border border-transparent hover:border-dashed hover:border-gray-300 p-1"
                            onClick={() => handleEditClick("header")}
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                        <SquarePen
                            size={22}
                            className="absolute -top-6 left-0 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("header")}
                        />
                    </div>

                    <div className="relative group">
                        <p
                            className="text-2xl sm:text-3xl font-bold max-w-md border border-transparent hover:border-dashed hover:border-gray-300 p-1"
                            onClick={() => handleEditClick("subHeader")}
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                        <SquarePen
                            size={22}
                            className="absolute -top-6 left-0 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("subHeader")}
                        />
                    </div>
                </div>

                <div className="absolute right-1/2 left-1/2 top-10 flex items-center justify-center">
                    <div
                        className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                        onClick={() => setIsImageModalOpen(true)}
                    >
                        <Upload size={28} className="text-white" />
                    </div>
                </div>
                
            </div>
            )}

            {layout === 3 && (
                <div className="relative w-full h-screen">
                    <Image
                        fill
                        src={image}
                        alt="Testimonial Image"
                        className="w-full h-full object-cover border-b-2 border-orange-300"
                    />
                    <div className="absolute inset-0 bg-black/50"></div>

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-3">
                        <div className="relative group">
                            <h1
                                className="text-orange-400 text-lg sm:text-2xl font-semibold border border-transparent hover:border-dashed hover:border-gray-300 p-1"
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
                            <h2
                                className="text-2xl sm:text-4xl font-bold text-white mt-2 border border-transparent hover:border-dashed hover:border-gray-300 p-1"
                                onClick={() => handleEditClick("subHeader")}
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                            <SquarePen
                                size={24}
                                className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                onClick={() => handleEditClick("header")}
                            />
                        </div>
                    </div>
                    <div className="absolute right-1/2 left-1/2 top-10 flex items-center justify-center">
                        <div
                            className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                            onClick={() => setIsImageModalOpen(true)}
                        >
                            <Upload size={28} className="text-white" />
                        </div>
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
                onSelectImage={(url) => setImage(url)}
            />

        </>
    )
}