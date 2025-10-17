"use client";

import { useEffect, useRef, useState } from "react";
import { useWebsiteData } from "../store/WebsiteDataContext";
import axios from "axios";

export default function Chatbot() {
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<
    {
      from: "user" | "bot";
      message: string;
      time: Date;
      buttons?: {
        label: string;
        url: string;
      }[];
    }[]
  >([]);
  const [proceeding, setProceeding] = useState(false);
  const { data, loading } = useWebsiteData();
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const doSendChat = async () => {
    if (message.trim() === "") return;
    setHistory((h) => [...h, { from: "user", message, time: new Date() }]);
    setMessage("");
    setProceeding(true);
    const { data } = await axios.post("http://127.0.0.1:9900/chat", {
      restaurant: {
        id: "rest001",
        name: "Fuvii Bistro",
        tagline: "Taste the joy of every bite 🍽",
        address: "5th Block, Koramangala, Bengaluru",
        opening_hours: "Mon–Sun: 11 AM – 11 PM",
        phone: "+91 99999 88888",
        email_public: "info@fuviibistro.com",
        delivery: true,
        menu_url: "https://fuvii.com/r/rest001/menu",
        reservation_url: "https://fuvii.com/r/rest001/reserve",

        menu: [
          "🔥 Spicy Paneer Butter Masala - ₹250",
          "🍗 Hot Chicken Biryani - ₹300",
          "🥗 Veg Burger - ₹180",
          "🍫 Chocolate Cake - ₹150",
          "🥭 Mango Shake - ₹120",
          "🍝 Alfredo Pasta - ₹280",
          "🍕 Cheese Burst Pizza - ₹320",
        ],

        chef_specials: [
          "Chef’s Signature Truffle Risotto",
          "BBQ Chicken Platter",
          "Vegan Buddha Bowl",
        ],

        popular_combos: [
          "Paneer Butter Masala + Butter Naan + Mango Shake - ₹450",
          "Chicken Biryani + Coke + Gulab Jamun - ₹420",
          "Veg Burger + Fries + Chocolate Shake - ₹350",
        ],

        offers: [
          "20% off weekends 🍴",
          "Free dessert on ₹1000+ orders 🍰",
          "Buy 1 Get 1 on milkshakes every Tuesday 🥤",
          "Complimentary mocktail for couples on Friday nights 🍸",
        ],

        events: [
          "🎶 Live Music Friday - Local bands perform 8–11 PM",
          "👨‍🍳 Chef's Special Week - Exclusive tasting menu Mon–Thu",
          "🎂 Birthday Bash Offer - 25% off for groups above 6",
        ],

        faq: [
          {
            question: "Do you offer delivery?",
            answer: "Yes, we deliver via Swiggy and Zomato!",
          },
          {
            question: "Is parking available?",
            answer: "Yes, valet parking is available for all guests.",
          },
          {
            question: "Do you host private parties?",
            answer:
              "Yes! We take reservations for birthdays, office dinners, and private events.",
          },
          {
            question: "Do you have vegan options?",
            answer:
              "Of course! Try our Vegan Buddha Bowl or Grilled Tofu Wrap.",
          },
        ],

        social_links: {
          instagram: "https://instagram.com/fuviibistro",
          facebook: "https://facebook.com/fuviibistro",
          google_maps: "https://goo.gl/maps/xyz123",
        },

        rating: 4.6,
        total_reviews: 378,
      },

      customer: {
        customerId: "cust001",
        name: "Azad",
        totalVisits: 12,
        lifetimeValue: 5600,
        favoriteItems: ["Paneer Butter Masala", "Chocolate Cake"],
        loyalty_points: 240,
        tier: "Gold",
        last_offer_used: "Free dessert on Gold Tier",
        last_visit: "2025-09-22T20:15:00",
        preferences: ["spicy food", "north indian"],
        feedback_notes: "Always enjoys spicy dishes and desserts.",
      },
      message,
    });

    if (data?.response) {
      setHistory((h) => [
        ...h,
        {
          from: "bot",
          message: data.response,
          buttons: data.buttons,
          time: new Date(),
        },
      ]);
    }
    setProceeding(false);
  };

  if (loading) return null;
  return (
    <div className="fixed w-[75%] max-w-[400px] right-2 sm:right-5 bottom-2 sm:bottom-5 z-50">
      <div className="rounded-lg overflow-hidden border-solid border-[1px] border-black/30">
        <div className="bg-[var(--navbar-bg)] px-3 py-2.5 flex flex-row items-center">
          <div className="flex-1">
            <h3 className="text-base font-semibold text-[var(--navbar-text)]">
              Ask / Do anything
            </h3>
            <p className="text-xs text-[var(--navbar-text)]">
              Order food, Book table, etc.
            </p>
          </div>
          <img src="/images/chatbot-icon.png" className="w-10 h-10" />
        </div>
        {history.length > 0 && (
          <div className="max-h-[400px] overflow-auto bg-white p-3 flex flex-col gap-3">
            {history.map((h, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] ${
                  h.from === "bot"
                    ? "self-end bg-[var(--navbar-bg)]/20 p-2"
                    : "bg-black/10 p-2"
                }`}
              >
                <p className="text-xs text-gray-500 flex flex-row">
                  <span className="flex-1">
                    {h.from === "user" ? "You" : "Fuvii Bistro"}
                  </span>
                  <span>
                    {h.time.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </p>
                <p className="text-sm">{h.message}</p>
              </div>
            ))}
            {/* This invisible div acts as an anchor to scroll into view */}
            <div ref={messagesEndRef} />
          </div>
        )}
        {proceeding && (
          <div className="w-full bg-white px-3">
            <div className="flex flex-row items-center gap-1">
              <p className="text-xs text-black">Loading...</p>
              <img src="/images/chat-loading.gif" className="w-5 h-auto" />
            </div>
          </div>
        )}
        <div className="flex flex-row bg-white p-3 border-solid border-t-[1px] border-t-black/30">
          <input
            type="text"
            placeholder="Type here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyUp={(e) => {
              if (e.key.toLowerCase() == "enter") {
                doSendChat();
              }
            }}
            className="bg-white flex-1 outline-0 border-0 text-base"
          />
          <button onClick={() => doSendChat()}>
            <img src="/images/chat-send-btn.png" className="w-8 h-8" />
          </button>
        </div>
      </div>
    </div>
  );
}
