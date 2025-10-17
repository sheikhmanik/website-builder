"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useWebsiteData } from "../store/WebsiteDataContext";
import { useFont } from "../store/FontContext";

export default function Reviews() {

    const { secondaryFont } = useFont();

    const fallbackReviewsSection = {
        layout: 1,
        headline1: "Reviews",
        headline2: "Welcome to Your Ultimate Destination for Delectable Dining Experiences!",
        headline3: "Creating Memorable Moments, One Bite at a Time",
        reviewsData: [
            {
              "id": 1,
              "rating": 4.8,
              "title": "Excellent Customer Service",
              "review": "The staff was incredibly friendly and attentive. They made my experience unforgettable."
            },
            {
              "id": 2,
              "rating": 4.6,
              "title": "Fast and Reliable Delivery",
              "review": "My order arrived on time and in perfect condition. Very satisfied with the service."
            },
            {
              "id": 3,
              "rating": 4.7,
              "title": "User-Friendly Interface",
              "review": "Navigating the website was a breeze. I could find what I needed in seconds."
            },
            {
              "id": 4,
              "rating": 4.9,
              "title": "Amazing Quality",
              "review": "The product exceeded my expectations in terms of quality and performance. Highly recommend!"
            },
            {
              "id": 5,
              "rating": 4.5,
              "title": "Great Value for Money",
              "review": "Affordable pricing without compromising on quality. Will definitely buy again."
            },
            {
              "id": 6,
              "rating": 4.7,
              "title": "Quick Support Response",
              "review": "I had an issue with my order and support resolved it within hours. Excellent service!"
            },
            {
              "id": 7,
              "rating": 4.6,
              "title": "Seamless Booking Experience",
              "review": "Booking my appointment online was simple and hassle-free. Very convenient."
            },
            {
              "id": 8,
              "rating": 4.8,
              "title": "High-Quality Product",
              "review": "The item arrived exactly as described and works perfectly. Very happy with my purchase."
            },
            {
              "id": 9,
              "rating": 4.7,
              "title": "Friendly and Helpful Staff",
              "review": "Everyone I interacted with was polite and helpful. Made my visit enjoyable."
            },
            {
              "id": 10,
              "rating": 4.9,
              "title": "Excellent Overall Experience",
              "review": "From start to finish, the entire experience was smooth, professional, and satisfying."
            }
        ],
    };
    
    const { data, loading } = useWebsiteData();
    
    if (loading) return null;

    if (!data) return <p>No data available</p>;

    const testimonialPage = data.find((s: any) => s.sectionName === "testimonial");
    
    const reviewsSection = testimonialPage?.data?.reviewsSection;

    const { layout, headline1, headline2, headline3, reviewsData = [] } = { ...fallbackReviewsSection, ...reviewsSection };

    return (
        <div className="relative container mx-auto py-10 px-4 mt-32">
            
            <div className="flex flex-col items-center text-center gap-4 mb-10">
                <p
                    className="text-lg border border-transparent"
                    dangerouslySetInnerHTML={{ __html: headline1 }}
                />
                <p
                    className="text-3xl font-bold max-w-xl"
                    dangerouslySetInnerHTML={{ __html: headline2 }}
                />
                <p
                    className="text-xl font-semibold"
                    dangerouslySetInnerHTML={{ __html: headline3 }}
                />
            </div>
            
            {layout == 1 && (
                <div className={`${secondaryFont.className} px-5`}>
                    <div className="px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {reviewsData.map((t: any) => (
                            <div key={t.id} className="px-2 pb-2">
                                <div className="shadow-md rounded-lg p-4 flex flex-col items-start hover:shadow-lg transition gap-3 h-full bg-[var(--card)] text-[--card-text]">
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
                                            className="text-sm font-semibold"
                                        >
                                            {t.rating.toFixed(1)}
                                        </span>
                                    </div>
                                    <small
                                        className="font-semibold "
                                        dangerouslySetInnerHTML={{ __html: t.title }}
                                    />
                                    <p
                                        className=""
                                        dangerouslySetInnerHTML={{ __html: t.review }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {layout == 2 && (
                <div className={`${secondaryFont.className} px-5`}>
                    <div className="flex flex-col gap-6">
                    {reviewsData.map((t: any) => (
                        <div
                            key={t.id}
                            className="flex flex-col md:flex-row items-start md:items-center gap-4 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition bg-[var(--card)] text-[--card-text]"
                        >
                        <div className="flex-1 italic">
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
                                    className="text-lg font-semibold"
                                >
                                    {t.rating.toFixed(1)}
                                </span>
                            </div>
                            <small
                                className="font-bold "
                                dangerouslySetInnerHTML={{ __html: t.title }}
                            />
                        </div>
                        </div>
                    ))}
                    </div>
                </div>
            )}

            {layout == 3 && (
                <div className={`${secondaryFont.className} px-5`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reviewsData.map((t: any) => (
                        <div
                            key={t.id}
                            className="relative rounded-3xl p-6 shadow-lg hover:scale-105 transition transform bg-[var(--card)] text-[--card-text]"
                        >
                            <div className="absolute -top-4 -left-4 bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ">
                                {t.rating.toFixed(1)}
                            </div>

                            <p
                                className="italic text-lg mb-4 "
                                dangerouslySetInnerHTML={{ __html: t.review }}
                            />

                            <small
                                className="font-bold block text-right "
                                dangerouslySetInnerHTML={{ __html: t.title }}
                            />
                        </div>
                    ))}
                    </div>
                </div>
            )}

            {layout == 4 && (
                <div className={`${secondaryFont.className} px-5 py-10 relative`}>
                    <div className="relative max-w-4xl mx-auto">

                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-2 border-orange-300"></div>

                        {reviewsData.map((t: any, idx: any) => {

                            const isLeft = idx % 2 === 0;
                            
                            return (
                                <div key={t.id} className={`relative mb-12 flex flex-col lg:flex-row items-center lg:justify-${isLeft ? "start" : "end"} w-full`}>

                                    <div
                                        className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold z-10 "
                                    >
                                        {t.rating.toFixed(1)}
                                    </div>

                                    <div
                                        className={`bg-[var(--card)] text-[--card-text] shadow-md rounded-xl p-6 lg:max-w-md w-full hover:shadow-lg transition ${
                                            isLeft ? "lg:mr-auto lg:ml-0 mt-6 lg:mt-0" : "lg:ml-auto lg:mr-0 mt-6 lg:mt-0"
                                        }`}
                                    >
                                        <p
                                            className="italic "
                                            dangerouslySetInnerHTML={{ __html: t.review }}
                                        />
                                        <small
                                            className="block mt-3 font-semibold "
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