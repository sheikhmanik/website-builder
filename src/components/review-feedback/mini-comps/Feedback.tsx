import Image from "next/image";

export default function ManagementTwo() {
    return (
        <div className="container mx-auto flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10">
            <p className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
                Feedback Management Listen, Improve, Grow
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10">
                <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-7 flex flex-col min-h-[24rem] sm:h-96 text-start relative">
                    <div className="flex gap-3">
                        <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Private Feedback Requests
                        </p>
                    </div>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        Guests share honest thoughts via QR or link.
                    </p>
                    <div className="absolute right-0 -bottom-7 w-[300px]">
                        <Image src="/images/feedback1.png" alt="" width={300} height={300} className="w-full h-auto" />
                    </div>
                </div>
                <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-7 flex flex-col min-h-[24rem] sm:h-96 text-start">
                    <div className="flex gap-3">
                        <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Track Satisfaction
                        </p>
                    </div>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        See what’s working and what’s not across visits.
                    </p>
                    <div className="flex items-center justify-center w-full">
                        <Image src="/images/feedback2.png" alt="" width={300} height={300} className="w-[250px] h-auto" />
                    </div>
                </div>
                <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-5 lg:gap-7 flex flex-col min-h-[24rem] sm:h-96 text-start">
                    <div className="flex gap-3">
                        <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Custom Questions
                        </p>
                    </div>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        Ask about food, service, delivery, or overall experience.
                    </p>
                    <div className="flex items-center justify-center w-full">
                        <Image src="/images/feedback3.png" alt="" width={300} height={300} className="w-[160px] md:w-[140px] xl:w-[160px] h-auto" />
                    </div>
                </div>
                <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-5 lg:gap-7 flex flex-col min-h-[24rem] sm:h-96 text-start relative">
                    <div className="flex gap-3">
                        <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Actionable Insights
                        </p>
                    </div>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                        Spot trends and improve staff training & operations.
                    </p>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[300px] sm:w-[340px]">
                        <Image src="/images/feedback4.png" alt="" width={300} height={300} className="w-full h-auto" />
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