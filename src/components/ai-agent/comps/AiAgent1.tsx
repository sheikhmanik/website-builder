import Image from "next/image";

export default function AiAgent1() {
    return (
        <div>
            <div className="h-17 border">
                <div className="container mx-auto flex items-center justify-end h-full">
                    <button className="bg-[#7061F0] rounded-md text-white font-semibold px-4 py-2">Get Started</button>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 h-auto overflow-hidden gap">
                <div className="flex items-center justify-center lg:justify-end lg:pr-15 p-10">
                    <div className="flex flex-col items-start justify-start gap-5">
                        <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900 max-w-lg">
                            Discover Your Local Revenue Opportunities
                        </p>
                        <p className="text-xl text-[#9E9E9E]">See how you stack up against competitors and win more <a className="text-[#5D5D5D] font-bold">local searches.</a></p>
                        <div className="flex flex-col items-start justify-center w-full gap-5">
                            <input 
                                type="text" 
                                placeholder="Enter Your Restaurant Name" 
                                className="px-4 py-4 rounded-xl border border-[#999999] outline-0 w-full" 
                            />
                            <button className="flex items-center justify-center px-6 py-3 bg-[#7061F0] text-white rounded-xl font-bold text-xl">Analyze</button>
                        </div>
                    </div>
                </div>
                <div className="flex-1 w-full">
                    <Image width={1000} height={1000} src="/images/ai-agent-1.png" alt=""  className="w-full max-h-[600px] object-cover" />
                </div>
            </div>
        </div>
    )
}