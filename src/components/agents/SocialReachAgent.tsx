export default function SocialReachAgent() {
  return (
    <div className="container mx-auto flex flex-col gap-16 mt-5 sm:mt-15 px-5">
      {/* Section 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
        <div className="flex flex-col items-start justify-start gap-5">
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Social Reach Agent
          </p>
          <p className="text-lg sm:text-xl font-medium">
            Your Restaurant Is Invisible - And It's Costing You Customers Every Single Day. AI That Keeps Your Restaurant Active, Visible, and Dominating Every Platform That Matters.
          </p>
          <p>
            Picture this: Right now, someone in your neighborhood just typed "best pizza near me" into their phone. Another person searched "lunch in Indiranagar." A third just Googled "cafes open now." Three hungry customers. Three potential orders. Three chances to make money. And if YOUR restaurant didn't show up in those searches? Someone else just got your customer. Your table. Your money. Here's the cold truth: If you're not posting regularly on social media, optimizing for search, and staying visible online... You're a ghost. And ghosts don't fill tables. The Fuvii Social Reach Agent makes sure you're EVERYWHERE your customers are looking - with automatically written, perfectly optimized, and strategically scheduled content that keeps your brand alive, trusted, and top-of-mind 24/7.
          </p>
        </div>
        <div className="flex items-center justify-end w-full">
          <img
            src="/images/social-hero.png"
            alt=""
            className="object-contain md:max-h-[400px]"
          />
        </div>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <p className="text-2xl sm:text-3xl font-bold">
          What This Visibility Machine Does
        </p>
        <div className="flex flex-col items-start justify-start gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">
              Writes. Optimizes. Posts. Sells.
            </p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Creates blog posts, website content, and promotional updates automatically",
                "Crafts keyword-rich content designed specifically for local discovery (so you show up in EVERY relevant search)",
                "Suggests killer post ideas and seasonal campaigns based on your cuisine, events, and what customers are already raving about",
              ].map((text, i) => (
                <div key={i} className="flex items-start sm:items-center gap-2">
                  <img
                    src="/images/green-white-2-tick.png"
                    alt="check"
                    className="w-5 shrink-0 mt-[3px] sm:mt-0"
                  />
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">Runs Your Entire Social Media Empire - Automatically</p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Writes engaging, locally relevant posts for Instagram and Facebook",
                " Auto-schedules everything to post at peak times (when your audience is actually scrolling)",
                "Keeps your profiles active, consistent, and visually appealing - even during your busiest rush hours",
              ].map((text, i) => (
                <div key={i} className="flex items-start sm:items-center gap-2">
                  <img
                    src="/images/green-white-2-tick.png"
                    alt="check"
                    className="w-5 shrink-0 mt-[3px] sm:mt-0"
                  />
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <div className="flex flex-col items-start justify-start gap-3">
          <p className="text-2xl sm:text-3xl font-bold">Why It Matters</p>
          <p className="font-semibold">A quiet page is an invisible restaurant. When customers see your brand posting regularly, they trust you’re open, active, and worth visiting.</p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">
              This agent ensures your restaurant:
            </p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Feels alive and current across every social platform",
                "Builds engagement and visibility naturally (no spammy tactics)",
                "Stays active and top-of-mind - even when you're drowning in orders",
              ].map((text, i) => (
                <div key={i} className="flex items-start sm:items-center gap-2">
                  <img
                    src="/images/green-white-2-tick.png"
                    alt="check"
                    className="w-5 shrink-0 mt-[3px] sm:mt-0"
                  />
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
              <p className="text-lg">
                While you cook - AI keeps your restaurant top-of-mind..
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="/images/social-1.png"
              alt=""
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <div className="flex flex-col items-start justify-start gap-3">
          <p className="text-2xl sm:text-3xl font-bold">
            While you cook, AI keeps your restaurant unforgettable. The Secret: Creativity + Intelligence = Domination
          </p>
          <p>
            Here's what separates this from every other "auto-posting tool" out there: This isn't generic robot content. It's intelligent storytelling built specifically for YOUR restaurant.
          </p>
        </div>
        <div className="flex flex-col gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-5">
            <p className="text-xl">It knows:</p>
            <ul className="list-disc list-inside pl-5 sm:pl-7 space-y-3">
              <li>Which dishes make people stop scrolling and click "Order Now"</li>
              <li>Which local keywords boost your visibility the most in search</li>
              <li>When your audience is most active online (so every post hits maximum eyeballs)</li>
            </ul>
            <p className="font-medium">
              That's why your content doesn't feel robotic. It feels personal. Local. Like YOU wrote it. And your visibility? It just keeps growing.
            </p>
          </div>
        </div>
      </div>

      {/* Section 5 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <p className="text-2xl sm:text-3xl font-bold">
          Data That Shows You Exactly What's Working
        </p>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-5">
            <p className="text-xl">
              Your Fuvii dashboard gives you crystal-clear intel:
            </p>
            <ul className="list-disc list-inside pl-5 sm:pl-7 space-y-3">
              <li>Which posts and dishes are attracting the most attention</li>
              <li>Best-performing days and times to post</li>
              <li>Top engagement trends - what makes people comment, share, save</li>
              <li>Follower growth and visibility reports (watch your reach explode)</li>
            </ul>
            <p className="font-medium">
              Want to use the data and tweak things yourself? Go ahead. Want to let the agent optimize everything automatically? Even better. Either way, your restaurant stays one step ahead of every competitor in your area.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="/images/social-2.png"
              alt=""
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <p className="text-xl sm:text-2xl font-semibold">The Bottom Line? Your competitors are either:</p>
        <ul className="pl-5 sm:pl-7 space-y-3">
          <li>1. Posting randomly (whenever they "remember" to) - and getting no results</li>
          <li>2. Paying social media managers thousands per month - and still getting mediocre engagement</li>
          <li>3. Not posting at all - and wondering why new customers never discover them</li>
        </ul>
      </div>
    </div>
  );
}
