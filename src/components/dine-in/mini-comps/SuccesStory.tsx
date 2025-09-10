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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                {stories.map((story, index) => (
                    <div
                        key={index}
                        className={`flex items-start justify-center gap-5 lg:gap-7 ${story.bg} p-7 py-10 rounded-4xl shadow-xl hover:scale-[1.02] transition duration-300`}
                    >
                        <Image
                            src={story.img}
                            alt={story.name}
                            width={300}
                            height={300}
                            className="w-24 h-24 rounded-full object-cover"
                        />
                        <div className="flex flex-col gap-2">
                            <p className="font-semibold text-xl">{story.name}</p>
                            <p>"{story.text}"</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
