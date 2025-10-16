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
            The Engine Behind Your Restaurant&apos;s Google Discovery.
          </p>
          <p>
            Most customers never visit your website — they find you on Google
            Maps. Every search like "best biryani near me" or "breakfast in
            Andheri" is a battle for visibility. The GBP Agent is your silent
            advantage: an AI that continuously tunes your Google Business
            Profile (GBP) to win that battle. It doesn&apos;t post for likes. It
            works for ranking — learning, optimizing, and updating your listing
            every single day. The Google Business Profile Agent ensures your
            restaurant is always in the spotlight. It automatically manages,
            updates, and optimizes your Google profile so your restaurant
            appears first, looks active, and attracts more real-world customers
            — without ads, agencies, or effort.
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
        <p className="text-2xl sm:text-3xl font-bold">What This Agent Does</p>

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-7">
          <div className="flex flex-col items-start justify-start gap-5 md:gap-7">
            <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
              <p className="font-semibold text-xl sm:text-2xl">
                1. Keeps Your Google Profile Always Fresh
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
                2. Boosts Your Local Ranking
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                {[
                  "Tracks which keywords drive 'near me' searches in your area",
                  "Adds SEO-rich phrases and dish mentions to improve discovery",
                  "Ensures you rank higher in Google Maps and local search results",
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
                3. Turns Views Into Visits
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
                4. Learns What Works - and Improves It
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                {[
                  "Analyzes which posts, dishes, and reviews get the most clicks",
                  "Studies your competitors' visibility and adjusts accordingly",
                  "Continuously fine-tunes your profile for better reach and engagement",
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
          <p className="text-2xl sm:text-3xl font-bold">Why It Matters</p>
          <p className="font-semibold">
            Your Google Business Profile is your digital storefront. It&apos;s
            the first thing customers see and the last chance to make them
            choose you. Most restaurants update it manually or forget it
            entirely.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">
              Fuvii&apos;s Google Business Profile Agent makes it a living,
              self-optimizing engine that:
            </p>

            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Keeps your restaurant visible and relevant",
                "Improves ranking every week",
                "Brings in real customers who are ready to order or visit",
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
                Because if you&apos;re not showing up on Google, someone else
                is.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center">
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
        <p className="text-2xl sm:text-3xl font-bold">How It Works</p>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-7 font-bold">
          <div className="flex flex-col items-start justify-start gap-5 w-full md:w-2/3 max-w-xl">
            <p>
              This Agent reads your reviews, menu, and search trends daily. It
              understands what customers in your area are actually typing into
              Google — then adjusts your content, keywords, and posts to match.
            </p>

            <p>
              It&apos;s not just automation — it&apos;s real-time local
              intelligence that keeps your restaurant discoverable and
              competitive.
            </p>
          </div>

          <div className="flex items-center justify-end w-full md:w-1/3">
            <img
              src="/images/gbp-3.png"
              alt="GBP illustration"
              className="object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
