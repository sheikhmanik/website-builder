import Hero from "./Hero";
import Reviews from "./Reviews";
import Testimonials from "./Testimonials";

export default function TestimonialComponent() {
    return (
        <div className="bg-[var(--background)] text-[var(--text)]">
            <Hero/>
            <div className="container mx-auto max-w-[1280px]">
                <Testimonials/>
                <Reviews/>
            </div>
        </div>
    )
}