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
            Your 24/7 AI Manager for Reviews, Reputation, and Insights.
          </p>
          <p className="">
            Your restaurant gets reviews every day - but replying to each one
            and understanding what customers truly feel takes time. The Fuvii
            Review Reply Agent does both. It automatically reads, understands,
            and responds to every review while analyzing feedback to uncover
            your strengths and weaknesses. With AI-powered sentiment
            intelligence and performance insights, you can now build trust,
            improve SEO, and make smarter business decisions - all from your
            reviews.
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
          <p className="text-2xl sm:text-3xl font-bold">Why It Matters</p>
          <p className="font-semibold">
            Every review tells a story - not just about a single visit, but
            about your restaurant’s performance overall.
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <div className="flex flex-col items-start justify-start gap-3">
              {[
                "Turn happy customers into loyal fans",
                "Recover unsatisfied customers gracefully",
                "Identify recurring issues (e.g., service delays, food temperature, staff behavior)",
                "Recognize your best-performing dishes and experiences",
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
          <p className="text-2xl sm:text-3xl font-bold">How It Works</p>
          <p className="font-semibold">
            Every review tells a story - not just about a single visit, but
            about your restaurant’s performance overall.
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <ol className="list-decimal pl-3 sm:pl-5 space-y-3 sm:space-y-4 grid gap-y-3 sm:gap-y-4">
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">1.</span>
                <p>Scans Each Review from Google, Yelp, or your dashboard.</p>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">2.</span>
                <p>
                  Understands Context - tone, sentiment, keywords, and intent.
                </p>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">3.</span>
                <p>
                  Generates Smart Replies - SEO-friendly, brand-aligned, and
                  natural.
                </p>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">4.</span>
                <p>
                  Analyzes Feedback Trends - summarizes common compliments and
                  complaints.
                </p>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">5.</span>
                <p>
                  Delivers Insights - actionable data on what’s working and what
                  needs attention.
                </p>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">6.</span>
                <p>
                  It’s not just replying - it’s learning continuously from your
                  customers.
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
      </div>

      {/* Component 3 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <div className="flex flex-col items-start justify-start gap-3">
          <p className="text-2xl sm:text-3xl font-bold">
            Insights & Analytics - Turn Reviews into Growth Data
          </p>
          <p className="">
            The Review Reply Agent doesn’t stop at replies. It learns from every
            piece of feedback and gives you a clear snapshot of your
            restaurant’s performance over time.
          </p>
        </div>
        <div className="flex flex-col gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-5">
            <p className="font-medium text-xl">It automatically tracks:</p>
            <ul className="list-disc list-inside pl-5 sm:pl-7 text-[#5D5D5D] space-y-3">
              <li>Most praised dishes and service highlights</li>
              <li>Common complaints or recurring issues</li>
              <li>Changes in customer satisfaction and rating trends</li>
              <li>
                Emerging topics (e.g., “delivery speed”, “staff behavior”,
                “ambience”)
              </li>
              <li>Keyword-based sentiment scores by category</li>
            </ul>
          </div>
          <div className="flex flex-col items-start justify-start gap-5">
            <p className="font-medium text-xl">These insights help you:</p>
            <ul className="list-disc list-inside pl-5 sm:pl-7 text-[#5D5D5D] space-y-3">
              <li>Identify what’s working best (keep doing it!)</li>
              <li>Spot and fix operational weak points fast</li>
              <li>Train your staff better with real customer data</li>
              <li>Guide menu and marketing decisions with confidence</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
