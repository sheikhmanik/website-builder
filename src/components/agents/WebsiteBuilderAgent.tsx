export default function WebsiteBuilderAgent() {
  return (
    <div className="container mx-auto flex flex-col gap-16 mt-5 sm:mt-15 px-5">
      {/* Section 1 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 sm:gap-7 w-full">
        <div className="md:col-span-3 flex flex-col items-start justify-start gap-5">
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold">
            AI Website Builder Agent
          </p>
          <p className="text-lg sm:text-xl font-medium">
            Your Complete Restaurant Website - Built, Written, and Managed by
            AI.
          </p>
          <p className="md:pt-5">
            No developers. No designers. No delays. The AI Website Builder Agent
            turns your restaurant into a stunning, SEO-optimized, and
            interactive website - in minutes. It doesn't just build pages - it
            builds presence. From your menu to your chatbot, every part of your
            digital identity is handled by one intelligent system that knows how
            restaurants work, how customers think, and how Google ranks.
          </p>
        </div>
        <div className="md:col-span-2 flex items-center justify-end w-full">
          <img
            src="/images/builder-hero.png"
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
                1. Builds Your Restaurant's Digital Home Instantly
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                <p className="text-xl">The Only Agent That Does It All</p>
                {[
                  "Forget long development times or boring templates. This AI builds your restaurant's entire website - beautifully, automatically, and true to your brand.",
                  "It writes like a human, designs like a pro, and understands what your guests want to see.",
                  "From your menu and story to your specials and offers - every word and image feels crafted just for you.",
                  "Your restaurant deserves more than a website. It deserves a digital experience.",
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
                2. Multi-Outlet Smart Expansion
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                <p className="text-xl">
                  The AI that grows with your restaurant - automatically.
                </p>
                {[
                  "Builds dedicated pages for every outlet with local menus, photos, and offers.",
                  "Adds online ordering and table booking options for each location - ready from day one.",
                  "Keeps every outlet page locally optimized, helping each branch rank higher in nearby searches.",
                  "Updates reviews, timings, and promotions automatically across all outlets.",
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
                <p className="text-xl">
                  From one café to fifty thriving locations - your digital
                  presence expands effortlessly, always staying fresh and
                  consistent.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
              <p className="font-semibold text-xl sm:text-2xl">
                3. Gives You a Chatbot That Feels Human
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                <p className="text-xl">
                  This isn't a dull chat bubble - it's your restaurant's AI
                  host.
                </p>
                <p className="text-xl">
                  It greets every visitor, answers their questions, recommends
                  dishes, and even helps them order or reserve a table - all in
                  real time. No waiting, no confusion, no missed opportunities.
                </p>
                <p className="text-xl">
                  It talks, helps, and sells - like your best employee, but
                  available 24/7.
                </p>
                {[
                  "Welcomes visitors like a real host — day or night",
                  "Answers questions about menu, hours, offers, and reservations instantly",
                  "Recommends dishes based on customer history or preferences",
                  "Converts conversations into reservations, orders, and reviews",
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
                <p className="text-xl">
                  It’s not just a chatbot - it’s your restaurant’s 24/7 digital
                  concierge.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
              <p className="font-semibold text-xl sm:text-2xl">
                4. Turns Every Dish Into a Star
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                {[
                  "Each of your dishes gets its own spotlight - complete with delicious descriptions, photos, and SEO magic.",
                  "Customers can find your food even before they find your restaurant.",
                  "Whether someone searches “best butter chicken near me” or “tandoori platter Indiranagar”, your dishes appear front and center.",
                  "Every plate becomes a story that tempts, attracts, and sells.",
                  "Each dish becomes its own little marketing engine - discoverable, delicious, and beautifully written.",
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
                5. Keeps Your Website Always Fresh
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                {[
                  "Your restaurant evolves - and your website should too.",
                  "The Website Curator Agent keeps your pages, reviews, and offers up to date automatically.",
                  "It learns what content performs best and adapts your site to keep it growing every week.",
                  "Every plate becomes a story that tempts, attracts, and sells.",
                  "You serve great food - AI makes sure the world sees it.",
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
              src="/images/builder-1.png"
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
            A restaurant’s website is more than just a menu - it’s your first
            impression, your reputation, and your 24/7 salesperson.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">
              It gives you a website that’s:
            </p>

            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Smart enough to write its own content",
                "Helpful enough to chat with customers",
                "Optimized enough to rank on Google",
                "Beautiful enough to make people hungry",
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
                Most restaurant sites look static, outdated, or forgotten. The
                Website Builder Agent changes that forever.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <img
              src="/images/builder-2.png"
              alt="Builder"
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
