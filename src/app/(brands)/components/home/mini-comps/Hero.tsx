"use client";

import Image from "next/image";
import { useWebsiteData } from "../../store/WebsiteDataContext";
import { useFont } from "../../store/FontContext";

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function Hero() {

    const { secondaryFont } = useFont();

    const fallbackHeroData = {
        layout: 1,
        header: "Welcome to your restaurant!",
        subHeader: "Explore Exquisite Cuisine",
        image:
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/00148c36680a4d92b8d570d9c3228b9e.jpg",
        buttons: [],
    };      

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const homepageHeroData = homepage?.data?.hero;

    const { layout, header, subHeader, image, buttons } = { ...fallbackHeroData, ...homepageHeroData };

    return (
        <>

            {layout === 1 && (
                <div className="relative w-full h-screen">
                    <Image
                        fill
                        src={image}
                        alt="Testimonial Image"
                        className="w-full h-full object-cover"
                    />
                    
                    <div className="absolute top-18 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center text-white gap-3 w-full px-5">
                        <div className="relative group">
                            <h1
                                className="text-emerald-900 text-3xl sm:text-4xl xl:text-5xl font-semibold text-center"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        <div className={`${secondaryFont.className} relative group`}>
                            <h2
                                className="text-md sm:text-lg font-semibold text-green-900 text-center"
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
                            {buttons.map((button: CustomButton) => (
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
                        className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    
                    <div className="absolute inset-x-0 bottom-4 container mx-auto px-5 text-white flex flex-col gap-3">
                        <div className="relative group">
                            <p
                                className="text-orange-400 text-md"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        <div className={`${secondaryFont.className} relative group`}>
                            <p
                                className="text-2xl sm:text-3xl font-bold max-w-md"
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
                        <div className="flex flex-wrap items-start gap-4 py-3">
                            {buttons.map((button: CustomButton) => (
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
                        <div className={`${secondaryFont.className} relative group`}>
                            <h2
                                className="text-xl font-bold text-white mt-1"
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                            {buttons.map((button: CustomButton) => (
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