"use client";

import { useState } from "react";
import Auth from "./auth";
import { useUser } from "@/context/user_context";

export default function MarketingDemo() {
  const [loading, setLoading] = useState(true);
  const [showSignup, setShowSignup] = useState(false);
  const [tab, setTab] = useState<"email" | "sms" | "whatsapp">("email");
  const [settings, setSettings] = useState<
    Record<
      string,
      {
        channel: string;
        isOn: boolean;
        credits: number;
        maxSendLimit: number;
        inactivityInterval: number;
        enableGreetings: boolean;
        greetingsInterval: number;
        enableFeedback: boolean;
        maxFollowupLimit: number;
      }
    >
  >({
    email: {
      channel: "email",
      isOn: false,
      credits: 0,
      maxSendLimit: 0,
      inactivityInterval: 0,
      enableGreetings: false,
      greetingsInterval: 0,
      enableFeedback: false,
      maxFollowupLimit: 0,
    },
    sms: {
      channel: "sms",
      isOn: false,
      credits: 0,
      maxSendLimit: 0,
      inactivityInterval: 0,
      enableGreetings: false,
      greetingsInterval: 0,
      enableFeedback: false,
      maxFollowupLimit: 0,
    },
    whatsapp: {
      channel: "whatsapp",
      isOn: false,
      credits: 0,
      maxSendLimit: 0,
      inactivityInterval: 0,
      enableGreetings: false,
      greetingsInterval: 0,
      enableFeedback: false,
      maxFollowupLimit: 0,
    },
  });
  const { userId } = useUser();

  return (
    <div className="flex flex-col">
      <div className="flex-1 flex flex-col">
        {userId ? (
          <>
            <div className="flex flex-col sm:flex-row items-center bg-black rounded-md px-5 py-3.5 mb-5">
              <div className="flex flex-col flex-1">
                <p className="text-lg font-medium text-white">
                  You are in demo mode
                </p>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row items-center bg-black rounded-md px-5 py-3.5 mb-5">
              <div className="flex flex-col flex-1">
                <p className="text-lg font-medium text-white">
                  You are in preview mode
                </p>
                <p className="text-sm text-white">
                  Signup now to save your changes instantly
                </p>
              </div>
              <div className="flex flex-row items-center mt-2">
                <button
                  onClick={() => setShowSignup(true)}
                  className="bg-fuviiblue text-sm sm:text-lg text-white rounded-md font-medium px-5 py-2.5 cursor-pointer"
                >
                  Free Signup
                </button>
                {/* <IoClose
                size={27}
                color="#fff"
                className="ml-5"
                onClick={() => onClose()}
              /> */}
              </div>
            </div>
          </>
        )}

        <div className="flex flex-row">
          <h1 className="text-[25px] text-black font-bold flex-1">
            Email, SMS & Whatsapp Marketing Automation
          </h1>
        </div>
        <div className="mt-5">
          <div className="flex flex-row items-center gap-3 mt-5">
            <button
              onClick={() => setTab("email")}
              className={`text-lg font-semibold border-solid ${
                tab == "email" ? "bg-fuviigreen" : "bg-black/30"
              } text-white px-5 py-2.5 rounded-md cursor-pointer`}
            >
              Email Settings
            </button>
            <button
              onClick={() => setTab("sms")}
              className={`text-lg font-semibold border-solid ${
                tab == "sms" ? "bg-fuviigreen" : "bg-black/30"
              } text-white px-5 py-2.5 rounded-md cursor-pointer`}
            >
              SMS Settings
            </button>
            <button
              onClick={() => setTab("whatsapp")}
              className={`text-lg font-semibold border-solid ${
                tab == "whatsapp" ? "bg-fuviigreen" : "bg-black/30"
              } text-white px-5 py-2.5 rounded-md cursor-pointer`}
            >
              Whatsapp Settings
            </button>
          </div>
          {tab == "email" && (
            <div className="w-full max-w-[700px] border-solid border-[1px] border-[#ccc] rounded-md px-5 mt-5">
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Enable automated Email marketing for your business
                  </p>
                </div>
                <div className="flex-1">
                  <div className="flex flex-row items-center gap-2">
                    <p
                      className={`text-sm ${
                        settings[tab].isOn
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      ON
                    </p>
                    <label className="switch">
                      <input
                        onChange={(e) => {
                          const ex = { ...settings };
                          ex[tab].isOn = e.target.checked;
                          setSettings(ex);
                        }}
                        type="checkbox"
                        checked={settings[tab].isOn}
                      />
                      <span className="slider round"></span>
                    </label>
                    <p
                      className={`text-sm ${
                        !settings[tab].isOn
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      OFF
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">Available Email Credits</p>
                  <p className="text-xs">1 Credit = 1 Email</p>
                  <button className="text-sm text-fuviiblue underline mt-2">
                    Add More Credits
                  </button>
                </div>
                <div className="flex-1">
                  <p className="text-xl font-medium">
                    {settings[tab].credits} Credits
                  </p>
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">Maximum Emails per Day</p>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Maximum emails"
                    value={settings[tab].maxSendLimit}
                    onChange={(e) => {
                      const ex = { ...settings };
                      ex[tab].maxSendLimit = +e.target.value;
                      setSettings(ex);
                    }}
                    className="w-full border-solid border-[1px] border-[#999] rounded-md text-xl font-medium p-3"
                  />
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Send Follow-up / Re-engagement Email After Inactivity
                  </p>
                  <p className="text-xs">
                    Specify how many days after a customer&apos;s last visit an
                    automated follow-up email should be sent.
                  </p>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Specify Days"
                    value={settings[tab].inactivityInterval}
                    onChange={(e) => {
                      const ex = { ...settings };
                      ex[tab].inactivityInterval = +e.target.value;
                      setSettings(ex);
                    }}
                    className="w-full border-solid border-[1px] border-[#999] rounded-md text-xl font-medium p-3"
                  />
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Send Birthday / Anniversary Emails
                  </p>
                  <p className="text-xs">
                    Send special greetings automatically.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="flex flex-row items-center gap-2">
                    <p
                      className={`text-sm ${
                        settings[tab].enableGreetings
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      ON
                    </p>
                    <label className="switch">
                      <input
                        onChange={(e) => {
                          const ex = { ...settings };
                          ex[tab].enableGreetings = e.target.checked;
                          setSettings(ex);
                        }}
                        type="checkbox"
                        checked={settings[tab].enableGreetings}
                      />
                      <span className="slider round"></span>
                    </label>
                    <p
                      className={`text-sm ${
                        !settings[tab].enableGreetings
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      OFF
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Send Email Before Birthday / Anniversary (Days)
                  </p>
                  <p className="text-xs">
                    Specify how many days before the customer&apos;s birthday
                    the first email should be sent.
                  </p>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    value={settings[tab].greetingsInterval}
                    onChange={(e) => {
                      const ex = { ...settings };
                      ex[tab].greetingsInterval = +e.target.value;
                      setSettings(ex);
                    }}
                    placeholder="Specify Days"
                    className="w-full border-solid border-[1px] border-[#999] rounded-md text-xl font-medium p-3"
                  />
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">Post-Purchase Follow-up</p>
                  <p className="text-xs">
                    Send thank-you or feedback email after an order.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="flex flex-row items-center gap-2">
                    <p
                      className={`text-sm ${
                        settings[tab].enableFeedback
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      ON
                    </p>
                    <label className="switch">
                      <input
                        onChange={(e) => {
                          const ex = { ...settings };
                          ex[tab].enableFeedback = e.target.checked;
                          setSettings(ex);
                        }}
                        type="checkbox"
                        checked={settings[tab].enableFeedback}
                      />
                      <span className="slider round"></span>
                    </label>
                    <p
                      className={`text-sm ${
                        !settings[tab].enableFeedback
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      OFF
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Maximum Follow-up / Re-engagement Emails
                  </p>
                  <p className="text-xs">
                    Limit how many follow-up reminders to send before stopping
                  </p>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Specify Count"
                    value={settings[tab].maxFollowupLimit}
                    onChange={(e) => {
                      const ex = { ...settings };
                      ex[tab].maxFollowupLimit = +e.target.value;
                      setSettings(ex);
                    }}
                    className="w-full border-solid border-[1px] border-[#999] rounded-md text-xl font-medium p-3"
                  />
                </div>
              </div>
            </div>
          )}

          {tab == "sms" && (
            <div className="w-full max-w-[700px] border-solid border-[1px] border-[#ccc] rounded-md px-5 mt-5">
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Enable automated SMS marketing for your business
                  </p>
                </div>
                <div className="flex-1">
                  <div className="flex flex-row items-center gap-2">
                    <p
                      className={`text-sm ${
                        settings[tab].isOn
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      ON
                    </p>
                    <label className="switch">
                      <input
                        onChange={(e) => {
                          const ex = { ...settings };
                          ex[tab].isOn = e.target.checked;
                          setSettings(ex);
                        }}
                        type="checkbox"
                        checked={settings[tab].isOn}
                      />
                      <span className="slider round"></span>
                    </label>
                    <p
                      className={`text-sm ${
                        !settings[tab].isOn
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      OFF
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">Available SMS Credits</p>
                  <p className="text-xs">1 Credit = 1 SMS (160 characters)</p>
                  <button className="text-sm text-fuviiblue underline mt-2">
                    Add More Credits
                  </button>
                </div>
                <div className="flex-1">
                  <p className="text-xl font-medium">
                    {settings[tab].credits} Credits
                  </p>
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">Maximum SMS per Day</p>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Maximum SMS"
                    value={settings[tab].maxSendLimit}
                    onChange={(e) => {
                      const ex = { ...settings };
                      ex[tab].maxSendLimit = +e.target.value;
                      setSettings(ex);
                    }}
                    className="w-full border-solid border-[1px] border-[#999] rounded-md text-xl font-medium p-3"
                  />
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Send Follow-up / Re-engagement SMS After Inactivity
                  </p>
                  <p className="text-xs">
                    Specify how many days after a customer&apos;s last visit an
                    automated follow-up SMS should be sent.
                  </p>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    value={settings[tab].inactivityInterval}
                    onChange={(e) => {
                      const ex = { ...settings };
                      ex[tab].inactivityInterval = +e.target.value;
                      setSettings(ex);
                    }}
                    placeholder="Specify Days"
                    className="w-full border-solid border-[1px] border-[#999] rounded-md text-xl font-medium p-3"
                  />
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">Send Birthday / Anniversary SMS</p>
                  <p className="text-xs">
                    Send special greetings automatically.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="flex flex-row items-center gap-2">
                    <p
                      className={`text-sm ${
                        settings[tab].enableGreetings
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      ON
                    </p>
                    <label className="switch">
                      <input
                        onChange={(e) => {
                          const ex = { ...settings };
                          ex[tab].enableGreetings = e.target.checked;
                          setSettings(ex);
                        }}
                        type="checkbox"
                        checked={settings[tab].enableGreetings}
                      />
                      <span className="slider round"></span>
                    </label>
                    <p
                      className={`text-sm ${
                        !settings[tab].enableGreetings
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      OFF
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Send SMS Before Birthday / Anniversary (Days)
                  </p>
                  <p className="text-xs">
                    Specify how many days before the customer&apos;s birthday
                    the first SMS should be sent.
                  </p>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Specify Days"
                    value={settings[tab].greetingsInterval}
                    onChange={(e) => {
                      const ex = { ...settings };
                      ex[tab].greetingsInterval = +e.target.value;
                      setSettings(ex);
                    }}
                    className="w-full border-solid border-[1px] border-[#999] rounded-md text-xl font-medium p-3"
                  />
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">Post-Purchase Follow-up</p>
                  <p className="text-xs">
                    Send thank-you or feedback SMS after an order.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="flex flex-row items-center gap-2">
                    <p
                      className={`text-sm ${
                        settings[tab].enableFeedback
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      ON
                    </p>
                    <label className="switch">
                      <input
                        onChange={(e) => {
                          const ex = { ...settings };
                          ex[tab].enableFeedback = e.target.checked;
                          setSettings(ex);
                        }}
                        type="checkbox"
                        checked={settings[tab].enableFeedback}
                      />
                      <span className="slider round"></span>
                    </label>
                    <p
                      className={`text-sm ${
                        !settings[tab].enableFeedback
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      OFF
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Maximum Follow-up / Re-engagement SMS
                  </p>
                  <p className="text-xs">
                    Limit how many follow-up reminders to send before stopping
                  </p>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Specify Count"
                    value={settings[tab].maxFollowupLimit}
                    onChange={(e) => {
                      const ex = { ...settings };
                      ex[tab].maxFollowupLimit = +e.target.value;
                      setSettings(ex);
                    }}
                    className="w-full border-solid border-[1px] border-[#999] rounded-md text-xl font-medium p-3"
                  />
                </div>
              </div>
            </div>
          )}

          {tab == "whatsapp" && (
            <div className="w-full max-w-[700px] border-solid border-[1px] border-[#ccc] rounded-md px-5 mt-5">
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Enable automated Whatsapp marketing for your business
                  </p>
                </div>
                <div className="flex-1">
                  <div className="flex flex-row items-center gap-2">
                    <p
                      className={`text-sm ${
                        settings[tab].isOn
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      ON
                    </p>
                    <label className="switch">
                      <input
                        onChange={(e) => {
                          const ex = { ...settings };
                          ex[tab].isOn = e.target.checked;
                          setSettings(ex);
                        }}
                        type="checkbox"
                        checked={settings[tab].isOn}
                      />
                      <span className="slider round"></span>
                    </label>
                    <p
                      className={`text-sm ${
                        !settings[tab].isOn
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      OFF
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">Available Whatsapp Credits</p>
                  <p className="text-xs">1 Credit = 1 Whatsapp Message</p>
                  <button className="text-sm text-fuviiblue underline mt-2">
                    Add More Credits
                  </button>
                </div>
                <div className="flex-1">
                  <p className="text-xl font-medium">
                    {settings[tab].credits} Credits
                  </p>
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">Maximum Whatsapp Messages per Day</p>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Maximum Whatsapp Message"
                    value={settings[tab].maxSendLimit}
                    onChange={(e) => {
                      const ex = { ...settings };
                      ex[tab].maxSendLimit = +e.target.value;
                      setSettings(ex);
                    }}
                    className="w-full border-solid border-[1px] border-[#999] rounded-md text-xl font-medium p-3"
                  />
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Send Follow-up / Re-engagement Whatsapp Message After
                    Inactivity
                  </p>
                  <p className="text-xs">
                    Specify how many days after a customer&apos;s last visit an
                    automated follow-up Whatsapp Message should be sent.
                  </p>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Specify Days"
                    value={settings[tab].inactivityInterval}
                    onChange={(e) => {
                      const ex = { ...settings };
                      ex[tab].inactivityInterval = +e.target.value;
                      setSettings(ex);
                    }}
                    className="w-full border-solid border-[1px] border-[#999] rounded-md text-xl font-medium p-3"
                  />
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Send Birthday / Anniversary Whatsapp Message
                  </p>
                  <p className="text-xs">
                    Send special greetings automatically.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="flex flex-row items-center gap-2">
                    <p
                      className={`text-sm ${
                        settings[tab].enableGreetings
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      ON
                    </p>
                    <label className="switch">
                      <input
                        onChange={(e) => {
                          const ex = { ...settings };
                          ex[tab].enableGreetings = e.target.checked;
                          setSettings(ex);
                        }}
                        type="checkbox"
                        checked={settings[tab].enableGreetings}
                      />
                      <span className="slider round"></span>
                    </label>
                    <p
                      className={`text-sm ${
                        !settings[tab].enableGreetings
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      OFF
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Send Whatsapp Message Before Birthday / Anniversary (Days)
                  </p>
                  <p className="text-xs">
                    Specify how many days before the customer&apos;s birthday
                    the first Whatsapp Message should be sent.
                  </p>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Specify Days"
                    value={settings[tab].greetingsInterval}
                    onChange={(e) => {
                      const ex = { ...settings };
                      ex[tab].greetingsInterval = +e.target.value;
                      setSettings(ex);
                    }}
                    className="w-full border-solid border-[1px] border-[#999] rounded-md text-xl font-medium p-3"
                  />
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">Post-Purchase Follow-up</p>
                  <p className="text-xs">
                    Send thank-you or feedback Whatsapp Message after an order.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="flex flex-row items-center gap-2">
                    <p
                      className={`text-sm ${
                        settings[tab].enableFeedback
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      ON
                    </p>
                    <label className="switch">
                      <input
                        onChange={(e) => {
                          const ex = { ...settings };
                          ex[tab].enableFeedback = e.target.checked;
                          setSettings(ex);
                        }}
                        type="checkbox"
                        checked={settings[tab].enableFeedback}
                      />
                      <span className="slider round"></span>
                    </label>
                    <p
                      className={`text-sm ${
                        !settings[tab].enableFeedback
                          ? "font-bold text-black"
                          : "text-black/50"
                      }`}
                    >
                      OFF
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-row items-center py-3 gap-8 border-solid border-b-[1px] border-b-[#ddd]">
                <div className="flex-[2]">
                  <p className="text-base">
                    Maximum Follow-up / Re-engagement Whatsapp Message
                  </p>
                  <p className="text-xs">
                    Limit how many follow-up reminders to send before stopping
                  </p>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Specify Count"
                    value={settings[tab].maxFollowupLimit}
                    onChange={(e) => {
                      const ex = { ...settings };
                      ex[tab].maxFollowupLimit = +e.target.value;
                      setSettings(ex);
                    }}
                    className="w-full border-solid border-[1px] border-[#999] rounded-md text-xl font-medium p-3"
                  />
                </div>
              </div>
            </div>
          )}

          <button
            onClick={() => setShowSignup(true)}
            className="bg-fuviiblue text-base font-medium text-white px-10 py-3 rounded-md mt-3"
          >
            Save Changes
          </button>
        </div>
      </div>

      {showSignup && <Auth onClose={() => setShowSignup(false)} />}
    </div>
  );
}
