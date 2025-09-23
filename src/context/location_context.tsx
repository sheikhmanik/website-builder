"use client";

import { getAddressFromLatLng } from "@/api";
import SetLocation from "@/components/orderonline/set_location";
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

interface Props {
  latitude: number | null;
  longitude: number | null;
  location: string | null;
  formattedAddress?: string;
  setChooseLocation: Dispatch<SetStateAction<boolean>>;
}

const LocalStateContext = createContext({} as Props);

const LocalStateProvider = LocalStateContext.Provider;

const LocationContextProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [location, setLocation] = useState<string | null>(null);
  const [formattedAddress, setformattedAddress] = useState<string>("NA");
  const [chooseLocation, setChooseLocation] = useState(false);

  useEffect(() => {
    // Get current use location
    //console.log('start == ' + new Date());
    if (!navigator.geolocation) {
      console.log("Geolocation not supported");
      return;
    }

    const gpsLocation = window.localStorage.getItem("gpsLocation");
    const payload = JSON.parse(gpsLocation || "{}");
    if (payload.location) {
      setLocation(payload.location);
      setformattedAddress(payload.formattedAddress);
      setLatitude(payload.latitude);
      setLongitude(payload.longitude);
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        //console.log('end == ' + new Date());
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
      },
      (error) => {
        console.log("Error getting location", error);
      }
    );
  }, []);

  useEffect(() => {
    if (latitude && longitude) {
      (async () => {
        const resp = await getAddressFromLatLng({
          lat: latitude,
          lng: longitude,
        });

        if (resp && resp.status == "OK") {
          let completeAddress = resp["results"][0]["formatted_address"];
          let dataFound = false;
          resp["results"].forEach(
            (result: {
              formatted_address: string;
              address_components: { types: string[]; long_name: string }[];
            }) => {
              result.address_components.forEach((e) => {
                if (
                  !dataFound &&
                  e.types.includes("sublocality") &&
                  e.types.includes("sublocality_level_1")
                ) {
                  dataFound = true;
                  completeAddress = result.formatted_address;
                  setLocation(e.long_name);
                  setformattedAddress(completeAddress);
                }
              });
            }
          );

          if (!dataFound) {
            resp["results"].forEach(
              (result: {
                formatted_address: string;
                address_components: { types: string[]; long_name: string }[];
              }) => {
                result.address_components.forEach((e) => {
                  if (!dataFound && e.types.includes("locality")) {
                    dataFound = true;
                    completeAddress = result.formatted_address;
                    setLocation(e.long_name);
                    setformattedAddress(completeAddress);
                  }
                });
              }
            );
          }
        }
      })();
    }
  }, [latitude, longitude]);

  useEffect(() => {
    if (latitude && longitude && location && formattedAddress) {
      // Update in local storage
      window.localStorage.setItem(
        "gpsLocation",
        JSON.stringify({
          latitude,
          longitude,
          location,
          formattedAddress,
        })
      );
    }
  }, [latitude, longitude, location, formattedAddress]);

  // if (!latitude || !longitude) {
  //   return (
  //     <div className="h-dvh flex flex-col">
  //       <Loading />
  //     </div>
  //   );
  // }
  return (
    <LocalStateProvider
      value={{
        latitude,
        longitude,
        location,
        formattedAddress,
        setChooseLocation,
      }}
    >
      {children}
      {chooseLocation && (
        <SetLocation
          onClose={() => setChooseLocation(false)}
          onSetLocation={(lat: number, lng: number) => {
            setLatitude(lat);
            setLongitude(lng);
            setChooseLocation(false);
          }}
        />
      )}
    </LocalStateProvider>
  );
};

const useLocation = () => useContext(LocalStateContext);

export { LocationContextProvider, useLocation };
