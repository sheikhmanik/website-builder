"use client";

import { useState } from "react";
import Marquee from "react-fast-marquee";
import Image from "next/image";

interface FaqItem {
    Question: string;
    Answer: string;
}

export default function TableReservation() {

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
            Question: "Can I set different seating times?",
            Answer: "Yes. You control seating durations, so your floor is always optimized for smooth turnover."
        },
        {
            Question: "How do I reduce no-shows?",
            Answer: "Fuvii automatically sends confirmations and reminders, helping guests stay committed while keeping your tables full."
        },
        {
            Question: "Can guests cancel or reschedule easily?",
            Answer: "Absolutely. Guests can update their reservation with just a few taps, and you’ll be notified instantly."
        },
        {
            Question: "Is it possible to limit group sizes?",
            Answer: "Yes. You can set rules for party size to fit your space and service flow."
        },
        {
            Question: "Does it send reminders to customers?",
            Answer: "Yes. Automatic SMS and email reminders are built in, reducing last-minute cancellations."
        },
    ]

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    function toggleAnswer(index: number) {
        setOpenIndex(openIndex === index ? null : index);
    }

    return (
        <div className="container mx-auto flex flex-col pb-10 px-5 gap-15">
            
            <div className="flex flex-col items-center justify-center gap-10">        
                {/* Top text section */}
                <div className="flex flex-col items-center justify-center text-center gap-5 sm:gap-7 px-4 sm:px-6 md:px-0">
                    <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900">
                        Table Reservations - Built for Dine-In Restaurants
                    </p>
    
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                        Make booking a table as smooth as the big apps but without the fees or middlemen. With Fuvii, guests can reserve a table directly from your website or app in seconds.
                    </p>
    
                    <div className="flex flex-col md:flex-row gap-3 md:gap-7">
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
                                No partners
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
                                Just more covers for you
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
    
                {/* Bottom image section */}
                <div className="flex flex-col items-center justify-center gap-5 sm:gap-7 w-full">
                    <div className="flex items-center justify-between gap-5 sm:gap-7 w-full">
                        <div className="w-1/2 h-[200px] rounded-4xl shadow-md overflow-hidden">
                            <Image
                                src="/images/table-1.jpg"
                                alt=""
                                width={300}
                                height={200}
                                className="object-cover w-full h-full"
                            />
                        </div>
                        <div className="w-1/2 h-[200px] rounded-4xl shadow-md overflow-hidden">
                            <Image
                                src="/images/table-2.jpeg"
                                alt=""
                                width={300}
                                height={200}
                                className="object-cover w-full h-full"
                            />
                        </div>
                    </div>
                    <div className="w-full h-[300px] rounded-4xl shadow-md overflow-hidden">
                        <Image
                            src="/images/table-3.webp"
                            alt=""
                            width={1000}
                            height={1000}
                            className="object-cover w-full h-full"
                        />
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10">
                <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
                    Why Restaurants Love Fuvii Table Reservations
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10">
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-3 flex flex-col min-h-[24rem] text-start">
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                24/7 Guest Bookings
                            </p>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Your tables are open for booking anytime, straight from your website or app. No phone calls needed.
                        </p>
                        <div className="flex items-center justify-center h-full w-full">
                            <Image src="/images/table-4.png" alt="" width={250} height={250} className="w-[150px]"/>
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
                                Instant Staff Alerts
                            </p>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Every reservation instantly reflects on your floor plan, so your team stays organized and overbooking never happens.
                        </p>
    
                        <div className="flex items-center justify-center w-full h-full">
                            <div className="w-[100px] sm:w-[150px]">
                                <Image
                                    src="/images/table-5.png"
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
                                Smarter Table Management
                            </p>
                        </div>
    
                        {/* Description */}
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Name your tables, set capacities, block times, and manage multiple seatings with ease.
                        </p>
    
                        {/* Bottom-centered larger image */}
                        <div className="flex items-center justify-center w-full h-full">
                            <div className="">
                                <Image src="/images/table-6.png" alt="" width={300} height={300} className="w-[400px] h-auto" />
                            </div>
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#F3FFF6] p-6 sm:p-10 gap-3 flex flex-col min-h-[23rem] text-start">
                        {/* Feature heading */}
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Own Your Customer Data
                            </p>
                        </div>
    
                        {/* Description */}
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Every booking builds your guest list, with preferences and visit history - so you can build loyalty.
                        </p>
    
                        {/* Bottom-centered larger image */}
                        <div className="w-full flex items-center justify-center h-full">
                            <Image src="/images/table-7.png" alt="" width={300} height={300} className="w-full h-auto" />
                        </div>
                    </div>               
                </div>
                <div className="flex flex-col items-center justify-center gap-3 md:gap-5 mt-5 md:mt-10">
                    <p className="font-semibold text-lg">Checkout Fuvii Table Reservations Demo</p>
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
                    Table Reservations That Help You Grow
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7 w-full justify-self-start overflow-hidden">
                    <div className="col-span-1 bg-[#FFEEEE] rounded-4xl p-5 flex flex-col justify-between">
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg text-start sm:text-xl text-gray-800">
                                Collect Guest Feedback
                            </p>
                        </div>
                        <div className="flex items-center justify-center py-5 pt-10">
                            <img src="/images/table-8.png" alt="" className="w-full h-auto object-contain" />
                        </div>
                    </div>
                    <div className="col-span-1 flex flex-col gap-7 h-full">
                        <div className="flex-1 flex flex-col gap-7 bg-[#eef8ec] rounded-4xl p-5">
                            <div className="flex gap-3">
                                <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg text-start sm:text-xl text-gray-800">
                                    Automatic Email Confirmations
                                </p>
                            </div>
                            <div className="flex items-center justify-center mt-auto h-full">
                                <img src="/images/table-10.webp" alt="" className="w-full max-h-72 object-contain" />
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col gap-7 bg-[#eef8ec] rounded-4xl p-5">
                            <div className="flex gap-3">
                                <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg text-start sm:text-xl text-gray-800">
                                    Capture guest details for repeat visits
                                </p>
                            </div>
                            <div className="flex items-center justify-center mt-auto h-full">
                                <img src="/images/table-9.png" alt="" className="w-full max-h-72 object-contain" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-10">
                <div className="flex flex-col items-center justify-center text-center gap-3">
                    <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900 max-w-3xl">
                        Fuvii products are built to work in harmony
                    </p>
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                        Serve guests better, at every touchpoint.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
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
                    <div className="w-full rounded-4xl shadow-2xl flex flex-col items-center justify-between p-7 gap-5">
                        <div className="w-full h-[200px] overflow-hidden">
                            <img src="/images/table-13.webp" alt="" className="w-full h-full object-cover rounded-2xl" />
                        </div>
                        <div className="flex flex-col items-start justify-center gap-3">
                            <p className="font-bold text-xl">Interactive Dine-In</p>
                            <p className="">QR-powered ordering and payments at the table. Faster turns, happier guests.</p>
                            <div className="flex items-center gap-5 w-full">
                                <p className="text-xl text-[#6794DB] font-semibold">Learn More</p>
                                <img src="/images/arrow-right.png" alt="" className="w-10 h-5" />
                            </div>
                        </div>
                    </div>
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