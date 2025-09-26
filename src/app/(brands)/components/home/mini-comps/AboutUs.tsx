"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function HomeAbout() {

    const [layout, setLayout] = useState<number>();
    const [header, setHeader] = useState("");
    const [subHeader, setSubHeader] = useState("");
    const [image, setImage] = useState<string>("");
    const [buttons, setButtons] = useState<CustomButton[]>([])

    async function fetchHomeaboutData() {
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
            const homeabout = homepage.data.about;

            if (homeabout) {
                setLayout(homeabout.layout);
                setHeader(homeabout.header);
                setSubHeader(homeabout.subHeader);
                setImage(homeabout.image);
                setButtons(homeabout.buttons);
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
        fetchHomeaboutData();
    }, []);

    return (
        <div className="text-[var(--text)] bg-[var(--background)]">

            {layout === 1 && (
                <div className="container mx-auto flex flex-col lg:flex-row items-center gap-5 lg:gap-10 px-3">
                    <div className="flex-1 h-full">
                        <div className="flex flex-col items-center lg:items-start justify-center">
                            
                            <div className="relative group">
                                <p
                                    className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 text-center lg:text-start"
                                    dangerouslySetInnerHTML={{ __html: header }}
                                />
                            </div>
                            
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl mb-2 md:mb-4 text-center lg:text-start"
                                    dangerouslySetInnerHTML={{ __html: subHeader }}
                                />
                            </div>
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
                    <div
                        className="w-full flex-1 relative overflow-hidden"
                        onClick={() => document.getElementById("philosophyImg")?.click()}
                    >
                        <div className="relative group w-full min-h-[300px] lg:min-h-[400px] rounded-xl">
                            <Image
                                fill
                                src={image}
                                alt="About Us"
                                className="object-cover w-full h-full rounded-xl"
                            />
                        </div>
                    </div>
                </div>
            )}

            {layout === 2 && (
                <div className="relative container mx-auto w-full min-h-[400px] flex items-center justify-center py-10">
                    <Image
                        fill
                        src={image}
                        alt="About Us"
                        className="object-cover w-full h-full brightness-70 cursor-pointer rounded-2xl"
                        onClick={() => document.getElementById("philosophyImg")?.click()}
                    />

                    <div className="relative z-10 flex flex-col items-center text-center px-6 text-white">
                        <div className="relative group">
                            <p
                                className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 text-center"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        
                        <div className="relative group">
                            <p
                                className="text-lg sm:text-xl mb-2 md:mb-4 text-center max-w-xl"
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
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
                    <div className="absolute inset-0 bg-black/40 rounded-2xl group"></div>
                </div>
            )}
            
            {layout === 3 && (
                <div className="relative container mx-auto w-full flex items-center justify-center py-15">
                    <div className="relative z-10 flex flex-col items-center text-center px-6">
                        <div className="relative group">
                            <p
                                className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 text-center"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        
                        <div className="relative group">
                            <p
                                className="text-lg sm:text-xl mb-2 md:mb-4 text-center max-w-xl"
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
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
                    <div className="absolute inset-0 bg-[var(--card)] rounded-2xl"/>
                </div>
            )}

        </div>
    )
}