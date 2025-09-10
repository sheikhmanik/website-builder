import Image from "next/image";

export default function ReferralTwo() {
    return (
        <div className="container mx-auto flex flex-col items-center text-center gap-5 md:gap-10 shadow-2xl rounded-4xl py-15 px-5 lg:px-10">
            <p className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
                Referral Rewards That Help You Grow
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10">
                <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] p-6 sm:p-10 gap-7 flex flex-col min-h-[24rem] sm:h-96 text-start">
                    <div className="flex gap-3">
                        <Image src="/images/tick.png" alt="" width={250} height={250} className="w-5 h-5 sm:w-6 sm:h-6" />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Launch in minutes - no complex setup
                        </p>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-5">
                        <div className="flex items-center justify-center gap-5">
                            <div className="w-[80px] sm:w-[100px]">
                                <Image src="/images/tick-arrow.png" alt="" width={250} height={250} />
                            </div>
                            <div className="flex flex-col items-start">
                                <p className="font-semibold text-xl">Step 1</p>
                                <p className="text-gray-500">Set your referral</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-center gap-5">
                            <div className="w-[80px] sm:w-[100px]">
                                <Image src="/images/tick-arrow.png" alt="" width={250} height={250} />
                            </div>
                            <div className="flex flex-col items-start">
                                <p className="font-semibold text-xl">Step 2</p>
                                <p className="text-gray-500">Set your referral</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-center gap-5">
                            <div className="w-[80px] sm:w-[100px]">
                                <Image src="/images/tick-arrow.png" alt="" width={250} height={250} />
                            </div>
                            <div className="flex flex-col items-start">
                                <p className="font-semibold text-xl">Step 3</p>
                                <p className="text-gray-500">Set your referral</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="rounded-3xl sm:rounded-4xl bg-[#F0F1FF] p-6 sm:p-10 gap-7 flex flex-col min-h-[24rem] sm:h-96 text-start">
                    <div className="flex gap-3">
                        <Image
                            src="/images/tick.png"
                            alt=""
                            width={300}
                            height={300}
                            className="w-5 h-5 sm:w-6 sm:h-6"
                        />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Bring in new guests with trust-driven referrals
                        </p>
                    </div>
                    <div className="flex items-center justify-center w-full">
                        <Image
                            src="/images/referral5.png"
                            alt=""
                            width={300}
                            height={300}
                            className="w-80"
                        />
                    </div>
                </div>
                <div className="rounded-3xl sm:rounded-4xl bg-[#F3FFF6] p-6 sm:p-10 gap-5 flex flex-col min-h-[26rem] sm:h-96 text-start">
                    <div className="flex gap-3">
                        <Image
                            src="/images/tick.png"
                            alt=""
                            width={300}
                            height={300}
                            className="w-5 h-5 sm:w-6 sm:h-6"
                        />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Reward both referrers and their referees
                        </p>
                    </div>
                    <div className="flex items-center justify-center w-full">
                        <Image
                            src="/images/referral6.png"
                            alt=""
                            width={300}
                            height={300}
                            className="w-55"
                        />
                    </div>
                </div>
                <div className="rounded-3xl sm:rounded-4xl bg-[#FFFFF0] p-6 sm:p-10 gap-7 flex flex-col min-h-[26rem] sm:h-96 text-start">
                    <div className="flex gap-3">
                        <Image
                            src="/images/tick.png"
                            alt=""
                            width={300}
                            height={300}
                            className="w-5 h-5 sm:w-6 sm:h-6"
                        />
                        <p className="font-semibold text-lg sm:text-xl text-gray-800">
                            Keep full control over rewards and branding
                        </p>
                    </div>
                    <div className="flex items-center justify-center w-full">
                        <Image
                            src="/images/referral7.png"
                            alt=""
                            width={300}
                            height={300}
                            className="w-90"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}