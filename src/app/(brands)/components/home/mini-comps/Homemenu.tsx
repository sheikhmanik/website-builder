"use client";

import Image, { StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function Homemenu() {

    type Menu = {
        id: number,
        title: string,
        description: string,
        price: string,
    }
    
    const [layout, setLayout] = useState<number>();
    const [header, setHeader] = useState("Menu");
    const [subHeader, setSubHeader] = useState("Exquisite Menu Selection");
    const [menuImg, setMenuImg] = useState<string>("");
    const [menusData, setMenusData] = useState<Menu[]>([]);
    const [buttons, setButtons] = useState<CustomButton[]>([]);
    
    async function fetchHomemenuData() {
        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/get",
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            const allSections = res.data;

            const homemenuSection = allSections.find(
                (section: any) => section.sectionName === "homemenu"
            );

            if (homemenuSection) {
                setLayout(homemenuSection.layout);
                setHeader(homemenuSection.header);
                setSubHeader(homemenuSection.subHeader);
                setMenuImg(homemenuSection.menuImg);
                setMenusData(homemenuSection.menusData)
                setButtons(homemenuSection.buttons);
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
        fetchHomemenuData();
    }, []);

    return (
        <div className="bg-[var(--background)] text-[var(--text)]">
        <div className="container mx-auto px- pb-8">

            <div className="flex items-center justify-center ">
                <div className="text-center mb-8 max-w-2xl">
                    <div className="relative group">
                        <h1
                            className="text-lg sm:text-xl font-semibold"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                    </div>
                    <div className="relative group">
                        <h2
                            className="text-2xl sm:text-4xl max-w-72 font-bold  mt-2"
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                </div>
            </div>

            {layout === 1 && (
            <div className="container mx-auto px-4 py-8">
                <div className="relative mb-8">
                    <Image
                        alt="Menu Banner"
                        width={1200}
                        height={300}
                        src={menuImg}
                        className="w-full h-[300px] object-cover object-center"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {menusData.map((menu) => (
                        <div
                            key={menu.id}
                            className="border-b pb-2 flex items-start justify-between gap-3"
                        >
                            <div className="flex flex-col gap-3">
                                <div className="relative group">
                                    <p
                                        className="text-lg font-semibold "
                                        dangerouslySetInnerHTML={{ __html: menu.title }}
                                    />
                                </div>
                                <div className="relative group">
                                    <p
                                        className="text-sm  mt-1"
                                        dangerouslySetInnerHTML={{ __html: menu.description }}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-3">
                                <div className="relative group">
                                    <p
                                        className="text-lg font-bold"
                                        dangerouslySetInnerHTML={{ __html: menu.price }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            )}

            {layout === 2 && (
                <div className="grid md:grid-cols-5 w-full mt-10 md:gap-10">
                    <div className="md:col-span-3">
                        {menusData.map((menu) => (
                            <div
                                key={menu.id}
                                className="border-b pb-4 flex items-start justify-between mb-5"
                            >
                                <div className="flex flex-col gap-3">
                                    <div className="relative group">
                                        <p
                                            className="text-lg font-semibold"
                                            dangerouslySetInnerHTML={{ __html: menu.title }}
                                        />
                                    </div>
                                    <div className="relative group">
                                        <p
                                            className="text-sm  mt-1"
                                            dangerouslySetInnerHTML={{ __html: menu.description }}
                                        />
                                    </div>
                                </div>

                                <div className="relative group">
                                    <p
                                        className="text-lg font-bold"
                                        dangerouslySetInnerHTML={{ __html: menu.price }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="relative mb-8 col-span-2 w-full">
                        <div className="w-full aspect-[4/3] md:aspect-auto">
                            <Image
                                fill
                                alt="Menu Banner"
                                src={menuImg}
                                className="object-cover object-center"
                            />
                        </div>
                    </div>
                </div>
            )}

            {layout === 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-10">
                {menusData.map((item, idx) => (
                <div
                    key={idx}
                    className="rounded-2xl shadow-md hover:shadow-xl transition p-6 flex flex-col justify-between bg-[var(--card)] text-[var(--card-text)] "
                >
                    <div>
                        <div className="relative group">
                            <h3
                                className="text-xl font-semibold text-[var(--card-text)]"
                                dangerouslySetInnerHTML={{ __html: item.title }}
                            />
                        </div>
                        <div className="relative group">
                            <h3
                                className=" mt-3 text-sm"
                                dangerouslySetInnerHTML={{ __html: item.description }}
                            />
                        </div>
                        <div className="relative group">
                            <h3
                                className="mt-4 text-lg font-bold"
                                dangerouslySetInnerHTML={{ __html: item.price }}
                            />
                        </div>
                    </div>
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
