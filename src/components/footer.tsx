import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MessageCircle,
} from "lucide-react";

export default function WebsiteFooter() {
  return (
    <footer className="bg-white pt-10 mt-15 border-t border-[#E1E1E1]">
      <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-15">
        <div className="w-full col-span-1 border border-[#E1E1E1] rounded-2xl p-5 pt-10">
          <img
            src="/images/fuvii.png"
            alt="fuvii logo"
            className="h-[60px] w-auto mb-5"
          />
          <h3 className="font-semibold text-lg mb-1">Stay Updated</h3>
          <p className="font-medium text-[15px] mb-4">
            Get tips, updates, and special offers for your restaurant.
          </p>
          <form className="mb-4">
            <input
              type="email"
              placeholder="Enter your email*"
              className="w-full border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8469ff] text-[16px] mb-3"
            />
            <button
              type="submit"
              className="w-full bg-[#8469ff] text-white font-medium rounded-md py-3 hover:bg-[#6a55cf] transition"
            >
              Subscribe Now
            </button>
          </form>
          <p className="text-sm text-gray-600 mb-5">
            We respect your privacy. No spam, unsubscribe anytime.
          </p>
          <div className="flex gap-7 items-center text-2xl text-gray-700 w-full justify-around pt-1">
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="hover:text-green-500 transition-colors duration-200" />
            </a>
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="hover:text-pink-500 transition-colors duration-200" />
            </a>
            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook className="hover:text-blue-600 transition-colors duration-200" />
            </a>
            <a
              href="https://youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Youtube className="hover:text-red-600 transition-colors duration-200" />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="hover:text-blue-700 transition-colors duration-200" />
            </a>
          </div>
        </div>

        {/* Columns: Product, AI Agents, Company */}
        <div className="col-span-1">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {/* Product Section */}
            <div>
              <h4 className="font-bold text-xl text-[#8469ff] mb-4">Product</h4>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <Link
                    href="/website-builder"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Restaurant Website Builder
                  </Link>
                </li>
                <li>
                  <Link
                    href="/online-ordering"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Online Ordering
                  </Link>
                </li>
                <li>
                  <Link
                    href="/interactive-dining"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Interactive Dine-In
                  </Link>
                </li>
                <li>
                  <Link
                    href="/loyalty-program"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Loyalty Program
                  </Link>
                </li>
                <li>
                  <Link
                    href="/referral-rewards"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Referral Rewards
                  </Link>
                </li>
                <li>
                  <Link
                    href="/table-reservation"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Table Reservation
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sms-whatsapp-marketing"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    SMS & Whatsapp Marketing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai-smart-upsell-and-bill-boost"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    AI Smart Upsell & Bill Boost
                  </Link>
                </li>
                {/* <li>
                  <Link
                    href="/ai-smart-upsell"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Bill Boost Module
                  </Link>
                </li> */}
                <li>
                  <Link
                    href="/reviews-feedback-management"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Feedback Management
                  </Link>
                </li>
                <li>
                  <Link
                    href="/reviews-feedback-management"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Customer Reviews
                  </Link>
                </li>
              </ul>
            </div>

            {/* AI Agents Section */}
            <div>
              <h4 className="font-bold text-xl text-[#8469ff] mb-4">
                AI Agents
              </h4>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <Link
                    href="/ai-agents/visibility-agent"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Visibility Agent
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai-agents/retention-agent"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Retention Agent
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai-agents/review-boost-agent"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Review Boost Agent
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai-agents/website-builder-agent"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    AI Website Builder + AI Chatbot Agent
                  </Link>
                </li>
                {/* <li>
                  <Link
                    href="/"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    AI Chatbot Agent
                  </Link>
                </li> */}
                <li>
                  <Link
                    href="/ai-agents/gbp-agent"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Google Business Profile Agent
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai-agents/social-reach-agent"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Social Reach Agent
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai-agents/upsell-agent"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Upsell Agent
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company Section */}
            <div>
              <h4 className="font-bold text-xl text-[#8469ff] mb-4">Company</h4>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <Link
                    href="/aboutus"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/our-mission"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Our Mission
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacypolicy"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contactus"
                    className="hover:text-orange-500 transition-colors duration-200"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-[#E1E1E1] py-7 mt-10 text-[#24242D]">
        <p className="text-center text-black text-sm sm:text-[17px] font-medium tracking-wide">
          Fuvii {new Date().getFullYear()}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
