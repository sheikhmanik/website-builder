import useStateProvider from "../../order-online/store/state_provider";
import Link from "next/link";
import { FC } from "react";
import {
  MdOutlinePayment,
  MdOutlineRestaurantMenu,
  MdOutlineShop2,
} from "react-icons/md";
import { MdOutlineVerified } from "react-icons/md";
import { CiHome } from "react-icons/ci";
import { useRouter } from "next/navigation";

type Props = {
  activeTab: "reviews" | "menu" | "cart" | "payment" | null;
};

const MenuPageFooter: FC<Props> = ({ activeTab }) => {
  const groupId = useStateProvider((state) => state.groupId);
  const restaurantId = useStateProvider((state) => state.restaurantId);
  const brandId = useStateProvider((state) => state.brandId);
  const tableName = useStateProvider((state) => state.tableName);
  const orderType = useStateProvider((state) => state.orderType);
  const { push } = useRouter();

  return (
    <div className="w-full flex flex-row items-center gap-4 border-solid border-t-[1px] border-[#ccc] p-3">
      {/* <Link href={"/"} className="flex flex-col flex-1 items-center">
        <CiHome size={20} color="#999" />
        <p className="text-xs text-[#999]">Home</p>
      </Link> */}
      {/* <Link
        href={`/order/reviews?restaurantId=${restaurantId}&brandId=${brandId}`}
        className="flex flex-col flex-1 items-center"
      >
        <MdOutlineVerified
          size={20}
          className={`${
            activeTab == "reviews" ? "text-fuviiblue" : "text-[#999]"
          }`}
        />
        <p
          className={`text-xs ${
            activeTab == "reviews" ? "text-fuviiblue" : "text-[#999]"
          }`}
        >
          Reviews
        </p>
      </Link> */}
      <button
        //href={`/interactive-dining/demo/order/?restaurantId=${restaurantId}&brandId=${brandId}&orderType=${orderType}&tableName=${tableName}`}
        onClick={() => {
          const loc = document.location.href;
          push(loc.replace("/cart", "").replace("/payment", ""));
        }}
        className="flex flex-col flex-1 items-center"
      >
        <MdOutlineRestaurantMenu
          size={20}
          className={`${
            activeTab == "menu" ? "text-fuviiblue" : "text-[#999]"
          }`}
        />
        <p
          className={`text-xs ${
            activeTab == "menu" ? "text-fuviiblue" : "text-[#999]"
          }`}
        >
          Menu
        </p>
      </button>
      <button
        //href={`/interactive-dining/demo/order/cart?restaurantId=${restaurantId}&brandId=${brandId}&orderType=${orderType}&tableName=${tableName}`}
        onClick={() => {
          const loc = document.location.href;
          push(loc.replace("/payment", "").replace("/order", "/order/cart"));
        }}
        className="flex flex-col flex-1 items-center"
      >
        <MdOutlineShop2
          size={20}
          className={`${
            activeTab == "cart" ? "text-fuviiblue" : "text-[#999]"
          }`}
        />
        <p
          className={`text-xs ${
            activeTab == "cart" ? "text-fuviiblue" : "text-[#999]"
          }`}
        >
          Cart
        </p>
      </button>
      <button
        //href={`/interactive-dining/demo/order/payment?restaurantId=${restaurantId}&brandId=${brandId}&orderType=${orderType}&tableName=${tableName}`}
        onClick={() => {
          const loc = document.location.href;
          push(loc.replace("/cart", "").replace("/order", "/order/payment"));
        }}
        className="flex flex-col flex-1 items-center"
      >
        <MdOutlinePayment
          size={20}
          className={`${
            activeTab == "payment" ? "text-fuviiblue" : "text-[#999]"
          }`}
        />
        <p
          className={`text-xs ${
            activeTab == "payment" ? "text-fuviiblue" : "text-[#999]"
          }`}
        >
          Payment
        </p>
      </button>
    </div>
  );
};

export default MenuPageFooter;
