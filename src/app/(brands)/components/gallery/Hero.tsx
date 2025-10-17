"use client";

import Image from "next/image";
import { useWebsiteData } from "../store/WebsiteDataContext";
import { useFont } from "../store/FontContext";

export default function Hero() {

    const { secondaryFont } = useFont();

    const fallbackHeroData = {
        layout: 1,
        header: "culinary delights",
        subHeader: "Explore Exquisite Cuisine",
        image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c403455083d1429e8e3203cb7382dba9.jpg",
    };

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const gallerySection = data.find((s: any) => s.sectionName === "gallery");
    const galleryHeroData = gallerySection?.data?.hero;

    const { layout, header, subHeader, image } = { ...fallbackHeroData, ...galleryHeroData };

    return (
        <>

            {layout === 1 && (
                <div className="relative w-full h-[350px] flex items-center justify-center">
                    {image && (
                        <Image
                            fill
                            src={image}
                            alt="Testimonial Image"
                            className="w-full h-full object-cover border-b-2 border-orange-300"
                        />
                    )}

                    <div className="absolute z-10 bg-black/50 backdrop-blur-md rounded-2xl p-6 text-center max-w-lg mx-auto">
                        <div className="relative group">
                            <h1
                                className="text-orange-400 text-lg font-semibold "
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        <div className={`${secondaryFont.className} relative group`}>
                            <h2
                                className="text-xl font-bold text-white mt-1 "
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
                    </div>
                </div>
            )}

            {layout === 2 && (
            <div className="relative w-full h-[300px]">
                {image && (
                    <Image
                        fill
                        src={image}
                        alt="Testimonial Image"
                        className="w-full h-full object-cover border-b-2 border-orange-300"
                    />
                )}
                <div className="absolute inset-x-0 bottom-4 container mx-auto px-5 text-white flex flex-col gap-3">
                    <div className="relative group">
                        <p
                            className="text-orange-400 text-md  p-1"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                    </div>

                    <div className={`${secondaryFont.className} relative group`}>
                        <p
                            className="text-2xl sm:text-3xl font-bold max-w-md  p-1"
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                </div>                
            </div>
            )}

            {layout === 3 && (
                <div className="relative w-full h-screen">
                    {image && (
                        <Image
                            fill
                            src={image}
                            alt="Testimonial Image"
                            className="w-full h-full object-cover border-b-2 border-orange-300"
                        />
                    )}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-3">
                        <div className="relative group">
                            <h1
                                className="text-orange-400 text-lg sm:text-2xl font-semibold  p-1"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        <div className={`${secondaryFont.className} relative group`}>
                            <h2
                                className="text-2xl sm:text-4xl font-bold text-white mt-2  p-1"
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
                    </div>
                </div>
            )}

        </>
    )
}