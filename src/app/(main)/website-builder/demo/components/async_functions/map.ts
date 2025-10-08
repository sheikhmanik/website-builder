import Maps from "../map/address.json";

export async function sendMapData(updateSection: any) {
  const data = {
    layout: 1,
    header: "Where to Find Us",
    subHeader:
      "Discover our location on the map and let us welcome you in person. Your journey to authentic flavors begins right here.",
    addressData: Maps,
    selectedMapUrl: Maps[0]?.mapUrl || "",
  };

  updateSection("map", "mapData", data);
}
