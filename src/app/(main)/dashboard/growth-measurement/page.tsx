export default function GrowthMeasurement() {
  return (
    <div>
      <div className="flex flex-row gap-3 items-center">
        <h2 className="text-2xl font-semibold flex-1">Growth Measurement</h2>
      </div>
      <div className="mt-5 flex flex-col gap-8">
        <div>
          <p className="text-base">Overview</p>
          <div className="mt-5 relative w-full overflow-auto flex flex-row ">
            {[
              {
                action: "Joined Fuvii",
                datetime: "Mar 14, 2025",
              },
              {
                action: "GBP connected",
                datetime: "Mar 16, 2025",
              },
              {
                action: "Website Live",
                datetime: "Mar 20, 2025",
              },
              {
                action: "Interactive dining",
                datetime: "Apr 12, 2025",
              },
              {
                action: "Reviews connected",
                datetime: "Apr 12, 2025",
              },
              {
                action: "Loyalty connected",
                datetime: "Apr 12, 2025",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="py-1.5 relative w-full flex flex-col items-center">
                  <button className="w-4 h-4 rounded-full bg-fuviiblue"></button>
                  <span className="block w-full absolute left-0 top-[48%] border-solid border-[1px] border-black/20"></span>
                </div>
                <p className="text-base font-medium px-5">{item.action}</p>
                <p className="text-xs text-black/50">{item.datetime}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-10 flex flex-row">
        <div className="flex-1">
          <div className="flex flex-row">
            <div className="flex-1">
              <h2 className="text-xl font-medium">Total Orders</h2>
              <p className="text-sm text-black/50">(All Time)</p>
              <p className="text-3xl font-semibold mt-2">782</p>
              <p className="text-lg font-medium text-fuviigreen mt-1.5">
                +48% since start
              </p>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-medium">Total Revenue</h2>
              <p className="text-sm text-black/50">(All Time)</p>
              <p className="text-3xl font-semibold mt-2">₹2,11,23,500</p>
              <p className="text-lg font-medium text-fuviigreen mt-1.5">
                +72% since start
              </p>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-medium">Active Agents</h2>
          <div className="grid grid-cols-2 gap-5 mt-5">
            {[
              {
                agent: "Visibility Agent",
                datetime: "Mar 14, 2025",
              },
              {
                agent: "Review Boost Agent",
                datetime: "Apr 12, 2025",
              },
              {
                agent: "GBP Agent",
                datetime: "Mar 16, 2025",
              },
              {
                agent: "Retention Agent",
                datetime: "Mar 13, 2025",
              },
              {
                agent: "AI Website Builder Agent",
                datetime: "Mar 20, 2025",
              },
              {
                agent: "Social Reach Agent",
                datetime: "Apr 14, 2025",
              },
              {
                agent: "Upsell Agent",
                datetime: "Apr 16, 2025",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col">
                <p className="text-base font-medium">{item.agent}</p>
                <p className="text-xs text-black/50">{item.datetime}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-10 flex flex-col">
        <h2 className="text-2xl font-normal">Visibility & Reach</h2>
        <div className="flex flex-row w-full mt-5">
          <div className="flex-1">
            <div className="flex flex-row">
              <div className="flex-1">
                <h2 className="text-xl font-medium">Keywords Optimized</h2>
                <p className="text-sm text-black/50">(All Time)</p>
                <p className="text-3xl font-semibold mt-2">32 → 142</p>
                <p className="text-lg font-medium text-fuviigreen mt-1.5">
                  +344% since start
                </p>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-medium">Profile Views</h2>
                <p className="text-sm text-black/50">(All Time)</p>
                <p className="text-3xl font-semibold mt-2">982</p>
                <p className="text-lg font-medium text-fuviigreen mt-1.5">
                  +180% since start
                </p>
              </div>
            </div>
          </div>
          <div className="flex-1 flex flex-col">
            <h3 className="text-xl font-semibold">Customer Actions from GBP</h3>
            <p className="text-sm text-black/50">(All Time)</p>
            <div className="flex flex-row mt-5">
              <div className="flex-1">
                <h2 className="text-base font-medium">Website clicks</h2>
                <p className="text-sm font-medium text-fuviigreen mt-1.5">
                  +254% since start
                </p>
              </div>
              <div className="flex-1">
                <h2 className="text-base font-medium">Directions</h2>
                <p className="text-sm font-medium text-fuviigreen mt-1.5">
                  +124% since start
                </p>
              </div>
              <div className="flex-1">
                <h2 className="text-base font-medium">Calls</h2>
                <p className="text-sm font-medium text-fuviigreen mt-1.5">
                  +206% since start
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
