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
            Keep customers coming back automatically. Turn One-Time Guests into
            Regulars
          </p>
          <p className="">
            Every restaurant has customers who love the food but simply forget
            to come back. The Fuvii Retention Agent makes sure that never
            happens. It tracks every customer’s visits, preferences, and
            milestones - then automatically sends personalized messages, offers,
            and reminders through Email, SMS, and WhatsApp to keep your tables
            full.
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
        <p className="font-semibold text-2xl sm:text-3xl lg:text-4xl text-gray-900">
          What the Retention Agent Does
        </p>

        <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
          <p className="text-lg sm:text-xl lg:text-2xl font-medium text-gray-800">
            1. Sends Personalized Offers & Reminders
          </p>
          <div className="flex flex-col items-start justify-start gap-3">
            {[
              "Reaches out to guests who haven’t visited recently",
              "Sends time-based rebooking prompts (“It’s been a while — your table is waiting!”)",
              "Uses AI to personalize offers for each customer’s taste and spending habits",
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
            2. Builds Loyalty with Rewards
          </p>
          <div className="flex flex-col items-start justify-start gap-3">
            {[
              "Rewards returning customers with loyalty points, free gifts, or upgrades",
              "Celebrates birthdays, anniversaries, and special occasions with personal messages",
              "Recognizes VIPs automatically and makes them feel valued",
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
            3. Reaches Customers Where They Are
          </p>
          <div className="flex flex-col items-start justify-start gap-3">
            {[
              "Sends beautifully crafted messages across Email, SMS, and WhatsApp",
              "Chooses the best channel for each customer based on engagement",
              "Keeps communication warm, local, and perfectly timed",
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
          <p className="text-2xl sm:text-3xl font-bold">Why It Matters</p>
          <p className="font-semibold">
            Loyal customers spend 67% more than new ones. But staying in touch
            at the right time with the right tone - can take hours each week.
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <p className="text-lg sm:text-xl lg:text-2xl font-medium text-gray-800">
              The Retention Agent handles it all for you:
            </p>
            <div className="flex flex-col items-start justify-start gap-3">
              {[
                "Automatically identifies customers at risk of churn",
                "Sends personalized win-back campaigns instantly",
                "Increases repeat visits and order frequency",
                "Makes customers feel remembered and appreciated",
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
              No marketing setup. No manual lists. Just AI-powered customer care
              that feels human.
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
        <p className="text-2xl sm:text-3xl font-bold">How It Works</p>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-4 sm:gap-5">
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                1. Understands Every Customer
              </p>
              <p className="pl-5">
                Analyzes visit frequency, order value, feedback, and loyalty
                status.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                2. Predicts the Perfect Moment
              </p>
              <p className="pl-5">
                Detects when someone might stop ordering or visiting.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                3. Crafts the Right Message
              </p>
              <p className="pl-5">
                Generates personalized outreach - from birthday wishes to “We
                miss you” messages.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                4. Delivers It on the Right Channel
              </p>
              <p className="pl-5">
                Chooses whether to send via WhatsApp, SMS, or email - based
                onmbehavior and consent
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold">
                5. Learns and Adapts Over Time
              </p>
              <p className="pl-5">
                Monitors open rates and response patterns to continuously
                improve retention performance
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
            Intelligence that Drives Repeat Business
          </p>
          <p className="">
            The Retention Agent doesn’t just send messages - it makes smart
            decisions
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:gap-7">
          <div className="flex flex-col items-start justify-start gap-5">
            <p className="font-medium text-xl">It can detect and respond to:</p>
            <ul className="list-disc list-inside pl-5 sm:pl-7">
              <li>
                <p className="font-bold inline">Birthdays & Anniversaries</p> -
                with personalized offers
              </li>
              <li>
                <p className="font-bold inline">Favorite Dishes</p> - with
                targeted promotions
              </li>
              <li>
                <p className="font-bold inline">Inactivity or churn risk</p> -
                with timely win-back campaigns
              </li>
              <li>
                <p className="font-bold inline">Loyalty milestones</p> - with
                points updates or reward reminders
              </li>
              <li>
                <p className="font-bold inline">Context-based offers</p> -
                “Rainy day comfort meals” or “Summer cold drinks”
              </li>
            </ul>
            <p className="font-semibold">
              Each message feels natural, localized, and personal because it’s
              built from your data and your customers’ history.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="/images/retention-3.png"
              alt=""
              className="w-full object-contain md:max-h-[400px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
