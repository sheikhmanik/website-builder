"use client";

import { useState } from "react";
import { useWebsiteData } from "../store/WebsiteDataContext";
import { useFont } from "../store/FontContext";

export default function Map() {

    const { secondaryFont } = useFont();

    const fallbackMapData = {
        layout: 1,
        header: "Where to Find Us",
        subHeader:
          "Discover our location on the map and let us welcome you in person. Your journey to authentic flavors begins right here.",
        addressData: [
          {
            id: 1,
            street: "123, ABC Street",
            location: "Surat, India",
            mapUrl: "https://www.google.com/maps?q=21.1702,72.8311&output=embed",
          },
        ],
    };

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const mapSection = data.find((s: any) => s.sectionName === "map");
    const mapData = mapSection?.data?.mapData;

    const { layout, header, subHeader, addressData = [] } = { ...fallbackMapData, ...mapData };
    const [selectedMapUrl, setSelectedMapUrl] = useState<string>(
        addressData[0]?.mapUrl || ""
    );

    return (
        <div className="bg-[var(--background)] text-[var(--text)] pt-15">
        <div className="relative container mx-auto px-5 pb-20 max-w-[1280px]">
            
            <div className="flex items-center justify-center">
                <div className="text-center mb-8 pt-15 max-w-2xl">
                    <div className="relative group">
                        <h1
                            className="text-2xl sm:text-4xl font-semibold"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                    </div>
                    <div className={`${secondaryFont.className} relative group`}>
                        <h2
                            className="text-lg sm:text-xl mt-2"
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                </div>
            </div>

            {layout === 1 && (
            <div className={`${secondaryFont.className} flex flex-col-reverse md:flex-row gap-6`}>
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

        </div>
        </div>
    )
}