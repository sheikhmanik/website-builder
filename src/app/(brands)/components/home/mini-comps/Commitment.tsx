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
    buttonStyle: "filled" | "bordered";
};

export default function Commitment() {

    const { secondaryFont } = useFont();

    const fallbackCommitmentData = {
        layout: 4,
        header: "Our Story",
        subHeader: "Our love for quality food led us to expand to Besant Nagar in 2016, and now, in 2024, we are excited to welcome you to our newest location in Anna Nagar. Thank you to our valued guests for being part of our journey. We deeply appreciate your continued patronage.",
        image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/effe68a16a1b4daf85c39b5f592e9ab4.jpg",
        images: [
            {
                id: 1,
                src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c403455083d1429e8e3203cb7382dba9.jpg",
            },
            {
                id: 2,
                src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/ef893c1c9b4d4f4980ae93d3d99212c9.jpg",
            },
            {
                id: 3,
                src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/1298593a19c14f72a6eaa64b95947459.jpg",
            },
        ],
        buttons: [] as CustomButton[],
    };

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const commitmentData = homepage?.data?.commitment;

    const { layout, header, subHeader, image, images, buttons } = { ...fallbackCommitmentData, ...commitmentData };

    return (
        <div className="px-5">

            {layout === 1 && (
                <div className="relative container bg-[var(--card)] text-[var(--card-text)] mx-auto w-full flex items-center justify-center py-15 rounded-2xl">
                    <div className="relative z-10 flex flex-col items-center text-center px-6 ">
                        <div className="relative group">
                            <p
                                className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 text-center"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        
                        <div className={`${secondaryFont.className} relative group`}>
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
                <div className={`${secondaryFont.className} relative container mx-auto w-full min-h-[400px] flex items-center justify-center py-10`}>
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
                <div className={`${secondaryFont.className} container mx-auto flex flex-col lg:flex-row items-center gap-5 lg:gap-10 px-3`}>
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

            {layout === 4 && (
                <div className="container mx-auto grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-0">
                    <div className="w-full lg:col-span-3 relative overflow-hidden lg:-ml-[12%]">
                        <div className="grid grid-cols-2 gap-x-1 sm:gap-x-2 w-full sm:w-auto">
                            <div className="flex items-end justify-end">
                            <div className="flex flex-col gap-1 sm:gap-2 w-full sm:w-[69%] lg:w-[75%]">
                                {images.slice(0, 2).map((img: any) => (
                                <div
                                    key={img.id}
                                    className="relative aspect-square w-full transform transition-transform duration-500"
                                >
                                    <Image
                                        alt=""
                                        src={img.src}
                                        width={300}
                                        height={300}
                                        className="absolute inset-0 w-full h-full object-cover rounded-xl"
                                    />
                                </div>
                                ))}
                            </div>
                            </div>
                            <div className="relative row-span-2 w-full sm:w-[69%] lg:w-[75%] h-full transform transition-transform duration-500">
                            {images[2] && (
                                <Image
                                    alt=""
                                    src={images[2].src}
                                    width={300}
                                    height={600}
                                    className="absolute inset-0 w-full h-full object-cover rounded-xl"
                                />
                            )}
                            </div>
                        </div>
                    </div>
                    {/* <div className="w-full lg:col-span-3 relative overflow-hidden lg:-ml-[12%]">
                        <div className="grid grid-cols-2 gap-x-1 sm:gap-x-2 w-full sm:w-auto">
                            <div className="flex flex-col items-end justify-end gap-1 sm:gap-2 w-full sm:w-[75%]">
                                {images.slice(0, 2).map((img: any) => (
                                <div
                                    key={img.id}
                                    className="relative aspect-square w-full transform transition-transform duration-500"
                                >
                                    <Image
                                        alt=""
                                        src={img.src}
                                        width={300}
                                        height={300}
                                        className="absolute inset-0 w-full h-full object-cover rounded-xl"
                                    />
                                </div>
                                ))}
                            </div>
                            <div className="relative row-span-2 w-full sm:w-[75%] h-full transform transition-transform duration-500">
                                {images[2] && (
                                    <Image
                                        alt=""
                                        src={images[2].src}
                                        width={300}
                                        height={600}
                                        className="absolute inset-0 w-full h-full object-cover rounded-xl"
                                    />
                                )}
                            </div>
                        </div>
                    </div> */}
                    <div className="w-full lg:col-span-2 lg:-ml-[12%] h-full flex flex-col items-center justify-center">
                        <div className="flex flex-col items-center lg:items-start justify-center">
                            
                            <div className="relative group">
                                <p
                                    className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 text-center lg:text-start"
                                    dangerouslySetInnerHTML={{ __html: header }}
                                />
                            </div>
                            
                            <div className={`${secondaryFont.className} relative group`}>
                                <p
                                    className="text-lg sm:text-xl mb-2 md:mb-4 text-center lg:text-start"
                                    dangerouslySetInnerHTML={{ __html: subHeader }}
                                />
                            </div>
                            <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                                {buttons.map((button: CustomButton) => (
                                    <div key={button.id} className="relative">
                                        <a
                                            style={{
                                                backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                                                color: button.textColor,
                                                border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
                                            }}
                                            className="px-4 py-2 rounded-md font-medium shadow hover:opacity-90 transition cursor-pointer"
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
                </div>
            )}

        </div>
    )
}