"use client";

import { useTheme } from "../store/ThemeContext";
import Hero from "./Hero";
import Reviews from "./Reviews";
import Testimonials from "./Testimonials";

export default function TestimonialComponent() {

    const { theme } = useTheme();

    return (
        <div
            style={{ backgroundColor: theme["--background"], color: theme["--text"] }}
        >
            <Hero/>
            <div className="container mx-auto max-w-[1280px]">
                <Testimonials/>
                <Reviews/>
            </div>
        </div>
    )
}