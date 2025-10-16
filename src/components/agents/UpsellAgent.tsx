export default function UpsellAgent() {
  return (
    <div className="container mx-auto flex flex-col gap-16 mt-5 sm:mt-15 px-5">
      {/* Section 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
        <div className="flex flex-col items-start justify-start gap-5">
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Upsell Agent
          </p>
          <p className="text-lg sm:text-xl font-medium">
            Boost your average order value - naturally, automatically, and
            effortlessly.
          </p>
          <p>
            Turn Every Order into a Bigger One. The best restaurants don’t just
            serve food they anticipate what guests want next. The Fuvii Upsell
            Agent helps you do exactly that. The Fuvii Upsell Agent helps your
            restaurant earn more from every customer without changing your menu,
            pricing, or service. It works silently behind the scenes of your
            website, ordering system, and WhatsApp orders - suggesting relevant
            add-ons, drinks, and desserts that customers actually want. No
            pressure. No pushy sales. Just smart, well-timed recommendations
            that feel like great service.
          </p>
        </div>
        <div className="flex items-center justify-end w-full">
          <img
            src="/images/upsell-hero.png"
            alt=""
            className="object-contain md:max-h-[400px]"
          />
        </div>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <p className="text-2xl sm:text-3xl font-bold">
          What the Upsell Agent Does
        </p>
        <div className="flex flex-col items-start justify-start gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">
              1. Suggests Relevant Add-Ons
            </p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Offers sides, drinks, or desserts at checkout automatically",
                "“Would you like garlic bread with that pasta?” - subtle and effective",
                "Works across online ordering, dine-in kiosks, and WhatsApp",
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
              2. Learns from Real Orders
            </p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Studies each customer’s recent orders and habits",
                "Suggests items they’re most likely to enjoy or try next",
                "Adjusts based on time, season, or local trends",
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
              3. Grows Revenue Without Feeling Pushy
            </p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Keeps suggestions short, personal, and human",
                "Blends naturally into your website or app",
                "Helps customers discover more of what they love - and spend a little more doing it",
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
          <p className="text-2xl sm:text-3xl font-bold">Why It Works</p>
          <p className="font-semibold">
            Upselling isn’t about selling more - it’s about helping customers
            complete their meal.
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">
              The Upsell Agent understands your customers’ behavior and uses it
              to:
            </p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Increase order value by 20–40%",
                "Improve satisfaction with thoughtful suggestions",
                "Run 24/7 without staff involvement",
                "Adapt to what works best for your menu and audience",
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
                It’s the easiest way to grow revenue instantly.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="/images/upsell-1.png"
              alt=""
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <p className="text-2xl sm:text-3xl font-bold">How It Works</p>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                1. Understands Every Order
              </p>
              <p className="pl-5">
                Detects what’s being ordered and when (e.g., lunch vs dinner).
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">2. Finds Perfect Pairings</p>
              <p className="pl-5">
                Matches main dishes with the best sides, drinks, or desserts.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                3. Personalizes the Suggestion
              </p>
              <p className="pl-5">
                Uses order history and preferences to make it feel individual.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">4. Delivers Seamlessly</p>
              <p className="pl-5">
                Appears at checkout or through WhatsApp/Email re-engagement.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">5. Learns Continuously</p>
              <p className="pl-5">
                Tracks what customers accept and fine-tunes future suggestions.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="/images/upsell-2.png"
              alt=""
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
