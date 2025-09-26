"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Commitment() {

    const [layout, setLayout] = useState<number>();
    const [header, setHeader] = useState("");
    const [subHeader, setSubHeader] = useState("");
    const [image, setImage] = useState<string>("");

    async function fetchCommitmentData() {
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
            const commitmentData = homepage.data.commitment;

            if (commitmentData) {
                setLayout(commitmentData.layout);
                setHeader(commitmentData.header);
                setSubHeader(commitmentData.subHeader);
                setImage(commitmentData.image);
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
        fetchCommitmentData();
    }, []);

    return (
        <div className="px-3">

            {layout === 1 && (
                <div className="relative container bg-[var(--card)] text-[var(--cardtext)] mx-auto w-full flex items-center justify-center py-15 rounded-2xl">
                    <div className="relative z-10 flex flex-col items-center text-center px-6 ">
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
                    </div>
                    <div className="absolute inset-0 bg-[var(--card)] rounded-2xl"/>
                </div>
            )}

            {layout === 2 && (
                <div className="relative container mx-auto w-full min-h-[400px] flex items-center justify-center py-10">
                    <Image
                        fill
                        src={image}
                        alt="Commitment"
                        className="object-cover w-full h-full brightness-70 cursor-pointer rounded-2xl"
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
                    </div>
                    <div className="absolute inset-0 bg-black/40 rounded-2xl"/>
                </div>
            )}

            {layout === 3 && (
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
                        </div>
                    </div>
                    <div className="w-full flex-1 relative overflow-hidden">
                        <div className="relative group w-full min-h-[300px] lg:min-h-[400px] rounded-xl">
                            <Image
                                fill
                                src={image}
                                alt="Commitment"
                                className="object-cover w-full h-full rounded-xl"
                            />
                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}