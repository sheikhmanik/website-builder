"use client";

import { useCallback, useEffect, useState } from "react";

import { ArrowDown, ArrowUp, FilePlus2, Mail, MapPin, Phone, Plus, RotateCw, SquarePen, Trash, WandSparkles } from "lucide-react";
import axios from "axios";
import { useTheme } from "../../theme/ThemeContext";
import EditModal from "../../ui/EditModal";
import { debounce } from "lodash";
import { SectionProps } from "../Homepage";

export default function MiniContactDetails({ openModalButton, movePosition, deleteComponent }: SectionProps) {

    const { theme } = useTheme();

    const [layout, setLayout] = useState<number>(1);

    function regenerate() {
        setLayout(prevLayout => (prevLayout % 3) + 1);
    }

    const [header, setHeader] = useState("Get in Touch With Us");
    const [subHeader, setSubHeader] = useState("Contact for a delightful dining experience. We are here to answer your queries.");
    const [email, setEmail] = useState("info@restaurant.com");
    const [address, setAddress] = useState("123, ABC Street, Surat, India");
    const [number, setNumber] = useState("+91 1234567890");
    const [image, setImage] = useState<string>("https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/57031f6faef44a9891338cd175852808.jpg");
    const [editingField, setEditingField] = useState<"header" | "subHeader" | "email" | "address" | "number" | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    function handleEditClick(field: "header" | "subHeader" | "email" | "address" | "number") {
        setEditingField(field);
        setIsModalOpen(true);
    }

    function handleSave(newValue: string) {
        if (editingField === "header") {
          setHeader(newValue);
        } else if (editingField === "subHeader") {
          setSubHeader(newValue);
        } else if (editingField === "email") {
          setEmail(newValue);
        }
        else if (editingField === "address") {
          setAddress(newValue);
        }
        else if (editingField === "number") {
          setNumber(newValue);
        }
        setIsModalOpen(false);
    }

    async function sendContactUsData() {
        const payload = {
            content: {
                sectionName: "contactus",
                layout,
                header,
                subHeader,
                email,
                address,
                number,
                image,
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

    const debouncedSave = useCallback(debounce(sendContactUsData, 1000), [
        layout, header, subHeader, image
    ]);

    useEffect(() => {
        debouncedSave();
    }, [layout, header, subHeader, image]);

    return (
        <div className="relative container mx-auto mt-10 px-5" 
            style={{ backgroundColor: theme["--background"], color: theme["--text"] }}
        >

            <div className="relative container mx-auto">
                <div className="absolute right-0 flex bg-orange-500 rounded z-30">
                    {[
                        { icon: <RotateCw size={15} />, tooltip: "Regenerate", onClick: regenerate },
                        { icon: <FilePlus2 size={15} />, tooltip: "Add Section", onClick: () => openModalButton("miniContact") },
                        { icon: <ArrowUp size={15} />, tooltip: "Move Up", onClick: () => movePosition("miniContact", "up") },
                        { icon: <ArrowDown size={15} />, tooltip: "Move Down", onClick: () => movePosition("miniContact", "down") },
                        { icon: <Trash size={15} />, tooltip: "Delete", onClick: () => deleteComponent("miniContact") },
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
                <div className="flex flex-col items-center justify-center rounded-2xl py-10 shadow-lg" style={{ backgroundColor: theme["--card"], color: theme["--card-text"] }}>
                    <div className="gap-4 flex flex-col items-center justify-center">
                    <div className="relative group">
                        <p
                            className="text-3xl sm:text-4xl border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start"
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
                            className="text-lg sm:text-xl border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-md px-5"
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
                    <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
                        <div className="flex items-center justify-center gap-1">
                            <Mail className="w-6 h-6 text-orange-500" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                                    onClick={() => handleEditClick("email")}
                                    dangerouslySetInnerHTML={{ __html: email }}
                                />
                                <SquarePen
                                    size={24}
                                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick("email")}
                                />
                            </div>
                        </div>
                        <div className="flex items-center justify-center gap-1">
                            <MapPin className="w-6 h-6 text-orange-500" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                                    onClick={() => handleEditClick("address")}
                                    dangerouslySetInnerHTML={{ __html: address }}
                                />
                                <SquarePen
                                    size={24}
                                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick("address")}
                                />
                            </div>
                        </div>
                        <div className="flex items-center justify-center gap-1">
                            <Phone className="w-6 h-6 text-orange-500" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                                    onClick={() => handleEditClick("number")}
                                    dangerouslySetInnerHTML={{ __html: number }}
                                />
                                <SquarePen
                                    size={24}
                                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick("number")}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {layout === 2 && (
                <div style={{ backgroundColor: theme["--card"], color: theme["--card-text"] }}
                    className="flex items-center justify-center py-10 rounded-2xl shadow-lg"
                >

                    <div className="flex flex-col md:flex-row items-start gap-5 md:gap-10">
                        <div>
                        <div className="relative group">
                            <p
                                className="text-3xl sm:text-4xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1"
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
                                className="text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 max-w-md"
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
                        <div className="flex flex-col items-start justify-center mt-6">
                            <div className="flex items-center justify-center gap-1">
                                <Mail className="w-6 h-6 text-orange-500" />
                                <div className="relative group">
                                    <p
                                        className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                                        onClick={() => handleEditClick("email")}
                                        dangerouslySetInnerHTML={{ __html: email }}
                                    />
                                    <SquarePen
                                        size={24}
                                        className="absolute -right-5 top-2 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                        onClick={() => handleEditClick("email")}
                                    />
                                </div>
                            </div>
                            <div className="flex items-center justify-center gap-1">
                                <MapPin className="w-6 h-6 text-orange-500" />
                                <div className="relative group">
                                    <p
                                        className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                                        onClick={() => handleEditClick("address")}
                                        dangerouslySetInnerHTML={{ __html: address }}
                                    />
                                    <SquarePen
                                        size={24}
                                        className="absolute -right-5 top-2 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                        onClick={() => handleEditClick("address")}
                                    />
                                </div>
                            </div>
                            <div className="flex items-center justify-center gap-1">
                                <Phone className="w-6 h-6 text-orange-500" />
                                <div className="relative group">
                                    <p
                                        className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                                        onClick={() => handleEditClick("number")}
                                        dangerouslySetInnerHTML={{ __html: number }}
                                    />
                                    <SquarePen
                                        size={24}
                                        className="absolute -right-5 top-2 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                        onClick={() => handleEditClick("number")}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            )}

            {layout === 3 && (
                <div style={{ backgroundColor: theme["--card"], color: theme["--card-text"] }}
                    className="flex flex-col items-center justify-center py-10 rounded-2xl shadow-lg"
                >
                    <div className="flex flex-col items-center justify-center gap-4">
                    <div className="relative group">
                        <p
                            className="text-3xl sm:text-4xl border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center"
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
                            className="text-lg sm:text-xl border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-md"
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
                    <div className="flex flex-wrap items-center justify-center gap-5 mt-6">
                        <div className="flex flex-col items-center justify-center gap-1">
                            <Mail className="w-6 h-6 text-black" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                                    onClick={() => handleEditClick("email")}
                                    dangerouslySetInnerHTML={{ __html: email }}
                                />
                                <SquarePen
                                    size={24}
                                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick("email")}
                                />
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-1">
                            <MapPin className="w-6 h-6 text-black" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                                    onClick={() => handleEditClick("address")}
                                    dangerouslySetInnerHTML={{ __html: address }}
                                />
                                <SquarePen
                                    size={24}
                                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick("address")}
                                />
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-1">
                            <Phone className="w-6 h-6 text-black" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                                    onClick={() => handleEditClick("number")}
                                    dangerouslySetInnerHTML={{ __html: number }}
                                />
                                <SquarePen
                                    size={24}
                                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick("number")}
                                />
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
                    : editingField === "email"
                    ? email
                    : editingField === "address"
                    ? address
                    : editingField === "number"
                    ? number
                    : ""
                }
            />

        </div>
    )
}