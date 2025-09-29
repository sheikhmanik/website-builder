"use client";

import Image, { StaticImageData } from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus, RotateCw, Save, SquarePen, Trash, Upload } from "lucide-react";
import EditModal from "../ui/EditModal";
import { debounce } from "lodash";
import ImageBoard from "../ui/ImageBoard";
import { usePageContent } from "../store/PageContent";
import axios from "axios";

export default function PhotoGallery() {
    
    const [layout, setLayout] = useState<number>(1);

    function regenerate() {
        setLayout(prevLayout => (prevLayout % 3) + 1);
    }

    const [header, setHeader] = useState("Delicious Highlights");
    const [subHeader, setSubHeader] = useState(
        "Behold our mouth-watering collection of culinary masterpieces. Each image captures the essence of our outstanding cuisine."
    );

    const [photos, setPhotos] = useState<string[]>([
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f306d3f08124bb3b04174253c9f1051.avif", // gallery-2.avif
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cb255eceb6ec44a6a1bbc536d9a0b2c9.webp", // gallery-3.webp
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/8c69267f05324821974185c64bf920c2.jpg", // gallery-4.jpg
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/39c39e3273fb4d278664aa6fe351678e.webp", // gallery-5.webp
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/acc1d8c2f2184df4ba787fbfdc6a93c5.jpg", // gallery-6.jpg
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f306d3f08124bb3b04174253c9f1051.avif", // gallery-2.avif (again)
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cc175d0f92ff4315affd9018c70ca904.webp", // gallery-8.webp
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/e79baf8747cb42a3b43c0828e08d5b65.jpg", // gallery-9.jpg
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6cd45e20265b43f7aca473fdaf655ff1.jpg", // gallery-10.jpg
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/39c39e3273fb4d278664aa6fe351678e.webp", // gallery-5.webp (again)
    ]);  

    const [isImageModalOpen, setIsImageModalOpen] = useState(false);
    const [selectedImg, setSelectedImg] = useState<number | null>(null);
    
    function imageClicked(comp: number) {
        setIsImageModalOpen(true);
        setSelectedImg(comp);
    }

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

    const { updateSection } = usePageContent();

    const [dataFetched, setDataFetched] = useState(false);

    async function fetchGalleryData() {
        try {
            const res = await axios.post("https://api.fuvii.com/website/content/get", {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            const gallerySection = res.data.find(
                (section: any) => section.sectionName === "gallery"
            );

            const galleryData = gallerySection?.data.gallerySection;
            console.log(galleryData);

            if (galleryData) {
                setLayout(galleryData.layout);
                setHeader(galleryData.header);
                setSubHeader(galleryData.subHeader);
                setPhotos(galleryData.photos);
            }
        } catch (error: any) {
            if (error.response) {
                console.error(
                    "Error fetching gallery data:",
                    `Status: ${error.response.status}, Response:`,
                    error.response.data
                );
            } else {
                console.error("Error fetching gallery data:", error.message);
            }
        }

        setDataFetched(true);
    }

    useEffect(() => {
        fetchGalleryData();
    }, []);

    useEffect(() => {
        if (!dataFetched) return;
        updateSection("gallery", "gallerySection", { layout, header, subHeader, photos });
    }, [layout, header, subHeader, photos, dataFetched]);

    return (
        <div className="container mx-auto px-4 pb-8">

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

            <div className="flex items-center justify-center ">
                <div className="text-center mb-8 pt-15 max-w-2xl">
                    <div className="relative group">
                        <h1
                            className="text-2xl sm:text-4xl font-semibold border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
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
                            className="text-lg sm:text-xl mt-2 border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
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

                            <input
                                id={`imageUpload-${idx + 1}`}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => handleImageChange(e, idx + 1)}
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
                <div className="flex overflow-x-auto space-x-4 snap-x snap-mandatory pb-4">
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

            </div>

            <EditModal
                isOpen={isModalOpen}
                value={editingField === "header" ? header : subHeader}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
            />

            <ImageBoard
                isOpen={isImageModalOpen}
                onClose={() => setIsImageModalOpen(false)}
                onSelectImage={(img) => {
                    if (selectedImg !== null) {
                        setPhotos((prev) =>
                            prev.map((photo, i) => (i === selectedImg ? img : photo))
                        );
                    } else {
                        setPhotos([ ...photos, img ])
                    }
                    setIsImageModalOpen(false);
                }}
            />

        </div>
    );
}
