"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { RotateCw, SquarePen, Save, Upload, Plus, ArrowUp, ArrowDown, Trash, FilePlus2, WandSparkles } from "lucide-react";
import axios from "axios";
import EditModal from "../../ui/EditModal";
import { useTheme } from "../../theme/ThemeContext";
import { debounce } from "lodash";
import { SectionProps } from "../Homepage";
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

export default function AboutUs({ openModalButton, movePosition, deleteComponent }: SectionProps) {

    const [layout, setLayout] = useState<number>(1);
    const { theme } = useTheme();

    function regenerate() {
        setLayout(prevLayout => (prevLayout % 3) + 1);
    }

    const [header, setHeader] = useState("What we stand for?");
    const [subHeader, setSubHeader] = useState("At Abcd, we stand for excellence in cuisine, a passion for quality ingredients, and a commitment to exceptional service. Join us in our culinary journey.");
    const [image, setImage] = useState<string>("https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/16848d539b724b2bb71100f0523eeb04.jpg");
    const [editingField, setEditingField] = useState<"header" | "subHeader" | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);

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
        setIsModalOpen(false);
    }

    async function sendHomeAboutData() {
        const payload = {
            content: {
                sectionName: "homeabout",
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

    const debouncedSave = useCallback(debounce(sendHomeAboutData, 1000), [
        layout, header, subHeader, image, buttons
    ]);

    useEffect(() => {
        debouncedSave();
    }, [layout, header, subHeader, image, buttons]);

    return (
        <div className="mt-15 px-5"
            style={{ color: theme["--text"] }}
        >

            <div className="relative container mx-auto">
                <div className="absolute right-0 flex bg-orange-500 rounded z-30">
                    {[
                        { icon: <RotateCw size={15} />, tooltip: "Regenerate", onClick: regenerate },
                        { icon: <FilePlus2 size={15} />, tooltip: "Add Section", onClick: () => openModalButton("aboutus") },
                        { icon: <ArrowUp size={15} />, tooltip: "Move Up", onClick: () => movePosition("aboutus", "up") },
                        { icon: <ArrowDown size={15} />, tooltip: "Move Down", onClick: () => movePosition("aboutus", "down") },
                        { icon: <Trash size={15} />, tooltip: "Delete", onClick: () => deleteComponent("aboutus") },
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
                <div className="container mx-auto pt-15 flex flex-col lg:flex-row items-center gap-5 lg:gap-10">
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

            {layout === 2 && (
                <div className="pt-15">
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
                        <div
                            className="absolute inset-0 bg-black/40 rounded-2xl group"
                            onClick={() => document.getElementById("philosophyImg")?.click()}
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
                </div>
            )}
            
            {layout === 3 && (
                <div className="pt-15">
                <div className="relative container mx-auto w-full flex items-center justify-center py-10">
                    <div className="relative z-10 flex flex-col items-center text-center ">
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
                    <div className="absolute inset-0 rounded-2xl"
                        style={{backgroundColor: theme["--card"] }}
                    />
                </div>
                </div>
            )}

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
                onSelectImage={(imgUrl) => setImage(imgUrl)}
            />

            <EditButtonModal
                isOpen={isButtonModification}
                buttons={buttons}
                editingButtonId={editingButtonId}
                setButtons={setButtons}
                setIsOpen={setIsButtonModification}
                handleDeleteButton={handleDeleteButton}
            />

        </div>
    )
}