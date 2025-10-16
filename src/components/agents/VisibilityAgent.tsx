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
            Make Sure Hungry Customers Find You First.
          </p>
          <p>
            In today’s world, people don’t look for restaurants — they search
            "best biryani near me." If your restaurant doesn’t show up, someone
            else takes your customer. The Fuvii Visibility Agent ensures that
            your restaurant is always visible, discoverable, and ranked higher
            in Google Maps, Google Search, and “near me” queries. It
            automatically analyzes your data, generates high-performing SEO
            keywords, and monitors competitors — so you dominate local search
            results while focusing on your food.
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
            Over 80% of restaurant discovery happens online, mostly through
            Google Maps and mobile search. If your business isn't ranking, your
            tables stay empty.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">
              The Visibility Agent ensures:
            </p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "You appear in top Google search results for your cuisine and area",
                "Your Google Business Profile stays optimized automatically",
                "Competitors never outrank you unnoticed",
                "You understand exactly why your ranking changes",
                "Discover what dishes people search for most",
                "Get actionable insights to grow footfall and orders",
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
              src="/images/visibility-1.png"
              alt=""
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>

        <p className="flex items-center justify-center w-full text-center text-xl sm:text-2xl">
          It’s like having an AI-powered SEO manager — always awake, always
          improving your local visibility.
        </p>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <p className="text-2xl sm:text-3xl font-bold">How It Works</p>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <ol className="list-decimal pl-3 sm:pl-5 space-y-3 sm:space-y-4 grid gap-y-3 sm:gap-y-4">
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">1.</span>
                <p>Analyzes Your Restaurant from social presence perspective</p>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">2.</span>
                <p>
                  Extracts Key Insights from your restaurant  - localities,
                  dishes, and customer sentiment.
                </p>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">3.</span>
                <p>Generates SEO Keywords based on real local search intent.</p>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">4.</span>
                <p>Tests Competitor Rankings across all nearby restaurants.</p>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4 items-start">
                <span className="font-semibold">5.</span>
                <p>
                  Produces Data-Driven Reports on visibility, ranking position,
                  and keyword effectiveness.
                </p>
              </li>
            </ol>
            <p className="font-bold pl-5">
              All done automatically - updated as your restaurant evolves.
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
          <p className="text-2xl sm:text-3xl font-bold">
            Data + Intelligence = Local SEO Mastery
          </p>
          <p>
            {" "}
            The Visibility Agent combines restaurant review data, menu analysis,
            and Google Maps intelligence to uncover:
          </p>
        </div>
        <div className="flex flex-col gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-5">
            <ul className="list-disc list-inside pl-5 sm:pl-7 space-y-3">
              <li>Which dishes drive the most local searches</li>
              <li>Which neighborhoods you should target</li>
              <li>How customers describe your restaurant online</li>
              <li>What keywords are helping (or hurting) your ranking</li>
            </ul>
            <p className="font-medium">
              No guessing. No manual SEO audits. Just live, AI-powered
              optimization that speaks your restaurant’s language.
            </p>
          </div>
        </div>
      </div>

      {/* Section 5 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <div className="flex flex-col items-start justify-start gap-3">
          <p className="text-2xl sm:text-3xl font-bold">Insights & Reporting</p>
          <p>
            Your agent doesn’t stop at optimization - it delivers data-backed
            insights that guide your growth
          </p>
        </div>
        <div className="flex flex-col gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-5">
            <p className="text-xl">You’ll get reports showing:</p>
            <ul className="list-disc list-inside pl-5 sm:pl-7 space-y-3">
              <li>Your current Google rank per keyword</li>
              <li>Nearby competitors and their positions</li>
              <li>Most searched dishes & cuisines in your area</li>
              <li>Positive vs. negative sentiment across reviews</li>
              <li>High-performing localities and search phrases</li>
            </ul>
            <p className="font-medium">
              Use these insights to update menus, refine campaigns, and outsmart
              competitors - with zero manual work.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
