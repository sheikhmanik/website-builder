"use client";

import { useState } from "react";

interface FaqItem {
    Question: string;
    Answer: string;
}

export default function Faq() {

    const faq: FaqItem[] = [
        {
            Question: "How does the referral system work?",
            Answer: "Your guests share a unique link with friends. When their friends dine or order, both get rewarded."
        },
        {
            Question: "Can I customize the rewards?",
            Answer: "Yes - you can choose discounts, freebies, loyalty points, or exclusive perks to match your brand."
        },
        {
            Question: "Do both the referrer and the referee get benefits?",
            Answer: "Absolutely. Fuvii rewards both parties - so it’s a win-win."
        },
        {
            Question: "How do guests share their referral link?",
            Answer: "In one tap via WhatsApp, SMS, or social media. No app downloads needed."
        },
        {
            Question: "Can I track who referred whom?",
            Answer: "Yes - Fuvii tracks every referral in real time and shows you your top promoters."
        },
        {
            Question: "How is this better than paid ads?",
            Answer: "Referrals bring in new diners at a fraction of ad costs - and they arrive already trusting your brand."
        },
        {
            Question: "Can I limit rewards or set rules?",
            Answer: "Yes - you control how many referrals are rewarded, what rewards apply, and any usage limits."
        }
    ]

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    function toggleAnswer(index: number) {
        setOpenIndex(openIndex === index ? null : index);
    }

    return (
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
    )
}