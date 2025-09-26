"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";

interface Menu {
    id: number,
    title: string,
    description: string,
    price: string,
}

export default function Menus() {

    
    const [layout, setLayout] = useState<number>();
    const [header, setHeader] = useState<string>("");
    const [subHeader, setSubHeader] = useState<string>("");
    const [image, setImage] = useState<string>("");
    const [menusData, setMenusData] = useState<Menu[]>([]);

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

            const menuData = res.data.find(
                (section: any) => section.sectionName === "menu"
            )
            
            const menu = menuData.data.menuSection;

            if (menu) {
                setLayout(menu.layout);
                setHeader(menu.header);
                setSubHeader(menu.subHeader);
                setImage(menu.menuImg);
                setMenusData(menu.menusData)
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
        <div className="container mx-auto px-4 pb-8">

            <div className="flex items-center justify-center ">
                <div className="text-center mb-8 pt-15 max-w-2xl">
                    <div className="relative group">
                        <h1
                            className="text-2xl sm:text-4xl font-semibold"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                    </div>
                    <div className="relative group">
                        <h2
                            className="text-lg sm:text-xl mt-2"
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                </div>
            </div>

            {layout === 1 && (
            <div className="container mx-auto px-4 py-8">
                <div className="relative mb-8">
                    {image && (
                        <Image
                            alt="Menu Banner"
                            width={1200}
                            height={300}
                            src={image}
                            className="w-full h-[300px] object-cover object-center"
                        />
                    )}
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
                                        className="text-lg font-semibold"
                                        dangerouslySetInnerHTML={{ __html: menu.title }}
                                    />
                                </div>
                                <div className="relative group">
                                    <p
                                        className="text-sm mt-1"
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
                                            className="text-lg font-semibold "
                                            dangerouslySetInnerHTML={{ __html: menu.title }}
                                        />
                                    </div>
                                    <div className="relative group">
                                        <p
                                            className="text-sm mt-1 "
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
                            {image && (
                                <Image
                                    fill
                                    alt="Menu Banner"
                                    src={image}
                                    className="object-cover object-center"
                                />
                            )}
                        </div>
                    </div>
                </div>
            )}

            {layout === 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-10">
                {menusData.map((item, idx) => (
                <div
                    key={idx}
                    className="rounded-2xl shadow-md hover:shadow-xl transition p-6 flex flex-col justify-between bg-[var(--card)] text-[--card-text]"
                >
                    <div>
                        <div className="relative group">
                            <h3
                                className="text-xl font-semibold "
                                dangerouslySetInnerHTML={{ __html: item.title }}
                            />
                        </div>
                        <div className="relative group">
                            <h3
                                className="mt-3 text-sm "
                                dangerouslySetInnerHTML={{ __html: item.description }}
                            />
                        </div>
                        <div className="relative group">
                            <h3
                                className="mt-4 text-lg font-bold "
                                dangerouslySetInnerHTML={{ __html: item.price }}
                            />
                        </div>
                    </div>
                </div>
                ))}
            </div>
            )}
        </div>
        </div>
    )
}
