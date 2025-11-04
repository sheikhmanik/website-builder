"use client";

import Hero from "./Hero";
import PhotoGallery from "./PhotoGallery";
import { useTheme } from "../store/ThemeContext";

export default function Gallery() {

    const { theme } = useTheme();

    return (
        <div
            style={{ backgroundColor: theme["--background"], color: theme["--text"] }}
        >
            <Hero />
            <PhotoGallery />
        </div>
    )
}