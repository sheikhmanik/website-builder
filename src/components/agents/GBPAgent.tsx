export default function GBPAgent() {
  return (
    <div className="container mx-auto flex flex-col gap-16 mt-5 sm:mt-15 px-5">
      {/* Section 1 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 sm:gap-7">
        <div className="md:col-span-3 flex flex-col items-start justify-start gap-5">
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Google Business Profile (GBP) Agent
          </p>
          <p className="text-lg sm:text-xl font-medium">
            The Secret Weapon That Puts Your Restaurant On The Map - Literally. While Competitors Wonder Why Nobody Finds Them, You'll Own Every "Near Me" Search.
          </p>
          <p>
            Here's a fact that should wake you up at night: Most of your customers will NEVER visit your website. They won't type in your URL. They won't bookmark your page. They won't even Google your restaurant's name. Instead, they'll pull out their phone, open Google Maps, and type: "best biryani near me" or "breakfast in Andheri" and right there in that split second - the battle for your next customer is won or lost. If your Google Business Profile isn't optimized, updated, and working like a 24/7 sales machine... You're invisible. And invisible restaurants don't get customers. They get crickets. The GBP Agent is your unfair advantage: an AI assassin that continuously tunes, updates, and weaponizes your Google Business Profile so YOU show up first, look irresistible, and steal customers from every competitor in your area. It doesn't post pretty pictures for "engagement." It works for RANKING. For VISIBILITY. For CUSTOMERS walking through your door with money in their hands.
          </p>
        </div>

        <div className="md:col-span-2 flex items-center justify-end w-full">
          <img
            src="/images/gbp-hero.png"
            alt="GBP hero"
            className="object-cover w-full rounded-3xl md:max-h-[400px]"
          />
        </div>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <p className="text-2xl sm:text-3xl font-bold">What This Ranking Machine Does (While You Focus On Food)</p>

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-7">
          <div className="flex flex-col items-start justify-start gap-5 md:gap-7">
            <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
              <p className="font-semibold text-xl sm:text-2xl">
                1. Keeps Your Google Profile Alive and Kicking - Always
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                {[
                  "Updates photos, menus, and descriptions automatically",
                  "Highlights trending dishes, offers, and events to keep your profile engaging",
                  "Detects when your profile goes inactive - and refreshes it instantly",
                ].map((text, i) => (
                  <div
                    key={i}
                    className="flex items-start sm:items-center gap-2"
                  >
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
                2. Dominates Every "Near Me" Search In Your Area
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                {[
                  "Tracks which keywords actually drive 'near me' searches in your neighborhood",
                  "Stuffs your profile with SEO-rich phrases and specific dish mentions that Google loves",
                  "Ensures you rank higher in Google Maps and local search results than restaurants twice your size",
                ].map((text, i) => (
                  <div
                    key={i}
                    className="flex items-start sm:items-center gap-2"
                  >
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
                3. Converts Window Shoppers Into Paying Customers
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                {[
                  "Publishes new posts directly to your Business Profile",
                  "Promotes offers, seasonal dishes, and customer favorites at the right time",
                  "Keeps your restaurant looking open, trusted, and active - 24/7",
                ].map((text, i) => (
                  <div
                    key={i}
                    className="flex items-start sm:items-center gap-2"
                  >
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
                4. Spies On What Works - Then Does MORE Of It
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                {[
                  "Analyzes which posts, dishes, and reviews get the most clicks and engagement",
                  "Studies your competitors' visibility and adjusts your strategy accordingly",
                  "Continuously fine-tunes your profile for better reach, higher ranking, and more customers",
                ].map((text, i) => (
                  <div
                    key={i}
                    className="flex items-start sm:items-center gap-2"
                  >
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

          <div className="flex items-center justify-center">
            <img
              src="/images/gbp-1.png"
              alt="GBP feature"
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <div className="flex flex-col items-start justify-start gap-3">
          <p className="text-2xl sm:text-3xl font-bold">Why This Could Be The Most Important Tool You Ever Use</p>
          <p className="font-semibold">
            Let me spell it out: Your Google Business Profile is your digital storefront. It's the first thing customers see when they search for restaurants like yours. It's the make-or-break moment that decides whether they choose you or scroll to the next name. Most restaurants treat it like an afterthought. They update it once and forget about it. Big mistake.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5 w-full md:w-2/3">
            <p className="font-semibold text-xl sm:text-2xl max-w-xl">
              Fuvii's GBP Agent turns your profile into a living, breathing, self-optimizing engine that:
            </p>

            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Keeps your restaurant visible and relevant in every local search",
                "Improves your ranking every single week",
                "Brings in real customers who are hungry, nearby, and ready to spend money",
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
                Because if you're not showing up on Google... Someone else is. And they're getting YOUR customers.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center w-full md:w-1/3">
            <img
              src="/images/gbp-2.png"
              alt="GBP screenshot"
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-7">
          <div className="flex flex-col items-start justify-start gap-6 w-full md:w-2/3">
            <p className="text-2xl sm:text-3xl font-bold max-w-xl">How This Silent Assassin Works Every single day, your GBP Agent:</p>
            <ul className="list-disc list-inside flex flex-col items-start justify-start gap-3 sm:gap-4 text-gray-700">
              <li>Reads your reviews, menu, and local search trends</li>
              <li>Understands exactly what customers in your area are typing into Google</li>
              <li>Adjusts your content, keywords, and posts to match what people are actually searching for</li>
            </ul>
          </div>
          <div className="flex items-center justify-end w-full md:w-1/3">
            <img
              src="/images/gbp-3.png"
              alt="GBP illustration"
              className="object-contain md:max-h-[400px] w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
