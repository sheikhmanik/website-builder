"use client";
import {
  createContext,
  Dispatch,
  FC,
  ReactNode,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";
import { Business, Restaurant } from "../types";
//import Loading from "../components/lo";
//import { useAuth } from "../context/auth_context";
import { getRestaurantByOwnerId, getRestaurants } from "../api";
import { useUser } from "./user_context";
import Loading from "@/components/shimmer_loading";
//import ChooseRestaurant from "../components/choose_restaurant";

interface Props {
  restaurant: Restaurant | null;
  setRestaurant: Dispatch<SetStateAction<Restaurant | null>>;
  restaurants: Restaurant[];
  loadRestaurants: () => void;
  businessId: string;
  setBusinessId: Dispatch<SetStateAction<string>>;
  brandId: string;
  setBrandId: Dispatch<SetStateAction<string>>;
  getBusinessRestaurants: (business?: Business) => void;
}

const LocalStateContext = createContext({} as Props);

const LocalStateProvider = LocalStateContext.Provider;

const RestaurantContextProvider: FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [businessId, setBusinessId] = useState("");
  const [brandId, setBrandId] = useState("");
  const { token } = useUser();

  useEffect(() => {
    if (token) {
      loadRestaurants();
    }
  }, [token]);

  const loadRestaurants = async () => {
    if (!token) return;
    const tmpRestos: Restaurant[] = [];
    const resp: { businesses: Business[] } = await getRestaurants(token);
    resp.businesses.forEach((biz) => {
      biz.brands.forEach((brand) => {
        brand.restaurants.forEach((r) => {
          tmpRestos.push({
            id: r.id,
            name: r.name,
            slug: r.slug,
            area: r.area,
            address: r.address,
            phone: r.phone,
            gstin: r.gstin,
            location: r.location,
            city: r.city,
            tools: r.growthTools,
            brandId: r.brandId,
            brand: {
              id: brand.id,
              name: brand.name,
              websiteSlug: brand.websiteSlug,
              businessId: biz.id,
            },
          });
        });
      });
    });

    setRestaurants(tmpRestos);
  };

  const getBusinessRestaurants = async (business?: Business) => {
    if (!token) return;
    // if (business) {
    //   setBusinessId(business?.id);
    //   setBrandId(business?.brands?.[0]?.id);
    // }
    // let restaurants = await getRestaurantByOwnerId(token, business?.id);
    // setRestaurant(restaurants[0]);
    // setBusinessId(restaurants[0]?.brand?.businessId);
    // setBrandId(restaurants[0]?.brandId);
    // //if(restaurants?.[0]?.brandId) setBrandId(restaurants?.[0]?.brandId);
    // setRestaurants(restaurants);
  };

  useEffect(() => {
    if (restaurants.length > 0) {
      const selected = window.localStorage.getItem("selected_restaurant");
      if (selected) {
        setRestaurant(restaurants.find((r) => r.id == selected) ?? null);
      }
    }
  }, [restaurants]);

  // if (token && restaurants.length === 0) {
  //   return <Loading />;
  // }

  return (
    <LocalStateProvider
      value={{
        restaurant,
        restaurants,
        setRestaurant,
        loadRestaurants,
        businessId,
        setBusinessId,
        brandId,
        setBrandId,
        getBusinessRestaurants,
      }}
    >
      {children}
    </LocalStateProvider>
  );
};

const useRestaurant = () => useContext(LocalStateContext);

export { RestaurantContextProvider, useRestaurant };
