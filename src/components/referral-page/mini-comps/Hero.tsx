import Image from "next/image";
// import heroImg1 from "/images/hero1.png";
// import heroImg2 from "/images/hero2.png";
// import heroImg3 from "/images/hero3.png";
// import starImg from "./images/star.png";

export default function Hero() {
    return (
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-10">
            
            {/* Left text section */}
            <div className="flex-1 flex flex-col items-start justify-center gap-5 sm:gap-7 px-4 sm:px-6 md:px-0">
                <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900">
                    Turn Happy Guests into Your Best Promoters With Referral Rewards
                </p>

                <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                    Your diners already love you - now let them bring their friends. With Fuvii
                    Referral Rewards, guests earn perks for spreading the word, while you gain
                    new loyal customers without expensive ads.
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
                            Word of mouth, automated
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
                            No setup headaches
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
                            Just more diners at your tables.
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
            <div className="flex-1 flex flex-col items-center justify-center gap-5 sm:gap-7">
                <div className="flex items-center justify-between gap-5 sm:gap-7 w-full">
                    <Image
                        src="/images/hero1.png"
                        alt=""
                        width={300}
                        height={300}
                        className="w-1/2 h-auto rounded-4xl shadow-md object-cover"
                    />
                    <Image
                        src="/images/hero2.png"
                        alt=""
                        width={300}
                        height={300}
                        className="w-1/2 h-auto rounded-4xl shadow-md object-cover"
                    />
                </div>
                <div className="w-full">
                    <Image
                        src="/images/hero3.png"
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