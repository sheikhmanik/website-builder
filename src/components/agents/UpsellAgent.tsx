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
            You're Leaving Money On The Table With Every Single Order. Here's How To Stop. Boost Your Average Order Value - Naturally, Automatically, and Effortlessly. Turn Every Order Into A Bigger One.
          </p>
          <p>
            Let me ask you something that might sting a little: When a customer orders a pasta dish... do they get garlic bread with it? When someone orders biryani... do they add a refreshing drink? When they're checking out... do they grab that dessert they were eyeing? Probably not. And here's the painful truth: Every time a customer completes an order without the perfect add-on, you just left ₹50, ₹100, or ₹200 on the table. Multiply that by every order, every day, every week... You're bleeding thousands - maybe lakhs - in revenue you SHOULD be making. Not because your food isn't good enough. Not because customers don't want more. Simply because nobody suggested it at the right moment. The Fuvii Upsell Agent fixes that - forever. It works silently behind the scenes of your website, ordering system, and WhatsApp - suggesting perfect add-ons, drinks, and desserts at exactly the right moment with suggestions so natural, customers think, "Oh yeah, that sounds perfect." No awkward upselling. No pushy sales tactics. Just smart recommendations that feel like great service.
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
          What This Revenue-Boosting Machine Does (While You Focus On Food)
        </p>
        <div className="flex flex-col items-start justify-start gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">
              1. Suggests Exactly What They Want (Before They Even Think Of It)
            </p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Offers sides, drinks, or desserts at checkout automatically",
                "Subtle, effective prompts like 'Would you like garlic bread with that pasta?'",
                "Smart suggestions across online ordering, dine-in kiosks, and WhatsApp",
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
              2. Learns What Each Customer Actually Wants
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
          <p className="text-2xl sm:text-3xl font-bold">Why This Works Like Magic</p>
          <p className="font-semibold">
            Upselling isn’t about selling more - it’s about helping customers complete their meal.
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">
              The Upsell Agent understands your customers' behavior and uses it to:
            </p>
            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Increase average order value by 20-40% (that's HUGE)",
                "Improve satisfaction with thoughtful suggestions",
                "Work 24/7 without needing staff to remember to upsell",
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
        <p className="text-2xl sm:text-3xl font-bold">How This Silent Money-Maker Works</p>
        <div className="flex items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                1. Understands Every Order
              </p>
              <p className="pl-5">
                Detects what's being ordered and when (lunch orders get different suggestions than dinner orders).
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">2. Finds Perfect Pairings</p>
              <p className="pl-5">
                Matches main dishes with the best sides, drinks, or desserts based on what actually sells together
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                3. Personalizes the Suggestion
              </p>
              <p className="pl-5">
                Uses order history and preferences to make each recommendation feel individually crafted.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">4. Delivers Seamlessly</p>
              <p className="pl-5">
                Appears at checkout or through WhatsApp/Email re-engagement - right when customers are ready to say yes
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">5. Learns Continuously</p>
              <p className="pl-5">
                Tracks what customers accept (and ignore) and fine-tunes future suggestions to get even better results
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex items-center justify-center">
          <img
            src="/images/upsell-2.png"
            alt=""
            className="w-full object-contain"
          />
        </div>
        <div className="flex flex-col w-full gap-1 font-light text-lg">
          <p>The Bottom Line?</p>
          <p>Right now, you're probably converting about 60-70% of the revenue potential in every order.</p>
          <p>The other 30-40%? Walking out the door. Every single time.</p>
          <p>Your competitors who figure this out first? They'll crush it.</p>
          <p>Those who don't? They'll keep wondering why their revenue stays flat while costs keep climbing.</p>
          <p>The Upsell Agent ensures YOU'RE the one crushing it.</p>
          <p>It increases your average order value by 20-40% - without hiring more staff, without awkward sales tactics, without changing a single thing about your menu.</p>
          <p>Just smart, AI-powered suggestions that feel helpful, increase satisfaction, and pad your bank account.</p>
          <p>While you're cooking...</p>
          <p>Your Upsell Agent is quietly turning every order into a bigger one.</p>
        </div>
      </div>
    </div>
  );
}
