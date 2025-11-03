import { updateItem } from "../../../order-online/api";
import { useFirebase } from "../../../order-online/context/firebase_context";
import { useLocation } from "../../../order-online/context/location_context";
import { useUser } from "../../../order-online/context/user_context";
import useStateProvider from "../../../order-online/store/state_provider";
import { CartItem } from "../../../order-online/types";
import { FC, useState } from "react";
import { IoClose } from "react-icons/io5";

type Props = {
  item: CartItem;
  groupUserId?: string;
  onClose: () => void;
};

const ItemNotes: FC<Props> = ({ onClose, item, groupUserId }) => {
  const [itemNotes, setItemNotes] = useState<string>(item.notes ?? "");
  const { userId, userName } = useUser();
  const { latitude, longitude } = useLocation();
  const groupId = useStateProvider((state) => state.groupId);
  const amountBasedDiscount = useStateProvider(
    (state) => state.amountBasedDiscount
  );
  const amountBasedComplimentary = useStateProvider(
    (state) => state.amountBasedComplimentary
  );
  const itemBasedComplimentary = useStateProvider(
    (state) => state.complimentDiscount
  );
  const itemBasedDiscount = useStateProvider(
    (state) => state.itemBasedDiscount
  );
  const isHostUser = useStateProvider((state) => state.isHostUser);
  const isGroupOrder = useStateProvider((state) => state.isGroupOrdering);
  const { sendCartUpdateNotification } = useFirebase();

  return (
    <div className="fixed w-full h-dvh bg-black/30 left-0 top-0 z-50">
      <div className="absolute left-0 bottom-0 w-full bg-white p-5 min-h-96">
        <div className="flex flex-row items-center">
          <div className="flex-1">
            <h3 className="text-base font-semibold">
              Add Notes to the Kitchen
            </h3>
            <p className="text-base">{item.item.name}</p>
          </div>
          <IoClose size={25} color="#000" onClick={() => onClose()} />
        </div>
        <input
          type="text"
          value={itemNotes}
          onChange={(e) => setItemNotes(e.target.value)}
          placeholder="Notes (optional)"
          className="w-full p-3 text-sm border-solid border-[1px] border-black/50 rounded-md mt-5"
        />
        <button
          onClick={async () => {
            // updateCartItems({
            //   ...items,
            //   [item.ref]: { ...items[item.ref], notes: itemNotes ?? '' },
            // });
            if (!userId) return;
            await updateItem({
              groupId,
              userId,
              userName: userName ?? "",
              role: isHostUser ? "Host" : "Guest",
              itemKey: item.ref,
              item: {
                ...item.item,
                itemTaxes:
                  item.item?.taxes?.map((tx) => ({
                    taxId: tx.tax.id,
                    taxName: tx.tax.name,
                    taxType: tx.tax.taxType,
                    taxValue: tx.tax.percentage,
                    taxAmount: 0,
                  })) || item.item.itemTaxes,
                itemType: item.item.type,
                categoryId: item.item.category?.id || item.item.categoryId,
              },
              notes: itemNotes,
              modifiers: item.modifiers,
              action: "notes",
              groupOrder: isGroupOrder,
              groupUserId: groupUserId,
              offers: {
                amountBasedDiscount: amountBasedDiscount,
                amountBasedComplimentary: amountBasedComplimentary,
                complimentDiscount: itemBasedComplimentary,
                itemBasedDiscount: itemBasedDiscount,
              },
              lat: latitude ?? 0,
              lng: longitude ?? 0,
            });
            sendCartUpdateNotification();
            onClose();
          }}
          className="bg-fuviiblue text-sm font-semibold text-white w-full rounded-md py-3 mt-4"
        >
          Update Notes
        </button>
      </div>
    </div>
  );
};

export default ItemNotes;
