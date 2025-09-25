import { Suspense } from 'react';
import CartPage from './cart_page';

export default function OrderingPage() {
  return (
    <Suspense>
      <CartPage />
    </Suspense>
  );
}
