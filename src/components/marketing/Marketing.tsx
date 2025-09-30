"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";
import { useState } from "react";

interface FaqItem {
    Question: string;
    Answer: string;
}

export default function Homepage() {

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
        <div className="p-5 flex flex-col gap-20 pb-32">

            <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-10">
                {/* Left text section */}
                <div className="flex-1 flex flex-col items-start justify-center gap-5 sm:gap-7 px-4 sm:px-6 md:px-0">
                <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900">
                    Message & WhatsApp Marketing Reach Guests Where They Are
                </p>
        
                <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                    Stay connected with your diners on the channels they check most -
                    Message and WhatsApp. With Fuvii, you can send promotions, reminders,
                    and updates that actually get read.
                </p>
        
                <div className="flex flex-col md:flex-row gap-3">
                    <div className="flex items-center gap-2">
                    <Image
                        src="/images/star.png"
                        width={300}
                        height={300}
                        alt=""
                        className="w-5 h-5 sm:w-6 sm:h-6"
                    />
                    <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
                        Instant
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
                        Personal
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
                        Automated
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
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-7">
                <div className="flex flex-row lg:flex-col items-center justify-between gap-5 sm:gap-7 w-full">
                    <Image
                    src="/images/marketing1.png"
                    alt=""
                    width={300}
                    height={300}
                    className="w-full h-full rounded-4xl shadow-md object-cover"
                    />
                    <Image
                    src="/images/marketing2.png"
                    alt=""
                    width={300}
                    height={300}
                    className="w-full h-full rounded-4xl shadow-md object-cover"
                    />
                </div>
                <div className="w-full">
                    <Image
                    src="/images/marketing3.png"
                    alt=""
                    width={300}
                    height={300}
                    className="w-full h-auto rounded-4xl shadow-md object-cover"
                    />
                </div>
                </div>
            </div>

            <div className="container mx-auto flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10">
                <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
                    Fuvii WhatsApp Marketing Conversations That Convert
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10">
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-3 flex flex-col min-h-[24rem] text-start">
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Personalized Promotions
                            </p>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Send tailored deals, event invites, and loyalty updates directly on WhatsApp.
                        </p>
                        <div className="flex items-center justify-center h-full w-full">
                            <Image src="/images/whatsapp-1.png" alt="" width={250} height={250} className="w-[250px]"/>
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#F0F1FF] p-6 sm:p-10 gap-3 flex flex-col relative min-h-[24rem] text-start overflow-hidden">
                        <div className="flex gap-3">
                            <Image
                            src="/images/tick.png"
                            alt=""
                            width={250}
                            height={250}
                            className="w-5 h-5 sm:w-6 sm:h-6"
                            />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Conversations, Not Ads
                            </p>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Chat with guests like friends - build trust and loyalty naturally.
                        </p>
    
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[300px] sm:w-[380px]">
                            <Image
                            src="/images/whatsapp-2.png"
                            alt=""
                            width={300}
                            height={300}
                            className="w-full object-cover h-auto"
                            />
                        </div>
                        <div className="absolute left-2 bottom-20 w-[200px]">
                            <Image
                            src="/images/chat-1.png"
                            alt=""
                            width={300}
                            height={300}
                            className="w-full object-cover h-auto"
                            />
                        </div>
                        <div className="absolute right-2 bottom-5 w-[250px]">
                            <Image
                            src="/images/chat-2.png"
                            alt=""
                            width={300}
                            height={300}
                            className="w-full object-cover h-auto"
                            />
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#F3FFF6] p-6 sm:p-10 gap-3 flex flex-col relative min-h-[23rem] text-start">
                        {/* Feature heading */}
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Real Time Engagement
                            </p>
                        </div>
    
                        {/* Description */}
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Guests get instant updates - from “your table is ready” to “your order is on the way.”
                        </p>
    
                        {/* Bottom-centered larger image */}
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[280px]">
                            <Image src="/images/whatsapp-3.png" alt="" width={300} height={300} className="w-full h-auto" />
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFFFF0] p-6 sm:p-10 gap-3 flex flex-col min-h-[23rem] text-start w-full relative">
                        {/* Feature heading */}
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Shareable Links
                            </p>
                        </div>
    
                        {/* Description */}
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Guests can forward your offers to friends, expanding your reach for free.
                        </p>
    
                        {/* Bottom-centered larger image */}
                        <div className="flex items-center justify-center w-full absolute bottom-0 left-1/2 transform -translate-x-1/2">
                            <Image src="/images/whatsapp-5.png" alt="" width={200} height={200} className="w-[170px]" />
                        </div>
                        <div className="flex items-center justify-center w-full absolute bottom-0 left-1/2 transform -translate-x-1/2">
                            <Image src="/images/whatsapp-4.png" alt="" width={200} height={200} className="w-[250px]" />
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-center justify-center gap-3 md:gap-5 mt-5 md:mt-10">
                    <p className="font-semibold text-lg">Checkout Fuvii Whatsapp Marketing Demo</p>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                        <button className="font-semibold py-3 px-6 text-lg sm:text-xl transition duration-300 rounded-lg text-white bg-gradient-to-r from-[#17B387] to-[#46DE23] hover:opacity-90">
                            View Live Demo
                        </button>
                        <button className="border border-[#46DE23] text-black px-6 py-3 rounded-lg text-base sm:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10">
                <p className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
                    Fuvii Message Marketing Simple, Direct, Effective
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10">
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-7 flex flex-col min-h-[24rem] sm:h-96 text-start relative overflow-hidden">
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Direct to Guests
                            </p>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Send offers, reminders, and order updates straight to your guest’s phones.
                        </p>
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[200px]">
                            <Image src="/images/message-1.png" alt="" width={300} height={300} className="w-full h-auto" />
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-7 flex flex-col min-h-[24rem] sm:h-96 text-start overflow-hidden">
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Boost Engagement
                            </p>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Promotions via SMS see higher open and click rates than email or ads.
                        </p>
                        <div className="flex items-center justify-center w-full">
                            <Image src="/images/message-2.png" alt="" width={300} height={300} className="w-[250px] h-auto" />
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-5 lg:gap-7 flex flex-col min-h-[24rem] sm:h-96 text-start">
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Automated Campaigns
                            </p>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Schedule birthday greetings, order reminders, or re-engagement texts.
                        </p>
                        <div className="flex items-center justify-center w-full">
                            <Image src="/images/message-3.png" alt="" width={300} height={300} className="w-[300px] h-auto" />
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-5 lg:gap-7 min-h-[24rem] sm:h-96 text-start relative flex flex-col items-center justify-center">
                        <div className="flex flex-col items-center justify-center text-center gap-3 md:gap-5 mt-5 md:mt-10">
                            <p className="font-semibold text-lg">Checkout Fuvii Review Management Demo</p>
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                                <button className="font-semibold py-3 px-6 text-lg sm:text-xl transition duration-300 rounded-lg text-white bg-gradient-to-r from-[#17B387] to-[#46DE23] hover:opacity-90">
                                    View Live Demo
                                </button>
                                <button className="border border-black text-black px-6 py-3 rounded-lg text-base sm:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer">
                                    Learn More
                                </button>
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
