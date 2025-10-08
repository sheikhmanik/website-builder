import { Cart, CartItem, KotQueueItem, RestaurantItem } from "../types";
import { Group } from "next/dist/shared/lib/router/utils/route-regex";
import { create } from "zustand";

type StateProps = {
  groupIds: number[];
  addToGroupId: (groupId: number) => void;
  removeGroupId: (groupId: number) => void;
  items: Record<number, Record<string, CartItem>>;
  updateItems: (groupId: number, items: Record<string, CartItem>) => void;
  cart: Record<number, Cart>;
  updateCart: (groupId: number, cart: Cart) => void;
  kotQueue: Record<number, KotQueueItem[]>;
  updateKotQueue: (groupId: number, kotQueueItems: KotQueueItem[]) => void;
};

const stateProvider = (set: any, get: any) => ({
  groupIds: [],
  addToGroupId: (groupId: number) =>
    set(() => ({ groupIds: [...new Set([...get().groupIds, groupId])] })),
  removeGroupId: (groupId: number) =>
    set(() => ({
      groupIds: [...new Set([...get().groupIds])].filter((g) => g != groupId),
    })),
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
      //console.log("state update");
      //console.log({ ...(get().cart[groupId] || {}), ...cart });
      return {
        cart: {
          ...get().cart,
          [groupId]: { ...(get().cart[groupId] || {}), ...cart },
        },
      };
    }),
  kotQueue: {},
  updateKotQueue: (groupId: number, kotQueueItems: KotQueueItem[]) =>
    set(() => {
      //console.log("state update");
      //console.log({ ...(get().kotQueue[groupId] || []), ...kotQueueItem });
      return {
        kotQueue: {
          ...get().kotQueue,
          [groupId]: kotQueueItems,
        },
      };
    }),
});

const useStateProvider = create<StateProps>(stateProvider);

export default useStateProvider;
