"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { RotateCw, SquarePen, Upload, Plus, ArrowUp, ArrowDown, Trash, WandSparkles, FilePlus2 } from "lucide-react";
import axios from "axios";
import EditModal from "../../ui/EditModal";
import { debounce } from "lodash";
import { useTheme } from "../../theme/ThemeContext";
import { SectionProps } from "../Homepage";
import ImageBoard from "../../ui/ImageBoard";
import { usePageContent } from "../../store/PageContent";

export default function Commitment({ openModalButton, movePosition, deleteComponent }: SectionProps) {

    const { theme } = useTheme();

    const [layout, setLayout] = useState<number>(1);

    function regenerate() {
        setLayout(prevLayout => (prevLayout % 3) + 1);
    }

    const [header, setHeader] = useState("Our Commitment to Excellence");
    const [subHeader, setSubHeader] = useState("We are dedicated to crafting exceptional culinary experiences that tantalize your taste buds and leave you craving for more. Our passion for quality and innovation sets us apart.");
    const [image, setImage] = useState<string>("https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/effe68a16a1b4daf85c39b5f592e9ab4.jpg");
    const [editingField, setEditingField] = useState<"header" | "subHeader" | "email" | "address" | "number" | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);
    const [dataFetched, setDataFetched] = useState(false);

    async function fetchHomepageCommitmentData() {
    try {
        const res = await axios.post(
        "https://api.fuvii.com/website/content/get",
        {
            headers: {
            "Content-Type": "application/json",
            },
        }
        );

        const homepage = res.data.find(
        (section: any) => section.sectionName === "homepage"
        );
        const commitmentData = homepage.data.commitment;

        if (commitmentData) {
        setLayout(commitmentData.layout);
        setHeader(commitmentData.header);
        setSubHeader(commitmentData.subHeader);
        setImage(commitmentData.image);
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
        fetchHomepageCommitmentData();
    }, []);

    const { updateSection } = usePageContent();

    useEffect(() => {
        if (!dataFetched) return;
        updateSection("homepage", "commitment", {
            layout,
            header,
            subHeader,
            image,
        });
    }, [layout, header, subHeader, image, dataFetched]);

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
        setIsModalOpen(false);
    }

    return (
        <div className="text-[var(--text)] py-10 px-3">

            <div className="relative container mx-auto">
                <div className="absolute right-0 flex bg-orange-500 rounded z-30">
                    {[
                        { icon: <RotateCw size={15} />, tooltip: "Regenerate", onClick: regenerate },
                        { icon: <FilePlus2 size={15} />, tooltip: "Add Section", onClick: () => openModalButton("commitment") },
                        { icon: <ArrowUp size={15} />, tooltip: "Move Up", onClick: () => movePosition("commitment", "up") },
                        { icon: <ArrowDown size={15} />, tooltip: "Move Down", onClick: () => movePosition("commitment", "down") },
                        { icon: <Trash size={15} />, tooltip: "Delete", onClick: () => deleteComponent("commitment") },
                        { icon: <WandSparkles size={15} />, tooltip: "Edit With Ai", onClick: () => console.log("This button is for Ai") },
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

            {layout === 1 && (
                <div style={{ backgroundColor: theme["--card"], color: theme["--card-text"] }} className="relative container mx-auto w-full flex items-center justify-center py-15 rounded-2xl">
                    <div className="relative z-10 flex flex-col items-center text-center px-6 ">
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
                                className="text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-xl"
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
                    <div className="absolute inset-0 bg-[var(--card)] rounded-2xl"/>
                </div>
            )}            

            {layout === 2 && (
                <div className="relative container mx-auto w-full min-h-[400px] flex items-center justify-center py-10">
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
                                className="text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-xl"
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
                    <div
                        className="absolute inset-0 bg-black/40 rounded-2xl group"
                        onClick={() => document.getElementById("commitmentImg")?.click()}
                    >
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
            )}

            {layout === 3 && (
                <div className="container mx-auto flex flex-col lg:flex-row items-center gap-5 lg:gap-10 px-3">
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
                                    className="text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start"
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
                        <div className="relative group w-full min-h-[300px] lg:min-h-[400px] rounded-xl">
                            <Image
                                fill
                                src={image}
                                alt="About Us"
                                className="object-cover w-full h-full rounded-xl"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-xl">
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
                    : ""
                }
            />

            <ImageBoard
                isOpen={isImageModalOpen}
                onClose={() => setIsImageModalOpen(false)}
                onSelectImage={(img) => setImage(img)}
            />

        </div>
    )
}