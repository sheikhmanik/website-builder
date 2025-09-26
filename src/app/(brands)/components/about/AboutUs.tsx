"use client";

import axios from "axios";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function AboutUsFetch() {

    const [layout, setLayout] = useState<number>();
    const [header, setHeader] = useState<string>("");
    const [subHeader, setSubHeader] = useState<string>("");
    const [image, setImage] = useState<string>("");
    const [foundingHeader, setFoundingHeader] = useState("")
    const [foundingStory1, setFoundingStory1] = useState<string>("");
    const [foundingStory2, setFoundingStory2] = useState<string>("");

    async function fetchAboutUsData() {
        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/get",
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            const about = res.data.find(
                (section: any) => section.sectionName === "about"
            )
            
            const aboutUsSection = about.data.aboutus;

            if (aboutUsSection) {
                setLayout(aboutUsSection.layout);
                setHeader(aboutUsSection.header);
                setSubHeader(aboutUsSection.subHeader);
                setImage(aboutUsSection.image);
                setFoundingHeader(aboutUsSection.foundingHeader);
                setFoundingStory1(aboutUsSection.foundingStory1);
                setFoundingStory2(aboutUsSection.foundingStory2);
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
        fetchAboutUsData();
    }, []);

  return (
        <div className="bg-[var(--background)] text-[var(--text)]">
        <div className="relative container mx-auto pb-15 py-15 px-4">
        
        {layout === 1 && (
            <>
            <div className="relative w-full min-h-[400px] flex items-center justify-center py-10">
                {image && (
                    <Image
                        fill
                        src={image}
                        alt="Contact Us"
                        className="object-cover w-full h-full brightness-70 cursor-pointer rounded-2xl"
                        onClick={() => document.getElementById("imageUpload")?.click()}
                    />
                )}
                <div className="relative z-10 flex flex-col items-center text-center px-6">
                    <p
                        className="text-3xl text-white sm:text-4xl font-bold mb-2 md:mb-4 text-center"
                        dangerouslySetInnerHTML={{ __html: header }}
                    />
                    <p
                        className="text-lg text-white sm:text-xl mb-2 md:mb-4  text-center max-w-2xl"
                        dangerouslySetInnerHTML={{ __html: subHeader }}
                    />
                </div>
                <div className="absolute inset-0 bg-black/40 rounded-2xl"/>
            </div>
            <div className="mt-20 my-12 px-10 py-14 rounded-3xl shadow-lg mx-auto bg-[var(--card)] text-[var(--card-text)] ">
                <div className="relative group">
                    <h2
                        className="text-3xl font-bold text-center mb-8"
                        dangerouslySetInnerHTML={{ __html: foundingHeader }}
                    />
                </div>
                <div className="border-l-4 border-orange-500 pl-8 space-y-12">
                    <div className="p-4 bg-black/5 rounded-xl">
                        <div className="relative group">
                            <p
                                className="leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: foundingStory1 }}
                            />
                        </div>
                    </div>
                    <div className="p-4 bg-black/5 rounded-xl">
                        <div className="relative group">
                            <p
                                className="leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: foundingStory2 }}
                            />
                        </div>
                    </div>
                </div>
            </div>
            </>
        )}

        {layout === 2 && (
            <>
            <div className="flex flex-col lg:flex-row items-center gap-10">
                <div className="flex-1 h-full">
                    <div className="flex flex-col items-center lg:items-start justify-center">
                        <p
                            className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4  text-center lg:text-start"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                        <p
                            className="text-lg sm:text-xl mb-2 md:mb-4  text-center lg:text-start"
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                </div>
                <div className="w-full flex-1 relative overflow-hidden min-h-[300px] lg:min-h-[400px]">
                    {image && (
                        <Image
                            fill
                            src={image}
                            alt="Contact Us"
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>
            </div>
            <div
                className="mt-20 my-12 px-6 py-10 rounded-2xl shadow-lg w-full mx-auto bg-[var(--card)] text-[var(--card-text)]">
                <div className="relative group">
                    <h2
                        className="text-3xl font-bold text-center mb-8"
                        dangerouslySetInnerHTML={{ __html: foundingHeader }}
                    />
                </div>

                <div className="bg-black/5 mb-8 p-6 rounded-lg shadow-inner hover:shadow-md transition-shadow"
                >
                    <div className="relative group">
                        <p
                            className="leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: foundingStory1 }}
                        />
                    </div>
                </div>

                <div className="bg-black/5 p-6 rounded-lg shadow-inner hover:shadow-md transition-shadow"
                >
                    <div className="relative group">
                        <p
                            className="leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: foundingStory2 }}
                        />
                    </div>
                </div>
            </div>
            </>
        )}
        
        {layout === 3 && (
            <>
            <div className="flex flex-col items-stretch lg:flex-row gap-10">
                <div className="flex-1 relative overflow-hidden min-h-[400px]">
                    {image && (
                        <Image
                            fill
                            src={image}
                            alt="About Us"
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>
                <div className="flex-1 h-full">
                    <div className="flex flex-col items-center lg:items-start justify-center">
                        <p
                            className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4  text-center lg:text-start"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                        <p
                            className="text-lg sm:text-xl mb-2 md:mb-4  text-center lg:text-start"
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                </div>
            </div>
            <div className="mt-20 my-12 px-10 py-14 rounded-3xl shadow-lg mx-auto bg-[var(--card)] text-[var(--card-text)] ">
                <div className="relative group">
                    <h2
                        className="text-3xl font-bold text-center mb-8"
                        dangerouslySetInnerHTML={{ __html: foundingHeader }}
                    />
                </div>
                <div className="border-l-4 border-orange-500 pl-8 space-y-12">
                    <div className="p-4 bg-black/5 rounded-xl">
                        <div className="relative group">
                            <p
                                className="leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: foundingStory1 }}
                            />
                        </div>
                    </div>
                    <div className="p-4 bg-black/5 rounded-xl">
                        <div className="relative group">
                            <p
                                className="leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: foundingStory2 }}
                            />
                        </div>
                    </div>
                </div>
            </div>
            </>
        )}

        </div>
        </div>
    )
}
