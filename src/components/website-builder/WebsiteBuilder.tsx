"use client";

import Image from "next/image";
import { useState } from "react";
import Marquee from "react-fast-marquee";

interface FaqItem {
    Question: string;
    Answer: string;
}

export default function WebsiteBuilder() {

    const features = [
        { name: "Branded website", replaces: ["/images/replace-1.png", "/images/replace-2.png"] },
        { name: "Hosting & Security", replaces: ["/images/replace-3.png", "/images/replace-4.png"] },
        { name: "Built-In SEO & Ranking Boost", replaces: ["/images/replace-5.png", "/images/replace-6.png"] },
        { name: "Smart Online Ordering", replaces: ["/images/replace-7.png", "/images/replace-8.png"] },
        { name: "Interactive Dine-In", replaces: ["/images/replace-9.png", "/images/replace-10.png"] },
        { name: "Table Booking & Reservations", replaces: ["/images/replace-11.png", "/images/replace-12.png"] },
        { name: "Customer Loyalty & Rewards", replaces: ["/images/replace-13.png", "/images/replace-14.png"] },
        { name: "Referral Rewards", replaces: ["/images/replace-15.png", "/images/replace-16.png"] },
        { name: "Message & WhatsApp Campaigns", replaces: ["/images/replace-17.png", "/images/replace-18.png"] },
        { name: "AI Upselling + Bill Boosting", replaces: ["/images/replace-19.png", "/images/replace-20.png"] },
        { name: "Private Feedback + Reviews", replaces: ["/images/replace-21.png", "/images/replace-22.png"] },
        { name: "Tech Team / Maintenance", replaces: ["/images/replace-23.png", "/images/replace-24.png"] },
    ];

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
            Question: "Can I customize my website after it’s built?",
            Answer: "Absolutely. With Fuvii, you’re always in control. You can easily update menus, images, offers, or design elements anytime - no coding required."
        },
        {
            Question: "Is hosting included?",
            Answer: "Yes. Every Fuvii website comes with secure, reliable hosting included, so you never have to worry about extra costs or technical setup."
        },
        {
            Question: "Will my website rank on Google?",
            Answer: "Yes. Fuvii websites are built with SEO best practices and mobile-friendly design giving your restaurant the best chance to appear higher in local searches."
        },
        {
            Question: "How fast can my website go live?",
            Answer: "In minutes. Once you set up your account, your site can be live the same day - fully branded with your menu, images, and online ordering."
        },
        {
            Question: "What if I need help?",
            Answer: "We’ve got you covered. Our support team is always ready to help with setup, customization, or troubleshooting - so you can focus on running your restaurant."
        },
    ]

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    function toggleAnswer(index: number) {
        setOpenIndex(openIndex === index ? null : index);
    }

    return (
        <div className="container mx-auto flex flex-col items-center justify-center pb-10 px-5 gap-15">

            <div className="flex flex-col items-center justify-center text-center gap-5 sm:gap-7 px-4 sm:px-6 md:px-0">
                <div className="max-w-xl">
                    <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900">
                        Build Your Restaurant Website in Minutes
                    </p>
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                        No Coding, No Hassle
                    </p>
                </div>
                <div className="flex flex-col items-center justify-center w-full max-w-2xl gap-5 p-7 rounded-2xl shadow-2xl">
                    <input 
                        type="text" 
                        placeholder="Enter Your Restaurant Name" 
                        className="px-4 py-3 rounded-xl border outline-0 w-full" 
                    />
                    <textarea 
                        placeholder="Describe Your Restaurant e.g. Fine dining restaurant, Casual dining restaurant, Cloud Kitchen etc." 
                        className="px-4 py-2 rounded-xl border outline-0 w-full resize-none h-32"
                    />
                    <button className="flex items-center justify-center w-full py-3 bg-[#7061F0] text-white rounded-xl font-bold text-xl">Build Now</button>
                </div>
            </div>

            <div className="flex flex-col items-center text-center gap-5 md:gap-10 rounded-4xl py-15 px-5 lg:px-10">
                <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
                    What You Get with Fuvii Website Builder
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10">
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] gap-3 flex flex-col min-h-[24rem] text-start justify-between">
                        <div className="p-6 sm:p-10 space-y-4">
                            <div className="flex gap-3">
                                <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                    SEO Optimized Website
                                </p>
                            </div>
                            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                                Rank higher on Google Search& Maps.
                            </p>
                        </div>
                        <div className="flex items-end justify-center h-full w-full p-5">
                            <Image src="/images/website-builder-1.png" alt="" width={700} height={700} className="w-full"/>
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] gap-3 flex flex-col min-h-[24rem] justify-between text-start">
                        <div className="p-6 sm:p-10 space-y-4">
                            <div className="flex gap-3">
                                <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                    Fully Branded& Easy Edits
                                </p>
                            </div>
                            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                                Your logo, your colors, your menu, Update menu, photos, and offers anytime.
                            </p>
                        </div>
                        <div className="flex items-end justify-center h-full w-full p-5">
                            <Image src="/images/website-builder-2.png" alt="" width={700} height={700} className="w-full"/>
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] gap-3 flex flex-col min-h-[24rem] text-start">
                        <div className="p-6 sm:p-10 space-y-4">
                            <div className="flex gap-3">
                                <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                    Mobile friendly
                                </p>
                            </div>
                            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                                Works perfectly on any device.
                            </p>
                        </div>
                        <div className="flex items-center justify-center h-full w-full p-5">
                            <Image src="/images/website-builder-3.jpg" alt="" width={700} height={700} className="w-full h-full object-cover rounded-2xl"/>
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] gap-3 flex flex-col min-h-[24rem] text-start">
                        <div className="p-6 sm:p-10 space-y-4">
                            <div className="flex gap-3">
                                <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                    Hosting & SSL
                                </p>
                            </div>
                            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                                Secure and fast, no extra cost.
                            </p>
                        </div>
                        <div className="flex items-center justify-center h-full w-full p-5">
                            <Image src="/images/website-builder-4.png" alt="" width={700} height={700} className="w-full max-w-[300px]"/>
                        </div>
                    </div>        
                </div>
            </div>

            <div className="flex flex-col items-center text-center gap-5 md:gap-10 rounded-4xl w-full">
                <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
                    Get advanced features
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 bg-[#FFFFF0] p-5 sm:py-10 rounded-2xl gap-10 sm:gap-20 w-full px-5 lg:px-10">
                    <div className="flex items-center justify-center w-full shadow-xl rounded-2xl p-5">
                        <div className="flex flex-col w-full items-start text-start gap-3">
                            <p className="text-xl font-semibold">Interactive Dine-In</p>
                            <p className="w-full max-w-[400px]">Let your guests order, pay, and call staff right from their table with a QR scan or tap. Cut staff costs by up to 70% while delivering faster, smarter service.</p>
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                                <button className="font-semibold py-2 px-4 text-base sm:text-md md:text-lg transition duration-300 rounded-lg text-white bg-gradient-to-r from-[#17B387] to-[#46DE23] hover:opacity-90">
                                    View Live Demo
                                </button>
                                <button className="border border-black text-black px-4 py-2 rounded-lg text-sm sm:text-base md:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer">
                                    Learn More
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-center w-full shadow-xl rounded-2xl p-5">
                        <div className="flex flex-col w-full items-start text-start gap-3">
                            <p className="text-xl font-semibold">Online Ordering</p>
                            <p className="w-full max-w-[400px]">Accept Takeout and Delivery orders directly from your own branded website or app. No middlemen, no commissions just direct orders from your customers.</p>
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                                <button className="font-semibold py-2 px-4 text-base sm:text-md md:text-lg transition duration-300 rounded-lg text-white bg-gradient-to-r from-[#17B387] to-[#46DE23] hover:opacity-90">
                                    View Live Demo
                                </button>
                                <button className="border border-black text-black px-4 py-2 rounded-lg text-sm sm:text-base md:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer">
                                    Learn More
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-center w-full shadow-xl rounded-2xl p-5">
                        <div className="flex flex-col w-full items-start text-start gap-3">
                            <p className="text-xl font-semibold">Table Reservation</p>
                            <p className="w-full max-w-[400px]">Allow guests to book tables online in seconds. Reduce no-shows with automated reminders and keep your tables filled effortlessly.</p>
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                                <button className="font-semibold py-2 px-4 text-base sm:text-md md:text-lg transition duration-300 rounded-lg text-white bg-gradient-to-r from-[#17B387] to-[#46DE23] hover:opacity-90">
                                    View Live Demo
                                </button>
                                <button className="border border-black text-black px-4 py-2 rounded-lg text-sm sm:text-base md:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer">
                                    Learn More
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-center w-full shadow-xl rounded-2xl p-5">
                        <div className="flex flex-col w-full items-start text-start gap-3">
                            <p className="text-xl font-semibold">Loyalty Program</p>
                            <p className="w-full max-w-[400px]">Turn first-time diners into regulars. Reward customers with points, perks, or discounts based on their visits and spending - all automated inside Fuvii.</p>
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                                <button className="font-semibold py-2 px-4 text-base sm:text-md md:text-lg transition duration-300 rounded-lg text-white bg-gradient-to-r from-[#17B387] to-[#46DE23] hover:opacity-90">
                                    View Live Demo
                                </button>
                                <button className="border border-black text-black px-4 py-2 rounded-lg text-sm sm:text-base md:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer">
                                    Learn More
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-[#7061F0] text-white rounded-4xl p-10 flex flex-col items-center justify-center w-full mt-5">
                <p className="font-bold text-xl sm:text-2xl md:text-3xl xl:text-4xl leading-tight flex items-center justify-center">
                    Designed for Restaurants, Not Techies
                </p>
                <div className="flex flex-col md:flex-row items-start justify-between gap-10 pt-5 w-full">
                    <div className="flex flex-col items-start justify-center gap-5">
                        <div className="flex items-start justify-center gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-white">
                                No coding. No agencies. No stress.
                            </p>
                        </div>
                        <div className="flex items-start justify-center gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-white">
                                Just drag, drop, and serve more customers.
                            </p>
                        </div>
                    </div>
                    <button className="bg-white p-2 text-black rounded-lg">Sign Up Now at Fuvii.com</button>
                </div>
            </div>

            <>
            <div className="flex flex-col items-center justify-center text-center gap-4 px-4 py-8">
                <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold max-w-4xl leading-tight text-[#7061F0]">
                    Everything Your Restaurant Needs Without Paying for 10 Different Tools
                </p>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full md:w-[700px] border-separate border-spacing-y-4 text-sm md:text-base">
                    <thead>
                        <tr>
                            <th className="py-2 text-left text-[16px] md:text-xl font-semibold">Features</th>
                            <th className="py-2 text-left text-[16px] md:text-xl font-semibold">Replaces</th>
                            <th className="py-2 text-left text-[16px] md:text-xl font-semibold text-[#7061F0]">Fuvii plan</th>
                        </tr>
                    </thead>
                    <tbody>
                        {features.map((feature, index) => (
                            <tr key={index}>
                                <td className="py-2 font-semibold">{feature.name}</td>
                                <td className="py-2">
                                    {feature.replaces.map((imgSrc, imgIndex) => (
                                        <img
                                            key={imgIndex}
                                            src={imgSrc}
                                            alt="Replaces"
                                            className="inline w-5 h-5 md:w-6 md:h-6 mr-2"
                                        />
                                    ))}
                                </td>
                                <td className="pl-6">
                                    <img src="/images/tick.png" alt="Tick" className="w-5 h-5 md:w-6 md:h-6" />
                                </td>
                            </tr>
                        ))}
                        <tr>
                            <td className="py-2 font-semibold">Overall Cost</td>
                            <td className="py-2">
                                <p className="font-semibold">$1,868/month</p>
                            </td>
                            <td className="pl-3">
                                <p className="font-semibold text-[#7061F0]">$99/month</p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            </>

            <div className="flex flex-col items-center justify-center gap-10">
                <div className="w-full max-w-md flex flex-col items-center justify-center gap-3">
                    <p className="font-bold text-xl sm:text-2xl md:text-3xl xl:text-4xl leading-tight flex items-center justify-center">
                        Transparent Pricing
                    </p>
                    <p className="text-xl text-center">All the tools you need to grow - in one powerful platform.</p>
                    <button className="w-full py-2 bg-[#24A07E] text-white text-xl font-bold rounded-md">SIMPLE PRICING. ZERO COMMISSION.</button>
                </div>
                <div className="w-full max-w-md flex flex-col items-center justify-center gap-3 shadow-xl p-5 rounded-2xl border border-gray-100">
                    <p className="font-bold text-xl sm:text-2xl md:text-3xl xl:text-4xl leading-tight flex items-center justify-center">
                        Just $99/month
                    </p>
                    <div className="flex flex-col items-start justify-start w-full">
                        <div className="flex items-center justify-center pl-5 gap-3">
                            <img src="/images/green-tick.png" alt="" className="w-5 h-5" />
                            <p className="text-xl text-center">No hidden fees</p>
                        </div>
                        <div className="flex items-center justify-center pl-5 gap-3">
                            <img src="/images/green-tick.png" alt="" className="w-5 h-5" />
                            <p className="text-xl text-center">Go live in hours - not days</p>
                        </div>
                    </div>
                    <button className="w-full py-3 bg-[#EA7C24] text-white text-xl font-bold rounded-md">Sign Up Now at Fuvii.com</button>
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