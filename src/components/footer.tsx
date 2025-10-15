import Link from "next/link";
import Logo from "@/assets/images/logo_white.svg";

export default function WebsiteFooter() {
  return (
    <div className="w-full bg-fuviiblue">
      <div className="w-[95%] sm:w-full max-w-4xl mx-auto rounded-xl p-10 mt-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          <div className="flex items-center">
            <Link href={"/"}>
              <img
                src="/images/logo_white.svg"
                alt="Fuvii"
                className="h-[60px] w-auto"
              />
            </Link>
          </div>
          <div>
            <h4 className="text-base font-bold text-white">Products</h4>
            <div className="flex flex-col gap-2 mt-4">
              <Link
                href={"/website-builder"}
                className="text-sm text-white font-normal"
              >
                Restaurant Website Builder
              </Link>
              <Link
                href={"/online-ordering"}
                className="text-sm text-white font-normal"
              >
                Online Ordering
              </Link>
              <Link
                href={"/interactive-dining"}
                className="text-sm text-white font-normal"
              >
                Interactive Dine-In
              </Link>
              <Link
                href={"/free-keyword-analysis-tool"}
                className="text-sm text-white font-normal"
              >
                Free Keyword Analysis Tool
              </Link>
              <Link
                href={"/loyalty-program"}
                className="text-sm text-white font-normal"
              >
                Loyalty Program
              </Link>
              <Link
                href={"/referral"}
                className="text-sm text-white font-normal"
              >
                Referral Rewards
              </Link>
              <Link
                href={"/sms-whatsapp-marketing"}
                className="text-sm text-white font-normal"
              >
                SMS & Whatsapp Marketing
              </Link>
              <Link
                href={"/table-reservation"}
                className="text-sm text-white font-normal"
              >
                Table Reservation
              </Link>
              <Link
                href={"/ai-smart-upsell-and-bill-boost"}
                className="text-sm text-white font-normal"
              >
                AI Smart Upsell
              </Link>
              {/* <Link href={"#"} className="text-sm text-white font-normal">
                Bill Boost Module
              </Link> */}
              <Link
                href={"/reviews-feedback-management"}
                className="text-sm text-white font-normal"
              >
                Feedback Management
              </Link>
              {/* <Link href={"#"} className="text-sm text-white font-normal">
                Customer Reviews
              </Link> */}
            </div>
          </div>
          <div>
            <h4 className="text-base font-bold text-white">Company</h4>
            <div className="flex flex-col gap-2 mt-4">
              <Link
                href={"/aboutus"}
                className="text-sm text-white font-normal"
              >
                About Us
              </Link>
              <Link
                href={"/our-mission"}
                className="text-sm text-white font-normal"
              >
                Our Misson
              </Link>
              <Link href={"/terms"} className="text-sm text-white font-normal">
                Terms & Conditions
              </Link>
              <Link
                href={"/privacypolicy"}
                className="text-sm text-white font-normal"
              >
                Privacy Policy
              </Link>
              <Link
                href={"/contactus"}
                className="text-sm text-white font-normal"
              >
                Contact Us
              </Link>
              <Link href={"#"} className="text-xs text-white font-normal mt-5">
                Fuvii {new Date().getFullYear()}. All rights reserved
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
