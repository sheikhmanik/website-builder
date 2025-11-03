import { Suspense } from "react";
import OrderPage from "./order_page";

export default function OrderingPage() {
  return (
    <Suspense>
      <OrderPage />
    </Suspense>
  );
}
