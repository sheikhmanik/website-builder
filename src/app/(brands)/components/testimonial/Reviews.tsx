"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { useEffect, useState } from "react";
import axios from "axios";

export default function Reviews() {
    
    const [layout, setLayout] = useState<number>(1);

    const [reviewsData, setReviewsData] = useState([]);

    const [headline1, setHeadline1] = useState("");
    const [headline2, setHeadline2] = useState("");
    const [headline3, setHeadline3] = useState("");
    const [rating, setRating] = useState<number | null>(null);
    const [title, setTitle] = useState("");
    const [review, setReview] = useState("");

    async function fetchTestimonialData() {
        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/get",
                {},
                {
                  headers: { "Content-Type": "application/json" },
                }
            );
      
            const testimonialPage = res.data.find((section: any) => section.sectionName === "testimonial");
            const reviewsSection = testimonialPage.data.reviewsSection;

            console.log(reviewsSection);

            if (reviewsSection) {
                setLayout(reviewsSection.layout);
                setHeadline1(reviewsSection.headline1);
                setHeadline2(reviewsSection.headline2);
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
        fetchTestimonialData();
    }, []);

    return (
        <div className="relative container mx-auto my-10 px-4 mt-32">
            
            <div className="flex flex-col items-start gap-4 mb-10">
                <p
                    className="text-lg border border-transparent"
                    dangerouslySetInnerHTML={{ __html: headline1 }}
                />
                <p
                    className="text-3xl font-bold text-gray-600 max-w-xl "
                    dangerouslySetInnerHTML={{ __html: headline2 }}
                />
                <p
                    className="text-xl font-semibold text-gray-500 "
                    dangerouslySetInnerHTML={{ __html: headline3 }}
                />
            </div>
            
            {layout == 1 && (
                <div className="px-5">
                    <div className="px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {reviewsData.map((t) => (
                            <div key={t.id} className="px-2 pb-2">
                                <div className="bg-gray-100 shadow-md rounded-lg p-4 flex flex-col items-start hover:shadow-lg transition gap-3 h-full">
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
                                        <span
                                            className="text-sm font-semibold text-gray-700 "
                                        >
                                            {t.rating.toFixed(1)}
                                        </span>
                                    </div>
                                    <small
                                        className="text-gray-900 font-semibold "
                                        dangerouslySetInnerHTML={{ __html: t.title }}
                                    />
                                    <p
                                        className="text-gray-700 "
                                        dangerouslySetInnerHTML={{ __html: t.review }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {layout == 2 && (
                <div className="px-5">
                    <div className="flex flex-col gap-6">
                    {reviewsData.map((t) => (
                        <div
                            key={t.id}
                            className="flex flex-col md:flex-row items-start md:items-center gap-4 bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition"
                        >
                        <div className="flex-1 text-gray-700 italic">
                            <p
                                className=""
                                dangerouslySetInnerHTML={{ __html: t.review }}
                            />
                        </div>
                        <div className="flex flex-col items-start md:items-end gap-2">
                            <div className="flex items-center gap-2">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="#FBBF24"
                                    viewBox="0 0 24 24"
                                    stroke="#FBBF24"
                                    className="w-6 h-6"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.946a1 1 0 00.95.69h4.148c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.286 3.946c.3.921-.755 1.688-1.538 1.118l-3.36-2.44a1 1 0 00-1.176 0l-3.36 2.44c-.783.57-1.838-.197-1.538-1.118l1.286-3.946a1 1 0 00-.364-1.118L2.027 9.373c-.783-.57-.38-1.81.588-1.81h4.148a1 1 0 00.95-.69l1.286-3.946z"
                                    />
                                </svg>
                                <span
                                    className="text-lg font-semibold text-gray-800 "
                                >
                                    {t.rating.toFixed(1)}
                                </span>
                            </div>
                            <small
                                className="text-gray-900 font-bold "
                                dangerouslySetInnerHTML={{ __html: t.title }}
                            />
                        </div>
                        </div>
                    ))}
                    </div>
                </div>
            )}

            {layout == 3 && (
                <div className="px-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reviewsData.map((t) => (
                        <div
                            key={t.id}
                            className="relative bg-gradient-to-br from-orange-100 to-yellow-50 rounded-3xl p-6 shadow-lg hover:scale-105 transition transform"
                        >
                            <div className="absolute -top-4 -left-4 bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ">
                                {t.rating.toFixed(1)}
                            </div>

                            <p
                                className="text-gray-800 italic text-lg mb-4 "
                                dangerouslySetInnerHTML={{ __html: t.review }}
                            />

                            <small
                                className="text-gray-900 font-bold block text-right "
                                dangerouslySetInnerHTML={{ __html: t.title }}
                            />
                        </div>
                    ))}
                    </div>
                </div>
            )}

            {layout == 4 && (
                <div className="px-5 py-10 relative">
                    <div className="relative max-w-4xl mx-auto">

                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-2 border-orange-300"></div>

                        {reviewsData.map((t, idx) => {

                            const isLeft = idx % 2 === 0;
                            
                            return (
                                <div key={t.id} className={`relative mb-12 flex flex-col lg:flex-row items-center lg:justify-${isLeft ? "start" : "end"} w-full`}>

                                    <div
                                        className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold z-10 "
                                    >
                                        {t.rating.toFixed(1)}
                                    </div>

                                    <div
                                        className={`bg-white shadow-md rounded-xl p-6 lg:max-w-md w-full hover:shadow-lg transition ${
                                            isLeft ? "lg:mr-auto lg:ml-0 mt-6 lg:mt-0" : "lg:ml-auto lg:mr-0 mt-6 lg:mt-0"
                                        }`}
                                    >
                                        <p
                                            className="text-gray-800 italic "
                                            dangerouslySetInnerHTML={{ __html: t.review }}
                                        />
                                        <small
                                            className="block mt-3 text-gray-900 font-semibold "
                                            dangerouslySetInnerHTML={{ __html: t.title }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

        </div>
    )
}