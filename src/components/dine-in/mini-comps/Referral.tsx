import Image from "next/image";

export default function Referral() {
    return (
        <div className="container mx-auto flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10">
            <p className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
                Why Restaurants Love Fuvii Referral Rewards
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10">
                <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-3 flex flex-col relative min-h-[24rem] sm:h-96 text-start">
                    <div className="flex gap-3">
                        <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Your Guests Share, Your Brand Grows
                        </p>
                    </div>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        Every satisfied guest becomes an advocate, inviting friends and family to dine with you.
                    </p>
                    <div className="absolute bottom-10 sm:bottom-20 left-1/2 transform -translate-x-1/2 w-[150px] sm:w-[250px]">
                        <Image src="/images/referral-link.png" alt="" width={250} height={250} className="w-full h-auto" />
                    </div>
                </div>
                <div className="rounded-3xl sm:rounded-4xl bg-[#F0F1FF] p-6 sm:p-10 gap-3 flex flex-col relative min-h-[23rem] text-start">
                    {/* Feature heading */}
                    <div className="flex gap-3">
                        <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            One Customer = 10+ Customers
                        </p>
                    </div>

                    {/* Description */}
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        When one guest refers, their entire circle discovers your restaurant.
                    </p>

                    {/* Bottom-centered larger image */}
                    <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 w-[200px] sm:w-[300px]">
                        <Image src="/images/referral2.png" alt="" width={300} height={300} className="w-full h-auto" />
                    </div>
                </div>
                <div className="rounded-3xl sm:rounded-4xl bg-[#F3FFF6] p-6 sm:p-10 gap-3 flex flex-col relative min-h-[23rem] text-start">
                    {/* Feature heading */}
                    <div className="flex gap-3">
                        <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Fully Digital, Easy to Track Referrals
                        </p>
                    </div>

                    {/* Description */}
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        Guests share links via WhatsApp, Message, or social media in one tap.
                    </p>

                    {/* Bottom-centered larger image */}
                    <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 w-[200px] sm:w-[300px]">
                        <Image src="/images/referral3.png" alt="" width={300} height={300} className="w-full h-auto" />
                    </div>
                </div>
                <div className="rounded-3xl sm:rounded-4xl bg-[#FFFFF0] p-6 sm:p-10 gap-3 flex flex-col min-h-[23rem] text-start w-full">
                    {/* Feature heading */}
                    <div className="flex gap-3">
                        <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Custom Rewards, Your Way
                        </p>
                    </div>

                    {/* Description */}
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        Offer discounts, freebies, points, or exclusive experiences to fit your brand.
                    </p>

                    {/* Bottom-centered larger image */}
                    <div className="flex items-center justify-center w-full">
                        <Image src="/images/referral4.png" alt="" width={200} height={200} className="w-40" />
                    </div>
                </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                <button className="font-semibold py-3 px-6 text-lg sm:text-xl transition duration-300 rounded-lg text-white bg-gradient-to-r from-[#17B387] to-[#46DE23] hover:opacity-90">
                    View Live Demo
                </button>
                <button className="border border-black text-black px-6 py-3 rounded-lg text-base sm:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer">
                    Learn More
                </button>
            </div>
        </div>
    )
}