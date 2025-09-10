export default function Navbar() {
    return (
        <div className="w-full py-5 px-10 flex items-center justify-between bg-white shadow-md fixed top-0 left-0 z-50">
            <div className="text-2xl font-bold">Fuvii</div>
            <div className="flex items-center gap-7">
                <a href="/referral" className="text-lg hover:text-green-600 transition">Referral</a>
                <a href="/review-feedback" className="text-lg hover:text-green-600 transition">Review & Feedback</a>
                <a href="/marketing" className="text-lg hover:text-green-600 transition">Marketing</a>
                <a href="/pricing" className="text-lg hover:text-green-600 transition">Pricing</a>
                <button className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition">Get Started</button>
            </div>
        </div>
    )
}