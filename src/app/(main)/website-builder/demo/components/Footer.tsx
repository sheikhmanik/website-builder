"use client";

import { useCallback, useEffect, useState } from "react";
import EditModal from "./ui/EditModal";
import { RotateCw, Facebook, Instagram, Linkedin, SquarePen, Plus, ArrowUp, ArrowDown, Trash2, X } from "lucide-react";
import axios from "axios";
import { useTheme } from "./theme/ThemeContext";
import { debounce } from "lodash";
import { usePageContent } from "./store/PageContent";

type fields =
  | "header"
  | "subHeader"
  | "links"
  | "about"
  | "features"
  | "pricing"
  | "contact"
  | "follow"
  | "bottmomText"
  | "more"
  | "facebook"
  | "instagram"
  | "linkedIn"
  | "map"
  | "testimonials"
  | "gallery"
  | "menu"
;

const footerItemFieldMap: Record<string, fields> = {
    "About Us": "about",
    "Contact Us": "contact",
    "Map": "map",
    "Testimonials": "testimonials",
    "Gallery": "gallery",
    "Menu": "menu",
};

export default function Footer() {

    const [layout, setLayout] = useState<number>(1);
    const { theme } = useTheme();
    
    function regenerate() {
        setLayout(prevLayout => (prevLayout % 3) + 1);
    }

    const [footerEdit, setFooterEdit] = useState(false);
    const [footerItems, setFooterItems] = useState([
        { href: "/about", label: "About Us" },
        { href: "/contact", label: "Contact Us" },
        { href: "/map", label: "Map" },
        { href: "/testimonials", label: "Testimonials" },
        { href: "/gallery", label: "Gallery" },
        { href: "/menu", label: "Menu" },
    ]);

    const moveItem = (index: number, direction: "up" | "down") => {
        setFooterItems((prev) => {
            const copy = [...prev];
            if (direction === "up" && index > 0) {
                [copy[index - 1], copy[index]] = [copy[index], copy[index - 1]];
            } else if (direction === "down" && index < copy.length - 1) {
                [copy[index + 1], copy[index]] = [copy[index], copy[index + 1]];
            }
            return copy;
        });
    };

    const [deletedItems, setDeletedItems] = useState<{ href: string; label: string }[]>([]);

    const deleteItem = (index: number) => {
        const itemToDelete = footerItems[index]; // get the item first
        setFooterItems((prev) => prev.filter((_, i) => i !== index)); // remove from menu
        setDeletedItems((prevDeleted) => [...prevDeleted, itemToDelete]); // add to deleted list
    };

    const restoreItem = (index: number) => {
        const itemToRestore = deletedItems[index];
        setDeletedItems((prev) => prev.filter((_, i) => i !== index));
        setFooterItems((prev) => [...prev, itemToRestore]);
    };

    const [header, setHeader] = useState("No 1 Restaurant in Surat");
    const [subHeader, setSubHeader] = useState("Experience the best dining with us");
    const [links, setLinks] = useState("Quick Links");
    const [about, setAbout] = useState("About Us");
    const [features, setFeatures] = useState("Features");
    const [pricing, setPricing] = useState("Pricing");
    const [contact, setContact] = useState("Contact Us");
    const [follow, setFollow] = useState("Follow Us");
    const [bottmomText, setBottomText] = useState("Your Cuisine. All rights reserved.");
    const [more, setMore] = useState("More");
    const [facebook, setFacebook] = useState("www.facebook.com");
    const [instagram, setInstagram] = useState("www.instagram.com");
    const [linkedIn, setLinkedIn] = useState("www.linkedin.com");
    const [gallery, setGallery] = useState("Gallery");
    const [menu, setMenu] = useState("Menu");
    const [map, setMap] = useState("Map");
    const [testimonials, setTestimonials] = useState("Testimonials");



    const [editingField, setEditingField] = useState<fields | null>(null);
    
    const [isModalOpen, setIsModalOpen] = useState(false);

    function handleEditClick(field: fields) {
        setEditingField(field);
        setIsModalOpen(true);
    }

    function handleSave(newValue: string) {

        if (editingField === null) return;

        // Check if editingField refers to a footerItem
        const itemIndex = footerItems.findIndex(
            (item) => footerItemFieldMap[item.label] === editingField
        );

        if (itemIndex !== -1) {
            // Update label of the matched footer item
            setFooterItems((prev) => {
                const copy = [...prev];
                copy[itemIndex] = {
                    ...copy[itemIndex],
                    label: newValue,
                };
                return copy;
            });
        }

        if (editingField === "header") {
            setHeader(newValue);
        } else if (editingField === "subHeader") {
            setSubHeader(newValue);
        } else if (editingField === "links") {
            setLinks(newValue);
        } else if (editingField === "about") {
            setAbout(newValue);
        } else if (editingField === "features") {
            setFeatures(newValue);
        } else if (editingField === "pricing") {
            setPricing(newValue);
        } else if (editingField === "contact") {
            setContact(newValue);
        } else if (editingField === "follow") {
            setFollow(newValue);
        } else if (editingField === "bottmomText") {
            setBottomText(newValue);
        } else if (editingField === "more") {
            setMore(newValue);
        } else if (editingField === "facebook") {
            setFacebook(newValue);
        } else if (editingField === "instagram") {
            setInstagram(newValue);
        } else if (editingField === "linkedIn") {
            setLinkedIn(newValue);
        } else if (editingField === "gallery") {
            setGallery(newValue);
        } else if (editingField === "menu") {
            setMenu(newValue);
        }
    
        setIsModalOpen(false);
    }    

    const { updateSection } = usePageContent();

    const [dataFetched, setDataFetched] = useState(false);

    async function fetchFooterData() {
        try {
            const res = await axios.post("https://api.fuvii.com/website/content/get", {
                headers: { "Content-Type": "application/json" },
            });

            const footerSection = res.data.find(
                (section: any) => section.sectionName === "footer"
            );

            const footerData = footerSection?.data.footerData;
            console.log(footerData);

            if (footerData) {
                setLayout(footerData.layout);
                setHeader(footerData.header);
                setSubHeader(footerData.subHeader);
                setLinks(footerData.links);
                setAbout(footerData.about);
                setFeatures(footerData.features);
                setPricing(footerData.pricing);
                setContact(footerData.contact);
                setFollow(footerData.follow);
                setBottomText(footerData.bottmomText);
                setMore(footerData.more);
                setFacebook(footerData.facebook);
                setInstagram(footerData.instagram);
                setLinkedIn(footerData.linkedIn);
                setFooterItems(footerData.footerItems);
            }
        } catch (error: any) {
            if (error.response) {
                console.error(
                    "Error fetching footer data:",
                    `Status: ${error.response.status}, Response:`,
                    error.response.data
                );
            } else {
                console.error("Error fetching footer data:", error.message);
            }
        }

        setDataFetched(true);
    }

    useEffect(() => {
        fetchFooterData();
    }, []); // run once on mount

    useEffect(() => {
        if (!dataFetched) return;
        updateSection("footer", "footerData", {
            layout,
            header,
            subHeader,
            links,
            about,
            features,
            pricing,
            contact,
            follow,
            bottmomText,
            more,
            facebook,
            instagram,
            linkedIn,
            footerItems,
        });
    }, [
        layout,
        header,
        subHeader,
        links,
        about,
        features,
        pricing,
        contact,
        follow,
        bottmomText,
        more,
        facebook,
        instagram,
        linkedIn,
        footerItems,
        dataFetched,
    ]);

    return (
        <footer className="py-5 relative"
            style={{
                backgroundColor: theme["--footer-bg"],
                color: theme["--footer-text"]
            }}
        >

            {/* Controls */}
            <div className="relative container mx-auto">
                <div className="absolute right-3 flex bg-orange-500 rounded z-30">
                <div className="bg-orange-500">
                {[
                    { icon: <RotateCw size={16} />, tooltip: "Regenerate", onClick: regenerate },
                    { icon: <SquarePen size={16} />, tooltip: "Edit", onClick: () => setFooterEdit(true) },
                ].map(({ icon, tooltip, onClick }, idx) => (
                    <button
                    key={idx}
                    onClick={onClick}
                    className="relative hover:bg-orange-600 text-white p-2 transition group"
                    >
                    {icon}
                    <span className="absolute -top-7 right-0 px-3 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                        {tooltip}
                    </span>
                    </button>
                ))}
                </div>
                </div>
            </div>

            <div className="pt-10">

            { layout === 1 && (
                <>
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
                    <div>
                        <div className="relative group">
                            <p
                                className="text-xl font-bold mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]"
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
                                className="text-sm border border-transparent hover:border-dashed group-hover:border-[var(--footer-text)]"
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
            
                    <div>
                        <div className="relative group">
                            <h3
                                className="text-lg font-semibold mb-4 border border-transparent hover:border-dashed group-hover:border-[var(--footer-text)]"
                                onClick={() => handleEditClick("links")}
                                dangerouslySetInnerHTML={{ __html: links }}
                            />
                            <SquarePen
                                size={24}
                                className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                onClick={() => handleEditClick("links")}
                            />
                        </div>
                        <ul className="space-y-5">
                            {footerItems.map((item, index) => (
                                <div key={item.href} className="flex items-center justify-between">
                                    <div className="relative group flex-1">
                                    <li
                                        className="border border-transparent hover:border-dashed group-hover:border-[var(--footer-text)]"
                                        onClick={() => handleEditClick(footerItemFieldMap[item.label])}
                                        dangerouslySetInnerHTML={{ __html: item.label }}
                                    />
                                    <SquarePen
                                        size={24}
                                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                        onClick={() => handleEditClick(footerItemFieldMap[item.label])}
                                    />
                                    </div>
                                </div>
                            ))}
                        </ul>
                    </div>
            
                    <div>
                        <div className="relative group">
                            <h3
                                className="text-lg font-semibold mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]"
                                onClick={() => handleEditClick("follow")}
                                dangerouslySetInnerHTML={{ __html: follow }}
                            />
                            <SquarePen
                                size={24}
                                className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                onClick={() => handleEditClick("follow")}
                            />
                        </div>
                        <div className="flex gap-3">
                            <div className="relative group">
                                <p className="border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]">
                                    <Facebook className="w-5 h-5" onClick={() => handleEditClick("facebook")} />
                                </p>
                                <SquarePen
                                    size={24}
                                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick("facebook")}
                                />
                            </div>
                            <div className="relative group">
                                <p className="border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]">
                                    <Instagram className="w-5 h-5" onClick={() => handleEditClick("instagram")} />
                                </p>
                                <SquarePen
                                    size={24}
                                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick("instagram")}
                                />
                            </div>
                            <div className="relative group">
                                <p className="border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]">
                                    <Linkedin className="w-5 h-5" onClick={() => handleEditClick("linkedIn")} />
                                </p>
                                <SquarePen
                                    size={24}
                                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick("linkedIn")}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-10 border-t border-gray-700 pt-5 flex items-center justify-center">
                    <div className="relative group">
                        <p
                            className="text-center text-sm text-[var(--footer-text)] border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]"
                            onClick={() => handleEditClick("bottmomText")}
                            dangerouslySetInnerHTML={{ __html: bottmomText }}
                        />
                        <SquarePen
                            size={24}
                            className="absolute -top-5 right-1/2 left-1/2 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("bottmomText")}
                        />
                    </div>
                </div>
                </>
            )}

            {layout === 2 && (
            <>
                <div className="max-w-4xl mx-auto px-6 text-center space-y-6 pt-10">
                <div className="relative group">
                    <p
                        className="text-xl font-bold text-[] mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]"
                        onClick={() => handleEditClick("header")}
                        dangerouslySetInnerHTML={{ __html: header }}
                    />
                    <SquarePen
                        size={24}
                        className="absolute -top-5 right-1/2 left-1/2 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("header")}
                    />
                </div>
                <div className="relative group">
                    <p
                        className="text-sm border border-transparent hover:border-dashed group-hover:border-[var(--footer-text)]"
                        onClick={() => handleEditClick("subHeader")}
                        dangerouslySetInnerHTML={{ __html: subHeader }}
                    />
                    <SquarePen
                        size={24}
                        className="absolute -top-5 right-1/2 left-1/2 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("subHeader")}
                    />
                </div>

                <div className="flex items-center justify-center space-x-6">
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-5">
                        {footerItems.map((item => (
                            <div key={item.href} className="relative group">
                                <a
                                    className="text-sm border border-transparent hover:border-dashed group-hover:border-[var(--footer-text)] inline-block whitespace-nowrap"
                                    onClick={() => handleEditClick(footerItemFieldMap[item.label])}
                                    dangerouslySetInnerHTML={{ __html: item.label }}
                                />
                                <SquarePen
                                    size={24}
                                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick(footerItemFieldMap[item.label])}
                                />
                            </div>
                        )))}
                    </div>
                </div>

                <div className="flex justify-center gap-3">
                    <div className="relative group">
                        <p className="border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]">
                            <Facebook className="w-5 h-5" onClick={() => handleEditClick("facebook")} />
                        </p>
                        <SquarePen
                            size={24}
                            className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("facebook")}
                        />
                    </div>
                    <div className="relative group">
                        <p className="border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]">
                            <Instagram className="w-5 h-5" onClick={() => handleEditClick("instagram")} />
                        </p>
                        <SquarePen
                            size={24}
                            className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("instagram")}
                        />
                    </div>
                    <div className="relative group">
                        <p className="border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]">
                            <Linkedin className="w-5 h-5" onClick={() => handleEditClick("linkedIn")} />
                        </p>
                        <SquarePen
                            size={24}
                            className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("linkedIn")}
                        />
                    </div>
                </div>
                </div>
                <div className="mt-10 border-t border-gray-700 pt-5 flex items-center justify-center">
                    <div className="relative group">
                        <p
                            className="text-center text-sm text-[var(--footer-text)] border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]"
                            onClick={() => handleEditClick("bottmomText")}
                            dangerouslySetInnerHTML={{ __html: bottmomText }}
                        />
                        <SquarePen
                            size={24}
                            className="absolute -top-5 right-1/2 left-1/2 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("bottmomText")}
                        />
                    </div>
                </div>
            </>
            )}

            {layout === 3 && (
            <>
                <div className="w-full pt-5">
                <div className="container mx-auto px-6 py-6 flex flex-col lg:flex-row items-center justify-between gap-4">

                    <div className="relative group">
                        <h2
                            className="text-lg font-bold text-[var(--footer-text)] border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]"
                            onClick={() => handleEditClick("header")}
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                        <SquarePen
                            size={24}
                            className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("header")}
                        />
                    </div>

                    <div className="flex items-center justify-center">
                        <div className="grid grid-cols-3 md:grid-cols-6 gap-5">
                            {footerItems.map((item => (
                                <div key={item.href} className="relative group justify-self-center">
                                    <a
                                        className="text-sm border border-transparent hover:border-dashed group-hover:border-[var(--footer-text)] inline-block whitespace-nowrap"
                                        onClick={() => handleEditClick(footerItemFieldMap[item.label])}
                                        dangerouslySetInnerHTML={{ __html: item.label }}
                                    />
                                    <SquarePen
                                        size={24}
                                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                        onClick={() => handleEditClick(footerItemFieldMap[item.label])}
                                    />
                                </div>
                            )))}
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <div className="relative group">
                            <p className="border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]">
                                <Facebook className="w-5 h-5" onClick={() => handleEditClick("facebook")} />
                            </p>
                            <SquarePen
                                size={24}
                                className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                onClick={() => handleEditClick("facebook")}
                            />
                        </div>
                        <div className="relative group">
                            <p className="border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]">
                                <Instagram className="w-5 h-5" onClick={() => handleEditClick("instagram")} />
                            </p>
                            <SquarePen
                                size={24}
                                className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                onClick={() => handleEditClick("instagram")}
                            />
                        </div>
                        <div className="relative group">
                            <p className="border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]">
                                <Linkedin className="w-5 h-5" onClick={() => handleEditClick("linkedIn")} />
                            </p>
                            <SquarePen
                                size={24}
                                className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                onClick={() => handleEditClick("linkedIn")}
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-10 border-t border-gray-700 pt-5 flex items-center justify-center">
                    <div className="relative group">
                        <p
                            className="text-center text-sm text-[var(--footer-text)] border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]"
                            onClick={() => handleEditClick("bottmomText")}
                            dangerouslySetInnerHTML={{ __html: bottmomText }}
                        />
                        <SquarePen
                            size={24}
                            className="absolute -top-5 right-1/2 left-1/2 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("bottmomText")}
                        />
                    </div>
                </div>
                </div>
            </>
            )}

            </div>

            <>
                <div
                    className={`fixed inset-0 transition-opacity z-50 bg-black/40 ${footerEdit ? "opacity-100 visible" : "opacity-0 invisible"}`}
                    onClick={() => setFooterEdit(false)}
                />
                <div 
                    className={`fixed top-0 right-0 h-full overflow-y-auto bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50 w-64 sm:w-96 rounded-l-xl ${ footerEdit ? "translate-x-0" : "translate-x-full"} `}
                >

                <div className="w-full p-5 bg-gray-200 text-black flex items-center justify-between">
                    <p className="text-xl font-semibold flex items-center justify-center">Edit Footer</p>
                    <X className="cursor-pointer" onClick={() => setFooterEdit(false)} />
                </div>

                <div className="flex flex-col gap-2 p-5">
                {footerItems.map((item, index) => (
                    <div key={item.href} className="flex justify-between items-center bg-gray-100 text-black p-2 rounded">
                    <span className="font-semibold">{item.label}</span>
                    <div className="flex gap-3">
                        <button onClick={() => moveItem(index, "up")}>
                        <ArrowUp size={16} />
                        </button>
                        <button onClick={() => moveItem(index, "down")}>
                        <ArrowDown size={16} />
                        </button>
                        <button onClick={() => deleteItem(index)}>
                        <Trash2 size={16} />
                        </button>
                    </div>
                    </div>
                ))}
                </div>

                {deletedItems.length > 0 && (
                    <div className="px-2">
                        {deletedItems.map((item, index) => (
                            <div key={item.href} className="flex justify-between items-center bg-red-100 text-black p-2 rounded m-3">
                                <span className="font-semibold">{item.label}</span>
                                <div className="flex gap-3">
                                <button onClick={() => restoreItem(index)} className="text-green-500 font-semibold flex items-center justify-center">
                                    <p>Add</p>
                                    <Plus size={16} />
                                </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
            </>

            <EditModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                value={
                    editingField === "header"
                    ? header
                    : editingField === "subHeader"
                    ? subHeader
                    : editingField === "links"
                    ? links
                    : editingField === "about"
                    ? footerItems.find(item => item.href === "/about")?.label || ""
                    : editingField === "contact"
                    ? footerItems.find(item => item.href === "/contact")?.label || ""
                    : editingField === "map"
                    ? footerItems.find(item => item.href === "/map")?.label || ""
                    : editingField === "testimonials"
                    ? footerItems.find(item => item.href === "/testimonials")?.label || ""
                    : editingField === "gallery"
                    ? footerItems.find(item => item.href === "/gallery")?.label || ""
                    : editingField === "menu"
                    ? footerItems.find(item => item.href === "/menu")?.label || ""
                    : ""
                }                
            />

        </footer>
    )
}