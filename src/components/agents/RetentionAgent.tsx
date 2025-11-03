export default function RetentionAgent() {
  return (
    <div className="container mx-auto flex flex-col gap-15 mt-5 sm:mt-15 px-5">
      {/* Hero */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
        <div className="flex flex-col items-start justify-start gap-5">
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Retention Agent
          </p>
          <p className="text-lg sm:text-xl font-medium">
            Your Best Customers Are Forgetting About You... And It's Costing You A Fortune. Turn One-Time Visitors Into Lifetime Regulars - Automatically
          </p>
          <p className="">
            Let me ask you something painful: How many customers walked through your door last month, loved your food, promised themselves they'd come back... and then just... disappeared? They didn't hate your restaurant. They didn't switch to a competitor. They simply forgot. And every day they forget, they're spending their money somewhere else. Probably at a restaurant that isn't even as good as yours. Here's the brutal math: A loyal customer spends 67% more than a new one. But most restaurants let their best customers slip away because staying in touch personally, perfectly timed, with the right message - takes hours you don't have.
          </p>
        </div>
        <div className="flex items-center justify-end w-full">
          <img
            src="/images/retention-hero.png"
            alt=""
            className="object-contain md:max-h-[400px]"
          />
        </div>
      </div>

      {/* Component 1 */}
      <div className="flex flex-col items-start justify-start gap-10 px-4 sm:px-6 lg:px-10 py-8">
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-2xl sm:text-3xl lg:text-4xl text-gray-900">
            Retention Agent makes sure your customers never forget you exist.
          </p>
          <p className="font-light text-lg sm:text-xl lg:text-2xl text-gray-900">
            What Your Retention Agent Does (While You Focus On Cooking)
          </p>
        </div>

        <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
          <p className="text-lg sm:text-xl lg:text-2xl font-medium text-gray-800">
            1. Hunts Down Customers Before They Disappear
          </p>
          <div className="flex flex-col items-start justify-start gap-3">
            {[
              "Spots guests who haven't returned in a while",
              "Sends 'We miss you' messages that feel genuine, not desperate)",
              "Uses AI to craft offers based on what THEY love - not generic discounts",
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
          <p className="text-lg sm:text-xl lg:text-2xl font-medium text-gray-800">
            2. Builds Fanatic Loyalty That Competitors Can't Touch
          </p>
          <div className="flex flex-col items-start justify-start gap-3">
            {[
              "Rewards returning customers with points, free appetizers, or VIP treatment",
              "Remembers birthdays, anniversaries, and milestones (and celebrates them automatically)",
              "Identifies your VIPs and makes them feel like royalty",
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
          <p className="text-lg sm:text-xl lg:text-2xl font-medium text-gray-800">
            3. Reaches Customers On Their Favorite Channel
          </p>
          <div className="flex flex-col items-start justify-start gap-3">
            {[
              "Sends gorgeous, personalized messages via Email, SMS, and WhatsApp",
              "Picks the channel each customer actually uses (based on real behavior)",
              "Times every message perfectly - never too pushy, never forgotten",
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

      {/* Component 2 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <div className="flex flex-col items-start justify-start gap-3 max-w-xl">
          <p className="text-2xl sm:text-3xl font-bold">Why This Is The Difference Between Struggling and Thriving</p>
          <p className="font-medium">
            Look... Loyal customers are worth GOLD. They spend more. They come more often. They bring friends. But here's what kills most restaurants: staying in touch with the right message, at the right time, in the right tone takes 5-10 hours every single week. <a className="font-bold">Hours you don't have</a>.
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="text-lg sm:text-xl lg:text-2xl font-medium text-gray-800">
              The Retention Agent does it all for you:
            </p>
            <div className="flex flex-col items-start justify-start gap-3">
              {[
                "Instantly spots customers who are drifting away",
                "Automatically launches win-back campaigns before they're gone for good",
                "Increases repeat visits and order frequency without lifting a finger",
                "Makes every customer feel seen - remembered - appreciated",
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
            <p className="text-xl">
              No marketing degree needed. No manual contact lists. Just AI-powered care that feels like you personally wrote every word.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="/images/retention-1.png"
              alt=""
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>

      {/* Component 3 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <p className="text-2xl sm:text-3xl font-bold">Here's How It Works Its Magic</p>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                Step 1: Knows Your Customers Better Than They Know Themselves
              </p>
              <p className="pl-5">
                Tracks visit frequency, spending habits, feedback, and loyalty status.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                Step 2: Predicts The Perfect Moment To Reach Out
              </p>
              <p className="pl-5">
                Detects the exact moment someone's about to stop coming before it's too late.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                Step 3: Writes Messages That Sound Like YOU
              </p>
              <p className="pl-5">
                Creates personalized outreach - from "Happy Birthday!" to "Your favorite biryani is calling your name."
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                Step 4: Sends It Where They'll Actually See It
              </p>
              <p className="pl-5">
                Chooses WhatsApp, SMS, or Email based on what each customer responds to best.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                Step 5: Gets Smarter Every Single Day
              </p>
              <p className="pl-5">
                Monitors what works, what doesn't, and continuously improves your retention game.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="/images/retention-2.png"
              alt=""
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>

      {/* Component 4 */}
      <div className="flex flex-col gap-7 sm:gap-10">
        <div className="flex flex-col items-start justify-start gap-3 max-w-xl">
          <p className="text-2xl sm:text-3xl font-bold">
            The Secret Sauce: Intelligence That Prints Money
          </p>
          <p className="">
            Your Retention Agent doesn't blast the same boring message to everyone. It gets personal. Scary personal.
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-5">
            <p className="font-medium text-xl">Here's what it detects and acts on automatically:</p>
            <ul className="list-disc list-inside pl-5 sm:pl-7">
              <li>
                <p className="font-bold inline">Birthdays & Anniversaries</p> - with offers they can't refuse
              </li>
              <li>
                <p className="font-bold inline">Favorite Dishes</p> - "Your butter chicken is lonely without you"
              </li>
              <li>
                <p className="font-bold inline">Inactivity Alerts</p> - win-back messages sent before they forget you exist
              </li>
              <li>
                <p className="font-bold inline">Loyalty Milestones</p> - "You've earned 500 points! Here's your free dessert"
              </li>
              <li>
                <p className="font-bold inline">Weather & Context</p> - "Rainy day? Come warm up with our butter naan"
              </li>
            </ul>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="/images/retention-3.png"
              alt=""
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
        <p className="font-semibold max-w-3xl self-center text-center">
          Every message feels hand-written. Local. Personal. Real. Because it's built from YOUR data and THEIR history. The Bottom Line? While your competitors wonder why their regulars stopped coming... You'll have a restaurant full of loyal fans who can't imagine eating anywhere else. Automatically.
        </p>
      </div>
    </div>
  );
}
