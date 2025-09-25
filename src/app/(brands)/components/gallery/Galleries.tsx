"use client";

import Hero from "./Hero";
import PhotoGallery from "./PhotoGallery";

export default function Gallery() {
    return (
        <div className="bg-[var(--background)] text-[var(--text)]">
            <Hero/>
            <PhotoGallery />
        </div>
    )
}
