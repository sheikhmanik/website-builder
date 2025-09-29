"use client";

import { useState } from "react";
import { useSectionData } from "../../store/useSectionData";
import { useWebsiteData } from "../../store/WebsiteDataContext";

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function Map() {

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const mapData = homepage?.data?.map;

    if (!mapData) return null;

    const { layout, header, addressData, buttons } = mapData;

    const [selectedMapUrl, setSelectedMapUrl] = useState<string>(
    addressData[0]?.mapUrl
    );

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
                {buttons?.map((button) => (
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