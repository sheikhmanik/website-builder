"use client";
import {
  createContext,
  FC,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useAuth } from "./auth_context";
import useStateProvider from "../state_provider";
import { RealtimeChannel } from "@supabase/supabase-js";
import { supabase } from "@/utils/supabase_client";
import { refreshCart } from "../api";
import { useRestaurant } from "./restaurant_context";
import { KotQueueItem } from "@/types";

type Props = {
  loadCompleted: boolean;
  updateExistingConnection: (groupId: number) => void;
};

const LocalStateContext = createContext({} as Props);

const LocalStateProvider = LocalStateContext.Provider;

const SupabaseContextProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [loadCompleted, setLoadCompleted] = useState(false);
  const updateGroupId = useStateProvider((state) => state.addToGroupId);
  const removeGroupId = useStateProvider((state) => state.removeGroupId);
  const updateCart = useStateProvider((state) => state.updateCart);
  const updateKotQueue = useStateProvider((state) => state.updateKotQueue);
  const updateItems = useStateProvider((state) => state.updateItems);
  const { token } = useAuth();
  const { restaurant } = useRestaurant();

  // Subscriptions
  const inviteChannelSubscription = useRef<RealtimeChannel | null>(null);
  const connectionChannelSubscription = useRef<RealtimeChannel | null>(null);

  useEffect(() => {
    // Get existing groups &  connect to groups
    if (token) {
      // Get connections
      // getConnectedGroups();
    }
    //setToastMsg('User added item to cart');
  }, [token]);

  useEffect(() => {
    if (!token) return;

    if (inviteChannelSubscription.current) {
      inviteChannelSubscription.current.unsubscribe();
    }

    //console.log("subscribe to invitation. Token ==" + token);

    inviteChannelSubscription.current = supabase
      .channel(`invitation-channel:${token}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "invitation",
          filter: `toId=eq.${token}`,
        },
        (resp: any) => {
          console.log(resp);
          if (!["INSERT", "UPDATE"].includes(resp.eventType)) {
            // Skip processing data other than insert or update events
            return;
          }

          const payload = resp.new;

          if (payload.type == "hi") {
            // New invitation
            console.log("new event found == " + payload.groupId);
            updateGroupId(payload.groupId);
            // console.log({
            //   customerName: payload.name,
            //   customerId: payload.userId,
            //   orderType: payload.orderType,
            //   tableName: payload.tableName,
            //   tableStatus: payload.tableStatus,
            //   guestCount: payload.guestCount,
            //   itemCount: 0,
            //   subTotal: 0,
            //   taxes: 0,
            //   discounts: 0,
            //   total: 0,
            // });
            updateCart(payload.groupId, {
              customerName: payload.name,
              customerId: payload.userId,
              orderType: payload.orderType,
              tableName: payload.tableName,
              tableStatus: payload.tableStatus,
              guestCount: payload.guestCount,
              itemCount: 0,
              subTotal: 0,
              taxes: 0,
              discounts: 0,
              total: 0,
            });
            // Update cart
            reloadCart(payload.groupId);
          }

          // Delete current invitation
          supabase
            .from("invitation")
            .delete()
            .eq("id", payload.id)
            .then(() => {
              console.log("Invitation deleted");
            });
        }
      )
      .subscribe();

    if (connectionChannelSubscription.current) {
      connectionChannelSubscription.current.unsubscribe();
    }

    connectionChannelSubscription.current = supabase
      .channel(`connection-channel:${token}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "connection",
          filter: `restaurantId=eq.${restaurant?.id}`,
        },
        (resp: any) => {
          console.log("Connection change received:", resp);
          if (!["INSERT", "UPDATE"].includes(resp.eventType)) {
            //console.log(`📨 ${payload.eventType}:`, payload.new);
            return;
          }

          const payload = resp.new;

          if (payload.status == "completed" || payload.status == "cancelled") {
            removeGroupId(payload.groupId);
          } else {
            reloadCart(payload.groupId);
          }
        }
      )
      .subscribe();
  }, [token]);

  const updateExistingConnection = async (groupId: number) => {
    // Get connection details
    const { data, error } = await supabase
      .from("connection")
      .select("*") // or select specific columns e.g. 'id,content'
      .eq("groupId", groupId)
      .single();

    if (data) {
      updateGroupId(groupId);

      updateCart(groupId, {
        customerName: data.customerName,
        customerId: data.customerId,
        orderType: data.orderType,
        tableName: data.tableName,
        tableStatus: data.tableStatus,
        guestCount: data.guestCount,
        itemCount: 0,
        subTotal: 0,
        taxes: 0,
        discounts: 0,
        total: 0,
      });

      if (data.kotQueue) {
        updateKotQueue(groupId, data.kotQueue);
      }

      await reloadCart(groupId);
    }
  };

  const reloadCart = async (groupId: number) => {
    if (token) {
      const resp = await refreshCart(groupId, token);
      if (resp) {
        updateItems(groupId, resp.items);
        updateCart(groupId, {
          itemCount: resp.itemCount,
          subTotal: resp.subTotal,
          taxes: resp.taxes,
          discounts: resp.discounts,
          total: resp.total,
        });

        if (resp.kotQueue) {
          updateKotQueue(groupId, resp.kotQueue);
        }
      }
    }
  };

  return (
    <LocalStateProvider value={{ loadCompleted, updateExistingConnection }}>
      {children}
    </LocalStateProvider>
  );
};

const useSupabase = () => useContext(LocalStateContext);

export { SupabaseContextProvider, useSupabase };
