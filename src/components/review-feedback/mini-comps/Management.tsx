import Image from "next/image";

export default function Referral() {
    return (
        <div className="container mx-auto flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10">
            <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
                Review Management Showcase Trust, Build Reputation
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10">
                <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-3 flex flex-col min-h-[24rem] text-start">
                    <div className="flex gap-3">
                        <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            5-Star Reviews, Auto-Published
                        </p>
                    </div>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        Positive reviews post directly to Google to boost trust and visibility.
                    </p>
                    <div className="flex items-center justify-center h-full w-full">
                        <Image src="/images/management1.png" alt="" width={250} height={250} className="w-[250px]"/>
                    </div>
                </div>
                <div className="rounded-3xl sm:rounded-4xl bg-[#F0F1FF] p-6 sm:p-10 gap-3 flex flex-col relative min-h-[24rem] text-start">
                    {/* Feature heading */}
                    <div className="flex gap-3">
                        <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Instant Low-Rating Alerts
                        </p>
                    </div>

                    {/* Description */}
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        Get notified immediately on reviews below 4⭐ to act fast and protect your reputation.
                    </p>

                    {/* Bottom-centered larger image */}
                    <div className="absolute bottom-0 left-5 w-[300px]">
                        <Image src="/images/management2.png" alt="" width={300} height={300} className="w-full h-auto" />
                    </div>
                    <div className="absolute bottom-10 right-5 w-[200px] sm:w-[300px]">
                        <Image src="/images/management3.png" alt="" width={300} height={300} className="w-full h-auto" />
                    </div>
                </div>
                <div className="rounded-3xl sm:rounded-4xl bg-[#F3FFF6] p-6 sm:p-10 gap-3 flex flex-col relative min-h-[23rem] text-start">
                    {/* Feature heading */}
                    <div className="flex gap-3">
                        <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Auto-Collect Reviews
                        </p>
                    </div>

                    {/* Description */}
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        Send guests review requests via Message & WhatsApp.
                    </p>

                    {/* Bottom-centered larger image */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[180px] sm:w-[230px]">
                        <Image src="/images/management4.png" alt="" width={300} height={300} className="w-full h-auto" />
                    </div>
                </div>
                <div className="rounded-3xl sm:rounded-4xl bg-[#FFFFF0] p-6 sm:p-10 gap-3 flex flex-col min-h-[23rem] text-start w-full relative">
                    {/* Feature heading */}
                    <div className="flex gap-3">
                        <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Reputation = Growth
                        </p>
                    </div>

                    {/* Description */}
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        More reviews = more trust = more bookings.
                    </p>

                    {/* Bottom-centered larger image */}
                    <div className="flex items-center justify-center w-full absolute bottom-0 left-1/2 transform -translate-x-1/2">
                        <Image src="/images/management5.png" alt="" width={200} height={200} className="w-90" />
                    </div>
                    <div className="flex items-center justify-center w-full absolute bottom-20 left-1/2 transform -translate-x-1/2">
                        <div className="flex items-center justify-center gap-1">
                            <Image src="/images/star.png" alt="" width={200} height={200} className="w-7 sm:w-10" />
                            <Image src="/images/star.png" alt="" width={200} height={200} className="w-7 sm:w-10" />
                            <Image src="/images/star.png" alt="" width={200} height={200} className="w-7 sm:w-10" />
                            <Image src="/images/star.png" alt="" width={200} height={200} className="w-7 sm:w-10" />
                            <Image src="/images/star.png" alt="" width={200} height={200} className="w-7 sm:w-10" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-3 md:gap-5 mt-5 md:mt-10">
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
    )
}