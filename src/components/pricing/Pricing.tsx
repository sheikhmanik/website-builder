export default function Pricing() {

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

    return (
        <div className="container mx-auto px-4 py-10 flex flex-col items-center justify-center gap-10">

            <div className="flex flex-col items-center justify-center text-center gap-4 px-4 py-8">
                <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold">
                    Simple Plans. Transparent Pricing
                </p>
                <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl">
                    Start free, scale when you’re ready - with zero surprises.
                </p>
            </div>
    
            <div className="grid grid-cols-1 md:grid-cols-2 gap-15 md:gap-8 max-w-5xl w-full">

                <div className="relative flex flex-col items-start border border-[#A2A2A2] p-6 md:p-8 rounded-2xl gap-8 shadow-md w-full">
                    <div className="flex flex-col gap-2">
                        <p>
                            <span className="text-4xl sm:text-5xl font-semibold">$0</span>
                            <span className="text-gray-500 font-semibold text-sm sm:text-base"> per month/location</span>
                        </p>
                        <p className="text-gray-600">Perfect for getting started</p>
                        </div>
            
                        <div className="bg-gray-600 py-3 w-full flex items-center justify-center rounded-2xl cursor-pointer hover:bg-gray-700 transition">
                        <p className="text-xl sm:text-2xl font-semibold text-white">Sign Up</p>
                    </div>
        
                    <div className="flex flex-col items-start gap-4">
                        {[
                            "Restaurant Website Builder",
                            "Online Ordering (up to 50 orders/month)",
                            "Interactive Dine-In (up to 50 orders/month)",
                            "Table Reservations (up to 50 reservations/month)",
                            "Basic Reports"
                        ].map((text, idx) => (
                            <div key={idx} className="flex items-start gap-3">
                                <img src="/images/simple-tick.png" alt="tick" className="w-4 h-4 mt-1" />
                                <p className="text-gray-600 font-bold text-sm sm:text-base">{text}</p>
                            </div>
                        ))}
                    </div>
        
                    <button className="absolute -top-7 left-1/2 transform -translate-x-1/2 text-lg sm:text-xl font-semibold px-4 py-2 bg-white border border-[#A2A2A2] rounded-full">
                        Free Plan
                    </button>
                </div>

                <div className="relative flex flex-col border border-[#7061F0] p-6 md:p-8 rounded-2xl gap-8 shadow-md w-full">
                    <div className="flex flex-col gap-2">
                        <p>
                            <span className="text-4xl sm:text-5xl font-semibold">$99</span>
                            <span className="text-gray-500 font-semibold text-sm sm:text-base"> per month/location</span>
                        </p>
                        <p className="text-gray-600">For restaurants ready to grow</p>
                    </div>
        
                    <div className="bg-[#7061F0] py-3 w-full flex items-center justify-center rounded-2xl cursor-pointer hover:bg-indigo-600 transition">
                        <p className="text-xl sm:text-2xl font-semibold text-white">Get Started</p>
                    </div>
        
                    <div className="flex flex-col items-start gap-4">
                        <p className="text-gray-600 font-bold text-sm sm:text-base">Everything in Free, plus:</p>
            
                        {[
                            "Restaurant Website Builder",
                            "Google & Maps Ranking Agent",
                            "Unlimited Online Ordering",
                            "Unlimited Table Reservations",
                            "Advanced Reports & Analytics",
                            "CRM (Customer Management)",
                            "Loyalty Program",
                            "Referral Rewards",
                            "SMS & Whatsapp Marketing",
                            "AI Smart Upsell",
                            "Bill Boost Module",
                            "Reviews & Feedback Management",
                            "AI Agent for Auto-Reply to Reviews"
                        ].map((text, idx) => (
                            <div key={idx} className="flex items-start gap-3">
                            <img src="/images/simple-tick.png" alt="tick" className="w-4 h-4 mt-1" />
                            <p className="text-gray-600 font-bold text-sm sm:text-base">{text}</p>
                            </div>
                        ))}
                    </div>
        
                    <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 text-lg sm:text-xl font-semibold px-4 py-2 bg-white border border-[#7061F0] rounded-full flex items-center justify-center gap-2">
                        <p>Pro Plan</p>
                        <img src="/images/pro-plan.png" alt="Pro Plan" className="w-6 h-6" />
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center text-center gap-4 px-4 py-8">
                <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold max-w-4xl leading-tight">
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
                            <td className="py-2 font-semibold">Custom Feature Example</td>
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

            <div className="flex flex-col items-center justify-center">
                <div className="flex flex-col items-center justify-center text-center gap-4 px-4 py-8">
                    <p className="font-semibold text-2xl sm:text-3xl md:text-4xl">
                        Transparent Pricing
                    </p>
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl">
                        All the tools you need to grow - in one powerful platform.
                    </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-5 shadow-xl p-5 rounded-2xl w-full max-w-md">
                    <p className="font-bold text-2xl sm:text-3xl md:text-4xl text-center">
                        Just $99/month
                    </p>

                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                        <img src="/images/square-tick.png" alt="" className="w-6 h-6 sm:w-5 sm:h-5" />
                        <p className="text-base sm:text-lg">No hidden fees</p>
                        </div>
                        <div className="flex items-center gap-3">
                        <img src="/images/square-tick.png" alt="" className="w-6 h-6 sm:w-5 sm:h-5" />
                        <p className="text-base sm:text-lg">Go live in hours - not days</p>
                        </div>
                    </div>

                    <div className="bg-[#7061F0] py-3 w-full flex items-center justify-center rounded-2xl cursor-pointer hover:bg-indigo-600 transition">
                        <p className="text-lg sm:text-xl md:text-2xl font-semibold text-white">
                        Get Started
                        </p>
                    </div>
                </div>
            </div>

        </div>
    )
}
