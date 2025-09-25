"use client";

import Image, { StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";

export default function PhotoGallery() {
    
    const [layout, setLayout] = useState<number | null>(null);
    const [header, setHeader] = useState("");
    const [subHeader, setSubHeader] = useState("");
    const [photos, setPhotos] = useState<string[]>([]);

    async function fetchPhotosData() {
        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/get",
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            const galleryData = res.data.find(
                (section: any) => section.sectionName === "gallery"
            )

            const galleryPhotosData = galleryData.galleryValue;
            console.log(galleryPhotosData);

            if (galleryPhotosData) {
                setLayout(galleryPhotosData.layout);
                setHeader(galleryPhotosData.header);
                setSubHeader(galleryPhotosData.subHeader);
                setPhotos(galleryPhotosData.photos);
                console.log(galleryPhotosData.photos);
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
    }

    useEffect(() => {
        fetchPhotosData();
    }, []);

    return (
        <div className="container mx-auto px-4 pb-8">

            <div className="flex items-center justify-center ">
                <div className="text-center mb-8 pt-15 max-w-2xl">
                    <div className="relative group">
                        <h1
                            className="text-2xl sm:text-4xl font-semibold "
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                    </div>
                    <div className="relative group">
                        <h2
                            className="text-lg sm:text-xl mt-2 "
                            dangerouslySetInnerHTML={{ __html: subHeader }}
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
                        </div>
                        ))}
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
                        </div>
                    ))}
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
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
