import Marquee from "react-fast-marquee";
import Image from "next/image";

export default function SuccessStory() {
    
    const stories = [
        {
            name: "Sarah, Owner, Maple & Co. Bistro",
            text: "Our guests started bringing friends within days. It feels like free marketing.",
            img: "/images/female-user.png",
            bg: "bg-[#FFFFF0]",
        },
        {
            name: "David, Manager, The Harvest Table",
            text: "Referrals now bring 20% of our new customers. Setup was super easy.",
            img: "/images/male-user.png",
            bg: "bg-[#F0F1FF]",
        },
        {
            name: "Anthony, Owner, Oceanview Grill",
            text: "We love how guests share links on WhatsApp. New diners arrive already trusting us.",
            img: "/images/male-user.png",
            bg: "bg-[#F3FFF6]",
        },
        {
            name: "Rachel, Owner, The Rustic Spoon",
            text: "Referral Rewards cut our ad spend. Happy customers are our best promoters now.",
            img: "/images/female-user.png",
            bg: "bg-[#FFEEEE]",
        },
    ];

    return (
        <div className="container mx-auto flex flex-col items-center justify-center gap-10">
            <p className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight text-center">
                Success Stories from Restaurants Using Fuvii
            </p>

            <div className="max-w-screen">
            {/* Row 1 - scroll left */}
            <Marquee gradient={false} speed={40} direction="left" className="py-10">
                {[...stories, ...stories].map((story, index) => (
                <div
                    key={index}
                    className={`flex items-start justify-center gap-5 min-w-[22rem] max-w-[32rem] ${story.bg} p-7 rounded-4xl shadow-xl mx-3`}
                >
                    <Image
                        src={story.img}
                        alt={story.name}
                        width={300}
                        height={300}
                        className="w-20 h-20 rounded-full object-cover"
                    />
                    <div className="flex flex-col gap-2">
                        <p className="font-semibold text-lg">{story.name}</p>
                        <p>"{story.text}"</p>
                    </div>
                </div>
                ))}
            </Marquee>

            {/* Row 2 - scroll right */}
            <Marquee gradient={false} speed={40} direction="right" className="pb-10">
                {[...stories, ...stories].map((story, index) => (
                <div
                    key={index}
                    className={`flex items-start justify-center gap-5 min-w-[22rem] max-w-[32rem] ${story.bg} p-7 rounded-4xl shadow-xl mx-3`}
                >
                    <Image
                        src={story.img}
                        alt={story.name}
                        width={300}
                        height={300}
                        className="w-20 h-20 rounded-full object-cover"
                    />
                    <div className="flex flex-col gap-2">
                        <p className="font-semibold text-lg">{story.name}</p>
                        <p>"{story.text}"</p>
                    </div>
                </div>
                ))}
            </Marquee>
        </div>
        </div>
    )
}
