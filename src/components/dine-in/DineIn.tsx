"use client";

import { useState } from "react";
import Marquee from "react-fast-marquee";
import Image from "next/image";

interface FaqItem {
    Question: string;
    Answer: string;
}

export default function DineIn() {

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
            Question: "What if customers aren’t tech-savvy?",
            Answer: "No problem - scanning a QR code is simple, and our interface is designed to be as easy as browsing a menu."
        },
        {
            Question: "Can customers still call staff if needed?",
            Answer: "Yes. Staff are always available. Interactive Dine-In is meant to make ordering faster, not replace personal service."
        },
        {
            Question: "Does it integrate with takeout or delivery?",
            Answer: "Absolutely. Fuvii connects seamlessly with your takeout and delivery system, so all orders flow into the same place."
        },
        {
            Question: "Does it work for all table sizes?",
            Answer: "Yes. Whether it’s a table for two or a large group, multiple guests can scan, browse, and order together."
        },
        {
            Question: "Do customers need to download an app?",
            Answer: "No downloads required. Customers simply scan the QR on their table and start ordering instantly through their browser."
        },
    ]

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    function toggleAnswer(index: number) {
        setOpenIndex(openIndex === index ? null : index);
    }

    return (
        <div className="container mx-auto flex flex-col pb-10 px-5 gap-15">
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-10">        
                {/* Left text section */}
                <div className="flex-1 flex flex-col items-start justify-center gap-5 sm:gap-7 px-4 sm:px-6 md:px-0">
                    <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900">
                        Interactive Dine-In The Future of Ordering
                    </p>
    
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                        World’s First Smart QR Ordering for Restaurants Guests scan a QR or tap a button to:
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
                                Order food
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
                                Pay Instantly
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
                                Call staff when needed
                            </p>
                        </div>
                        <p className="text-xl pt-3">All from their own mobile</p>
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
                <div className="flex-1 flex flex-col items-center justify-center gap-5 sm:gap-7">
                    <div className="flex items-center justify-between gap-5 sm:gap-7 w-full">
                        <div className="w-1/2 h-[200px] rounded-4xl shadow-md overflow-hidden">
                            <Image
                                src="/images/dine-in-1.jpg"
                                alt=""
                                width={300}
                                height={200}
                                className="object-cover w-full h-full"
                            />
                        </div>
                        <div className="w-1/2 h-[200px] rounded-4xl shadow-md overflow-hidden">
                            <Image
                                src="/images/dine-in-2.jpg"
                                alt=""
                                width={300}
                                height={200}
                                className="object-cover w-full h-full"
                            />
                        </div>
                    </div>
                    <div className="w-full h-[300px] rounded-4xl shadow-md overflow-hidden">
                        <Image
                            src="/images/dine-in-3.jpg"
                            alt=""
                            width={300}
                            height={300}
                            className="object-cover w-full h-full"
                        />
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10">
                <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
                    Why Restaurants Choose Fuvii Interactive Dine-In
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10">
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-3 flex flex-col min-h-[24rem] text-start">
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Faster Service, Happier Guests
                            </p>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            No waiting for menus or bills. Guests order instantly, and staff focus on delivering food and great service.
                        </p>
                        <div className="flex items-center h-full w-full">
                            <Image src="/images/dine-in-4.png" alt="" width={250} height={250} className="w-[150px]"/>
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
                                Cut Floor Staff Costs
                            </p>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Reduce staff workload by up to 70% - without compromising customer experience.
                        </p>
    
                        <div className="flex items-center justify-center w-full">
                            <div className="w-[250px] sm:w-[330px]">
                                <Image
                                    src="/images/dine-in-5.png"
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
                                Turn every table into insights
                            </p>
                        </div>
    
                        {/* Description */}
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            With Fuvii Interactive Dine-In, you collect valuable customer data - fueling smarter marketing, stronger retention, & better feedback.
                        </p>
    
                        {/* Bottom-centered larger image */}
                        <div className="flex items-center justify-center w-full">
                            <div className="">
                                <Image src="/images/dine-in-6.png" alt="" width={300} height={300} className="w-[400px] h-auto" />
                            </div>
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#F3FFF6] p-6 sm:p-10 gap-3 flex flex-col min-h-[23rem] text-start relative">
                        {/* Feature heading */}
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Seamless Guest Experience
                            </p>
                        </div>
    
                        {/* Description */}
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Scan, order, pay, repeat. It feels natural, quick, and modern - exactly what today’s diners expect.
                        </p>
    
                        {/* Bottom-centered larger image */}
                        <div className="w-[170px] sm:w-[200px] lg:w-[280px] absolute bottom-0 left-0">
                            <Image src="/images/dine-in-7.png" alt="" width={300} height={300} className="w-full h-auto" />
                        </div>
                    </div>               
                </div>
                <div className="flex flex-col items-center justify-center gap-3 md:gap-5 mt-5 md:mt-10">
                    <p className="font-semibold text-lg">Checkout Fuvii Interactive Dine-In Demo</p>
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

            <div className="flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10">
                
                <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl leading-tight">
                    Step-by-Step How It Works
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center w-full max-w-5xl p-6 rounded-lg">
                    <div className="flex items-center justify-center w-20 h-20 text-2xl font-bold text-gray-800 bg-pink-100 rounded-full">
                        01
                    </div>

                    <div className="hidden sm:flex h-1 w-32 md:w-40 xl:w-52 border border-t-2 border-b-0 border-dashed border-pink-300"></div>
                    <div className="flex sm:hidden h-20 w-1 border border-l-2 border-r-0 border-dashed border-pink-300"></div>

                    <div className="border-2 border-dashed border-pink-300 p-6 rounded-2xl bg-white shadow-sm w-full sm:flex-1">
                        <div className="flex flex-col items-center gap-6 min-h-[300px]">
                            <div className="flex text-start gap-3">
                                <Image src="/images/tick.png" alt="Tick icon" width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                    Guest scans QR or taps “Order Now”
                                </p>
                            </div>
                            <div className="w-full h-[300px] flex items-center justify-center">
                                <button className="px-6 py-3 text-white font-semibold rounded-lg bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 transition">
                                    Order Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center w-full max-w-5xl p-6 rounded-lg">
                    <div className="flex items-center justify-center w-20 h-20 text-2xl font-bold text-gray-800 bg-pink-100 rounded-full">
                        02
                    </div>

                    <div className="hidden sm:flex h-1 w-32 md:w-40 xl:w-52 border border-t-2 border-b-0 border-dashed border-pink-300"></div>
                    <div className="flex sm:hidden h-20 w-1 border border-l-2 border-r-0 border-dashed border-pink-300"></div>

                    <div className="border-2 border-dashed border-pink-300 p-6 rounded-2xl bg-white shadow-sm w-full sm:flex-1">
                        <div className="flex flex-col items-center gap-6 min-h-[300px]">
                            <div className="flex text-start gap-3">
                                <Image src="/images/tick.png" alt="Tick icon" width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                    They browse the digital menu and add items
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center justify-center w-full max-w-5xl p-6 rounded-lg">
                    <div className="flex items-center justify-center w-20 h-20 text-2xl font-bold text-gray-800 bg-pink-100 rounded-full">
                        03
                    </div>

                    <div className="hidden sm:flex h-1 w-32 md:w-40 xl:w-52 border border-t-2 border-b-0 border-dashed border-pink-300"></div>
                    <div className="flex sm:hidden h-20 w-1 border border-l-2 border-r-0 border-dashed border-pink-300"></div>

                    <div className="border-2 border-dashed border-pink-300 p-6 rounded-2xl bg-white shadow-sm w-full sm:flex-1">
                        <div className="flex flex-col items-center gap-6 min-h-[300px]">
                            <div className="flex text-start gap-3">
                                <Image src="/images/tick.png" alt="Tick icon" width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                    Waiter gets an instant alert, reviews or edits the order, then sends it straight to the kitchen
                                </p>
                            </div>
                            <img src="/images/dine-in-8.png" alt="" />
                        </div>
                    </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center justify-center w-full max-w-5xl p-6 rounded-lg">
                    <div className="flex items-center justify-center w-20 h-20 text-2xl font-bold text-gray-800 bg-pink-100 rounded-full">
                        04
                    </div>

                    <div className="hidden sm:flex h-1 w-32 md:w-40 xl:w-52 border border-t-2 border-b-0 border-dashed border-pink-300"></div>
                    <div className="flex sm:hidden h-20 w-1 border border-l-2 border-r-0 border-dashed border-pink-300"></div>

                    <div className="border-2 border-dashed border-pink-300 p-6 rounded-2xl bg-white shadow-sm w-full sm:flex-1">
                        <div className="flex flex-col items-center gap-6 min-h-[300px]">
                            <div className="flex text-start gap-3">
                                <Image src="/images/tick.png" alt="Tick icon" width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                    Guest pays and can even call staff via the app
                                </p>
                            </div>
                            <img src="/images/dine-in-9.png" alt="" className="w-[250px]" />
                        </div>
                    </div>
                </div>

            </div>

            <div className="flex flex-col items-center justify-center gap-10">
                <div className="flex flex-col items-center justify-center text-center gap-3">
                    <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900 max-w-3xl">
                        Interactive Dine-In is even better with other Fuvii products
                    </p>
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                        Connect it with Fuvii’s Online Ordering, Reservations, and Loyalty Program to deliver a seamless dining experience and boost guest satisfaction.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7">
                    <div className="w-full rounded-4xl shadow-2xl flex flex-col items-center justify-between p-7 gap-5">
                        <img src="/images/table-11.png" alt="" />
                        <div className="flex flex-col items-start justify-center gap-3">
                            <p className="font-bold text-xl">Website Builder</p>
                            <p className="">Launch a branded, mobile-friendly site in minutes - built to drive orders, not just clicks.</p>
                            <div className="flex items-center gap-5 w-full">
                                <p className="text-xl text-[#6794DB] font-semibold">Learn More</p>
                                <img src="/images/arrow-right.png" alt="" className="w-10 h-5" />
                            </div>
                        </div>
                    </div>
                    <div className="w-full rounded-4xl shadow-2xl flex flex-col items-center justify-between p-7 gap-5">
                        <div className="w-full h-[200px] overflow-hidden">
                            <img src="/images/table-12.webp" alt="" className="w-full h-full object-cover rounded-2xl" />
                        </div>
                        <div className="flex flex-col items-start justify-center gap-3">
                            <p className="font-bold text-xl">Online Ordering</p>
                            <p className="">Cut out commissions. Guests order directly, you keep the profits and the data.</p>
                            <div className="flex items-center gap-5 w-full">
                                <p className="text-xl text-[#6794DB] font-semibold">Learn More</p>
                                <img src="/images/arrow-right.png" alt="" className="w-10 h-5" />
                            </div>
                        </div>
                    </div>
                    <div className="w-full rounded-4xl shadow-2xl flex flex-col items-center p-7">
                        <img src="/images/loyalty-program-hero.png" alt="" />
                        <div className="flex flex-col items-start justify-center gap-3">
                            <p className="font-bold text-xl">Loyalty Program</p>
                            <p className="">With Fuvii’s Loyalty Program, you can reward repeat visits, boost average spend, and keep your tables full. Simple to set up.</p>
                            <div className="flex items-center gap-5 w-full">
                                <p className="text-xl text-[#6794DB] font-semibold">Learn More</p>
                                <img src="/images/arrow-right.png" alt="" className="w-10 h-5" />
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