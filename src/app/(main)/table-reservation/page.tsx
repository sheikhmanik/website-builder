import MetaTags from "@/components/meta_tags";
import TableReservation from "@/components/table-reservation/TableReservation";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Table Reservations | Fuvii for Restaurants",
  description:
    "Simplify table reservations for your restaurant with Fuvii. Guests can book directly from your website or app, reduce no-shows, and manage seating efficiently.",
  keywords: [
    "table reservations",
    "restaurant booking",
    "dine-in",
    "reservation system",
    "restaurant app",
    "Fuvii",
    "guest management",
    "restaurant software",
    "restaurant marketing",
    "loyalty program",
  ],
  openGraph: {
    title: "Table Reservations | Fuvii for Restaurants",
    description:
      "Make booking a table seamless for your restaurant with Fuvii. Enjoy instant bookings, automatic reminders, and smarter floor management.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Table Reservations | Fuvii for Restaurants",
    description:
      "Streamline dine-in bookings with Fuvii Table Reservations. Easy booking, real-time updates, and better guest management for your restaurant.",
  },
};

export default function TableReservationPage() {
  return (
    <>
      <MetaTags
        title="Fuvii Restaurant Reservations – 24/7 Online Table Booking"
        descrition="Accept table bookings anytime with Fuvii. No commissions, instant staff alerts & guest management. Easy reservations, smarter seating"
        keywords="restaurant reservation system, online table booking, no commission reservations"
      />

      <TableReservation />
    </>
  );
}
