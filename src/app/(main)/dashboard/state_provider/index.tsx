import { Cart, CartItem, KotQueueItem, RestaurantItem } from "@/types";
import { Group } from "next/dist/shared/lib/router/utils/route-regex";
import { create } from "zustand";

type StateProps = {
  groupIds: number[];
  addToGroupId: (groupId: number) => void;
  items: Record<number, Record<string, CartItem>>;
  updateItems: (groupId: number, items: Record<string, CartItem>) => void;
  cart: Record<number, Cart>;
  updateCart: (groupId: number, cart: Cart) => void;
};

const stateProvider = (set: any, get: any) => ({
  groupIds: [],
  addToGroupId: (groupId: number) =>
    set(() => ({ groupIds: [...new Set([...get().groupIds, groupId])] })),
  items: {},
  updateItems: (groupId: number, items: Record<string, CartItem>) =>
    set(() => ({
      items: {
        ...get().items,
        [groupId]: items,
      },
    })),
  cart: {},
  updateCart: (groupId: number, cart: Cart) =>
    set(() => {
      console.log("state update");
      console.log({ ...(get().cart[groupId] || {}), ...cart });
      return {
        cart: {
          ...get().cart,
          [groupId]: { ...(get().cart[groupId] || {}), ...cart },
        },
      };
    }),
});

const useStateProvider = create<StateProps>(stateProvider);

export default useStateProvider;
