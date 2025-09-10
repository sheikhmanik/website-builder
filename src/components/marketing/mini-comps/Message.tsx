import Image from "next/image";

export default function Message() {
    return (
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
    )
}