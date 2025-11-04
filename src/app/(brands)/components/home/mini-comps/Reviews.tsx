"use client";

import Image from "next/image";
import { useFont } from "../../store/FontContext";
import { useWebsiteData } from "../../store/WebsiteDataContext";

interface Review {
    id: string | number;
    name: string,
    image: string,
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
    buttonStyle: "filled" | "bordered";
};

export default function Reviews() {

    const { secondaryFont } = useFont();

    const fallbackReviewsData = {
        layout: 4,
        headline: "What Our Guests Say",
        subHeader: "Rated 4.8/5 based on 256 reviews",
        reviewsData: [
            {
              "id": 1,
              "name": "Aarav Mehta",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6881c0453f3347d59a52bea814c52668.jpg",
              "rating": 4.8,
              "title": "Excellent Customer Service",
              "review": "The staff was incredibly friendly and attentive. They made my experience unforgettable."
            },
            {
              "id": 2,
              "name": "Priya Sharma",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/ccfa65a25dbb42f29f4f495b15c81973.jpg",
              "rating": 4.6,
              "title": "Fast and Reliable Delivery",
              "review": "My order arrived on time and in perfect condition. Very satisfied with the service."
            },
            {
              "id": 3,
              "name": "Rohan Das",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/977c7a774c354f99af49a1930ff76491.jpg",
              "rating": 4.7,
              "title": "User-Friendly Interface",
              "review": "Navigating the website was a breeze. I could find what I needed in seconds."
            },
            {
              "id": 4,
              "name": "Maya Iyer",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/5782a9d493014a3d86d9872dee3532ff.jpg",
              "rating": 4.9,
              "title": "Amazing Quality",
              "review": "The product exceeded my expectations in terms of quality and performance. Highly recommend!"
            },
            {
              "id": 5,
              "name": "Aditya Verma",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3220172ff67d44bab3e40e4b9fa7d562.jpg",
              "rating": 4.5,
              "title": "Great Value for Money",
              "review": "Affordable pricing without compromising on quality. Will definitely buy again."
            },
            {
              "id": 6,
              "name": "Neha Kapoor",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/4c656be88d21463cafcb4f406f0dedd0.jpg",
              "rating": 4.7,
              "title": "Quick Support Response",
              "review": "I had an issue with my order and support resolved it within hours. Excellent service!"
            },
            {
              "id": 7,
              "name": "Vikram Singh",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/ebc9f70514d04e97b7d97221e29f2342.jpg",
              "rating": 4.6,
              "title": "Seamless Booking Experience",
              "review": "Booking my appointment online was simple and hassle-free. Very convenient."
            },
            {
              "id": 8,
              "name": "Ishita Roy",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/bb1c51e076364b418abbf9eba940aaca.jpg",
              "rating": 4.8,
              "title": "High-Quality Product",
              "review": "The item arrived exactly as described and works perfectly. Very happy with my purchase."
            },
            {
              "id": 9,
              "name": "Kabir Nair",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/54321d72b3f041e59f1d546e29f2e5c9.jpg",
              "rating": 4.7,
              "title": "Friendly and Helpful Staff",
              "review": "Everyone I interacted with was polite and helpful. Made my visit enjoyable."
            },
            {
              "id": 10,
              "name": "Sanya Khanna",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/147c62d5763341f59c0a3f6cc2dfd7e3.jpg",
              "rating": 4.9,
              "title": "Excellent Overall Experience",
              "review": "From start to finish, the entire experience was smooth, professional, and satisfying."
            }
        ],
        buttons: [],
    };
    
    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const reviewsSection = homepage?.data?.reviews;

    const { layout, headline, subHeader, reviewsData = [], buttons } = { ...fallbackReviewsData, ...reviewsSection };

    return (
        <div className="relative container mx-auto px-4 ">
            
            <div className="flex flex-col items-center justify-center gap-4 mb-10">
                <p
                    className="font-bold text-2xl"
                    dangerouslySetInnerHTML={{ __html: headline }}
                />
                <p
                    className={`${secondaryFont.className} text-md sm:text-lg font-light max-w-4xl text-center`}
                    dangerouslySetInnerHTML={{ __html: subHeader }}
                />
            </div>
            
            {layout == 1 && (
                <div className={`${secondaryFont.className} px-5`}>
                    <div className="px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {reviewsData.map((t: Review) => (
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
                <div className={`${secondaryFont.className} px-5`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {reviewsData.map((t: Review) => (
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
                <div className={`${secondaryFont.className} px-5 py-10 relative`}>
                    <div className="relative max-w-4xl mx-auto">

                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-2 border-orange-300"></div>

                        {reviewsData.map((t: Review, idx: number) => {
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

            {layout === 4 && (
            <div className={`${secondaryFont.className} px-5 relative`}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-5 gap-8">
                {reviewsData.map((review: Review, i: number) => (
                    <div
                    key={i}
                    className="relative flex flex-col items-center justify-center text-white bg-[#2A514E] p-8 pt-20 pb-10 w-full gap-5  shadow-md mt-16"
                    >
                    <div className="absolute -top-16 md:-top-18 flex justify-center w-full">
                        <div className="relative group">
                        <Image
                            alt=""
                            width={700}
                            height={700}
                            src={review.image}
                            className="w-32 md:w-36 aspect-square rounded-full border-4 border-white shadow-md object-cover"
                        />
                        </div>
                    </div>
                    <div className="relative group">
                        <p
                        className="text-sm sm:text-lg md:text-xl text-center"
                        dangerouslySetInnerHTML={{ __html: review.review }}
                        />
                    </div>
                    <div className="flex items-center justify-center gap-2">
                        {[...Array(5)].map((_, idx) => (
                            <Image
                                key={idx}
                                alt="star"
                                width={100}
                                height={100}
                                src="/images/star4.png"
                                className="w-6 sm:w-7"
                            />
                        ))}
                    </div>
                    <div className="relative group">
                        <p
                            className="text-md sm:text-lg md:text-xl font-bold"
                            dangerouslySetInnerHTML={{ __html: review.name }}
                        />
                    </div>
                    </div>
                ))}
                </div>
            </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                {buttons?.map((button: CustomButton) => (
                    <div key={button.id} className={`${secondaryFont.className} relative`}>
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
    )
}
