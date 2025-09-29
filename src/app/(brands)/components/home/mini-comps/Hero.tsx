"use client";

import Image from "next/image";
import { useWebsiteData } from "../../store/WebsiteDataContext";

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function Hero() {

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const homepageHeroData = homepage?.data?.hero;

    if (!homepageHeroData) return null;

    const { layout, header, subHeader, image, buttons } = homepageHeroData;

    return (
        <>

            {layout === 1 && (
                <div className="relative w-full h-screen">
                    <Image
                        fill
                        src={image}
                        alt="Testimonial Image"
                        className="w-full h-full object-cover border-b-2 border-orange-300"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-3">
                        <div className="relative group">
                            <h1
                                className="text-orange-400 text-lg sm:text-2xl font-semibold"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        <div className="relative group">
                            <h2
                                className="text-2xl sm:text-4xl font-bold text-white mt-2"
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
            )}

            {layout === 2 && (
                <div className="relative w-full h-[300px]">
                    
                    <Image
                        fill
                        src={image}
                        alt="Testimonial Image"
                        className="w-full h-full object-cover border-b-2 border-orange-300"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    
                    <div className="absolute inset-x-0 bottom-4 container mx-auto px-5 text-white flex flex-col gap-3">
                        <div className="relative group">
                            <p
                                className="text-orange-400 text-md"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        <div className="relative group">
                            <p
                                className="text-2xl sm:text-3xl font-bold max-w-md"
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
                        <div className="flex flex-wrap items-start gap-4 py-3">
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
            )}

            {layout === 3 && (
                <div className="relative w-full h-[350px] flex items-center justify-center">
                    <Image
                        fill
                        src={image}
                        alt="Testimonial Image"
                        className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

                    <div className="absolute z-10 bg-black/50 backdrop-blur-md rounded-2xl p-6 text-center max-w-lg mx-auto">
                        <div className="relative group">
                            <h1
                                className="text-orange-400 text-lg font-semibold"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        <div className="relative group">
                            <h2
                                className="text-xl font-bold text-white mt-1"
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
            )}

        </>
    )
}