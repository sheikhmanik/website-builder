import MetaTags from "@/components/meta_tags";
import TableReservation from "@/components/table-reservation/TableReservation";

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
