"use client";

import { useCallback, useEffect, useState } from "react";
import EditModal from "../ui/EditModal";
import Form from "./Form";

import { ArrowDown, ArrowUp, Mail, MapPin, Phone, Plus, RotateCw, Save, SquarePen, Trash, Upload } from "lucide-react";
import Image from "next/image";
import axios from "axios";
import { useTheme } from "../theme/ThemeContext";
import ImageBoard from "../ui/ImageBoard";
import { usePageContent } from "../store/PageContent";
import { Metadata } from "next";

export const contactMetadata: Metadata = {
    title: "Contact",
    description: "Learn more about our company and team.",
    keywords: "about, company, team",
};

export default function ContactUs() {

    const { theme } = useTheme();
    const { updateSection } = usePageContent();

    const [layout, setLayout] = useState<number>(1);

    function regenerate() {
        setLayout(prevLayout => (prevLayout % 4) + 1);
    }

    const [header, setHeader] = useState("Get in Touch With Us");
    const [subHeader, setSubHeader] = useState("Contact for a delightful dining experience. We are here to answer your queries.");
    const [email, setEmail] = useState("info@restaurant.com");
    const [address, setAddress] = useState("123, ABC Street, Surat, India");
    const [number, setNumber] = useState("+91 1234567890");
    const [image, setImage] = useState<string>("https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f6cfa1232f34ae88eb7b9c84f51faed.jpg");
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);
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

    const [dataFetched, setDataFetched] = useState(false);

    async function fetchContactData() {
        try {
          const res = await axios.post("https://api.fuvii.com/website/content/get", {
            headers: {
              "Content-Type": "application/json",
            },
          });
      
          const contactSection = res.data.find(
            (section: any) => section.sectionName === "contact"
          );
      
          const contactData = contactSection?.data.contactus;
          console.log(contactData);
      
          if (contactData) {
            setLayout(contactData.layout);
            setHeader(contactData.header);
            setSubHeader(contactData.subHeader);
            setEmail(contactData.email);
            setAddress(contactData.address);
            setNumber(contactData.number);
            setImage(contactData.image);
          }
        } catch (error: any) {
          if (error.response) {
            console.error(
              "Error fetching contact data:",
              `Status: ${error.response.status}, Response:`,
              error.response.data
            );
          } else {
            console.error("Error fetching contact data:", error.message);
          }
        }
      
        setDataFetched(true);
    }

    useEffect(() => {
        fetchContactData();
    }, []);

    useEffect(() => {
        if (!dataFetched) return;
        updateSection("contact", "contactus", {
          layout,
          header,
          subHeader,
          email,
          address,
          number,
          image,
        });
      }, [layout, header, subHeader, email, address, number, image]);

    return (
        <div style={{ backgroundColor: theme["--background"], color: theme["--text"] }}>
        <div className="relative container mx-auto pb-15 px-5">

            <div className="relative container mx-auto">
                <div className="absolute top-15 right-0 flex bg-orange-500 rounded z-30">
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
                <div className="flex flex-col items-center justify-center">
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
                    <div className="relative group">
                        <p
                            className="text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-md"
                            onClick={() => handleEditClick("subHeader")}
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                        <SquarePen
                            size={24}
                            className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("subHeader")}
                        />
                    </div>
                    <div className="max-w-3xl">
                        <Form/>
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
                <div className="flex items-center justify-center">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-center gap-7 lg:gap-10">
                    <div className="flex-1 flex-col items-start">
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
                    <div className="flex-1 bg-gray-50/10 p-5 rounded-lg shadow-lg">
                        <Form/>
                    </div>
                </div>
                </div>
            )}

            {layout === 3 && (
                <div className="flex flex-col items-stretch lg:flex-row gap-10">
                    <div className="flex-1 h-full">
                        <div className="flex flex-col items-center lg:items-start justify-center">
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
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start max-w-md"
                                    onClick={() => handleEditClick("subHeader")}
                                    dangerouslySetInnerHTML={{ __html: subHeader }}
                                />
                                <SquarePen
                                    size={24}
                                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick("subHeader")}
                                />
                            </div>
                            <Form/>
                        </div>
                    </div>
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
                </div>
            )}

            {layout === 4 && (
                <div className="flex flex-col items-center justify-center">
                    <div className="relative group">
                        <p
                            className="text-3xl sm:text-4xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center"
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
                            className="text-lg sm:text-xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center max-w-md"
                            onClick={() => handleEditClick("subHeader")}
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                        <SquarePen
                            size={24}
                            className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("subHeader")}
                        />
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-5 mt-6">
                        <div className="flex flex-col items-center justify-center gap-1">
                            <Mail className="w-6 h-6" />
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
                            <MapPin className="w-6 h-6" />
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
                            <Phone className="w-6 h-6" />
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

            <ImageBoard
                isOpen={isImageModalOpen}
                onClose={() => setIsImageModalOpen(false)}
                onSelectImage={(imgUrl) => setImage(imgUrl)}
            />

        </div>
        </div>
    )
}