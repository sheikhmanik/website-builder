"use client";

import { usePathname } from "next/navigation";

export default function Navbar() {
    
    const pathname = usePathname();

    const links = [
        { href: "/referral", label: "Referral" },
        { href: "/review-feedback", label: "Review & Feedback" },
        { href: "/marketing", label: "Marketing" },
        { href: "/pricing", label: "Pricing" },
        { href: "/online-ordering", label: "Online Ordering" },
        { href: "/dine-in", label: "Dine In" },
        { href: "/table-reservation", label: "Table Reservation" },
        { href: "/loyalty-program", label: "Loyalty Program" },
        { href: "/bill-upsell", label: "Bill Upsell" },
        { href: "/website-builder", label: "Website Builder" },
        { href: "/ai-agent", label: "Ai Agent" },
    ];

    return (
        <div className="bg-blue-600 text-white">
            <div className="container mx-auto p-5 flex flex-wrap items-center gap-5">
                {links.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        className={`text-lg hover:text-green-600 transition ${
                            pathname === link.href ? "underline" : ""
                        }`}
                    >
                        {link.label}
                    </a>
                ))}
            </div>
        </div>
    )
}
