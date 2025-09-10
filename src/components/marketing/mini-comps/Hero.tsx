import Image from "next/image";

export default function Hero() {
    return (
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-10">
            
            {/* Left text section */}
            <div className="flex-1 flex flex-col items-start justify-center gap-5 sm:gap-7 px-4 sm:px-6 md:px-0">
                <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900">
                    Message & WhatsApp Marketing Reach Guests Where They Are
                </p>

                <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                    Stay connected with your diners on the channels they check most - Message and WhatsApp. With Fuvii, you can send promotions, reminders, and updates that actually get read.
                </p>

                <div className="flex flex-col md:flex-row gap-3">
                    <div className="flex items-center gap-2">
                        <Image
                            src="/images/star.png"
                            width={300}
                            height={300}
                            alt=""
                            className="w-5 h-5 sm:w-6 sm:h-6"
                        />
                        <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-800">
                            Instant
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
                            Personal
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
                            Automated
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

            {/* Right image section */}
            <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-5 sm:gap-7">
                <div className="flex flex-row lg:flex-col items-center justify-between gap-5 sm:gap-7 w-full">
                    <Image
                        src="/images/marketing1.png"
                        alt=""
                        width={300}
                        height={300}
                        className="w-full h-full rounded-4xl shadow-md object-cover"
                    />
                    <Image
                        src="/images/marketing2.png"
                        alt=""
                        width={300}
                        height={300}
                        className="w-full h-full rounded-4xl shadow-md object-cover"
                    />
                </div>
                <div className="w-full">
                    <Image
                        src="/images/marketing3.png"
                        alt=""
                        width={300}
                        height={300}
                        className="w-full h-auto rounded-4xl shadow-md object-cover"
                    />
                </div>
            </div>
        </div>
    )
}