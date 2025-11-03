export default function ReviewBoostAgent() {
  return (
    <div className="container mx-auto flex flex-col gap-15 mt-5 sm:mt-15 px-5">
      {/* Hero */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
        <div className="flex flex-col items-start justify-start gap-5">
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Review Boost Agent
          </p>
          <p className="text-lg sm:text-xl font-medium">
            Your Reviews Are Either Building Your Empire... Or Quietly Killing It. Your 24/7 AI Reputation Manager That Never Sleeps, Never Forgets, Never Misses A Review.
          </p>
          <p className="">
            Every single day you ignore reviews, you're bleeding money. The Fuvii Review Boost Agent makes sure that NEVER happens. It reads every review the moment it's posted, understands exactly what the customer means (even between the lines), and responds instantly with replies so good, people think YOU personally wrote them. But here's where it gets really powerful... It doesn't just reply. It learns. It analyzes. It tells you exactly what's working and what's broken in your restaurant - using the voice of your actual customers. Why This Could Be The Most Profitable Thing You Do This Year Every review is a goldmine of intelligence. But most restaurant owners treat them like a chore - something to deal with "when I have time." Big mistake.
          </p>
        </div>
        <div className="flex items-center justify-end w-full">
          <img
            src="/images/review-hero.png"
            alt=""
            className="object-contain md:max-h-[400px]"
          />
        </div>
      </div>

      {/* Component 1 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <div className="flex flex-col items-start justify-start gap-3">
          <p className="text-2xl sm:text-3xl font-bold">Here's what the Review Boost Agent does automatically:</p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <div className="flex flex-col items-start justify-start gap-3">
              {[
                "Turns happy customers into raving fans who come back (and bring friends)",
                "Rescues angry customers before they trash you all over social media",
                "Spots recurring problems - slow service, cold food, rude staff before they cost you more customers",
                "Identifies your superstar dishes that people can't stop talking about",
                "Boosts your Google ranking with SEO-optimized responses that search engines love",
                "No more guessing what customers think. Fuvii reads between the lines automatically.",
                "Saves 5-10 hours each week",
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
              src="/images/review-1.png"
              alt=""
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>

      {/* Component 2 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <div className="space-y-2">
          <p className="text-2xl sm:text-3xl font-bold">How Your New Reputation Guardian Works</p>
          <p className="font-semibold">
            Every review tells a story - not just about a single visit, but about your restaurant’s performance overall.
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <ol className="list-decimal pl-3 sm:pl-5 space-y-3 sm:space-y-4 grid gap-y-3 sm:gap-y-4">
              <li className="grid grid-cols-1 gap-3 sm:gap-4 items-start">
                <span className="font-semibold">Step 1: Hunts Down Every Review</span>
                <p>Scans Google, Yelp, and your dashboard the second a new review appears.</p>
              </li>
              <li className="grid grid-cols-1 gap-3 sm:gap-4 items-start">
                <span className="font-semibold">Step 2: Actually UNDERSTANDS What Customers Mean</span>
                <p>
                  Reads tone, sentiment, keywords, and hidden intent (yes even the passive-aggressive ones).
                </p>
              </li>
              <li className="grid grid-cols-1 gap-3 sm:gap-4 items-start">
                <span className="font-semibold">Step 3: Writes Killer Replies Instantly</span>
                <p>
                  Generates responses that are SEO friendly, on-brand, and sound authentically human.
                </p>
              </li>
              <li className="grid grid-cols-1 gap-3 sm:gap-4 items-start">
                <span className="font-semibold">Step 4: Spots Patterns You'd Never See Manually</span>
                <p>
                  Analyzes feedback trends what people love, what they hate, what keeps coming up.
                </p>
              </li>
              <li className="grid grid-cols-1 gap-3 sm:gap-4 items-start">
                <span className="font-semibold">Step 5: Hands You A Blueprint For Domination</span>
                <p>
                  Delivers actionable intelligence on exactly what to fix and what to double down on.
                </p>
              </li>
              <li className="grid grid-cols-1 gap-3 sm:gap-4 items-start">
                <span className="font-semibold">Step 6: Gets Smarter Every Single Day</span>
                <p>
                  Continuously learns from customer feedback to improve responses and insights.
                </p>
              </li>
            </ol>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="/images/review-2.png"
              alt=""
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-lg sm:text-xl font-semibold">This isn't just reply automation. It's reputation warfare.</p>
            <p className="font-light"><a className="font-semibold">The Secret Weapon:</a> Reviews That Reveal Your Restaurant's Hidden Truth</p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-lg sm:text-xl font-semibold">Here's what most restaurant owners miss:</p>
            <p className="font-light">Reviews aren't just feedback. They're free business consulting from the people actually spending money in your restaurant.</p>
          </div>
        </div>
      </div>

      {/* Component 3 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        {/* <div className="flex flex-col items-start justify-start gap-3">
          <p className="text-2xl sm:text-3xl font-bold">
            Insights & Analytics - Turn Reviews into Growth Data
          </p>
          <p className="">
            The Review Reply Agent doesn’t stop at replies. It learns from every
            piece of feedback and gives you a clear snapshot of your
            restaurant’s performance over time.
          </p>
        </div> */}
        <div className="flex flex-col gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-5">
            <p className="font-medium text-xl">Review Boost Agent reads every single review and automatically tracks:</p>
            <ul className="list-disc list-inside pl-5 sm:pl-7 text-[#5D5D5D] space-y-3">
              <li>Which dishes make people lose their minds (these are your money-makers - promote them!)</li>
              <li>Common complaints that keep appearing (fix these NOW before they kill your reputation)</li>
              <li>Trends in customer satisfaction (are things getting better or worse?)</li>
              <li>Hot topics emerging in reviews - "delivery too slow," "staff was amazing," "portions too small"</li>
              <li>Sentiment scores by category - food quality, service speed, ambience, value</li>
            </ul>
          </div>
          <div className="flex flex-col items-start justify-start gap-5">
            <p className="font-medium text-xl">This Intelligence Helps You:</p>
            <ul className="list-disc list-inside pl-5 sm:pl-7 text-[#5D5D5D] space-y-3">
              <li>Know what's working (so you can do MORE of it)</li>
              <li>Catch problems early (before they explode into 1-star avalanches)</li>
              <li>Train your staff better (with real examples from real customers)</li>
              <li>Make menu decisions confidently (based on what people actually crave)</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="flex flex-col w-full gap-4 font-semibold">
        <div className="self-center text-center">
          <p>The Bottom Line?</p>
          <p>Your competitors are ignoring reviews or writing lazy, generic responses.</p>
        </div>
        <div className="self-center text-center">
          <p>You'll have a review section that builds trust, boosts rankings, and turns every piece 
          of feedback</p>
          <p>into a strategic advantage.</p>
        </div>
        <div className="self-center text-center">
          <p>While they wonder why their reputation is tanking...</p>
          <p>Yours will be bulletproof.</p>
        </div>
      </div>
    </div>
  );
}
