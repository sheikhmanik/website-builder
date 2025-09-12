export default function AiAgent2() {

    const keywordData = [
        {
            keyword: "biryani near me",
            searches: "90452 searches",
            rank: "#4",
            competition: "High",
            avgPrice: "$16",
            revenue: "$2.7K",
            conversion: "1.86%"
        },
        {
            keyword: "chicken near me",
            searches: "80452 searches",
            rank: "#5",
            competition: "High",
            avgPrice: "$12",
            revenue: "$1.2K",
            conversion: "1.24%"
        },
        {
            keyword: "biryani lunch near me",
            searches: "78020 searches",
            rank: "#12",
            competition: "High",
            avgPrice: "$17",
            revenue: "$580.2",
            conversion: "0.90%"
        },
        {
            keyword: "ambur biryani near me",
            searches: "60762 searches",
            rank: "#20",
            competition: "Medium",
            avgPrice: "$16",
            revenue: "$76.0",
            conversion: "$76.0"
        },
        {
            keyword: "seeraga samba biryani",
            searches: "40380 searches",
            rank: "#7",
            competition: "High",
            avgPrice: "$15",
            revenue: "$56.0",
            conversion: "1.21%"
        },
    ];

    return (
        <div className="container mx-auto p-5 flex flex-col gap-5">

            {/* Ai Agent 1 */}
            <div className="flex flex-col gap-5">
                <p className="text-2xl font-semibold text-center sm:text-left">Your Revenue Opportunities</p>
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="flex flex-col gap-5 flex-1">
                        <div className="flex flex-col gap-1 bg-white p-4 rounded-lg shadow">
                            <p className="text-gray-500">Additional revenue opportunity</p>
                            <p className="text-2xl font-semibold">+$9.7K</p>
                            <p className="text-gray-500">If you ranked #1</p>
                        </div>

                        <div className="flex flex-col gap-1 bg-white p-4 rounded-lg shadow">
                            <p className="text-gray-500">Highest demand keyword</p>
                            <p className="text-2xl font-semibold">PIZZA NEAR ME</p>
                            <p className="text-gray-500">986.3K annual searches, rank #3</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-5 flex-1">
                        <div className="flex flex-col gap-1 bg-white p-4 rounded-lg shadow">
                            <p className="text-gray-500">Your Current Average Position</p>
                            <p className="text-2xl font-semibold">7</p>
                            <p className="text-gray-500">Across all keywords</p>
                        </div>

                        <div className="flex flex-col gap-1 bg-white p-4 rounded-lg shadow">
                            <p className="text-gray-500">Top Competitor</p>
                            <p className="text-2xl font-semibold">COPPER KITCHEN@CHROMPET</p>
                            <p className="text-gray-500">Across all keywords</p>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Ai Agent 2 */}
            <div className="flex flex-col gap-5">
                <div className="flex gap-3">
                    <button className="bg-[#329552] border border-[#329552] text-white px-4 py-2 rounded-md font-semibold">Keywords</button>
                    <button className="text-[#329552] border border-[#329552] bg-white px-4 py-2 rounded-md font-semibold">Competitors</button>
                </div>
                <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between w-full border border-x-0 border-b-0 border-[#B7B7B7] gap-5">
                    <div className="overflow-x-auto w-full lg:w-3/4 lg:pr-5 lg:border lg:border-y-0 lg:border-l-0 border-[#B7B7B7]">
                        <table className="w-full border-separate border-spacing-y-4 text-sm md:text-base">
                            <thead>
                                <tr>
                                    <th className="text-left whitespace-nowrap px-4 py-2">
                                        <div className="inline-flex items-center gap-1">
                                            <span>Keywords</span>
                                            <img src="/images/i.png" alt="" className="w-3 h-3" />
                                        </div>
                                    </th>
                                    <th className="text-left whitespace-nowrap px-4 py-2">
                                        <div className="inline-flex items-center gap-1">
                                            <span>Your Rank</span>
                                            <img src="/images/i.png" alt="" className="w-3 h-3" />
                                        </div>
                                    </th>
                                    <th className="text-left whitespace-nowrap px-4 py-2">
                                        <div className="inline-flex items-center gap-1">
                                            <span>Competition</span>
                                            <img src="/images/i.png" alt="" className="w-3 h-3" />
                                        </div>
                                    </th>
                                    <th className="text-left whitespace-nowrap px-4 py-2">
                                        <div className="inline-flex items-center gap-1">
                                            <span>Avg. Price</span>
                                            <img src="/images/i.png" alt="" className="w-3 h-3" />
                                        </div>
                                    </th>
                                    <th className="text-left whitespace-nowrap px-4 py-2">
                                        <div className="inline-flex items-center gap-1">
                                            <span>Revenue</span>
                                            <img src="/images/i.png" alt="" className="w-3 h-3" />
                                        </div>
                                    </th>
                                    <th className="text-left whitespace-nowrap px-4 py-2">
                                        <div className="inline-flex items-center gap-1">
                                            <span>Conversion</span>
                                            <img src="/images/i.png" alt="" className="w-3 h-3" />
                                        </div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {keywordData.map((item, index) => (
                                    <tr key={index} className="bg-[#ECEAFF] rounded-2xl">
                                        <td className="px-5 py-2">
                                            <div className="flex flex-col gap-1">
                                                <span>{item.keyword}</span>
                                                <span className="text-gray-500 text-sm">{item.searches}</span>
                                            </div>
                                        </td>
                                        <td className="px-5 py-2 text-[#329552] font-bold">{item.rank}</td>
                                        <td className="px-5 py-2 text-[#FD4343] font-bold">{item.competition}</td>
                                        <td className="px-5 py-2">{item.avgPrice}</td>
                                        <td className="px-5 py-2">{item.revenue}</td>
                                        <td className="px-5 py-2">{item.conversion}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="w-full lg:w-1/3 max-w-[400px] lg:max-w-[400px] lg:pt-5">
                        <div className="flex flex-col bg-[#F0F1FF] p-5 rounded-2xl gap-3">
                            <div className="flex gap-3">
                                <img src="/images/tick.png" alt="" className="w-5 h-5" />
                                <p className="text-xl font-semibold">Outrank competitors without lifting a finger</p>
                            </div>
                            <p>Our AI SEO Agent turns your keyword and competitor data into action - optimizing your site, boosting Google Maps rank, and bringing in more customers</p>
                            <img src="/images/ai-agent-2.png" alt="" />
                            <button className="bg-[#7061F0] text-white py-3 w-full rounded-md font-bold">Start Free</button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
