import Image from "next/image";

export default function DineIn() {
    return (
        <div className="container mx-auto flex flex-col pb-10 px-5 gap-15">
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-10">        
                {/* Left text section */}
                <div className="flex-1 flex flex-col items-start justify-center gap-5 sm:gap-7 px-4 sm:px-6 md:px-0">
                    <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900">
                        Interactive Dine-In The Future of Ordering
                    </p>
    
                    <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                        World’s First Smart QR Ordering for Restaurants Guests scan a QR or tap a button to:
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
                                Order food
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
                                Pay Instantly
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
                                Call staff when needed
                            </p>
                        </div>
                        <p className="text-xl pt-3">All from their own mobile</p>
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
                        <div className="w-1/2 h-[200px] rounded-4xl shadow-md overflow-hidden">
                            <Image
                                src="/images/dine-in-1.jpg"
                                alt=""
                                width={300}
                                height={200}
                                className="object-cover w-full h-full"
                            />
                        </div>
                        <div className="w-1/2 h-[200px] rounded-4xl shadow-md overflow-hidden">
                            <Image
                                src="/images/dine-in-2.jpg"
                                alt=""
                                width={300}
                                height={200}
                                className="object-cover w-full h-full"
                            />
                        </div>
                    </div>
                    <div className="w-full h-[300px] rounded-4xl shadow-md overflow-hidden">
                        <Image
                            src="/images/dine-in-3.jpg"
                            alt=""
                            width={300}
                            height={300}
                            className="object-cover w-full h-full"
                        />
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10">
                <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
                    Why Restaurants Choose Fuvii Interactive Dine-In
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10">
                    <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-3 flex flex-col min-h-[24rem] text-start">
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Faster Service, Happier Guests
                            </p>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            No waiting for menus or bills. Guests order instantly, and staff focus on delivering food and great service.
                        </p>
                        <div className="flex items-center h-full w-full">
                            <Image src="/images/dine-in-4.png" alt="" width={250} height={250} className="w-[150px]"/>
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
                                Cut Floor Staff Costs
                            </p>
                        </div>
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Reduce staff workload by up to 70% - without compromising customer experience.
                        </p>
    
                        <div className="flex items-center justify-center w-full">
                            <div className="w-[250px] sm:w-[330px]">
                                <Image
                                    src="/images/dine-in-5.png"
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
                                Turn every table into insights
                            </p>
                        </div>
    
                        {/* Description */}
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            With Fuvii Interactive Dine-In, you collect valuable customer data - fueling smarter marketing, stronger retention, & better feedback.
                        </p>
    
                        {/* Bottom-centered larger image */}
                        <div className="flex items-center justify-center w-full">
                            <div className="">
                                <Image src="/images/dine-in-6.png" alt="" width={300} height={300} className="w-[400px] h-auto" />
                            </div>
                        </div>
                    </div>
                    <div className="rounded-3xl sm:rounded-4xl bg-[#F3FFF6] p-6 sm:p-10 gap-3 flex flex-col min-h-[23rem] text-start relative">
                        {/* Feature heading */}
                        <div className="flex gap-3">
                            <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                            <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                Seamless Guest Experience
                            </p>
                        </div>
    
                        {/* Description */}
                        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                            Scan, order, pay, repeat. It feels natural, quick, and modern - exactly what today’s diners expect.
                        </p>
    
                        {/* Bottom-centered larger image */}
                        <div className="w-[170px] sm:w-[200px] lg:w-[280px] absolute bottom-0 left-0">
                            <Image src="/images/dine-in-7.png" alt="" width={300} height={300} className="w-full h-auto" />
                        </div>
                    </div>               
                </div>
                <div className="flex flex-col items-center justify-center gap-3 md:gap-5 mt-5 md:mt-10">
                    <p className="font-semibold text-lg">Checkout Fuvii Interactive Dine-In Demo</p>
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

            <div className="flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10">
                
                <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl leading-tight">
                    Step-by-Step How It Works
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center w-full max-w-5xl p-6 rounded-lg">
                    <div className="flex items-center justify-center w-20 h-20 text-2xl font-bold text-gray-800 bg-pink-100 rounded-full">
                        01
                    </div>

                    <div className="hidden sm:flex h-1 w-32 md:w-40 xl:w-52 border border-t-2 border-b-0 border-dashed border-pink-300"></div>
                    <div className="flex sm:hidden h-20 w-1 border border-l-2 border-r-0 border-dashed border-pink-300"></div>

                    <div className="border-2 border-dashed border-pink-300 p-6 rounded-2xl bg-white shadow-sm w-full sm:flex-1">
                        <div className="flex flex-col gap-6 min-h-[500px]">
                            <div className="flex text-start gap-3">
                                <Image src="/images/tick.png" alt="Tick icon" width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                    Guest scans QR or taps “Order Now”
                                </p>
                            </div>
                            <div className="w-full h-[300px] flex items-center justify-center">
                                <button className="px-6 py-3 text-white font-semibold rounded-lg bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 transition">
                                    Order Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center w-full max-w-5xl p-6 rounded-lg">
                    <div className="flex items-center justify-center w-20 h-20 text-2xl font-bold text-gray-800 bg-pink-100 rounded-full">
                        02
                    </div>

                    <div className="hidden sm:flex h-1 w-32 md:w-40 xl:w-52 border border-t-2 border-b-0 border-dashed border-pink-300"></div>
                    <div className="flex sm:hidden h-20 w-1 border border-l-2 border-r-0 border-dashed border-pink-300"></div>

                    <div className="border-2 border-dashed border-pink-300 p-6 rounded-2xl bg-white shadow-sm w-full sm:flex-1">
                        <div className="flex flex-col gap-6 min-h-[500px]">
                            <div className="flex text-start gap-3">
                                <Image src="/images/tick.png" alt="Tick icon" width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6" />
                                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                                    They browse the digital menu and add items
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}