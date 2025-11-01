"use client";
import useStateProvider from "@/store/state_provider";
import {
  FC,
  ReactNode,
  useContext,
  createContext,
  useState,
  useEffect,
  useRef,
  Dispatch,
  SetStateAction,
} from "react";
import { useUser } from "./customer_auth_context";
import {
  addToGroupOrdering,
  addToInteractiveOrdering,
  cancelOrder,
  completeOrder,
  createConnection,
  getConnections,
  getMerchants,
  refreshCart,
  removeFromGroupOrdering,
  sendNotificationToPOS,
} from "@/api";
import { createClient, RealtimeChannel } from "@supabase/supabase-js";
import { CartItem } from "@/types";
import { useAlert } from "./alert_context";
import { supabase } from "@/utils/supabase_client";
import Toast from "@/components/orderonline/toast";

type Props = {
  loadCompleted: boolean;
  createNewConnection: (
    userId: string,
    restaurantId: string,
    brandId: string,
    restaurantName: string,
    location: string,
    orderTypeAttr: string
  ) => void;
  sendCartUpdateNotification: (msg?: string) => void;
  requestCheckout: (resp?: { kotId: string }, posOrderId?: string) => void;
  requestWaiter: (action?: string) => void;
  requestCancelOrder: () => void;
  updatePayment: (paymentId: string, deliveryAddress?: string) => void;
  setToastMsg: Dispatch<SetStateAction<string>>;
  joinForGroupOrdering: (joinGroupId: number, onComplete: () => void) => void;
  joinForInteractiveOrdering: (
    joinGroupId: number,
    onComplete: () => void
  ) => void;
  requestCancelToMerchant: () => void;
  removeMemberFromGroup: (groupUserId: string) => void;
  reloadCart: (groupId: number, userId: string) => void;
};

const LocalStateContext = createContext({} as Props);

const LocalStateProvider = LocalStateContext.Provider;

const FirebaseContextProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [loadCompleted, setLoadCompleted] = useState(false);
  const [showGlowScreen, setShowGlowScreen] = useState<{
    show: boolean;
    color: string | null;
  }>({
    show: false,
    color: null,
  });
  const groupId = useStateProvider((state) => state.groupId);
  const connRestaurantId = useStateProvider((state) => state.restaurantId);
  const connBrandId = useStateProvider((state) => state.brandId);
  const restaurantLocation = useStateProvider(
    (state) => state.restaurantLocation
  );
  const restaurantName = useStateProvider((state) => state.restaurantName);
  const posOrderId = useStateProvider((state) => state.posOrderId);
  const setGroupId = useStateProvider((state) => state.setGroupId);
  const setConnCartDate = useStateProvider((state) => state.setCartDate);
  const setRestaurantId = useStateProvider((state) => state.setRestaurantId);
  const setBrandId = useStateProvider((state) => state.setBrandId);
  const setRestaurantName = useStateProvider(
    (state) => state.setRestaurantName
  );
  const setRestaurantLoction = useStateProvider(
    (state) => state.setRestaurantLocation
  );
  const setTableName = useStateProvider((state) => state.setTableName);
  const setPosOrderId = useStateProvider((state) => state.setPosOrderId);
  const setGuestCount = useStateProvider((state) => state.setGuestCount);
  const setOrderType = useStateProvider((state) => state.setOrderType);
  const updateItems = useStateProvider((state) => state.setItems);
  const updateGroupOrderItems = useStateProvider(
    (state) => state.setGroupOrderItems
  );
  const updateSubTotal = useStateProvider((state) => state.setSubTotal);
  const updateTaxes = useStateProvider((state) => state.setTaxes);
  const updateDeliveryCharges = useStateProvider(
    (state) => state.setDeliveryCharges
  );
  const updateDiscounts = useStateProvider((state) => state.setDiscounts);
  const updateTotal = useStateProvider((state) => state.setTotal);
  const setItemCount = useStateProvider((state) => state.setItemCount);
  const setKotQueue = useStateProvider((state) => state.setKotQueue);
  const setGroupOrder = useStateProvider((state) => state.setGropOrdering);
  const setPosOrder = useStateProvider((state) => state.setPosOrder);
  const setHostUser = useStateProvider((state) => state.setHostUser);
  const updateIAmountBasedDiscount = useStateProvider(
    (state) => state.setAmountBasedDiscount
  );
  const updateItemBasedDiscount = useStateProvider(
    (state) => state.setItemBasedDiscount
  );
  const reserCart = useStateProvider((state) => state.reset);
  // Dine-in related states
  const guestCount = useStateProvider((state) => state.guestCount);
  const tableName = useStateProvider((state) => state.tableName);
  const orderType = useStateProvider((state) => state.orderType);
  const seatedStatus = useStateProvider((state) => state.seatedStatus);
  const { userId, userName } = useUser();
  const [toastMsg, setToastMsg] = useState("");
  const { showAlert } = useAlert();

  // Subscriptions
  const inviteChannelSubscription = useRef<RealtimeChannel | null>(null);
  const connectionChannelSubscription = useRef<RealtimeChannel | null>(null);
  //const invitationChannel = supabase.channel('invitation-channel');

  useEffect(() => {
    // Get existing groups &  connect to groups
    if (userId) {
      // Get connections
      getConnectedGroups();
    }
    //setToastMsg('User added item to cart');
  }, [userId]);

  useEffect(() => {
    if (userId) {
      if (inviteChannelSubscription.current) {
        inviteChannelSubscription.current.unsubscribe();
      }
      inviteChannelSubscription.current = supabase
        .channel(`invitation-channel:${userId}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "invitation",
            filter: `toId=eq.${userId}`,
          },
          (resp: any) => {
            if (!["INSERT", "UPDATE"].includes(resp.eventType)) {
              //console.log(`📨 ${payload.eventType}:`, payload.new);
              return;
            }

            const payload = resp.new;
            if (payload.type == "joinedgrouporder") {
              showAlert({
                title: `${payload.name} Joined for Group Order`,
                message: `${payload.name} can order items in this group and see what others have ordered in this group`,
                buttons: [
                  {
                    label: "Okay",
                    onClick: () => {
                      showAlert(null);
                    },
                  },
                ],
              });
            } else if (payload.type == "removedfromgroup") {
              showAlert({
                title: `You are removed from group order`,
                message: `${payload.name} removed you from the group order.`,
                buttons: [
                  {
                    label: "Okay",
                    onClick: () => {
                      showAlert(null);
                      reserCart();
                    },
                  },
                ],
              });
            } else if (payload.type == "cancelled") {
              showAlert({
                title: `Order cancelled`,
                message: `Your order has been cancelled by the restaurant.`,
                buttons: [
                  {
                    label: "Okay",
                    onClick: () => {
                      showAlert(null);
                      reserCart();
                    },
                  },
                ],
              });
            } else if (payload.type == "checkedout") {
              showAlert({
                title: `Order completed`,
                message: `Your order has been marked as completed by the restaurant.`,
                buttons: [
                  {
                    label: "Okay",
                    onClick: () => {
                      showAlert(null);
                      reserCart();
                    },
                  },
                ],
              });
            } else if (payload.type == "glow") {
              setShowGlowScreen({
                show: true,
                color: payload.color,
              });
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
    }

    if (groupId > 0 && userId) {
      if (connectionChannelSubscription.current) {
        connectionChannelSubscription.current.unsubscribe();
      }
      connectionChannelSubscription.current = supabase
        .channel(`connection-channel:${groupId}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "connection",
            filter: `groupId=eq.${groupId}`,
          },
          (resp: any) => {
            console.log("Connection change received:", resp);
            if (!["INSERT", "UPDATE"].includes(resp.eventType)) {
              //console.log(`📨 ${payload.eventType}:`, payload.new);
              return;
            }

            const payload = resp.new;
            setHostUser(payload.hostId == userId);
            if (payload.reqAction == "cancel") {
              // Order cancelled by host / merchant
              reserCart();
              if (payload.cancelBy != "customer") {
                alert("Your order has been cancelled by the restaurant.");
              }
              return;
            } else if (payload.reqAction == "checkedout") {
              reserCart();
              alert(
                "Your order is completed. Since you ordered from this store, you are following this store to get latest offers & rewards. You can unfollow this store at anytime."
              );
              return;
            }
            if (payload["tableName"] != "NA") {
              setTableName(payload["tableName"]);
            }
            if (payload["posOrderId"]) {
              setPosOrderId(payload["posOrderId"]);
            }
            if (
              (payload.from == "merchant" || payload.updatedBy != userId) &&
              payload.message
            ) {
              setToastMsg(payload.message);
            }

            // Update cart
            if (groupId > 0 && userId) {
              reloadCart(groupId, userId);
            }
          }
        )
        .subscribe();
    } else if (userId) {
      if (inviteChannelSubscription.current) {
        inviteChannelSubscription.current.unsubscribe();
      }
      if (connectionChannelSubscription.current) {
        connectionChannelSubscription.current.unsubscribe();
      }
    }
  }, [groupId, userId]);

  useEffect(() => {
    if (groupId > 0 && userId && loadCompleted) {
      const updateConnection = async () => {
        const { data, error } = await supabase
          .from("connection")
          .update({
            updatedBy: userId,
            updatedAt: new Date().toISOString(),
          })
          .eq("groupId", groupId);
        console.log("Connection updated:", data, error);
      };
      updateConnection();
    }
  }, [loadCompleted]);

  const getConnectedGroups = async () => {
    if (!userId) return;
    const resp = await getConnections(userId);
    if (resp && resp.groupId) {
      setGroupId(resp.groupId);
      setConnCartDate(resp.createdAt);
      setRestaurantId(resp.restaurantId);
      setBrandId(resp.brandId);
      setRestaurantName(resp.restaurantName);
      setRestaurantLoction(resp.restaurantLocation);
      //setTableName(resp.tableName);
      setGuestCount(parseInt(resp.guestCount ?? 1, 10));
      setOrderType(resp.orderType);
      // Update cart
      reloadCart(resp.groupId, userId);
    }
    window.setTimeout(() => {
      setLoadCompleted(true);
    }, 350);
  };

  const createNewConnection = async (
    userId: string,
    restaurantId: string,
    brandId: string,
    restaurantName: string,
    location: string,
    orderTypeAttr: string
  ) => {
    const merchants: { merchants: string[] } = await getMerchants(restaurantId);
    const resp = await createConnection({
      userId,
      restaurantId,
      brandId,
      merchants: merchants?.merchants ?? [],
      tableName: tableName,
      guestCount: guestCount,
      orderType: orderTypeAttr,
    });

    if (resp && resp.groupId) {
      setGroupId(resp.groupId);
      setConnCartDate(resp.createdAt);
      setRestaurantId(restaurantId);
      setBrandId(brandId);
      setRestaurantName(restaurantName);
      setRestaurantLoction(location);
      setOrderType(orderTypeAttr);

      for (let i = 0; i < merchants.merchants.length; i++) {
        const merchant = merchants.merchants[i];
        // Add row to invitation table for each merchant
        const { data, error } = await supabase.from("invitation").insert({
          toId: merchant,
          fromId: userId,
          userId: userId,
          name: userName,
          groupId: resp.groupId,
          orderType: orderType,
          restaurantId: restaurantId,
          restaurantName: restaurantName,
          restaurantLocation: location,
          brandId: brandId,
          location: "restaurant",
          guestCount: guestCount.toString(),
          tableStatus: seatedStatus,
          tableName: tableName,
          type: "hi",
        });
        console.log("Invitation sent to merchant:", merchant, data, error);
      }

      // Update connection
      const { data, error } = await supabase.from("connection").insert({
        groupId: resp.groupId,
        restaurantId: restaurantId,
        restaurantName: restaurantName,
        restaurantLocation: location,
        brandId: brandId,
        orderType: orderType,
        hostId: userId,
        location: "away",
        guestCount: guestCount.toString(),
        customerId: userId,
        customerName: userName,
        members: merchants?.merchants ?? [],
        reqAction: "running",
        status: "running",
        tableStatus: seatedStatus,
        tableName: tableName,
        createdAt: new Date().toISOString(),
        from: "client",
        updatedBy: userId,
        updatedAt: new Date().toISOString(),
      });
      console.log("connection update:", data, error);
    }
  };

  const reloadCart = async (groupId: number, userId: string | null) => {
    if (userId) {
      const resp = await refreshCart(groupId, userId);
      if (resp) {
        updateItems(resp.items);
        setItemCount(resp.itemCount);
        updateSubTotal(resp.subTotal);
        updateTaxes(resp.taxes);
        updateDiscounts(resp.discounts);
        updateDeliveryCharges(resp.deliveryCharges ?? 0);
        updateTotal(resp.total);
        setKotQueue(resp.kotQueue);
        setGroupOrder(resp.isGroupOrder ?? false);
        setPosOrder(resp.isUpdatedFromPos ?? false);
        // Update group order details
        if (resp.groupOrder) {
          const groupItems: Record<
            string,
            {
              name: string;
              role: string;
              total: number;
              items: Record<string, CartItem>;
            }
          > = {};
          Object.keys(resp.groupOrder).forEach((key) => {
            groupItems[key] = {
              name: resp.groupOrder[key].userName,
              role: resp.groupOrder[key].role,
              total: resp.groupOrder[key].total,
              items: resp.groupOrder[key].items,
            };
          });
          updateGroupOrderItems(groupItems);
        }
        updateIAmountBasedDiscount(resp.offers?.amountBasedDiscount || {});
        updateItemBasedDiscount(resp.offers?.itemBasedDiscount || {});
      }
    }
  };

  const sendCartUpdateNotification = async (message?: string) => {
    await supabase
      .from("connection")
      .update({
        message: message ?? "",
        from: "client",
        updatedBy: userId,
        updatedAt: new Date().toISOString(),
      })
      .eq("groupId", groupId);

    if (userId) {
      reloadCart(groupId, userId);
    }
  };

  const updatePayment = async (paymentId: string, deliveryAddress?: string) => {
    await supabase
      .from("connection")
      .update({
        reqAction:
          orderType == "takeout" || orderType == "delivery"
            ? "checkout"
            : "checkedout",
        paymode: "online",
        deliveryAddress: deliveryAddress ?? "",
        paymentId: paymentId,
        status:
          orderType == "takeout" || orderType == "delivery"
            ? "running"
            : "completed",
        redeemAmount: 0,
        usedLoyaltyPoints: 0,
        loyaltyRedeemAmount: 0,
        redeemMode: "NA",
      })
      .eq("groupId", groupId);

    await completeOrder({
      groupId: groupId,
      userId: userId ?? "",
      paymode: "online",
      deliveryAddress: deliveryAddress ?? "",
      redeemAmount: 0,
      usedLoyaltyPoints: 0,
      loyaltyRedeemAmount: 0,
      redeemMode: "NA",
    });

    if (orderType == "dinein") {
      reserCart();
    }
  };

  const requestCheckout = async (
    resp?: { kotId: string },
    posOrderId?: string
  ) => {
    await supabase
      .from("connection")
      .update({
        posOrderId,
        reqAction: "checkout",
        status: "running",
      })
      .eq("groupId", groupId);

    // Add entry in invites collection
    const merchants: { merchants: string[] } = await getMerchants(
      connRestaurantId
    );
    for (let i = 0; i < merchants.merchants.length; i++) {
      const merchant = merchants.merchants[i];
      // Add row to invitation table for each merchant
      const { data, error } = await supabase.from("invitation").insert({
        toId: merchant,
        fromId: userId,
        groupId: groupId,
        customerId: userId,
        type: "hi",
        orderType: orderType,
        action: "checkout",
        kotId: resp?.kotId,
        name: userName,
        restaurantId: connRestaurantId,
        brandId: connBrandId,
        location: "restaurant",
        tableName: tableName,
        tableStatus: seatedStatus,
        guestCount: guestCount.toString(),
      });
      console.log("Checkout request sent to merchant:", merchant, data, error);
    }

    sendCartUpdateNotification();
    if (userId) {
      reloadCart(groupId, userId);
    }
  };

  const requestWaiter = async (action?: string) => {
    console.log("requestWaiter fired");
    const merchants: { merchants: string[] } = await getMerchants(
      connRestaurantId
    );
    for (let i = 0; i < merchants.merchants.length; i++) {
      const merchant = merchants.merchants[i];
      const { data, error } = await supabase.from("invitation").insert({
        toId: merchant,
        fromId: userId,
        groupId: groupId,
        customerId: userId,
        type: "servicerequest",
        orderType: orderType,
        action: action ?? "servicerequest",
        kotId: "",
        name: userName,
        restaurantId: connRestaurantId,
        brandId: connBrandId,
        location: "restaurant",
        tableName: tableName,
        tableStatus: seatedStatus,
        guestCount: guestCount.toString(),
      });

      console.log("Waiter request sent:", data, error);
    }

    // Trigger POS notification
    if (posOrderId) {
      await sendNotificationToPOS(
        posOrderId,
        connRestaurantId,
        action ?? "servicerequest"
      );
    }
  };

  // Cancel order
  const requestCancelOrder = async () => {
    if (groupId > 0 && userId) {
      await supabase
        .from("connection")
        .update({
          reqAction: "cancel",
          cancelBy: "customer",
        })
        .eq("groupId", groupId);

      await cancelOrder(groupId, userId);
      // reset cart
      reserCart();
    }
  };

  const requestCancelToMerchant = async () => {
    requestWaiter();
  };

  const removeMemberFromGroup = async (groupUserId: string) => {
    if (!userId) return;
    // const q = query(connCollection, where('groupId', '==', groupId));
    // const snap = await getDocs(q);
    // if (snap.docs.length > 0) {
    //   for (let i = 0; i < snap.docs.length; i++) {
    //     const payload = snap.docs[i].data();
    //     let exMembers: string[] = payload.members ?? [];
    //     exMembers = exMembers.filter((key) => key != groupUserId);
    //     await updateDoc(snap.docs[i].ref, {
    //       members: exMembers,
    //       groupOrder: 'yes',
    //     });
    //   }
    // }

    await removeFromGroupOrdering({
      groupId,
      userId: groupUserId,
    });

    await supabase.from("invitation").insert({
      toId: groupUserId,
      fromId: userId,
      name: userName,
      type: "removedfromgroup",
    });
  };

  // Join for group order
  const joinForGroupOrdering = async (
    joinGroupId: number,
    onComplete: () => void
  ) => {
    // Set in connections
    if (!userId) return;

    let groupUserId = null;
    const { data, error } = await supabase
      .from("messages")
      .select("*") // or select specific columns e.g. 'id,content'
      .eq("groupId", groupId)
      .single();

    if (data && data.userId) {
      groupUserId = data.userId;
    }

    if (groupUserId) {
      await supabase.from("invitation").insert({
        toId: groupUserId,
        fromId: userId,
        name: userName,
        type: "joinedgrouporder",
      });
    }

    // change order to group order
    setGroupOrder(true);
    await addToGroupOrdering({
      groupId: joinGroupId,
      userId,
    });
    // Get connected groups
    await getConnectedGroups();
    sendCartUpdateNotification();
    onComplete();
  };

  // Join for group order
  const joinForInteractiveOrdering = async (
    joinGroupId: number,
    onComplete: () => void
  ) => {
    // Set in connections
    if (!userId) return;
    // const q = query(connCollection, where('groupId', '==', joinGroupId));
    // const snap = await getDocs(q);
    // if (snap.docs.length > 0) {
    //   for (let i = 0; i < snap.docs.length; i++) {
    //     const payload = snap.docs[i].data();
    //     const exMembers: string[] = payload.members ?? [];
    //     if (!exMembers.includes(userId)) {
    //       exMembers.push(userId);
    //       await updateDoc(snap.docs[i].ref, {
    //         members: exMembers,
    //         groupOrder: 'no',
    //         hostId: userId,
    //         customerId: userId,
    //         customerName: userName,
    //       });
    //     }
    //   }
    // }
    await addToInteractiveOrdering({
      groupId: joinGroupId,
      userId,
    });
    // Get connected groups
    await getConnectedGroups();
    // Show alert
    onComplete();
  };

  return (
    <LocalStateProvider
      value={{
        loadCompleted,
        createNewConnection,
        sendCartUpdateNotification,
        requestCheckout,
        requestWaiter,
        requestCancelOrder,
        updatePayment,
        setToastMsg,
        joinForGroupOrdering,
        joinForInteractiveOrdering,
        requestCancelToMerchant,
        removeMemberFromGroup,
        reloadCart,
      }}
    >
      {children}
      {toastMsg && <Toast message={toastMsg} onClose={() => setToastMsg("")} />}
      {/* {showGlowScreen.show && showGlowScreen.color && (
        <GlowScreen
          color={showGlowScreen.color}
          onClose={() =>
            setShowGlowScreen({
              show: false,
              color: null,
            })
          }
        />
      )} */}
    </LocalStateProvider>
  );
};

const useFirebase = () => useContext(LocalStateContext);

export { FirebaseContextProvider, useFirebase };
