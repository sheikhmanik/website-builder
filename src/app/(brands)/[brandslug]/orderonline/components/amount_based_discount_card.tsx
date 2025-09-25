import { updateCart } from '@/api';
import { useFirebase } from '@/context/firebase_context';
import { useUser } from '@/context/user_context';
import useStateProvider from '@/store/state_provider';
import { RestaurantItem } from '@/types';
import { off } from 'process';
import { FC, useMemo, useState } from 'react';

type Props = {
  offer: RestaurantItem['offers'][0];
};

const AmountBasedDiscountCard: FC<Props> = ({ offer }) => {
  const appliedOffer = useStateProvider((state) => state.amountBasedDiscount);
  const finalSubtotal = useStateProvider(
    (state) =>
      state.subTotal +
      (state.kotQueue?.reduce((acc, kot) => {
        if (kot.status == 'approved' || kot.status == 'pendingcheckout') {
          acc += kot.subTotal;
        }
        return acc;
      }, 0) || 0)
  );
  const setAmountBasedDiscount = useStateProvider((state) => state.setAmountBasedDiscount);
  const resetAmountBasedDiscount = useStateProvider((state) => state.resetAmountBasedDiscount);
  const kotQueue = useStateProvider((state) => state.kotQueue);
  const isHostUser = useStateProvider((state) => state.isHostUser);
  const groupId = useStateProvider((state) => state.groupId);
  const { userId } = useUser();
  const { sendCartUpdateNotification } = useFirebase();

  const isApplicable = useMemo(() => {
    let pendingKot = false;
    kotQueue?.forEach((kot) => {
      if (kot.status == 'pendingcheckout') {
        pendingKot = true;
      }
    });
    const minOrderValue = offer.offer.amountBasedDiscount?.[0]?.minOrderValue ?? 0;
    return minOrderValue > 0 && minOrderValue <= finalSubtotal && !pendingKot;
  }, [offer, finalSubtotal, kotQueue]);

  const isApplied = useMemo(() => {
    if (appliedOffer.offerId == offer.offer.id) {
      return true;
    }
    return false;
  }, [appliedOffer, offer]);

  const { offerTitle, offerDescription } = useMemo(() => {
    let offerTitle = '';
    let offerDescription = '';

    if (offer.offer.amountBasedDiscount && offer.offer.amountBasedDiscount.length > 0) {
      const offerItem = offer.offer.amountBasedDiscount[0];

      if (offerItem['discountType'] == 'percentage') {
        offerTitle = `${offerItem['discountValue']}%`;
      } else {
        offerTitle = `₹${offerItem['discountValue']}`;
      }
      offerTitle = `${offerTitle} Flat Discount`;
      // If there is a maximum limit
      if (offerItem['capping'] > 0) {
        offerDescription = `Discount upto ₹${offerItem['capping']}. `;
      }
      offerDescription = `Minimum order value ₹${offerItem['minOrderValue']}`;
    }

    return { offerTitle, offerDescription };
  }, [offer]);

  const doApplyOffer = async () => {
    if (isApplicable) {
      if (!isHostUser) {
        alert('Only the host can apply discounts');
        return;
      }
      setAmountBasedDiscount({
        offerId: offer.offer.id,
        offerType: offer.offer.offerType,
        orderValue: offer.offer.amountBasedDiscount?.[0]?.minOrderValue ?? 0,
        discountValue: offer.offer.amountBasedDiscount?.[0]?.discountValue ?? 0,
        discountType: offer.offer.amountBasedDiscount?.[0]?.discountType ?? 'percentage',
      });

      await updateCart({
        groupId,
        userId: userId ?? '',
        groupOrder: false,
        offers: {
          amountBasedDiscount: {
            offerId: offer.offer.id,
            offerType: offer.offer.offerType,
            orderValue: offer.offer.amountBasedDiscount?.[0]?.minOrderValue ?? 0,
            discountValue: offer.offer.amountBasedDiscount?.[0]?.discountValue ?? 0,
            discountType: offer.offer.amountBasedDiscount?.[0]?.discountType ?? 'percentage',
          },
        },
      });

      // Send cart notication
      sendCartUpdateNotification();
      alert('Discount successfully applied on your order');
    }
  };

  const onRemoveDiscount = async () => {
    resetAmountBasedDiscount();
    await updateCart({
      groupId,
      userId: userId ?? '',
      groupOrder: false,
      offers: {
        amountBasedDiscount: {
          offerId: '',
          offerType: '',
          orderValue: 0,
          discountValue: 0,
          discountType: 'percentage',
        },
      },
    });
    // Send cart notication
    sendCartUpdateNotification();
  };

  if (!offerTitle) {
    return null;
  }

  return (
    <div className="flex flex-col gap-2 bg-white border-solid border-[1px] border-[#aaa] rounded-md p-4">
      <div className="flex flex-row items-center border-solid border-b-[1px] border-b-fuviiblue pb-2">
        <h2 className="text-lg font-semibold text-fuviiblue flex-1">{offerTitle}</h2>
        {isApplied ? (
          <button
            onClick={() => onRemoveDiscount()}
            className="bg-black text-white px-5 py-2 rounded-md text-sm font-semibold"
          >
            Remove
          </button>
        ) : (
          <button
            onClick={() => doApplyOffer()}
            className={`${isApplicable ? 'bg-fuviiblue text-white' : 'bg-black/20 text-black/50'} px-5 py-2 rounded-md text-sm font-semibold`}
          >
            Apply
          </button>
        )}
      </div>
      <p className="text-sm mt-1">
        Unlock this discount / offer with a minimum order of{' '}
        <strong>₹{offer.offer.amountBasedDiscount?.[0]?.minOrderValue}</strong>
      </p>
      {(offer.offer.amountBasedDiscount?.[0]?.capping ?? 0) > 0 && (
        <p className="text-sm">
          Max discount upto <strong>₹{offer.offer.amountBasedDiscount?.[0]?.capping}</strong>
        </p>
      )}
      {(offer.offer.amountBasedDiscount?.[0]?.minOrderValue ?? 0) > 0 &&
        (offer.offer.amountBasedDiscount?.[0]?.minOrderValue ?? 0) - finalSubtotal > 0 && (
          <p className="text-sm text-black/50">
            Order for ₹
            <strong>
              {((offer.offer.amountBasedDiscount?.[0]?.minOrderValue ?? 0) - finalSubtotal).toFixed(
                2
              )}
            </strong>{' '}
            or more to unlock this discount / offer
          </p>
        )}
    </div>
  );
};

export default AmountBasedDiscountCard;
