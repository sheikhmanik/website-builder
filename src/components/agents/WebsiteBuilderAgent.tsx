export default function WebsiteBuilderAgent() {
  return (
    <div className="container mx-auto flex flex-col gap-16 mt-5 sm:mt-15 px-5">
      {/* Section 1 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 sm:gap-7 w-full">
        <div className="md:col-span-3 flex flex-col items-start justify-start gap-5">
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold">
            AI Website + Chatbot Agent
          </p>
          <p className="text-lg sm:text-xl font-medium">
            While Your Competitors Are Still "Building Their Website," You'll Already Be Taking Orders. Your Complete Restaurant Website - Built, Written, and Managed by AI In Minutes.
          </p>
          <div className="md:pt-5 space-y-2">
            <p>Let me guess...</p>
            <p>You've been "meaning to update your website" for how long now? Six months? A year?</p>
            <p>Maybe you don't even have one yet?</p>
            <p>Meanwhile, every single day, hungry customers are searching for restaurants like yours online. And when they land on your competitor's slick, mouth-watering website. They order from them. Not you.</p>
            <p>Here's the brutal truth: Your website isn't just a "nice to have" anymore. It's your 24/7 salesperson, your first impression, and your reputation - all rolled into one. And if it sucks?</p>
            <p>You're losing money every single hour.</p>
            <p>The AI Website Builder Agent builds your entire restaurant website - gorgeous, SEO-optimized, interactive, and selling - in MINUTES.</p>
          </div>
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
        <p className="text-2xl sm:text-3xl font-bold">What This Digital Weapon Does</p>

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-7">
          <div className="flex flex-col items-start justify-start gap-5 md:gap-7">
            <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
              <p className="font-semibold text-xl sm:text-2xl">
                1. Builds Your Restaurant's Digital Empire... Instantly
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                <p className="text-xl">The Only Agent That Does Everything without you lifting a finger</p>
                {[
                  "Forget waiting months for developers or wrestling with DIY website builders that make you want to throw your laptop out the window.",
                  "This AI builds your entire website - beautifully, automatically, and perfectly tailored to YOUR restaurant.",
                  "It writes like a Michelin-starred food critic. Designs like a pro agency. And knows exactly what hungry customers want to see.",
                  "From your menu and origin story to daily specials and irresistible offers - every word reads like it was crafted by a master copywriter who's been eating at your restaurant for years.",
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
                2. Multiplies Your Empire Automatically
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                <p className="text-xl">
                  The AI That Clones Your Success Across Every Location
                </p>
                {[
                  "Builds dedicated pages for every single outlet - with local menus, photos, and offers",
                  "Adds online ordering and table booking for each location - live from day one",
                  "Keeps every outlet page locally optimized so each branch ranks higher in nearby searches",
                  "Updates reviews, hours, and promotions automatically across all locations",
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
                <p className="text-xl"> From one tiny café to fifty thriving locations - your digital presence expands effortlessly. Always fresh. Always consistent. Always selling.</p>
              </div>
            </div>

            <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
              <p className="font-semibold text-xl sm:text-2xl">
                3. Gives You A Chatbot That Actually Makes Money
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                <p className="text-xl">
                  This Isn't Some Annoying Chat Bubble. It's Your Best Employee - Who Never Sleeps.
                </p>
                <p className="text-xl">
                  It greets every visitor, answers their questions, recommends dishes, and even helps them order or reserve a table - all in real time. No waiting, no confusion, no missed opportunities.
                </p>
                <p className="text-xl">
                  It talks, helps, and sells - like your best employee, but available 24/7.
                </p>
                {[
                  "Greets every website visitor warmly (even at 3 AM)",
                  "Answers questions instantly about menu, hours, and reservations",
                  "Recommends dishes based on what THAT customer actually wants",
                  "Converts conversations into paying customers - while you're cooking",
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
                  It’s not just a chatbot - it’s your restaurant’s 24/7 digital concierge.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
              <p className="font-semibold text-xl sm:text-2xl">
                4. Turns Every Single Dish Into A Celebrity
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                {[
                  "Each of your dishes gets its own spotlight - complete with delicious descriptions, photos, and SEO magic.",
                  "Customers can find your food even before they find your restaurant.",
                  "Now when someone searches 'best butter chicken near me' or 'tandoori platter Indiranagar'... Your dishes appear FIRST.",
                  "Each dish tells a story so good, people order before they even visit.",
                  "Each dish tells a story so good, people order before they even visit.",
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
                5. Your Website Never Gets Boring (Even If You Forget About It)
              </p>
              <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
                {[
                  "Your restaurant evolves. Your menu changes. Specials come and go.",
                  "The Website Curator Agent keeps everything fresh - pages, reviews, offers, content - without you lifting a finger.",
                  "It learns what content performs best and adapts your site weekly to keep customers engaged and Google happy.",
                  "You cook great food. AI makes sure the world sees it always.",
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
          <p className="text-2xl sm:text-3xl font-bold">Why This Changes Everything</p>
          <p className="font-semibold">
            Listen... Most restaurant websites look like they were built in 2008 and forgotten about. Static menus. No personality. Zero interaction. Just boring pages that make people click away faster than you can say "online ordering." That's leaving money on the table. Every. Single. Day.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="font-semibold text-xl sm:text-2xl">
              Your AI Website + Chatbot Agent gives you a website that's:
            </p>

            <div className="flex flex-col items-start justify-start gap-3 sm:gap-4">
              {[
                "Smart enough to write its own mouth-watering content",
                "Helpful enough to chat with customers and close sales",
                "Optimized enough to rank on Google and dominate local search",
                "Beautiful enough to make people hungry the second they see it",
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
              src="/images/builder-2.png"
              alt="Builder"
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col w-full gap-4 font-semibold">
        <div className="self-center text-center space-y-1">
          <p>The Bottom Line?</p>
          <p>While your competitors are still arguing with web developers about "mobile responsiveness" and "loading speeds"...</p>
          <p>You'll have a fully operational, AI-powered digital storefront that's already taking orders.</p>
          <p>Built in minutes. Not months.</p>
          <p>And working 24/7 to fill your tables and boost your revenue.</p>
          <p>No code. No designers. No delays.</p>
          <p>Just results.</p>
        </div>
      </div>
    </div>
  );
}
