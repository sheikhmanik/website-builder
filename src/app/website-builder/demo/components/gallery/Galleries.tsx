"use client";
import { useState } from "react";
import Hero from "./Hero";
import PhotoGallery from "./PhotoGallery";
import { StaticImageData } from "next/image";
import axios from "axios";
import { useTheme } from "../theme/ThemeContext";

export default function Gallery() {

    const { theme } = useTheme();

    const [heroValue, setHeroValue] = useState({});
    const [galleryValue, setGalleryValue] = useState({});

    async function sendHeroData(data: {header: string, subHeader: string, image: string}) {
        setHeroValue(data);
        const payload = {
            content: {
                sectionName: "gallery",
                heroValue: data,
                galleryValue
            }
        }
        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/update",
                payload,
                {
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            )
        } catch (error: any) {
            if (error.response) {
                console.error(
                    "Error sending data:",
                    `Status: ${error.response.status}, Response:`,
                    error.response.data
                );
            } else {
                console.error("Error sending data:", error.message);
            }
        }
    }
    
    async function sendGalleryData(data: {layout: number, header: string, subHeader: string, photos: (string | StaticImageData)[]}) {
        setGalleryValue(data);
        const payload = {
            content: {
                sectionName: "gallery",
                heroValue,
                galleryValue: data
            }
        }
        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/update",
                payload,
                {
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            )
        } catch (error: any) {
            if (error.response) {
                console.error(
                    "Error sending data:",
                    `Status: ${error.response.status}, Response:`,
                    error.response.data
                );
            } else {
                console.error("Error sending data:", error.message);
            }
        }
    }

    return (
        <div
            style={{ backgroundColor: theme["--background"], color: theme["--text"] }}
        >
            <Hero onSend={sendHeroData} />
            <PhotoGallery onSend={sendGalleryData} />
        </div>
    )
}