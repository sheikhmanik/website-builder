"use client";

import axios from "axios";
import { debounce } from "lodash";
import { ArrowDown, ArrowUp, FilePlus2, Plus, RotateCw, SquarePen, Trash, Upload, WandSparkles } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import EditModal from "../../ui/EditModal";
import { useTheme } from "../../theme/ThemeContext";
import { SectionProps } from "../Homepage";
import ImageBoard from "../../ui/ImageBoard";
import EditButtonModal from "../../ui/EditButtonModal";

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function HomepageGallery({ openModalButton, movePosition, deleteComponent }: SectionProps) {

    const { theme } = useTheme();

    const [photos, setPhotos] = useState<(string)[]>([
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6a85968f74444a26bcb747c707968828.jpg",
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c99f825fddb544b0b97bcc6714b39e84.jpg",
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/b3f8cb17b6774082bd72f777bf8ee9c5.jpg",
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/2b783b649a054ae2b04b90934f5d16ad.jpg",
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/64732e993d5a49558b20c93930fbb125.jpg",
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/17938dbe09e34af0977307ec9f8bce2e.jpg",
    ]);

    const [isImageModalOpen, setIsImageModalOpen] = useState(false);
    const [selectedImg, setSelectedImg] = useState<number | null>(null);
    
    function imageClicked(comp: number) {
        setIsImageModalOpen(true);
        setSelectedImg(comp);
    }

    const [layout, setLayout] = useState<number>(1);
    
    function regenerate() {
        setLayout(prevLayout => (prevLayout % 3) + 1);
    }
    
    type EditingField = "header" | null;

    const [header, setHeader] = useState("Our Gallery");
    const [editingField, setEditingField] = useState<EditingField | null>(null);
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

    function handleEditClick(field: EditingField) {
        setEditingField(field);
        setIsModalOpen(true);
    }

    function handleSave(newValue: string) {
        if (!editingField) return;
        switch (editingField) {
            case "header":
                setHeader(newValue);
        }
        setIsModalOpen(false);
    }

    // handle image update by index
    function handleImageChange(e: React.ChangeEvent<HTMLInputElement>, idx: number) {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotos((prev) =>
                    prev.map((photo, i) => (i === idx ? (reader.result as string) : photo))
                );
            };
            reader.readAsDataURL(file);
        }
    }

    function handleDeletePhoto(index: number) {
        if (photos.length > 1) {
            const updatedPhotos = photos.filter((p, idx) => idx !== index);
            setPhotos(updatedPhotos);
        }
    }

    function handleAddImage() {
        setSelectedImg(null);
        setIsImageModalOpen(true);
    }

    async function sendHomeGalleryData() {
        const payload = {
            content: {
                sectionName: "homepagegallery",
                layout,
                header,
                photos,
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

    const debouncedSave = useCallback(debounce(sendHomeGalleryData, 1000), [
        layout, photos, buttons
    ]);

    useEffect(() => {
        debouncedSave();
    }, [layout, photos, buttons]);
    
    return (
        <div className="container mx-auto pt-15 px-3" style={{ color: theme["--text"] }}>

            <div className="relative container mx-auto">
                <div className="absolute right-0 flex bg-orange-500 rounded z-30">
                    {[
                        { icon: <RotateCw size={15} />, tooltip: "Regenerate", onClick: regenerate },
                        { icon: <FilePlus2 size={15} />, tooltip: "Add Section", onClick: () => openModalButton("homegallery") },
                        { icon: <ArrowUp size={15} />, tooltip: "Move Up", onClick: () => movePosition("homegallery", "up") },
                        { icon: <ArrowDown size={15} />, tooltip: "Move Down", onClick: () => movePosition("homegallery", "down") },
                        { icon: <Trash size={15} />, tooltip: "Delete", onClick: () => deleteComponent("homegallery") },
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

            <div className="pt-10">

            <div className="flex items-center justify-center">
                <div className="relative group">
                    <p
                        className="text-3xl sm:text-4xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start"
                        onClick={() => handleEditClick("header")}
                        dangerouslySetInnerHTML={{ __html: header }}
                    />
                    <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("header")}
                    />
                </div>
            </div>

            {layout === 1 && (
            <>
            {photos.length > 0 && (
            <div className="max-w-5xl mx-auto">
                {/* Big Featured Image */}
                <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-xl group">
                <Image
                    fill
                    src={photos[0]}
                    alt="Featured Photo"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                />

                {/* Upload Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div
                        className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                        onClick={() => imageClicked(0)}
                    >
                        <Upload size={28} className="text-white" />
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent text-white p-4 text-lg">
                    Featured Photo
                </div>
                </div>

                {/* Thumbnails Grid */}
                {photos.length > 1 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                    {photos.slice(1).map((p, idx) => (
                    <div
                        key={idx + 1}
                        className="relative w-full h-40 rounded-xl overflow-hidden shadow-md group"
                    >
                        <Image
                            fill
                            src={p}
                            alt={`Photo ${idx + 2}`}
                            className="object-cover hover:scale-105 transition-transform duration-300"
                        />

                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300  gap-1 bg-black/40">
                            <div
                                className="bg-orange-500 p-2 rounded-full cursor-pointer shadow-md"
                                onClick={() => imageClicked(idx + 1)}
                            >
                                <Upload size={22} className="text-white" />
                            </div>
                            <div
                                className="bg-orange-500 text-white p-2 rounded-full cursor-pointer shadow-md" onClick={photos.length > 2 ? () => handleDeletePhoto(idx + 1) : () => {} }
                            >
                                <Trash size={22} className="text-white" />
                            </div>
                        </div>
                    </div>
                    ))}
                    <div
                        className="bg-[var(--card)] text-[var(--card-text)] rounded-lg flex items-center justify-center gap-1 cursor-pointer transition duration-300 w-full h-40"
                        onClick={() => handleAddImage()}
                    >
                        <Plus/> Add photo
                    </div>
                </div>
                )}
            </div>
            )}
            </>
            )}

            {layout === 2 && (
                <div className="flex overflow-x-auto space-x-4 snap-x snap-mandatory pb-4 max-w-7xl">
                    {photos.map((p, idx) => (
                        <div
                        key={idx}
                        className="relative flex-shrink-0 w-72 h-96 rounded-xl overflow-hidden shadow-lg snap-center group"
                        >
                            <Image
                                fill
                                src={p}
                                alt={`Gallery Photo ${idx + 1}`}
                                className="object-cover hover:scale-105 transition-transform duration-300"
                            />

                            {/* Upload Button on Hover */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 gap-1">
                                <div
                                    className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                                    onClick={() => imageClicked(idx)}
                                >
                                    <Upload size={28} className="text-white" />
                                </div>
                                <div
                                    className="bg-orange-500 text-white p-3 rounded-full cursor-pointer shadow-md" onClick={() => handleDeletePhoto(idx)}
                                >
                                    <Trash size={28} className="text-white" />
                                </div>
                            </div>
                        </div>
                    ))}
                    <div
                        className="bg-[var(--card)] text-[var(--card-text)] rounded-xl flex items-center justify-center gap-1 cursor-pointer transition duration-300"
                        onClick={() => handleAddImage()}
                    >
                        <div className="w-72 h-96 flex items-center justify-center gap-1">
                            <Plus/> Add photo
                        </div>
                    </div>
                </div>
            )}

            {layout === 3 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {photos.map((p, idx) => (
                        <div
                            key={idx}
                            className="relative w-full h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-md group"
                        >
                            <Image
                                fill
                                src={p}
                                alt={`Gallery Photo ${idx + 1}`}
                                className="object-cover hover:scale-105 transition-transform duration-300"
                            />

                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 gap-1">
                                <div
                                    className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                                    onClick={() => imageClicked(idx)}
                                >
                                    <Upload size={28} className="text-white" />
                                </div>
                                <div
                                    className="bg-orange-500 text-white p-3 rounded-full cursor-pointer shadow-md" onClick={() => handleDeletePhoto(idx)}
                                >
                                    <Trash size={28} className="text-white" />
                                </div>
                            </div>
                        </div>
                    ))}
                    <div
                        className="bg-[var(--card)] text-[var(--card-text)] rounded-lg flex items-center justify-center gap-1 cursor-pointer transition duration-300 h-48 sm:h-56 md:h-64"
                        onClick={() => handleAddImage()}
                    >
                        <Plus/> Add photo
                    </div>
                </div>
            )}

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

            <EditModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                value={
                    editingField === "header"
                    ? header
                    : ""
                }
            />

            <ImageBoard
                isOpen={isImageModalOpen}
                onClose={() => setIsImageModalOpen(false)}
                onSelectImage={(photoUrl) => {
                    if (selectedImg !== null) {
                        setPhotos((prev) =>
                            prev.map((photo, i) => (i === selectedImg ? photoUrl : photo))
                        );
                    } else {
                        setPhotos([ ...photos, photoUrl ])
                    }
                    setIsImageModalOpen(false);
                }}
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
    );
}
