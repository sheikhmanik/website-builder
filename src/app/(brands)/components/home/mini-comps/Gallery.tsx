"use client";

import { useState } from "react";
import Image from "next/image";
import { useWebsiteData } from "../../store/WebsiteDataContext";
import { useFont } from "../../store/FontContext";
import LargeImageModal from "../../ui/LargeImageModal";

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function HomepageGallery() {

    const { secondaryFont } = useFont();

    const fallbackHomepageGalleryData = {
        layout: 3,
        header: "Our Gallery",
        subHeader: "Discover the visual feast at Haven Gallery with a curated selection of stunning images showcasing our Spanish oriented restaurant and delightful Continental and Fusion dishes.",
        photos: [
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6a85968f74444a26bcb747c707968828.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c99f825fddb544b0b97bcc6714b39e84.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/b3f8cb17b6774082bd72f777bf8ee9c5.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/2b783b649a054ae2b04b90934f5d16ad.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/64732e993d5a49558b20c93930fbb125.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/17938dbe09e34af0977307ec9f8bce2e.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/57031f6faef44a9891338cd175852808.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/bd24cc8ab9e7457a92b2069a27ff4e25.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/0a6a0037b7f64084b33b2f2571ab00bd.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/073d34c16d4341c287432ad859c2434e.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/65cdf9c1ec334a88a166bf2466b6bd5b.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/dd7b0fd01d5f4ba3b8dfcb3f3f3a01fb.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/59414d5d1b5b4b27be64fb5781e4b79a.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/8099a33e9e504ab99b29e47bc07ea556.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/b94d93d095be4a5b9acb076eac919378.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/04cda7c16b5b41839ab5d62dc6f8757b.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/9c07ffa3e81b475395d133c69d6dc114.jpg",
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/322c0c1a46ea48dfabb8c6db0cae00cc.jpg",
        ],
        buttons: [],
    };

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const galleryData = homepage?.data?.gallery;

    const { layout, header, subHeader, photos, buttons } = { ...fallbackHomepageGalleryData, ...galleryData };

    const [isLargeImageOpen, setIsLargeImageOpen] = useState(false);
    const [largeImageIndex, setLargeImageIndex] = useState(0);

    function openLargeImage(index: number) {
        setLargeImageIndex(index);
        setIsLargeImageOpen(true);
    }
    
    return (
        <div className="container mx-auto text-[var(--text)] px-5">

            <div className="flex flex-col items-center justify-center">
                <p
                    className="text-3xl sm:text-4xl mb-2 md:mb-4 text-center lg:text-start"
                    dangerouslySetInnerHTML={{ __html: header }}
                />
                <p
                    className={`${secondaryFont.className} text-md sm:text-lg font-light border border-transparent hover:border-dashed group-hover:border-[var(--text)] max-w-4xl text-center`}
                    dangerouslySetInnerHTML={{ __html: subHeader }}
                />
            </div>

            <div className="pt-5">

            {layout === 1 && (
            <>
            {photos.length > 0 && (
            <div className="max-w-5xl mx-auto">
                {/* Big Featured Image */}
                <div
                    className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-xl group"
                    onClick={() => openLargeImage(0)}
                >
                    <Image
                        fill
                        src={photos[0]}
                        alt="Featured Photo"
                        className="object-cover hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent text-white p-4 text-lg">
                        Featured Photo
                    </div>
                </div>

                {/* Thumbnails Grid */}
                {photos.length > 1 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                    {photos.slice(1).map((p, idx) => (
                    <div
                        key={idx + 1}
                        className="relative w-full h-40 rounded-xl overflow-hidden shadow-md group"
                        onClick={() => openLargeImage(idx+1)}
                    >
                        <Image
                            fill
                            src={p}
                            alt={`Photo ${idx + 2}`}
                            className="object-cover hover:scale-105 transition-transform duration-300"
                        />
                    </div>
                    ))}
                </div>
                )}
            </div>
            )}
            </>
            )}

            {/* {layout === 2 && (
                <div className="flex overflow-x-auto space-x-4 snap-x snap-mandatory pb-4 max-w-7xl">
                    {photos.map((p, idx) => (
                        <div
                            key={idx}
                            className="relative flex-shrink-0 w-72 h-96 rounded-xl overflow-hidden shadow-lg snap-center group"
                            onClick={() => openLargeImage(idx)}
                        >
                            <Image
                                fill
                                src={p}
                                alt={`Gallery Photo ${idx + 1}`}
                                className="object-cover hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                    ))}
                </div>
            )} */}

            {layout === 2 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {photos.map((p, idx) => (
                        <div
                            key={idx}
                            className="relative w-full h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-md group"
                            onClick={() => openLargeImage(idx)}
                        >
                            <Image
                                fill
                                src={p}
                                alt={`Gallery Photo ${idx + 1}`}
                                className="object-cover hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                    ))}
                </div>
            )}

            {layout === 3 && (
                <div className="max-w-6xl mx-auto px-2 sm:px-4 md:px-6">
                    <div className="columns-2 sm:columns-3 md:columns-4 gap-3 sm:gap-4">
                        {photos.map((p: string, idx: number) => (
                            <div
                                key={idx}
                                className="relative mb-3 break-inside-avoid group rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                                onClick={() => openLargeImage(idx)}
                            >
                                <Image
                                    src={p}
                                    alt={`Gallery ${idx + 1}`}
                                    width={500}
                                    height={500}
                                    className="w-full h-auto rounded-lg object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                {buttons?.map((button: CustomButton) => (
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

            <LargeImageModal
                isOpen={isLargeImageOpen}
                images={photos}
                currentIndex={largeImageIndex}
                onClose={() => setIsLargeImageOpen(false)}
                setCurrentIndex={setLargeImageIndex}
            />

        </div>
    )
}
