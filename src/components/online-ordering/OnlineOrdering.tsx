"use client";

import { useState } from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";

interface FaqItem {
    Question: string;
    Answer: string;
}

export default function OnlineOrdering() {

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
            Question: "Can customers order both takeout and delivery?",
            Answer: "Yes. Fuvii supports both takeout and delivery, giving your customers the flexibility they want while keeping everything simple for your team."
        },
        {
            Question: "I already have another online ordering system. Why switch?",
            Answer: "Fuvii goes beyond just taking orders. With built-in upselling, loyalty, marketing, and customer data, it helps you grow sales - not just process them."
        },
        {
            Question: "Can I use Fuvii with my existing restaurant website?",
            Answer: "Absolutely. You can integrate Fuvii’s online ordering directly into your current site or use it alongside a new Fuvii-built website."
        },
        {
            Question: "How quickly can I set up online ordering?",
            Answer: "Very fast. Most restaurants are up and running the same day — with menus, payments, and order flow ready to go."
        },
        {
            Question: "Does Fuvii handle payments securely?",
            Answer: "Yes. All payments are encrypted and processed with top-tier security, so your customers’ data - and your revenue - are always safe."
        },
    ]

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    function toggleAnswer(index: number) {
        setOpenIndex(openIndex === index ? null : index);
    }

    return (
        <div className="container mx-auto flex flex-col items-center justify-center px-5 gap-15 pb-10">

            <div className="flex flex-col items-center justify-center">
                <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-10">
                    {/* Left text section */}
                    <div className="flex-1 flex flex-col items-start justify-center gap-5 sm:gap-7 px-4 sm:px-6 md:px-0">
                        <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900">
                            Online Ordering Built for Restaurants
                        </p>
        
                        <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                            Make online ordering as smooth as the big brands but without the high costs. With Fuvii, your customers can order directly from your website or app in seconds.
                        </p>
        
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2 w-full sm:w-auto">
                            <button className="bg-[#285241] text-white px-6 py-3 rounded-lg text-base sm:text-lg font-semibold transition hover:bg-[#1f4033] cursor-pointer">
                                Get a Free Demo
                            </button>
                            <button className="border border-black text-black px-6 py-3 rounded-lg text-base sm:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer">
                                See Pricing
                            </button>
                        </div>
                    </div>
                    {/* Right image section */}
                    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 h-full gap-5 sm:gap-7">
                        <div className=" flex flex-row lg:flex-col items-center justify-between gap-5 sm:gap-7 w-full">
                            <Image
                                src="/images/online-ordering-2.jpg"
                                alt=""
                                width={300}
                                height={300}
                                className="w-full h-full rounded-4xl shadow-md object-cover"
                            />
                            <Image
                                src="/images/online-ordering-2.avif"
                                alt=""
                                width={300}
                                height={300}
                                className="w-full h-full rounded-4xl shadow-md object-cover"
                            />
                        </div>
                        <div className=" col-span-1 w-full h-full">
                            <Image
                                src="/images/marketing3.png"
                                alt=""
                                width={300}
                                height={300}
                                className="w-full h-auto rounded-4xl shadow-md object-contain"
                            />
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row gap-4 sm:gap-7 mt-10">
                    <div className="flex items-center gap-2">
                        <Image
                            src="/images/star.png"
                            width={300}
                            height={300}
                            alt=""
                            className="w-5 h-5 sm:w-6 sm:h-6"
                        />
                        <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
                            No commissions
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
                            No middlemen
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
                            Just more orders for you
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10">
                <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
                    Why Restaurants Love Fuvii Online Ordering
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10">
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-3 flex flex-col min-h-[24rem] text-start">
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Familiar & Easy for Guests
                            </p>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Your website and mobile ordering work just like the apps your customers already use. Easy, fast, and seamless.
                        </p>
                        <div className="flex items-center justify-center h-full w-full">
                            <Image src="/images/whatsapp-1.png" alt="" width={250} height={250} className="w-[250px]"/>
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#F0F1FF] p-6 sm:p-10 gap-3 flex flex-col min-h-[24rem] text-start overflow-hidden">
                        <div className="flex gap-3">
                            <Image
                            src="/images/tick.png"
                            alt=""
                            width={250}
                            height={250}
                            className="w-5 h-5 sm:w-6 sm:h-6"
                            />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Own Your Customer Data
                            </p>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Direct orders mean you, not third parties, get your customers’ data. Build stronger connections and repeat business.
                        </p>
    
                        <div className="flex items-center justify-center w-full">
                            <div className="w-[250px] sm:w-[330px]">
                                <Image
                                    src="/images/online-ordering-3.png"
                                    alt=""
                                    width={300}
                                    height={300}
                                    className="w-full object-cover h-auto"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#F3FFF6] p-6 sm:p-10 gap-3 flex flex-col min-h-[23rem] text-start">
                        {/* Feature heading */}
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Save Money, Delight Customers
                            </p>
                        </div>
    
                        {/* Description */}
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Skip delivery app fees. Your guests pay less, and you earn more - it’s a win-win.
                        </p>
    
                        {/* Bottom-centered larger image */}
                        <div className="flex items-center justify-center w-full">
                            <div className="w-[230px]">
                                <Image src="/images/online-ordering-4.png" alt="" width={300} height={300} className="w-full h-auto" />
                            </div>
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#F3FFF6] p-6 sm:p-10 gap-3 flex flex-col min-h-[23rem] text-start">
                        {/* Feature heading */}
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Delivery, Made Simple
                            </p>
                        </div>
    
                        {/* Description */}
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Let customers order delivery with live status updates. Fuvii connects effortlessly with your in-house delivery team too.
                        </p>
    
                        {/* Bottom-centered larger image */}
                        <div className="flex items-center justify-center w-full">
                            <div className="w-[230px]">
                                <Image src="/images/online-ordering-5.png" alt="" width={300} height={300} className="w-full h-auto" />
                            </div>
                        </div>
                    </div>                    
                    <div className="rounded-3xl sm:rounded-4xl bg-[#F3FFF6] p-6 sm:p-10 gap-3 flex flex-col min-h-[23rem] text-start">
                        {/* Feature heading */}
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Feedback That Matters
                            </p>
                        </div>
    
                        {/* Description */}
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            After every order, customers can quickly share feedback about the food and delivery experience - helping you improve.
                        </p>
    
                        {/* Bottom-centered larger image */}
                        <div className="flex items-center justify-center w-full">
                            <div className="w-[230px]">
                                <Image src="/images/online-ordering-6.png" alt="" width={300} height={300} className="w-full h-auto" />
                            </div>
                        </div>
                    </div>                 
                    <div className="rounded-3xl sm:rounded-4xl bg-[#F3FFF6] p-6 sm:p-10 gap-3 flex flex-col min-h-[23rem] text-start">
                        {/* Feature heading */}
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                POS Integration - Connect Fuvii Online Ordering with any POS
                            </p>
                        </div>
    
                        {/* Description */}
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Real-time menus, instant order sync, automated settlements - your team serves, not types.
                        </p>
    
                        {/* Bottom-centered larger image */}
                        <div className="flex items-center justify-center w-full">
                            <div className="w-[230px]">
                                <Image src="/images/online-ordering-7.png" alt="" width={300} height={300} className="w-full h-auto" />
                            </div>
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

            <div className="flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10 w-full">
                <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-xl leading-tight">
                    Online Ordering That Helps You Grow
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7 w-full justify-self-start overflow-hidden">
                    <div className="col-span-1 bg-[#FFEEEE] rounded-4xl p-5 flex flex-col justify-between">
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg text-start sm:text-xl text-gray-800">
                                Feels like the apps - so customers switch easily
                            </p>
                        </div>
                        <div className="flex items-center justify-center py-5 pt-10">
                            <img src="/images/online-ordering-11.png" alt="" className="w-full h-auto object-contain" />
                        </div>
                    </div>
                    <div className="col-span-1 flex flex-col gap-7">
                        <div className="flex-1 flex flex-col gap-7 bg-[#F3FFF6] rounded-4xl">
                            <div className="flex gap-3 p-5">
                                <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg text-start sm:text-xl text-gray-800">
                                    Grow your customer list - own your data, boost retention
                                </p>
                            </div>
                            <div className="flex items-center justify-center">
                                <img src="/images/online-ordering-8.png" alt="" className="w-full h-auto object-contain" />
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col gap-7 bg-[#eef8ec] rounded-4xl p-5">
                            <div className="flex gap-3">
                                <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg text-start sm:text-xl text-gray-800">
                                    Save on fees - no commissions, no hidden charges
                                </p>
                            </div>
                            <div className="flex items-center justify-center">
                                <img src="/images/online-ordering-9.png" alt="" className="w-full h-auto object-contain" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-10">
                <div className="flex flex-col items-center justify-center text-center gap-3">
                    <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900 max-w-3xl">
                        Online Ordering is even more powerful with other Fuvii products
                    </p>
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                        Pair it with Fuvii’s Website Builder, Interactive Dine-In, and Loyalty Program for a complete guest experience.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7">
                    <div className="w-full rounded-4xl shadow-2xl flex flex-col items-center p-7">
                        <img src="/images/online-ordering-10.png" alt="" />
                        <div className="flex flex-col items-start justify-center gap-3">
                            <p className="font-bold text-xl">Loyalty Program</p>
                            <p className="">With Fuvii’s Loyalty Program, you can reward repeat visits, boost average spend, and keep your tables full. Simple to set up.</p>
                            <div className="flex items-center gap-5 w-full">
                                <p className="text-xl text-[#6794DB] font-semibold">Learn More</p>
                                <img src="/images/arrow-right.png" alt="" className="w-10 h-5" />
                            </div>
                        </div>
                    </div>
                    <div className="w-full rounded-4xl shadow-2xl flex flex-col items-center p-7">
                        <img src="/images/online-ordering-10.png" alt="" />
                        <div className="flex flex-col items-start justify-center gap-3">
                            <p className="font-bold text-xl">Interactive Dine-In</p>
                            <p className="">QR-powered ordering and payments at the table. Faster turns, happier guests.</p>
                            <div className="flex items-center gap-5 w-full">
                                <p className="text-xl text-[#6794DB] font-semibold">Learn More</p>
                                <img src="/images/arrow-right.png" alt="" className="w-10 h-5" />
                            </div>
                        </div>
                    </div>
                    <div className="w-full rounded-4xl shadow-2xl flex flex-col items-center p-7">
                        <img src="/images/online-ordering-10.png" alt="" />
                        <div className="flex flex-col items-start justify-center gap-3">
                            <p className="font-bold text-xl">Website Builder</p>
                            <p className="">Launch a branded, mobile-friendly site in minutes - built to drive orders, not just clicks.</p>
                            <div className="flex items-center gap-5 w-full">
                                <p className="text-xl text-[#6794DB] font-semibold">Learn More</p>
                                <img src="/images/arrow-right.png" alt="" className="w-10 h-5" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-10">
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

            <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-7">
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
