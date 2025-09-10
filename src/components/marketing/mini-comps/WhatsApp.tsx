import Image from "next/image";

export default function WhatsApp() {
    return (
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
    )
}