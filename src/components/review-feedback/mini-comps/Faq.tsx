"use client";

import { useState } from "react";

interface FaqItem {
    Question: string;
    Answer: string;
}

export default function Faq() {

    const faq: FaqItem[] = [
        {
            Question: "Can I control where reviews are posted?",
            Answer: "Yes - 5-star reviews can auto-publish to Google, and all reviews can be stored privately for your team."
        },
        {
            Question: "What happens with negative reviews?",
            Answer: "Any review below 4⭐ triggers an instant alert so you can address it quickly."
        },
        {
            Question: "Can I reply to reviews directly from Fuvii?",
            Answer: "Yes, you can respond instantly via the dashboard or use AI suggested replies."
        },
        {
            Question: "Does Fuvii integrate with Google Reviews?",
            Answer: "Absolutely - positive reviews sync directly with your Google Business profile."
        },
        {
            Question: "Can I analyze feedback trends?",
            Answer: "Yes - you get insights on common themes, sentiment, and service ratings."
        },
        {
            Question: "Does it work for delivery feedback too?",
            Answer: "Yes - guests can leave reviews specifically for delivery speed, food quality, and service."
        },
        {
            Question: "Can I showcase reviews on my restaurant website?",
            Answer: "Yes - add a Fuvii widget to display top reviews in real time."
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