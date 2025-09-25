import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import { useState } from "react";

const containerStyle = {
  width: "100%",
  height: "400px",
};

type EditableMapProps = {
    onLocationSelect: (coords: { lat: number; lng: number }) => void;
};

const center = { lat: 21.193, lng: 81.344 }; // default

export default function EditableMap({ onLocationSelect }: EditableMapProps) {
    const { isLoaded } = useLoadScript({
        googleMapsApiKey: "YOUR_API_KEY", // replace with your API key
    });

    const [marker, setMarker] = useState(center);

    if (!isLoaded) return <div>Loading...</div>;

    return (
        <GoogleMap
            mapContainerStyle={containerStyle}
            center={marker}
            zoom={13}
            onClick={(e) => {
                const lat = e.latLng?.lat();
                const lng = e.latLng?.lng();
                if (lat && lng) {
                    setMarker({ lat, lng });
                    onLocationSelect({ lat, lng });
                }
            }}
        >
        <Marker position={marker} />
        </GoogleMap>
    )
}
