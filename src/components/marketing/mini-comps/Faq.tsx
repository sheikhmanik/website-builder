"use client";

import { useState } from "react";

interface FaqItem {
    Question: string;
    Answer: string;
}

export default function Faq() {

    const faq: FaqItem[] = [
        {
            Question: "What types of messages can I send with Fuvii?",
            Answer: "You can send promotions, reminders, delivery updates, event invites, birthday discounts, and more via Message and WhatsApp."
        },
        {
            Question: "Can I automate campaigns?",
            Answer: "Yes - you can schedule and automate Message & WhatsApp messages, so they go out at the perfect time."
        },
        {
            Question: "Can I send both promotional and transactional messages?",
            Answer: "Absolutely - send offers, event promotions, or important updates like reservation confirmations and delivery alerts."
        },
        {
            Question: "Is Message or WhatsApp more effective?",
            Answer: "Both are effective, but WhatsApp usually sees higher engagement. With Fuvii, you can use both together."
        },
        {
            Question: "How do I track campaign performance?",
            Answer: "You’ll get insights on delivery rates, clicks, conversions, and engagement."
        },
        {
            Question: "Can I segment my customers?",
            Answer: "Yes - target diners by visit history, order frequency, location, or loyalty status."
        },
        {
            Question: "Can I integrate this with my loyalty program?",
            Answer: "Yes - you can remind guests of points, rewards, or referral links via Message / WhatsApp."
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