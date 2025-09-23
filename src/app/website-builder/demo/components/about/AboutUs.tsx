"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import EditModal from "../ui/EditModal";
import { RotateCw, SquarePen, Save, Upload, Plus, ArrowUp, ArrowDown, Trash } from "lucide-react";
import axios from "axios";
import { useTheme } from "../theme/ThemeContext";
import { debounce } from "lodash";
import ImageBoard from "../ui/ImageBoard";

export default function AboutUs() {

    const { theme } = useTheme();

    const [layout, setLayout] = useState<number>(1);

    function regenerate() {
        setLayout(prevLayout => (prevLayout % 3) + 1);
    }

    const [header, setHeader] = useState("What we stand for?");
    const [subHeader, setSubHeader] = useState("Indulge in a culinary journey, where flavors and traditions blend seamlessly to create memorable dining experiences. Our passion for authentic cuisine and warm hospitality sets us apart.");
    const [foundingHeader, setFoundingHeader] = useState("📜 The Beginning")
    const [foundingStory1, setFoundingStory1] = useState<string>(
        "Founded in 1995 by Chef Antonio Rossi, our restaurant started as a humble family-owned eatery in the heart of the city. Driven by a deep passion for authentic culinary traditions, Chef Antonio dedicated himself to crafting dishes that celebrated time-honored recipes handed down through generations. The first years were a challenge, but through unwavering commitment to quality ingredients and heartfelt service, the restaurant began to gain recognition among local food enthusiasts."
    );
    const [foundingStory2, setFoundingStory2] = useState<string>(
        "As our reputation grew, so did our vision. By 2005, we expanded our menu to blend classic dishes with modern culinary techniques, offering a unique fusion that attracted food lovers from around the region. Today, we continue to honor our roots while innovating for the future, aiming to be a global destination for those seeking an unforgettable dining experience. Our story is not just about food, but about creating moments of joy, community, and cultural connection."
    );
    const [image, setImage] = useState<string>("https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/450466fbbc4247bab020f44c4d8570b8.jpg");
    const [editingField, setEditingField] = useState<"header" | "subHeader" | "foundingHeader" | "foundingStory1" | "foundingStory2" | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);

    function handleEditClick(field: "header" | "subHeader" | "foundingHeader" | "foundingStory1" | "foundingStory2" ) {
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

    async function sendAboutUsData() {
        
        const payload = {
            content: {
                sectionName: "aboutus",
                layout,
                header,
                subHeader,
                image,
                foundingHeader,
                foundingStory1,
                foundingStory2,
            },
        };
        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/update",
                payload,
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );
        } catch (error: any) {
            if (error.response) {
                console.error(
                    "Error sending data:",
                    `Status: ${error.response.status}, Response:`,
                    error.response.data
                );
            } else {
                console.error("Error sending data:", error.message);
            }
        }
    }

    const debouncedSave = useCallback(debounce(sendAboutUsData, 1000), [
        layout,
        header,
        subHeader,
        image,
        foundingHeader,
        foundingStory1,
        foundingStory2,
    ]);

    useEffect(() => {
        debouncedSave();
    }, [layout, header, subHeader, image, foundingHeader, foundingStory1, foundingStory2]);
    

    return (
        <div style={{ backgroundColor: theme["--background"], color: theme["--text"] }}>
        <div className="relative container mx-auto py-15 px-5">

            <div className="relative container mx-auto">
                <div className="absolute right-0 flex bg-orange-500 rounded z-30">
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
                <div className="mt-20 my-12 px-10 py-14 rounded-3xl shadow-lg mx-auto"
                    style={{ backgroundColor: theme["--card"], color: theme["--card-text"] }}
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
                    <div className="border-l-4 border-orange-500 pl-8 space-y-12">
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
                    <div
                        className="w-full flex-1 relative overflow-hidden"
                    >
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
                    style={{ backgroundColor: theme["--card"], color: theme["--card-text"] }}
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

                    <div className="bg-black/5 mb-8 p-6 rounded-lg shadow-inner hover:shadow-md transition-shadow"
                        // style={{ backgroundColor: theme["--button-bg"], color: theme["--button-text"] }}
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

                    <div className="bg-black/5 p-6 rounded-lg shadow-inner hover:shadow-md transition-shadow"
                        // style={{ backgroundColor: theme["--button-bg"], color: theme["--button-text"] }}
                    >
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
                <div
                    className="flex flex-col items-stretch lg:flex-row gap-10"
                >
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
                </div>
                <div className="my-12 px-10 py-14 rounded-3xl shadow-lg mx-auto"
                    style={{ backgroundColor: theme["--card"], color: theme["--card-text"] }}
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
                    <div className="border-l-4 border-orange-500 pl-8 space-y-12">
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
                onSelectImage={(imgUrl) => setImage(imgUrl)}
            />

        </div>
        </div>
    )
}