export default function VisibilityAgent() {
  return (
    <div className="container mx-auto flex flex-col gap-16 mt-5 sm:mt-15 px-5">
      {/* Section 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
        <div className="flex flex-col items-start justify-start gap-5">
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Visibility Agent
          </p>
          <p className="text-lg sm:text-xl font-medium">
            They're Searching For You Right Now... But Finding Your Competition Instead
          </p>
          <p>
            Right this second, someone within 2 miles of your restaurant just typed "best biryani near me" into their phone. And guess what? Your competitor's name popped up. Not yours. That customer who would have LOVED your food just walked into someone else's restaurant. Ordered someone else's biryani. Paid someone else's bill. Gone. Just like that. Here's the cold, hard truth: In the restaurant business today, if you're not showing up in the top 3 results on Google Maps and local search... you're invisible. And invisible restaurants don't fill tables. Period. The Fuvii Visibility Agent makes sure that when hungry customers search for what you cook best - YOU'RE THE ONE THEY FIND.
          </p>
        </div>
        <div className="flex items-center justify-end w-full">
          <img
            src="/images/visibility-hero.png"
            alt=""
            className="object-contain md:max-h-[400px]"
          />
        </div>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <div className="flex flex-col items-start justify-start gap-3">
          <p className="text-2xl sm:text-3xl font-bold">Why It Matters</p>
          <p className="font-semibold">
            Listen... 82 out of every 100 people who eat at restaurants find them through Google. Not word of mouth. Not driving by. Google. If you're not ranking at the top of those searches, you're literally giving away paying customers to restaurants that might not even cook as well as you do.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">
              The Visibility Agent is your unfair advantage. It:
            </p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Puts you at the top of Google searches for your cuisine and neighborhood",
                "Optimizes your Google Business Profile 24/7 - while you sleep",
                "Watches your competitors like a hawk - you'll know the instant they try to outrank you",
                "Shows you EXACTLY why your ranking goes up or down",
                "Reveals what dishes people are craving most in your area",
                "Delivers concrete actions you can take today to pack more tables",
                "Saves you 5-10 hours every single week",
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
          <div className="flex items-center justify-center">
            <img
              src="/images/visibility-1.png"
              alt=""
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>

        <p className="flex items-center justify-center w-full text-center text-xl sm:text-2xl max-w-5xl self-center">
          Think of it as your personal SEO assassin - working around the clock to make sure every hungry person in your area sees YOUR name first.
        </p>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <p className="text-2xl sm:text-3xl font-bold">Here's How Your New Secret Weapon Works</p>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <ol className="list-decimal pl-3 sm:pl-5 space-y-3 sm:space-y-4 grid gap-y-3 sm:gap-y-4">
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">Step 1:</span>
                <p>Scans your entire social presence</p>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">Step 2:</span>
                <p>Extracts the gold - your best localities, most popular dishes, what customers really think</p>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">Step 3:</span>
                <p>Creates laser-targeted SEO keywords based on what peopleACTUALLY search for</p>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">Step 4:</span>
                <p>Spies on your competitors - tracks every restaurant within striking distance</p>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">Step 5:</span>
                <p>Hands you crystal-clear reports showing exactly where you rank and how to climb higher</p>
              </li>
            </ol>
            <p className="font-bold pl-5">
              Everything happens automatically. No tech skills required. No "SEO expert" needed.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="/images/visibility-2.png"
              alt=""
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <div className="flex flex-col items-start justify-start gap-3">
          <p className="text-2xl sm:text-3xl font-bold">The Unfair Advantage: Data That Makes Competitors Jealous</p>
          <p>Your Visibility Agent doesn't guess. It doesn't "hope." It knows. It combines review data, menu intelligence, and Google Maps secrets to reveal:</p>
        </div>
        <div className="flex flex-col gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-5">
            <ul className="list-disc list-inside pl-5 sm:pl-7 space-y-3">
              <li>Which specific dishes are driving the most searches in your area</li>
              <li>Which neighborhoods are goldmines you should dominate</li>
              <li>The exact words customers use to describe your restaurant (good and bad)</li>
              <li>Which keywords are making you money and which are costing you customers</li>
            </ul>
            <p className="font-medium">No more throwing spaghetti at the wall. No more paying "experts" for vague advice. Just raw intelligence that tells you exactly what works.</p>
          </div>
        </div>
      </div>

      {/* Section 5 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <div className="flex flex-col items-start justify-start gap-3">
          <p className="text-2xl sm:text-3xl font-bold">Intelligence Reports That Actually Make You Money</p>
          <p>Your agent doesn't just optimize - it arms you with battle-tested data:</p>
        </div>
        <div className="flex flex-col gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-5">
            <p className="text-xl">You’ll get reports showing:</p>
            <ul className="list-disc list-inside pl-5 sm:pl-7 space-y-3">
              <li>Your exact Google ranking for every keyword that matters</li>
              <li>Every nearby competitor and where they rank (know thy enemy)</li>
              <li>The most-searched dishes in your area (maybe you should add that to your menu?)</li>
              <li>What customers love vs. hate in their reviews</li>
              <li>Which localities and search terms are pure gold</li>
            </ul>
          </div>
        </div>
      </div>
      <p className="font-medium max-w-3xl self-center text-center">
        Use this intelligence to crush the competition, update your menu, and run campaigns that actually fill seats. Zero manual work. Maximum results. The bottom line? While your competitors wonder why their tables are empty, you'll know exactly why yours are full.
      </p>
    </div>
  );
}
