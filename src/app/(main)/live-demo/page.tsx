import Link from "next/link";

export default function Products() {
  return (
    <>
      <div className="container mx-auto px-4 py-10 flex flex-col items-center justify-center gap-10">
        <div className="flex flex-col items-center justify-center text-center gap-4 px-4 py-5">
          <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold">
            Experience Our Products in Action
          </p>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl">
            {/* Start free, scale when you’re ready - with zero surprises. */}
            Take a live tour of our products — designed to help your business
            grow smarter and faster.
          </p>
        </div>

        <div className="w-[95%] sm:max-w-[70%] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="border-solid border-[1px] border-[#ccc] rounded-2xl p-5">
            <h2 className="text-xl font-medium">
              Fuvii Restaurant Website Builder
            </h2>
            <p className="text-base mt-1">
              Build Your Restaurant Website in Minutes. No Coding. No Hassle.
            </p>
            <Link
              href="/website-builder/demo"
              className="block text-center font-semibold py-2 px-4 text-base sm:text-md md:text-lg rounded-lg border-solid border-[1px] border-fuviiblue text-fuviiblue mt-3.5 hover:bg-fuviiblue hover:text-white"
            >
              View Live Demo
            </Link>
          </div>
          <div className="border-solid border-[1px] border-[#ccc] rounded-2xl p-5">
            <h2 className="text-xl font-medium">Online Ordering</h2>
            <p className="text-base mt-1">
              Make online ordering as smooth as the big brands but without the
              high costs.
            </p>
            <Link
              href="/online-ordering/demo"
              className="block text-center font-semibold py-2 px-4 text-base sm:text-md md:text-lg rounded-lg border-solid border-[1px] border-fuviiblue text-fuviiblue mt-3.5 hover:bg-fuviiblue hover:text-white"
            >
              View Live Demo
            </Link>
          </div>
          <div className="border-solid border-[1px] border-[#ccc] rounded-2xl p-5">
            <h2 className="text-xl font-medium">Table Reservations</h2>
            <p className="text-base mt-1">
              Make booking a table as smooth as the big apps but without the
              fees or middlemen.
            </p>
            <Link
              href="/table-reservation/demo"
              className="block text-center font-semibold py-2 px-4 text-base sm:text-md md:text-lg rounded-lg border-solid border-[1px] border-fuviiblue text-fuviiblue mt-3.5 hover:bg-fuviiblue hover:text-white"
            >
              View Live Demo
            </Link>
          </div>
          <div className="border-solid border-[1px] border-[#ccc] rounded-2xl p-5">
            <h2 className="text-xl font-medium">Interactive Dining</h2>
            <p className="text-base mt-1">
              No waiting for menus or bills. Guests scan QR code & order
              instantly.
            </p>
            <Link
              href="/interactive-dining/demo"
              className="block text-center font-semibold py-2 px-4 text-base sm:text-md md:text-lg rounded-lg border-solid border-[1px] border-fuviiblue text-fuviiblue mt-3.5 hover:bg-fuviiblue hover:text-white"
            >
              View Live Demo
            </Link>
          </div>
          <div className="border-solid border-[1px] border-[#ccc] rounded-2xl p-5">
            <h2 className="text-xl font-medium">SMS & Whatsapp Marketing</h2>
            <p className="text-base mt-1">
              Stay connected with your diners on the channels they check most.
            </p>
            <Link
              href="/sms-whatsapp-marketing/demo"
              className="block text-center font-semibold py-2 px-4 text-base sm:text-md md:text-lg rounded-lg border-solid border-[1px] border-fuviiblue text-fuviiblue mt-3.5 hover:bg-fuviiblue hover:text-white"
            >
              View Live Demo
            </Link>
          </div>
          <div className="border-solid border-[1px] border-[#ccc] rounded-2xl p-5">
            <h2 className="text-xl font-medium">Feedback Management</h2>
            <p className="text-base mt-1">
              With Fuvii, you can collect reviews, request feedback, respond
              instantly, and showcase your best ratings
            </p>
            <Link
              href="/reviews-feedback-management/demo"
              className="block text-center font-semibold py-2 px-4 text-base sm:text-md md:text-lg rounded-lg border-solid border-[1px] border-fuviiblue text-fuviiblue mt-3.5 hover:bg-fuviiblue hover:text-white"
            >
              View Live Demo
            </Link>
          </div>
          <div className="border-solid border-[1px] border-[#ccc] rounded-2xl p-5">
            <h2 className="text-xl font-medium">Loyalty Program</h2>
            <p className="text-base mt-1">
              Keep your diners coming back with a loyalty system built just for
              restaurants.
            </p>
            <Link
              href="/loyalty-program/demo"
              className="block text-center font-semibold py-2 px-4 text-base sm:text-md md:text-lg rounded-lg border-solid border-[1px] border-fuviiblue text-fuviiblue mt-3.5 hover:bg-fuviiblue hover:text-white"
            >
              View Live Demo
            </Link>
          </div>
          <div className="border-solid border-[1px] border-[#ccc] rounded-2xl p-5">
            <h2 className="text-xl font-medium">Referral Rewards</h2>
            <p className="text-base mt-1">
              With Fuvii Referral Rewards, guests earn perks for spreading the
              word.
            </p>
            <Link
              href="/referral-rewards/demo"
              className="block text-center font-semibold py-2 px-4 text-base sm:text-md md:text-lg rounded-lg border-solid border-[1px] border-fuviiblue text-fuviiblue mt-3.5 hover:bg-fuviiblue hover:text-white"
            >
              View Live Demo
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
