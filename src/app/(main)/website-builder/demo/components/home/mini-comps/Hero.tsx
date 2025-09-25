"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import EditModal from "../../ui/EditModal";
import { FilePlus2, Plus, RotateCw, Save, SquarePen, Trash, Upload, WandSparkles } from "lucide-react";
import axios from "axios";
import { debounce } from "lodash";
import ImageBoard from "../../ui/ImageBoard";
import CustomButton from "../../ui/CustomButton";
import EditButtonModal from "../../ui/EditButtonModal";

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function Hero({ openModalButton }: {openModalButton: () => void}) {

    const [layout, setLayout] = useState<number>(1);
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);

    function regenerate() {
        setLayout(prevLayout => (prevLayout % 3) + 1);
    }

    const [header, setHeader] = useState("Welcome to your restaurant!");
    const [subHeader, setSubHeader] = useState("Explore Exquisite Cuisine");
    const [image, setImage] = useState<string>("https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/00148c36680a4d92b8d570d9c3228b9e.jpg");
    const [editingField, setEditingField] = useState<"header" | "subHeader" | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [isButtonModification, setIsButtonModification] = useState(false);
    const [buttons, setButtons] = useState<CustomButton[]>([]);
    const [editingButtonId, setEditingButtonId] = useState<number | null>(null);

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

    async function sendHeroData() {
        const payload = {
            content: {
                sectionName: "homepageHero",
                layout,
                header,
                subHeader,
                image,
                buttons,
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

    const debouncedSave = useCallback(debounce(sendHeroData, 1000), [
        layout, header, subHeader, image, buttons
    ]);

    useEffect(() => {
        debouncedSave();
    }, [ layout, header, subHeader, image, buttons ]);

    return (
        <>

            <div className="relative container mx-auto">
                <div className="absolute top-13 right-3 flex bg-orange-500 rounded z-30">
                    {[
                        { icon: <RotateCw size={15} />, tooltip: "Regenerate", onClick: regenerate },
                        { icon: <FilePlus2 size={15} />, tooltip: "Add Section", onClick: () => openModalButton() },
                        { icon: <WandSparkles size={15} />, tooltip: "Edit With Ai", onClick: () => console.log("This button is for Ai") },
                        { icon: <Plus size={15} />, tooltip: "Add Button", onClick: () => handleAddButton() },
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
                <div className="relative w-full h-screen">
                    <div
                        className="absolute inset-0 bg-black/40 rounded-2xl group"
                    >
                        <div className="absolute rigth-1/2 left-1/2 top-5 flex items-center justify-center">
                            <div
                                className="bg-orange-500 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer shadow-lg"
                                onClick={() => document.getElementById("heroImg")?.click()}
                            >
                                <Upload size={28} className="text-white" />
                            </div>
                        </div>
                    </div>
                    <Image
                        fill
                        src={image}
                        alt="Testimonial Image"
                        className="w-full h-full object-cover"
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
                                onClick={() => handleEditClick("subHeader")}
                            />
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
                            {buttons.map((button) => (
                                <div key={button.id} className="relative">
                                    <a
                                        style={{ backgroundColor: button.bgColor, color: button.textColor }}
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
                    className="w-full h-full object-cover"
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

                    <div className="flex flex-wrap items-start gap-4">
                        {buttons.map((button) => (
                            <div key={button.id} className="relative">
                                <a
                                    style={{ backgroundColor: button.bgColor, color: button.textColor }}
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
                                onClick={() => handleEditClick("subHeader")}
                            />
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
                            {buttons.map((button) => (
                                <div key={button.id} className="relative">
                                    <a
                                        style={{ backgroundColor: button.bgColor, color: button.textColor }}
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

                    </div>
                    <div className="absolute right-1/2 left-1/2 top-5 flex items-center justify-center">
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
                onSelectImage={(img) => setImage(img)}
            />

            <EditButtonModal
                isOpen={isButtonModification}
                buttons={buttons}
                editingButtonId={editingButtonId}
                setButtons={setButtons}
                setIsOpen={setIsButtonModification}
                handleDeleteButton={handleDeleteButton}
            />

        </>
    )
}