"use client";

import { useEffect, useState } from "react";
import axios from "axios";

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function Map() {

    const [layout, setLayout] = useState<number>();
    const [header, setHeader] = useState<string>("");
    const [addressData, setAddressData] = useState([]);
    const [selectedMapUrl, setSelectedMapUrl] = useState<string>("");
    const [buttons, setButtons] = useState<CustomButton[]>([]);

    async function fetchMapsData() {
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
            const mapData = homepage.data.map;

            if (mapData) {
                setLayout(mapData.layout);
                setHeader(mapData.header);
                setAddressData(mapData.addressData);
                setSelectedMapUrl(mapData.addressData[0].mapUrl)
                setButtons(mapData.buttons);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }

    useEffect(() => {
        fetchMapsData();
    }, []);

    return (
        <div className="bg-[var(--background)] text-[var(--text)]">
        <div className="relative container mx-auto px-5 pb-20">
            
            <div className="flex items-center justify-center">
                <div className="text-center mb-8 pt-15 max-w-2xl">
                    <div className="relative group">
                        <h1
                            className="text-2xl sm:text-4xl font-semibold"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                    </div>
                </div>
            </div>

            {layout === 1 && (
            <div className="flex flex-col-reverse md:flex-row gap-6">
                <div className="w-full md:w-96 max-h-64 md:max-h-96 overflow-y-auto space-y-4 border border-[var(--border)] p-3 shadow-2xl bg-[var(--card)] text-[var(--card-text)]"
                >
                    {addressData.map((addr: any) => (
                        <div
                            key={addr.id}
                            className="p-3 rounded border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 cursor-pointer"
                            onClick={() => setSelectedMapUrl(addr.mapUrl)}
                        >
                        <div>
                            <div className="relative group">
                                <p
                                    className="font-semibold"
                                    dangerouslySetInnerHTML={{ __html: addr.street }}
                                />
                            </div>
                            <div className="relative group">
                                <p
                                    className="text-sm"
                                    dangerouslySetInnerHTML={{ __html: addr.location }}
                                />
                            </div>
                        </div>                        
                        </div>
                    ))}
                </div>

                {/* Map Section */}
                <div className="w-full md:flex-1 h-64 md:h-96">
                    <iframe
                        src={selectedMapUrl}
                        width="100%"
                        height="100%"
                        allowFullScreen
                        loading="lazy"
                    ></iframe>
                </div>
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