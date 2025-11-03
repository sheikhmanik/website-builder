import MenuItemCard from "./menu_item_card";
import { RestaurantMenu } from "../../order-online/types";
import Image from "next/image";
import { FC } from "react";
import { IoClose } from "react-icons/io5";

type Props = {
  item: RestaurantMenu["items"][0];
  restaurantId: string;
  brandId: string;
  restaurantName: string;
  location: string;
  onChooseOrderType: () => void;
  onClose: () => void;
};

const LargeMenuItemCard: FC<Props> = ({
  item,
  restaurantId,
  brandId,
  restaurantName,
  location,
  onChooseOrderType,
  onClose,
}) => {
  return (
    <div className="fixed bg-black/50 w-full h-dvh left-0 top-0 z-50">
      <div className="bg-white w-full absolute left-0 bottom-0">
        <div className="relative w-full max-h-[280px] overflow-hidden">
          <Image
            src={item.photoUrl!}
            width={100}
            height={100}
            alt=""
            className="w-full h-auto object-cover"
          />
          <button
            className="bg-white p-1 rounded-full absolute right-5 top-5 z-50"
            onClick={() => onClose()}
          >
            <IoClose size={25} color="#000" />
          </button>
        </div>
        <div className="mx-3">
          <MenuItemCard
            key={item.id}
            {...{
              item: { ...item, photoUrl: "" },
              restaurantId: restaurantId,
              restaurantName: restaurantName,
              brandId: brandId,
              location: location,
              onChooseOrderType: () => {
                onChooseOrderType();
              },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default LargeMenuItemCard;
