"use client";

import { useState } from "react";
import Marquee from "react-fast-marquee";
import Image from "next/image";

interface FaqItem {
    Question: string;
    Answer: string;
}

export default function BillUpsell() {

    const stories = [
        {
            name: "Sarah, Owner, Maple & Co. Bistro",
            text: "Our guests started bringing friends within days. It feels like free marketing.",
            img: "/images/female-user.png",
            bg: "bg-[#FFFFF0]",
        },
        {
            name: "David, Manager, The Harvest Table",
            text: "Referrals now bring 20% of our new customers. Setup was super easy.",
            img: "/images/male-user.png",
            bg: "bg-[#F0F1FF]",
        },
        {
            name: "Anthony, Owner, Oceanview Grill",
            text: "We love how guests share links on WhatsApp. New diners arrive already trusting us.",
            img: "/images/male-user.png",
            bg: "bg-[#F3FFF6]",
        },
        {
            name: "Rachel, Owner, The Rustic Spoon",
            text: "Referral Rewards cut our ad spend. Happy customers are our best promoters now.",
            img: "/images/female-user.png",
            bg: "bg-[#FFEEEE]",
        },
    ];

    const faq: FaqItem[] = [
        {
            Question: "Can we customize upsell suggestions?",
            Answer: "Yes. You control what items are suggested, or let Fuvii’s AI recommend the best combos automatically."
        },
        {
            Question: "How does Bill Boost know when to show offers?",
            Answer: "YBill Boost triggers smart discounts when a bill is below your target average - nudging guests to add more without extra effort."
        },
        {
            Question: "Does it work for dine-in and online orders?",
            Answer: "Absolutely. Upsells and Bill Boost work seamlessly across dine-in, takeout, and delivery."
        },
        {
            Question: "Can I run promotions with Bill Boost?",
            Answer: "Yes. You can set special upsell offers, bundles, or time-based deals to drive higher check sizes."
        },
        {
            Question: "How fast can I set it up?",
            Answer: "Very fast - just set your target bill value and upsell items, and Fuvii handles the rest instantly."
        },
    ]

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    function toggleAnswer(index: number) {
        setOpenIndex(openIndex === index ? null : index);
    }

    return (
        <div className="container mx-auto flex flex-col pb-10 px-5 gap-15">
            
            <div className="flex flex-col lg:flex-row gap-10">
                {/* Left text section */}
                <div className="flex-1 flex flex-col gap-5 sm:gap-7 px-4 sm:px-6 md:px-0">
                    <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900">
                        Fuvii Bill Boost & Smart Upsell
                    </p>
    
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                        Maximize every order, automatically. Turn small tickets into bigger bills and boost average order value with Fuvii’s intelligent upselling system.
                    </p>
    
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2">
                            <Image
                                src="/images/star.png"
                                width={300}
                                height={300}
                                alt=""
                                className="w-5 h-5 sm:w-6 sm:h-6"
                            />
                            <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
                                No scripts
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Image
                                src="/images/star.png"
                                width={300}
                                height={300}
                                alt=""
                                className="w-5 h-5 sm:w-6 sm:h-6"
                            />
                            <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
                                No staff pressure
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Image
                                src="/images/star.png"
                                width={300}
                                height={300}
                                alt=""
                                className="w-5 h-5 sm:w-6 sm:h-6"
                            />
                            <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
                                Just smarter revenue growth
                            </p>
                        </div>
                    </div>
    
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                        <button className="bg-[#285241] text-white px-6 py-3 rounded-lg text-base sm:text-lg font-semibold transition hover:bg-[#1f4033] cursor-pointer">
                            Get a Free Demo
                        </button>
                        <button className="border border-black text-black px-6 py-3 rounded-lg text-base sm:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer">
                            See Pricing
                        </button>
                    </div>
                </div>
    
                {/* Right image section */}
                <div className="flex-1 flex flex-col items-center justify-center gap-5 sm:gap-7 w-full">
                    <div className="grid grid-cols-2 gap-5 sm:gap-7 w-full">
                        <Image
                            src="/images/bill-upsell-1.jpg"
                            alt=""
                            width={300}
                            height={300}
                            className="w-full h-full rounded-4xl shadow-md object-cover"
                        />
                        <Image
                            src="/images/bill-upsell-2.jpg"
                            alt=""
                            width={300}
                            height={300}
                            className="w-full h-full rounded-4xl shadow-md object-cover"
                        />
                    </div>
                    <div className="w-full">
                        <Image
                            src="/images/bill-upsell-3.jpg"
                            alt=""
                            width={300}
                            height={300}
                            className="w-full max-h-72 rounded-4xl shadow-md object-cover"
                        />
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10">
                <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
                    Bill Boost - Stop Low Value Orders in Their Tracks
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10">
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] gap-3 flex flex-col min-h-[24rem] text-start justify-between">
                        <div className="p-6 sm:p-10 space-y-4">
                            <div className="flex gap-3">
                                <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                    Smart Discounts
                                </p>
                            </div>
                            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                                Suggests sides, drinks, or desserts at small discounts.
                            </p>
                        </div>
                        <div className="flex items-end justify-center h-full w-full p-5 md:p-7 xl:p-10">
                            <Image src="/images/bill-upsell-5.jpg" alt="" width={700} height={700} className="w-full h-full object-cover rounded-2xl"/>
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] gap-3 flex flex-col min-h-[24rem] justify-between text-start">
                        <div className="p-6 sm:p-10 space-y-4">
                            <div className="flex gap-3">
                                <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                    Custom Thresholds
                                </p>
                            </div>
                            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                                You decide the minimum spend goal.
                            </p>
                        </div>
                        <div className="flex items-end justify-center h-full w-full">
                            <Image src="/images/bill-upsell-4.png" alt="" width={700} height={700} className=""/>
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] gap-3 flex flex-col min-h-[24rem] text-start">
                        <div className="p-6 sm:p-10 space-y-4">
                            <div className="flex gap-3">
                                <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                    Revenue Growth
                                </p>
                            </div>
                            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                                Turn low-value orders into profitable tickets.
                            </p>
                        </div>
                        <div className="flex items-center justify-center h-full w-full p-10">
                            <Image src="/images/loyalty-program-3.webp" alt="" width={250} height={250} className="w-full rounded-2xl"/>
                        </div>
                    </div>
                    <div className="flex items-center justify-center p-4">
                        <div className="rounded-3xl sm:rounded-4xl p-6 sm:p-10 gap-5 lg:gap-7 min-h-[24rem] sm:h-96 text-start relative flex flex-col items-center justify-center">
                            
                            <div className="flex flex-col items-center justify-center text-center gap-3 md:gap-5 mt-5 md:mt-10">
                                <p className="font-semibold text-base sm:text-lg md:text-xl">
                                    Checkout Fuvii Review Management Demo
                                </p>

                                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                                    <button className="font-semibold py-3 px-6 text-base sm:text-lg md:text-xl transition duration-300 rounded-lg text-white bg-gradient-to-r from-[#17B387] to-[#46DE23] hover:opacity-90">
                                        View Live Demo
                                    </button>
                                    <button className="border border-black text-black px-6 py-3 rounded-lg text-sm sm:text-base md:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer">
                                        Learn More
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto flex flex-col items-center justify-center gap-10">
                <p className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight text-center">
                    Success Stories from Restaurants Using Fuvii
                </p>

                <div className="max-w-screen">
                    {/* Row 1 - scroll left */}
                    <Marquee gradient={false} speed={40} direction="left" className="py-10">
                        {[...stories, ...stories].map((story, index) => (
                            <div
                                key={index}
                                className={`flex items-start justify-center gap-5 min-w-[22rem] max-w-[32rem] ${story.bg} p-7 rounded-4xl shadow-xl mx-3`}
                            >
                                <Image
                                    src={story.img}
                                    alt={story.name}
                                    width={300}
                                    height={300}
                                    className="w-20 h-20 rounded-full object-cover"
                                />
                                <div className="flex flex-col gap-2">
                                    <p className="font-semibold text-lg">{story.name}</p>
                                    <p>"{story.text}"</p>
                                </div>
                            </div>
                        ))}
                    </Marquee>

                    {/* Row 2 - scroll right */}
                    <Marquee gradient={false} speed={40} direction="right" className="pb-10">
                        {[...stories, ...stories].map((story, index) => (
                            <div
                                key={index}
                                className={`flex items-start justify-center gap-5 min-w-[22rem] max-w-[32rem] ${story.bg} p-7 rounded-4xl shadow-xl mx-3`}
                            >
                                <Image
                                    src={story.img}
                                    alt={story.name}
                                    width={300}
                                    height={300}
                                    className="w-20 h-20 rounded-full object-cover"
                                />
                                <div className="flex flex-col gap-2">
                                    <p className="font-semibold text-lg">{story.name}</p>
                                    <p>"{story.text}"</p>
                                </div>
                            </div>
                        ))}
                    </Marquee>
                </div>
            </div>

            <div className="container mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-center gap-7">
                <p className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight text-center lg:text-start lg:w-2/5">
                    Frequently Asked Questions
                </p>
                <div className="flex flex-col gap-5 lg:gap-7 w-full lg:w-3/5">
                    {faq.map((item, index) => (
                        <div key={index} className="p-5 border-b border border-[#7061F0] rounded-xl">
                            <div
                                className="flex items-start justify-between py-2 cursor-pointer gap-2"
                                onClick={() => toggleAnswer(index)}
                            >
                                <p className="font-semibold text-lg mb-2">{item.Question}</p>
                                <button className="text-2xl font-bold text-gray-500 focus:outline-none cursor-pointer">
                                    {openIndex === index ? "-" : "+"}
                                </button>
                            </div>
                            {openIndex === index && (
                                <p className="text-gray-700 py-2 border-t border-gray-300">{item.Answer}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>

        </div>
    )
}