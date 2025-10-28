"use client";

import Image from "next/image";
import { useWebsiteData } from "../store/WebsiteDataContext";
import { useFont } from "../store/FontContext";

export default function AboutUsFetch() {

    const { secondaryFont } = useFont();

    const fallbackAboutUsData = {
        layout: 1,
        header: "What we stand for?",
        subHeader:
          "Indulge in a culinary journey, where flavors and traditions blend seamlessly to create memorable dining experiences. Our passion for authentic cuisine and warm hospitality sets us apart.",
        image:
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/450466fbbc4247bab020f44c4d8570b8.jpg",
        foundingHeader: "📜 The Beginning",
        foundingStory1:
          "Founded in 1995 by Chef Antonio Rossi, our restaurant started as a humble family-owned eatery in the heart of the city. Driven by a deep passion for authentic culinary traditions, Chef Antonio dedicated himself to crafting dishes that celebrated time-honored recipes handed down through generations. The first years were a challenge, but through unwavering commitment to quality ingredients and heartfelt service, the restaurant began to gain recognition among local food enthusiasts.",
        foundingStory2:
          "As our reputation grew, so did our vision. By 2005, we expanded our menu to blend classic dishes with modern culinary techniques, offering a unique fusion that attracted food lovers from around the region. Today, we continue to honor our roots while innovating for the future, aiming to be a global destination for those seeking an unforgettable dining experience. Our story is not just about food, but about creating moments of joy, community, and cultural connection.",
    };

    const { data, loading } = useWebsiteData();

    if (loading) return null;

    const aboutSection = data?.find((s: any) => s.sectionName === "about");
    const aboutUsData = aboutSection?.data?.aboutus;

    const {
        layout,
        header,
        subHeader,
        image,
        foundingHeader,
        foundingStory1,
        foundingStory2,
    } = { ...fallbackAboutUsData, ...aboutUsData };

  return (
        <div className="bg-[var(--background)] text-[var(--text)] pt-10">
        <div className="relative container mx-auto pb-15 py-15 px-4 max-w-[1280px]">
        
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
                        className={`${secondaryFont.className} text-lg text-white sm:text-xl mb-2 md:mb-4  text-center max-w-2xl`}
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
                <div className={`${secondaryFont.className} border-l-4 border-orange-500 pl-8 space-y-12`}>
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
                            className={`${secondaryFont.className} text-lg sm:text-xl mb-2 md:mb-4  text-center lg:text-start`}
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

                <div className={`${secondaryFont.className} bg-black/5 mb-8 p-6 rounded-lg shadow-inner hover:shadow-md transition-shadow`}
                >
                    <div className="relative group">
                        <p
                            className="leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: foundingStory1 }}
                        />
                    </div>
                </div>

                <div className={`${secondaryFont.className} bg-black/5 p-6 rounded-lg shadow-inner hover:shadow-md transition-shadow`}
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
                            className={`${secondaryFont.className} text-lg sm:text-xl mb-2 md:mb-4  text-center lg:text-start`}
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
                <div className={`${secondaryFont.className} border-l-4 border-orange-500 pl-8 space-y-12`}>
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
