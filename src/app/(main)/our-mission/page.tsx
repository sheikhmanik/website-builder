import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Mission | Fuvii for Restaurants",
  description:
    "Learn about Fuvii, the AI-powered restaurant growth platform. We help restaurants streamline operations, boost customer engagement, and grow revenue effortlessly.",
  keywords: [
    "about Fuvii",
    "restaurant growth",
    "AI agents",
    "restaurant software",
    "restaurant marketing",
    "guest engagement",
    "online ordering",
    "table reservations",
    "restaurant automation",
    "restaurant management",
  ],
  openGraph: {
    title: "Our Mission | Fuvii for Restaurants",
    description:
      "Discover Fuvii’s mission to empower restaurants with AI-driven tools, automated marketing, and smart growth solutions to enhance customer experience and increase revenue.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Mission | Fuvii for Restaurants",
    description:
      "Fuvii provides AI-powered solutions for restaurants to manage operations, engage guests, and grow effortlessly. Learn more about our mission and tools.",
  },
};

export default function Aboutus() {
  return (
    <div className="w-[90%] mx-auto">
      <h2 className="text-2xl font-bold">Our Mission</h2>
      <div className="flex flex-col text-base mt-5 gap-16">
        <div className="flex flex-col sm:flex-row gap-10">
          <div className="flex-[2]">
            <h3 className="text-lg font-semibold">
              Fuvii: Great Hospitality, Amplified by AI.
            </h3>
            <p className="text-base mt-2">
              Our mission is to empower every restaurant to build a legacy, one
              relationship at a time. We believe that behind every great meal is
              a story, and behind every regular customer is a bond that deserves
              to last a lifetime. Fuvii exists to nurture that bond. We harness
              the power of AI not to replace the human touch, but to amplify it
              giving restaurants the tools to market themselves brilliantly,
              communicate personally at scale, and turn fleeting transactions
              into enduring loyalty. All this, delivered at a price that honors
              the hard work of every restaurateur. We don't just sell software;
              we help cultivate community.
            </p>
          </div>
          <div className="flex-1">
            <img
              src="/images/mission1.png"
              alt="Mission"
              className="w-full h-auto"
            />
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-10">
          <div className="flex-1">
            <img
              src="/images/mission2.png"
              alt="Mission"
              className="w-full h-auto"
            />
          </div>
          <div className="flex-[2]">
            <h3 className="text-lg font-semibold">
              Rekindling the Heart of the Dining Experience
            </h3>
            <p className="text-base mt-2">
              In a world of fleeting digital interactions and anonymous
              transactions, the restaurant industry stands as a bastion of human
              connection. It’s where celebrations are held, deals are sealed,
              and families gather. Yet, the very people who create these
              moments-our restaurateurs-are often overwhelmed. They are chefs,
              marketers, accountants, and hosts, all at once. The art of
              hospitality is being lost to the crush of daily operations.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-10">
          <div className="flex-[2]">
            <h3 className="text-lg font-semibold">
              This is where Fuvii begins.
            </h3>
            <p className="text-base mt-2">
              We see a future where technology serves humanity, not the other
              way around. Our mission is to be the silent partner to every
              restaurant, shouldering the burden of marketing and customer
              communication so they can focus on what they do best: creating
              unforgettable experiences.
            </p>
          </div>
          <div className="flex-1">
            <img
              src="/images/mission3.png"
              alt="Mission"
              className="w-full h-auto"
            />
          </div>
        </div>

        <div className="flex flex-col">
          <h3 className="text-2xl font-bold text-center">
            How We Fulfill Our Mission
          </h3>
          <div className="flex flex-col sm:flex-row gap-16 sm:gap-7 mt-16">
            <div className="bg-[#7061F0] rounded-tl-2xl rounded-tr-2xl p-5 relative flex-1">
              <h4 className="text-lg font-medium text-white mt-4">
                Intelligent Marketing:
              </h4>
              <p className="text-sm text-white mt-3">
                We move beyond generic marketing. Our AI deciphers the unique
                story of a restaurant - its ambiance, its signature dish, its
                loyal clientele - and helps craft marketing that feels personal,
                authentic, and compelling. We help restaurants find their voice
                and their people.
              </p>
              <p className="text-white bg-[#7061F0] text-lg font-bold rounded-full border-solid border-[1px] border-white absolute left-4 -top-9 py-3 px-4">
                01
              </p>
            </div>
            <div className="bg-[#7061F0] rounded-tl-2xl rounded-tr-2xl p-5 relative flex-1">
              <h4 className="text-lg font-medium text-white mt-4">
                Meaningful Communication:
              </h4>
              <p className="text-sm text-white mt-3">
                A birthday wish, a note remembering a favorite wine, an
                invitation to a special wine dinner. These small gestures build
                giants of loyalty. Fuvii’s AI enables these personalized touches
                at a scale previously impossible for a single manager, ensuring
                no customer feels like a number and every customer feels
                remembered.
              </p>
              <p className="text-white bg-[#7061F0] text-lg font-bold rounded-full border-solid border-[1px] border-white absolute left-4 -top-9 py-3 px-4">
                02
              </p>
            </div>
            <div className="bg-[#7061F0] rounded-tl-2xl rounded-tr-2xl p-5 relative flex-1">
              <h4 className="text-lg font-medium text-white mt-4">
                Intelligent Marketing:
              </h4>
              <p className="text-sm text-white mt-3">
                Our ultimate goal is not just customer retention; it's community
                creation. We help restaurants build a tribe of advocates who
                return not just for the food, but for the relationship. We
                measure our success not in data points, but in the stories of a
                restaurant that thrives for decades, passed down through
                generations.
              </p>
              <p className="text-white bg-[#7061F0] text-lg font-bold rounded-full border-solid border-[1px] border-white absolute left-4 -top-9 py-3 px-4">
                03
              </p>
            </div>
            <div className="bg-[#7061F0] rounded-tl-2xl rounded-tr-2xl p-5 relative  flex-1">
              <h4 className="text-lg font-medium text-white mt-4">
                Accessibility as a Principle:
              </h4>
              <p className="text-sm text-white mt-3">
                True empowerment cannot be a luxury. By making Fuvii profoundly
                affordable, we democratize world-class marketing and CRM tools.
                We believe the neighborhood bistro deserves the same
                technological advantage as the downtown fine-dining
                establishment. Our pricing is a testament to our respect for the
                craft.
              </p>
              <p className="text-white bg-[#7061F0] text-lg font-bold rounded-full border-solid border-[1px] border-white absolute left-4 -top-9 py-3 px-4">
                04
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-10">
          <div className="flex-1">
            <img
              src="/images/mission4.png"
              alt="Mission"
              className="w-full h-auto"
            />
          </div>
          <div className="flex-[2]">
            <h3 className="text-lg font-semibold">Our Legacy</h3>
            <p className="text-base mt-2">
              Our legacy is the satisfaction of a job well done - the quiet
              pride of seeing a restaurant we partner with fill its seats night
              after night, its owners achieving their dreams, and its customers
              feeling truly at home. We are building Fuvii to be a force for
              good in one of the world's most noble industries. We are not just
              building a company; we are championing the enduring power of a
              shared meal and a welcoming table.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
