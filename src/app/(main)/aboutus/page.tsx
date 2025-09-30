import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Fuvii for Restaurants",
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
    title: "About Us | Fuvii for Restaurants",
    description:
      "Discover Fuvii’s mission to empower restaurants with AI-driven tools, automated marketing, and smart growth solutions to enhance customer experience and increase revenue.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Fuvii for Restaurants",
    description:
      "Fuvii provides AI-powered solutions for restaurants to manage operations, engage guests, and grow effortlessly. Learn more about our mission and tools.",
  },
};

export default function Aboutus() {
  return (
    <div className="w-[90%] mx-auto">
      <h2 className="text-2xl font-bold">About Us</h2>
      <div className="flex flex-col text-base mt-5 gap-5">
        <div className="flex flex-col sm:flex-row items-start gap-5">
          <div className="flex-[1.5] flex flex-col gap-5">
            <p>
              At Fuvii, we believe every restaurant deserves to grow, thrive,
              and build lasting connections with their guests without drowning
              in endless tasks.
            </p>

            <p>
              That&apos;s why we built AI-powered agents that work 24/7 to help
              restaurants do what they do best: serve amazing food and
              experiences, while Fuvii handles the rest.
            </p>
          </div>
          <div className="flex-1">
            <img src={"/images/about1.png"} alt="about" />
          </div>
        </div>

        <p>
          🍽️ <strong>For Restaurants</strong>
        </p>
        <p>
          We give restaurants superpowers - free website builder, online
          ordering, table reservations, automated review collection, SEO
          ranking, Google Maps optimization, and smart guest engagement. All
          designed to bring new customers in and keep them coming back.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 items-start">
          <div className="flex-1">
            <p>
              ⚡ <strong>AI Agents at Work</strong>
            </p>
            <p>Our agents never sleep. They:</p>

            <div className="flex flex-col gap-5 mt-5">
              <p>1. Rank your restaurant higher on Google and Maps</p>
              <p>2. Write and send personalized emails & reminders</p>
              <p>3. Collect and respond to reviews to boost credibility</p>
              <p>4. Engage with guests directly to drive repeat visits</p>
            </div>
          </div>
          <div className="flex-1">
            <img
              src={"/images/about2.png"}
              alt="About us"
              className="w-[80%] mx-auto"
            />
          </div>
        </div>

        <p>
          🌍 <strong>Our Mission</strong>
        </p>
        <p>
          To make restaurants discoverable, profitable, and loved by their
          customers-using the power of AI, automation, and smart growth
          strategies.
        </p>

        <p>
          Fuvii isn&apos;t just software. It&apos;s your always-on growth
          team-helping your restaurant shine, attract the right audience, and
          grow revenue seamlessly.
        </p>
        <p className="text-xl font-bold">Grow your restaurant for FREE</p>
      </div>
    </div>
  );
}
