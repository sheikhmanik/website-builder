"use client";

import Image from "next/image";
import { useWebsiteData } from "../store/WebsiteDataContext";
import { useState } from "react";
import LargeImageModal from "../ui/LargeImageModal";

export default function PhotoGallery() {

    const fallbackGalleryData = {
        layout: 1,
        header: "Delicious Highlights",
        subHeader:
          "Behold our mouth-watering collection of culinary masterpieces. Each image captures the essence of our outstanding cuisine.",
        photos: [
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f306d3f08124bb3b04174253c9f1051.avif", // gallery-2.avif
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cb255eceb6ec44a6a1bbc536d9a0b2c9.webp", // gallery-3.webp
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/8c69267f05324821974185c64bf920c2.jpg", // gallery-4.jpg
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/39c39e3273fb4d278664aa6fe351678e.webp", // gallery-5.webp
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/acc1d8c2f2184df4ba787fbfdc6a93c5.jpg", // gallery-6.jpg
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f306d3f08124bb3b04174253c9f1051.avif", // gallery-2.avif (again)
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cc175d0f92ff4315affd9018c70ca904.webp", // gallery-8.webp
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/e79baf8747cb42a3b43c0828e08d5b65.jpg", // gallery-9.jpg
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6cd45e20265b43f7aca473fdaf655ff1.jpg", // gallery-10.jpg
            "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/39c39e3273fb4d278664aa6fe351678e.webp", // gallery-5.webp (again)
        ],
    };
    
    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const gallerySection = data.find((s: any) => s.sectionName === "gallery");
    const galleryPhotosData = gallerySection?.data?.gallerySection;

    const { layout, header, subHeader, photos = [] } = { ...fallbackGalleryData, ...galleryPhotosData };

    const [isLargeImageOpen, setIsLargeImageOpen] = useState(false);
    const [largeImageIndex, setLargeImageIndex] = useState(0);

    function openLargeImage(index: number) {
        setLargeImageIndex(index);
        setIsLargeImageOpen(true);
    }

    return (
        <div className="container mx-auto px-4 pb-8 max-w-[1280px]">

            <div className="flex items-center justify-center ">
                <div className="text-center mb-8 pt-15 max-w-2xl">
                    <div className="relative group">
                        <h1
                            className="text-2xl sm:text-4xl font-semibold "
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                    </div>
                    <div className="relative group">
                        <h2
                            className="text-lg sm:text-xl mt-2 "
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                </div>
            </div>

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

            {layout === 2 && (
                <div className="flex overflow-x-auto space-x-4 snap-x snap-mandatory pb-4">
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
            )}

            {layout === 3 && (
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

            <LargeImageModal
                isOpen={isLargeImageOpen}
                images={photos}
                currentIndex={largeImageIndex}
                onClose={() => setIsLargeImageOpen(false)}
                setCurrentIndex={setLargeImageIndex}
            />

        </div>
    );
}
