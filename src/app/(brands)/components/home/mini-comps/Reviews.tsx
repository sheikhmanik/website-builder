"use client";

import { useEffect, useState } from "react";
import axios from "axios";

interface Review {
    id: string | number;
    rating: number;
    title: string;
    review: string;
}

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function Reviews() {
    
    const [layout, setLayout] = useState<number>();
    const [headline, setHeadline] = useState("");
    const [reviewsData, setReviewsData] = useState<Review[]>([]);
    const [buttons, setButtons] = useState<CustomButton[]>([]);
    

    async function fetchReviewsData() {
        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/get",
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            const homepage = res.data.find(
                (section: any) => section.sectionName === "homepage"
            )
            const reviewsData = homepage.data.reviews;

            if (reviewsData) {
                setLayout(reviewsData.layout);
                setHeadline(reviewsData.headline);
                setReviewsData(reviewsData.reviewsData || []);
                setButtons(reviewsData.buttons);
            }
        } catch (error: any) {
            if (error.response) {
                console.error(
                    "Error fetching data:",
                    `Status: ${error.response.status}, Response:`,
                    error.response.data
                );
            } else {
                console.error("Error fetching data:", error.message);
            }
        }
    }

    useEffect(() => {
        fetchReviewsData();
    }, []);

    return (
        <div className="relative container mx-auto px-4 py-10">
            
            <div className="flex flex-col items-center justify-center gap-4 mb-10">
                <div className="relative group">
                    <p
                        className="font-bold text-2xl"
                        dangerouslySetInnerHTML={{ __html: headline }}
                    />
                </div>
            </div>
            
            {layout == 1 && (
                <div className="px-5">
                    <div className="px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {reviewsData.map((t) => (
                            <div key={t.id} className="px-2 pb-2">
                                <div className="bg-[var(--card)] text-[var(--card-text)] shadow-md rounded-lg p-4 flex flex-col items-start hover:shadow-lg transition gap-3 h-full">
                                    <div className="flex items-center gap-1">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="#FBBF24"
                                            viewBox="0 0 24 24"
                                            stroke="#FBBF24"
                                            className="w-5 h-5"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.946a1 1 0 00.95.69h4.148c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.286 3.946c.3.921-.755 1.688-1.538 1.118l-3.36-2.44a1 1 0 00-1.176 0l-3.36 2.44c-.783.57-1.838-.197-1.538-1.118l1.286-3.946a1 1 0 00-.364-1.118L2.027 9.373c-.783-.57-.38-1.81.588-1.81h4.148a1 1 0 00.95-.69l1.286-3.946z"
                                            />
                                        </svg>
                                        <div className="relative group">
                                            <span
                                                className="text-sm font-semibold"
                                            >
                                                {t.rating.toFixed(1)}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="relative group">
                                        <small
                                            className="font-semibold"
                                            dangerouslySetInnerHTML={{ __html: t.title }}
                                        />
                                    </div>
                                    <div className="relative group">
                                        <p
                                            className=""
                                            dangerouslySetInnerHTML={{ __html: t.review }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {layout == 2 && (
                <div className="px-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {reviewsData.map((t) => (
                            <div
                                key={t.id}
                                className="relative bg-[var(--card)] text-[var(--card-text)] rounded-3xl p-6 shadow-lg hover:scale-105 transition transform"
                            >
                                {/* Rating */}
                                <div className="absolute -top-4 -left-4 bg-[var(--button-bg)] text-[var(--button-text)] w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold">
                                    <span >
                                        {t.rating.toFixed(1)}
                                    </span>
                                </div>

                                {/* Review */}
                                <div className="relative group">
                                    <p
                                        className="italic text-lg mb-4"
                                        dangerouslySetInnerHTML={{ __html: t.review }}
                                    />
                                </div>

                                {/* Title */}
                                <div className="relative group">
                                    <small
                                        className="font-bold block text-right"
                                        dangerouslySetInnerHTML={{ __html: t.title }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {layout == 3 && (
                <div className="px-5 py-10 relative">
                    <div className="relative max-w-4xl mx-auto">

                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-2 border-orange-300"></div>

                        {reviewsData.map((t, idx) => {
                            const isLeft = idx % 2 === 0;

                            return (
                                <div
                                    key={t.id}
                                    className={`relative mb-12 flex flex-col lg:flex-row items-center lg:justify-${isLeft ? "start" : "end"} w-full`}
                                >
                                    {/* Rating */}
                                    <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center bg-[var(--button-bg)] text-[var(--button-text)] font-bold z-10">
                                        <span>
                                            {t.rating.toFixed(1)}
                                        </span>
                                    </div>

                                    {/* Review + Title */}
                                    <div
                                        className={`shadow-md rounded-xl p-6 lg:max-w-md w-full hover:shadow-lg transition bg-[var(--card)] text-[var(--card-text)] ${
                                            isLeft
                                                ? "lg:mr-auto lg:ml-0 mt-6 lg:mt-0"
                                                : "lg:ml-auto lg:mr-0 mt-6 lg:mt-0"
                                        }`}
                                        
                                    >
                                        <div className="relative group">
                                            <p
                                                className="italic"
                                                dangerouslySetInnerHTML={{ __html: t.review }}
                                            />
                                        </div>

                                        <div className="relative group">
                                            <small
                                                className="block mt-3 font-semibold"
                                                dangerouslySetInnerHTML={{ __html: t.title }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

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
    )
}