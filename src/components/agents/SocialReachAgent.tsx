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
            AI that keeps your restaurant active, visible, and discoverable
            everywhere that matters.
          </p>
          <p>
            Your Restaurant. Always in Sight. Always in Search. Every day,
            customers search “best pizza near me”, “lunch in Indiranagar”, or
            “cafes open now”. If your restaurant isn’t showing up, someone else
            is getting that table. The Fuvii Social Reach Agent ensures your
            restaurant stays alive across social media - with automatically
            written, optimized, and scheduled posts that keep your brand fresh
            24/7.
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
          What This Agent Does for You
        </p>
        <div className="flex flex-col items-start justify-start gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">
              Writes. Optimizes. Posts.
            </p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Creates blog posts, website content, and promotional updates automatically",
                "Crafts keyword-rich content designed for local discovery",
                "Suggests post ideas and seasonal campaigns based on your cuisine, events, and reviews",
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
            <p className="font-semibold text-xl sm:text-2xl">
              Runs Your Social Media Presence
            </p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Writes engaging, locally relevant posts for Instagram and Facebook",
                "Auto-schedules everything to post at the best time",
                "Keeps your profiles active, consistent, and visually appealing - even during rush hours",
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
          <p className="font-semibold">
            A quiet page is an invisible restaurant. When customers see your
            brand posting regularly, they trust you’re open, active, and worth
            visiting.
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">
              This agent ensures your restaurant:
            </p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Feels alive and current across social platforms",
                "Builds engagement and visibility naturally",
                "Stays active even when you’re too busy to post",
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
                While you cook - AI keeps your restaurant top-of-mind.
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
            The Perfect Balance of Creativity + Intelligence
          </p>
          <p>
            This isn’t generic automation - it’s intelligent storytelling for
            your restaurant. The agent studies your reviews, menu, and
            engagement data to learn what content performs best. It then adapts
            tone, topics, and timing to match what your customers actually
            respond to.
          </p>
        </div>
        <div className="flex flex-col gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-5">
            <p className="text-xl">It knows:</p>
            <ul className="list-disc list-inside pl-5 sm:pl-7 space-y-3">
              <li>Which dishes make people stop and click</li>
              <li>Which local keywords boost visibility the most</li>
              <li>When your audience is most active online</li>
            </ul>
            <p className="font-medium">
              That’s how your content starts feeling personal - and your
              visibility keeps growing.
            </p>
          </div>
        </div>
      </div>

      {/* Section 5 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <p className="text-2xl sm:text-3xl font-bold">
          Insightful. Effortless. Always Improving.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-5">
            <p className="text-xl">
              You’ll see clear insights in your Fuvii dashboard:
            </p>
            <ul className="list-disc list-inside pl-5 sm:pl-7 space-y-3">
              <li>Which posts and dishes attract the most attention</li>
              <li>Best-performing days and posting times</li>
              <li>Top engagement trends and reactions</li>
              <li>Follower growth and visibility reports</li>
            </ul>
            <p className="font-medium">
              Use the data - or let the agent optimize for you. Either way, your
              restaurant stays one step ahead.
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
    </div>
  );
}
