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

export default function HomepageGallery() {

    const fallbackHomepageGalleryData = {
        layout: 1,
        header: "Our Gallery",
        photos: [
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6a85968f74444a26bcb747c707968828.jpg",
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c99f825fddb544b0b97bcc6714b39e84.jpg",
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/b3f8cb17b6774082bd72f777bf8ee9c5.jpg",
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/2b783b649a054ae2b04b90934f5d16ad.jpg",
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/64732e993d5a49558b20c93930fbb125.jpg",
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/17938dbe09e34af0977307ec9f8bce2e.jpg",
        ],
        buttons: [],
    };      

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const galleryData = homepage?.data?.gallery;

    const { layout, header, photos, buttons } = { ...fallbackHomepageGalleryData, ...galleryData };
    
    return (
        <div className="container mx-auto text-[var(--text)] px-3">

            <div className="flex items-center justify-center">
                <div className="relative group">
                    <p
                        className="text-3xl sm:text-4xl mb-2 md:mb-4 text-center lg:text-start"
                        dangerouslySetInnerHTML={{ __html: header }}
                    />
                </div>
            </div>

            <div className="pt-5">

            {layout === 1 && (
            <>
            {photos.length > 0 && (
            <div className="max-w-5xl mx-auto">
                {/* Big Featured Image */}
                <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-xl group">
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
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                    {photos.slice(1).map((p, idx) => (
                    <div
                        key={idx + 1}
                        className="relative w-full h-40 rounded-xl overflow-hidden shadow-md group"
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
                <div className="flex overflow-x-auto space-x-4 snap-x snap-mandatory pb-4 max-w-7xl">
                    {photos.map((p, idx) => (
                        <div
                        key={idx}
                        className="relative flex-shrink-0 w-72 h-96 rounded-xl overflow-hidden shadow-lg snap-center group"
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

        </div>
    )
}
