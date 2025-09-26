"use client";

import axios from "axios";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function HomepageGallery() {

    const [layout, setLayout] = useState<number>(1);
    const [header, setHeader] = useState("Our Gallery");
    const [photos, setPhotos] = useState<string[]>([]);
    const [buttons, setButtons] = useState<CustomButton[]>([]);

    async function fetchContactUsData() {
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
            )
            const homeGallery = homepage.data.gallery;

            if (homeGallery) {
                setLayout(homeGallery.layout);
                setHeader(homeGallery.header);
                setPhotos(homeGallery.photos);
                setButtons(homeGallery.buttons);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }

    useEffect(() => {
        fetchContactUsData();
    }, []);
    
    return (
        <div className="container mx-auto mt-15 text-[var(--text)] px-3">

            <div className="flex items-center justify-center">
                <div className="relative group">
                    <p
                        className="text-3xl sm:text-4xl mb-2 md:mb-4 text-center lg:text-start"
                        dangerouslySetInnerHTML={{ __html: header }}
                    />
                </div>
            </div>

            <div className="pt-5">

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

            <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                {buttons.map((button) => (
                    <div key={button.id} className="relative">
                        <a
                            style={{ backgroundColor: button.bgColor, color: button.textColor }}
                            className="px-4 py-2 rounded-md text-white font-medium shadow hover:opacity-90 transition cursor-pointer"
                            href={button.url.startsWith("http://") || button.url.startsWith("https://") ? button.url : `https://${button.url}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {button.text}
                        </a>
                    </div>
                ))}
            </div>
            
            </div>

        </div>
    )
}
