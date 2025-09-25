"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SquarePen, Upload } from "lucide-react";
import axios from "axios";

export default function Hero() {

    const [layout, setLayout] = useState<number | null>(null);
    const [header, setHeader] = useState("");
    const [subHeader, setSubHeader] = useState("");
    const [image, setImage] = useState<string>("");

    async function fetchGalleryHeroData() {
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

            const galleryHeroData = galleryData.heroValue;
            console.log(galleryHeroData);

            if (galleryHeroData) {
                setLayout(galleryHeroData.layout);
                setHeader(galleryHeroData.header);
                setSubHeader(galleryHeroData.subHeader);
                setImage(galleryHeroData.image);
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
        fetchGalleryHeroData();
    }, []);

    return (
        <>

            {layout === 1 && (
                <div className="relative w-full h-[350px] flex items-center justify-center">
                    {image && (
                        <Image
                            fill
                            src={image}
                            alt="Testimonial Image"
                            className="w-full h-full object-cover border-b-2 border-orange-300"
                        />
                    )}

                    <div className="absolute z-10 bg-black/50 backdrop-blur-md rounded-2xl p-6 text-center max-w-lg mx-auto">
                        <div className="relative group">
                            <h1
                                className="text-orange-400 text-lg font-semibold "
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        <div className="relative group">
                            <h2
                                className="text-xl font-bold text-white mt-1 "
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
                    </div>
                </div>
            )}

            {layout === 2 && (
            <div className="relative w-full h-[300px]">
                {image && (
                    <Image
                        fill
                        src={image}
                        alt="Testimonial Image"
                        className="w-full h-full object-cover border-b-2 border-orange-300"
                    />
                )}
                <div className="absolute inset-x-0 bottom-4 container mx-auto px-5 text-white flex flex-col gap-3">
                    <div className="relative group">
                        <p
                            className="text-orange-400 text-md  p-1"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                    </div>

                    <div className="relative group">
                        <p
                            className="text-2xl sm:text-3xl font-bold max-w-md  p-1"
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                </div>                
            </div>
            )}

            {layout === 3 && (
                <div className="relative w-full h-screen">
                    {image && (
                        <Image
                            fill
                            src={image}
                            alt="Testimonial Image"
                            className="w-full h-full object-cover border-b-2 border-orange-300"
                        />
                    )}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-3">
                        <div className="relative group">
                            <h1
                                className="text-orange-400 text-lg sm:text-2xl font-semibold  p-1"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        <div className="relative group">
                            <h2
                                className="text-2xl sm:text-4xl font-bold text-white mt-2  p-1"
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
                    </div>
                </div>
            )}

        </>
    )
}