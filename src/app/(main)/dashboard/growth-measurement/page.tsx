"use client";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function GrowthMeasurement() {
  const data1 = {
    labels: ["SMS", "Email", "Whatsapp"],
    datasets: [
      {
        label: "Messages",
        data: [4310, 2300, 3850],
        backgroundColor: "#4ADE80", // orange
      },
    ],
  };
  const options1 = {
    responsive: true,
    maintainAspectRatio: false,
    barThickness: 70, // 📱 smaller bars on mobile
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      title: {
        display: true,
        text: "Channel Comparison",
        align: "start" as const,
        font: {
          size: 18,
          weight: "bold",
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const value = context.parsed.y;
            return value.toLocaleString("en-IN");
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: number) => value.toLocaleString("en-IN"),
        },
        grid: { color: "#eee" },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  const data2 = {
    labels: ["Before", "After"],
    datasets: [
      {
        label: "Rank #",
        data: [25, 8],
        backgroundColor: "#4ADE80", // orange
      },
    ],
  };
  const options2 = {
    responsive: true,
    maintainAspectRatio: false,
    barThickness: 70, // 📱 smaller bars on mobile
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      title: {
        display: true,
        text: "Average Google Rank",
        align: "start" as const,
        font: {
          size: 18,
          weight: "bold",
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const value = context.parsed.y;
            return value.toLocaleString("en-IN");
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: number) => value.toLocaleString("en-IN"),
        },
        grid: { color: "#eee" },
      },
      x: {
        grid: { display: false },
      },
    },
  };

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
                datetime: "Oct 03, 2025",
              },
              {
                action: "GBP connected",
                datetime: "Oct 05, 2025",
              },
              {
                action: "Website Live",
                datetime: "Oct 22, 2025",
              },
              {
                action: "Interactive dining",
                datetime: "Oct 22, 2025",
              },
              {
                action: "Reviews connected",
                datetime: "Oct 22, 2025",
              },
              {
                action: "Loyalty connected",
                datetime: "Oct 22, 2025",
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
      <div className="mt-10 flex flex-row border-solid border-[1px] border-[#ccc] rounded-xl p-5">
        <div className="flex-1">
          <div className="flex flex-row">
            <div className="flex-1">
              <h2 className="text-xl font-medium">Total Orders</h2>
              <p className="text-sm text-black/50">(All Time)</p>
              <p className="text-3xl font-semibold mt-2">0</p>
              <p className="text-lg font-medium text-fuviigreen mt-1.5">
                +0% since start
              </p>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-medium">Total Revenue</h2>
              <p className="text-sm text-black/50">(All Time)</p>
              <p className="text-3xl font-semibold mt-2">₹0</p>
              <p className="text-lg font-medium text-fuviigreen mt-1.5">
                +0% since start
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
                datetime: "Oct 22, 2025",
              },
              {
                agent: "Review Boost Agent",
                datetime: "Oct 22, 2025",
              },
              {
                agent: "GBP Agent",
                datetime: "Oct 22, 2025",
              },
              {
                agent: "Retention Agent",
                datetime: "Oct 22, 2025",
              },
              {
                agent: "AI Website Builder Agent",
                datetime: "Oct 22, 2025",
              },
              {
                agent: "Social Reach Agent",
                datetime: "Oct 22, 2025",
              },
              {
                agent: "Upsell Agent",
                datetime: "Oct 22, 2025",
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
        <div className="flex flex-row w-full mt-5  border-[1px] border-[#ccc] rounded-xl p-5">
          <div className="flex-1">
            <div className="flex flex-row">
              <div className="flex-1">
                <h2 className="text-xl font-medium">Keywords Optimized</h2>
                <p className="text-sm text-black/50">(All Time)</p>
                <p className="text-3xl font-semibold mt-2">0 → 0</p>
                <p className="text-lg font-medium text-fuviigreen mt-1.5">
                  +0% since start
                </p>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-medium">Profile Views</h2>
                <p className="text-sm text-black/50">(All Time)</p>
                <p className="text-3xl font-semibold mt-2">0</p>
                <p className="text-lg font-medium text-fuviigreen mt-1.5">
                  +0% since start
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
                  +0 since start
                </p>
              </div>
              <div className="flex-1">
                <h2 className="text-base font-medium">Directions</h2>
                <p className="text-sm font-medium text-fuviigreen mt-1.5">
                  +0% since start
                </p>
              </div>
              <div className="flex-1">
                <h2 className="text-base font-medium">Calls</h2>
                <p className="text-sm font-medium text-fuviigreen mt-1.5">
                  +6% since start
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 flex flex-col  border-[1px] border-[#ccc] rounded-xl p-5">
        <div className="flex flex-row w-full mt-5">
          <div className="flex-1">
            <div className="w-full h-[250px] sm:h-[350px] lg:h-[400px] flex items-center justify-center">
              {
                //@ts-ignore
                <Bar options={options2} data={data2} />
              }
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold">Targeted Keywords</h3>
            <div className="grid grid-cols-2 gap-5 mt-5">
              <div>
                <p className="text-sm font-medium">
                  authentic BBQ in Nungambakkam
                </p>
                <div className="mt-1 text-xs w-full flex flex-row items-center">
                  <p className="text-fuviired flex-1">Old Rank #25</p>
                  <p className="text-fuviigreen">New Rank NA</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium">
                  best BBQ chicken in chennai
                </p>
                <div className="mt-1 text-xs w-full flex flex-row items-center">
                  <p className="text-fuviired flex-1">Old Rank #25</p>
                  <p className="text-fuviigreen">New Rank NA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 flex flex-col">
        <h2 className="text-2xl font-normal">Loyalty & Retention</h2>
        <div className="flex flex-row w-full mt-5  border-[1px] border-[#ccc] rounded-xl p-5">
          <div className="flex-[2]">
            <div className="w-[50%] mx-auto aspect-square border-solid border-[10px] border-fuviiblue rounded-full flex flex-col justify-center">
              <p className="text-sm font-medium text-center w-[80%] mx-auto">
                REGISTERED LOYALTY MEMBERS
              </p>
              <p className="text-4xl font-medium text-center">0</p>
              <p className="text-base mt-1 font-medium text-center">+0%</p>
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-medium">Special occasions triggered</h3>
            <div className="flex flex-row items-center mt-2">
              <p className="text-base font-normal flex-1">Birthday</p>
              <p className="text-base font-normal">0</p>
            </div>
            <div className="flex flex-row items-center mt-2">
              <p className="text-base font-normal flex-1">Anniversaries</p>
              <p className="text-base font-normal">0</p>
            </div>
            <h3 className="text-lg font-medium mt-8">
              Recent high value redemptions
            </h3>
            <div className="flex flex-row items-center mt-2">
              <p className="text-base font-normal flex-1">
                No data found at this moment.
              </p>
            </div>
            {/* <div className="flex flex-row items-center mt-2">
              <p className="text-base font-normal flex-1">Birthday</p>
              <p className="text-base font-normal">0</p>
            </div> */}
          </div>
        </div>
      </div>
      <div className="mt-10 flex flex-col">
        <h2 className="text-2xl font-normal">Reviews & Reputation</h2>
        <div className="flex flex-row w-full mt-5  border-[1px] border-[#ccc] rounded-xl p-5">
          <div className="flex-1">
            <div className="w-[30%] mx-auto aspect-square border-solid border-[18px] border-fuviiblue rounded-full flex flex-col justify-center">
              <p className="text-4xl font-medium text-center">0%</p>
            </div>
            <div className="w-full sm:max-w-[80%] mt-5">
              <div className="flex flex-row items-center mt-2">
                <p className="text-base font-normal flex-1">
                  Total Reviews (All Time):
                </p>
                <p className="text-base font-normal">0</p>
              </div>
              <div className="flex flex-row items-center mt-2">
                <p className="text-base font-normal flex-1">New this month:</p>
                <p className="text-base font-normal">0</p>
              </div>
              <div className="flex flex-row items-center mt-2">
                <p className="text-base font-normal flex-1">
                  Fuvii collected this month:
                </p>
                <p className="text-base font-normal">0</p>
              </div>
              <div className="flex flex-row items-center mt-2">
                <p className="text-base font-normal flex-1">
                  Auto-replies sent:
                </p>
                <p className="text-base font-normal">0</p>
              </div>
            </div>
          </div>
          <div className="flex-1"></div>
        </div>
      </div>
      <div className="mt-10 flex flex-col">
        <h2 className="text-2xl font-normal">Marketing Automation</h2>
        <div className="flex flex-row w-full mt-5  border-[1px] border-[#ccc] rounded-xl p-5">
          <div className="flex-1">
            <div className="w-full h-[250px] sm:h-[350px] lg:h-[400px] flex items-center justify-center">
              {
                //@ts-ignore
                <Bar options={options1} data={data1} />
              }
            </div>
          </div>
          <div className="flex-1">
            <div className="flex flex-row">
              <div className="flex-1">
                <h2 className="text-base font-medium">Messages Sent</h2>
                <p className="text-sm text-black/50">(All Time)</p>
                <p className="text-3xl font-medium text-fuviigreen mt-1.5">0</p>
              </div>
              <div className="flex-1">
                <h2 className="text-base font-medium">Open Rate</h2>
                <p className="text-sm text-black/50">(All Time)</p>
                <p className="text-3xl font-medium text-fuviigreen mt-1.5">0</p>
              </div>
              <div className="flex-1">
                <h2 className="text-base font-medium">Click Rate</h2>
                <p className="text-sm text-black/50">(All Time)</p>
                <p className="text-3xl font-medium text-fuviigreen mt-1.5">0</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
