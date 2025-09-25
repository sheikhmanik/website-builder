"use client";
import { FC, useEffect, useRef, useState } from "react";
import { IoArrowBackOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";
import { MdGpsFixed } from "react-icons/md";
import Script from "next/script";
import { useLocation } from "../../context/location_context";
import LocationSearchPopup from "./place_search";

declare global {
  interface Window {
    google: any;
  }
}

type Props = {
  onClose: () => void;
  onSetLocation: (lat: number, lng: number) => void;
};

const SetDeliveryLocation: FC<Props> = ({ onClose, onSetLocation }) => {
  const mapRef = useRef<google.maps.Map | null>(null);
  const markerRef = useRef<google.maps.Marker | null>(null);
  const mapDivRef = useRef<HTMLDivElement | null>(null);
  const [googleReady, setGoogleReady] = useState(false);
  const [curlatitude, setLatitude] = useState<number | null>(null);
  const [curlongitude, setLongitude] = useState<number | null>(null);
  const [showPlaceSearch, setShowPlaceSearch] = useState(false);
  const { latitude, longitude } = useLocation();

  // Called when Google Maps script is loaded
  const handleScriptLoad = () => {
    setGoogleReady(true);
  };

  useEffect(() => {
    if (typeof window.google === "undefined") {
      return;
    }

    if (!navigator.geolocation) {
      console.log("Geolocation not supported");
      return;
    }

    if (latitude && longitude) {
      setLatitude(latitude);
      setLongitude(longitude);

      initMap(latitude, longitude);
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude);
          setLongitude(position.coords.longitude);

          initMap(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          setLatitude(13.0505068);
          setLongitude(80.211497);

          initMap(13.0505068, 80.211497);
          console.log("Error getting location", error);
        }
      );
    }
  }, [googleReady, latitude, longitude]);

  const initMap = (lat: number, lng: number) => {
    const map = new window.google.maps.Map(mapDivRef.current, {
      center: { lat, lng }, // Bangalore example
      zoom: 14,
    });

    const marker = new window.google.maps.Marker({
      position: { lat, lng },
      map,
      title: "Current Location",
    });

    mapRef.current = map;
    markerRef.current = marker;

    // Add click listener
    map.addListener("click", (e: google.maps.MapMouseEvent) => {
      if (e.latLng && markerRef.current) {
        const lat = e.latLng.lat();
        const lng = e.latLng.lng();

        markerRef.current.setPosition({ lat, lng });
        setLatitude(lat);
        setLongitude(lng);
        //console.log(`New position: ${lat}, ${lng}`);
      }
    });
  };

  return (
    <>
      <Script
        src="https://maps.googleapis.com/maps/api/js?key=AIzaSyCoQtQidjDBFuxthvHsALeo6lkeR-XDFXE"
        strategy="afterInteractive"
        onLoad={handleScriptLoad}
      />
      <div className="fixed w-full h-dvh left-0 top-0 bg-white flex flex-col z-50">
        <div className="flex flex-row items-center gap-4 p-4">
          <IoArrowBackOutline
            size={25}
            color="#000"
            onClick={() => onClose()}
          />
          <p className="text-base text-black">Set your delivery location</p>
        </div>
        <div className="flex flex-row items-center px-2 border-solid border-[1px] border-black/30 rounded-md mx-4 py-3">
          <button
            onClick={() => setShowPlaceSearch(true)}
            className="flex-1 flex flex-row items-center gap-2"
          >
            <IoIosSearch size={22} className="text-black/50" />
            <p className="text-sm font-normal text-black/50">
              Type to search location
            </p>
          </button>
          <MdGpsFixed size={22} className="text-black/50" />
        </div>
        <div className="bg-yellow-300 py-3 px-4 mt-4">
          <p className="text-xs text-black">
            Note: Move the map and tap on your exact location
          </p>
        </div>
        <div className="flex-1 w-full" ref={mapDivRef}></div>
        <button
          onClick={() => onSetLocation(curlatitude ?? 0, curlongitude ?? 0)}
          className="w-full bg-[#7061f0] text-base font-semibold text-white py-3"
        >
          Set Delivery Location
        </button>
      </div>
      {showPlaceSearch && (
        <LocationSearchPopup
          onClose={() => setShowPlaceSearch(false)}
          onSelectItem={(lat, lng) => {
            // Get place details
            setShowPlaceSearch(false);
            setLatitude(lat);
            setLongitude(lng);
            if (mapRef.current && markerRef.current) {
              markerRef.current.setPosition({ lat, lng });
              mapRef.current.setCenter(
                markerRef.current.getPosition() as google.maps.LatLng
              );
            }
          }}
        />
      )}
    </>
  );
};

export default SetDeliveryLocation;
