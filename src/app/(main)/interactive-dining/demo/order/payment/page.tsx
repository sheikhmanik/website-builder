import { Suspense } from "react";
import CartPaymentPage from "./payment_page";

export default function OrderingPage() {
  return (
    <Suspense>
      <CartPaymentPage />
    </Suspense>
  );
}
