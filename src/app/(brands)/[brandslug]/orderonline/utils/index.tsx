import { RestaurantItem } from "@/types";
import moment from "moment";

export function getDistanceFromLatLonInKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Radius of the Earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in km
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}

// Get price description by priceTag
export function getPriceDescription(priceTag: number) {
  switch (priceTag) {
    case 1:
      return "₹1 - ₹200/person";
    case 2:
      return "₹200 - ₹400/person";
    case 3:
      return "₹400 - ₹600/person";
    case 4:
      return "₹600 - ₹800/person";
    case 5:
      return "₹800 - ₹1000/person";
    case 6:
      return "above ₹1000/person";
  }
  return "₹200 - ₹400/person";
}

// Get day of week
export function getDayOfWeek(dayOfWeek: number) {
  switch (dayOfWeek) {
    case 0:
      return "Sunday";
    case 1:
      return "Monday";
    case 2:
      return "Tuesday";
    case 3:
      return "Wednesday";
    case 4:
      return "Thursday";
    case 5:
      return "Friday";
    case 6:
      return "Saturday";
  }
  return "NA";
}

// Get formatted time from minutes
export function getFormattedTime(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainMinutes = minutes - hours * 60;
  const now = new Date();
  now.setHours(hours);
  now.setMinutes(remainMinutes);

  return moment(now).format("hh:mm a");
}

// convert number to string
export function getMatchingString(key: number) {
  let text = "";
  if (key == 1) {
    text = "First";
  } else if (key == 2) {
    text = "Second";
  } else if (key == 3) {
    text = "Third";
  } else if (key == 4) {
    text = "Fourth";
  } else if (key == 5) {
    text = "Fifth";
  } else if (key == 6) {
    text = "Sixth";
  } else if (key == 7) {
    text = "Seventh";
  } else if (key == 8) {
    text = "Eighth";
  } else if (key == 9) {
    text = "Nineth";
  } else if (key == 10) {
    text = "Tenth";
  } else if (key == 11) {
    text = "Eleventh";
  } else if (key == 12) {
    text = "Twelveth";
  } else if (key == 13) {
    text = "Thirteenth";
  } else if (key == 14) {
    text = "Fourteenth";
  } else if (key == 15) {
    text = "Fifteenth";
  } else if (key == 16) {
    text = "Sixteenth";
  } else if (key == 17) {
    text = "Seventeenth";
  } else if (key == 18) {
    text = "Eighteenth";
  } else if (key == 19) {
    text = "Nineteenth";
  } else if (key == 20) {
    text = "Twentyth";
  }
  return text;
}

export function getOfferDescription(offer: RestaurantItem["offers"][0]) {
  let offerTitle = "";
  let offerDescription = "";
  const offerTerms: string[] = [];

  if (offer.offer.offerType == "amountBasedDiscount") {
    if (
      offer.offer.amountBasedDiscount &&
      (offer.offer.amountBasedDiscount?.length ?? 0) > 0
    ) {
      const amountBasedDiscount = offer.offer.amountBasedDiscount[0];
      if (amountBasedDiscount.discountType == "percentage") {
        offerTitle = `${amountBasedDiscount.discountValue}% Flat Discount`;
        offerDescription = `Get flat ${amountBasedDiscount.discountValue}% discount on orders above ₹${amountBasedDiscount.minOrderValue}.`;
        if ((amountBasedDiscount.capping ?? 0) > 0) {
          offerDescription += `(upto ₹${amountBasedDiscount.capping})`;
        }
      } else {
        offerTitle = `₹${amountBasedDiscount.discountValue} Flat Discount`;
        offerDescription = `Get flat ₹${amountBasedDiscount.discountValue} discount on orders above ₹${amountBasedDiscount.minOrderValue}.`;
      }

      offerTerms.push(
        `Min. order value required is ₹${amountBasedDiscount["minOrderValue"]}`
      );
      if (!offer.offer.allowMultiDiscount) {
        offerTerms.push("This offer cannot be clubbed with other offers");
      }
      if (amountBasedDiscount["capping"] > 0) {
        offerTerms.push(
          `Max. discount amount is ₹${amountBasedDiscount["capping"]}`
        );
      }
      //offerTerms.add("Offer valid till 30-04-2025 11:59 pm");
      offerTerms.push("Other restaurant terms may also apply");
    }
  } else if (offer.offer.offerType == "amountBasedComplimentary") {
    if (
      offer.offer.amountBasedComplimentary &&
      (offer.offer.amountBasedComplimentary?.length ?? 0) > 0
    ) {
      const amountBasedComplimentary = offer.offer.amountBasedComplimentary[0];
      offerTitle = "Get a Complimentary Menu Item";
      offerDescription = `Get a free complimentary menu item on orders above ₹${amountBasedComplimentary["minOrderValue"]}.`;

      offerTerms.push(
        `Min. order value required is ₹${amountBasedComplimentary["minOrderValue"]}`
      );
      if (!offer.offer.allowMultiDiscount) {
        offerTerms.push("This offer cannot be clubbed with other offers");
      }
      offerTerms.push("Only one item can be added as complimentary");
      //offerTerms.add("Offer valid till 30-04-2025 11:59 pm");
      offerTerms.push("Other restaurant terms may also apply");
    }
  } else if (offer.offer.offerType == "itemBasedDiscount") {
    if (
      offer.offer.itemBasedDiscount &&
      (offer.offer.itemBasedDiscount?.length ?? 0) > 0
    ) {
      const itemBasedDiscount = offer.offer.itemBasedDiscount[0];
      const offerItems = itemBasedDiscount.baseItems
        ?.map((mi) => mi.item?.name)
        ?.join(", ");

      if (itemBasedDiscount["discountType"] == "percentage") {
        offerTitle = "Flat Discount on Menu Items";
        offerDescription = `Get flat ${itemBasedDiscount["discountValue"]}% discount on ${offerItems}.`;
        if (itemBasedDiscount["capping"] ?? 0 > 0) {
          offerDescription += ` (upto ₹${itemBasedDiscount["capping"]})`;
        }
      } else {
        offerTitle = "Flat Discount on Menu Items";
        offerDescription = `Get flat ₹${itemBasedDiscount["discountValue"]} discount on ${offerItems}.`;
      }

      offerTerms.push("Offer applicable only on specific mentioned menu items");
      if (!offer.offer.allowMultiDiscount) {
        offerTerms.push("This offer cannot be clubbed with other offers");
      }
      // offerTerms.add('Offer valid till 30-04-2025 11:59 pm');
      offerTerms.push("Other restaurant terms may also apply");
    }
  } else if (offer.offer.offerType == "itemBasedComplimentary") {
    if (
      offer.offer.itemBasedComplimentary &&
      (offer.offer.itemBasedComplimentary?.length ?? 0) > 0
    ) {
      const itemBasedComplimentary = offer.offer.itemBasedComplimentary[0];
      const offerItems = itemBasedComplimentary.baseItems
        ?.map((mi) => mi.item?.name)
        ?.join(", ");

      if (itemBasedComplimentary["complimentType"] == "buy_one_get_one") {
        offerTitle = "Buy one get one";
        offerDescription = `Buy ${
          itemBasedComplimentary["applyOnQty"]
        } quanity of ${offerItems} and get ${
          itemBasedComplimentary["complimentQty"]
        } ${
          itemBasedComplimentary["complimentQty"] == 1
            ? "quantity"
            : "quantities"
        } for FREE`;
      }

      offerTerms.push("Offer applicable only on specific mwntioned menu items");
      if (!offer.offer.allowMultiDiscount) {
        offerTerms.push("This offer cannot be clubbed with other offers");
      }
      // offerTerms.add('Offer valid till 30-04-2025 11:59 pm');
      offerTerms.push("Other restaurant terms may also apply");
    }
  }

  return { offerTitle, offerDescription, offerTerms };
}
