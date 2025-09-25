"use client";
import HomePage from "./components/home_page";
import { FC } from "react";

type Props = {
  restaurantId: string;
  brandId: string;
  orderTypeId?: string;
};

const Home: FC<Props> = ({ restaurantId, brandId, orderTypeId }) => {
  //const Home: FC<Props> = () => {
  return (
    <>
      <HomePage
        restaurantId={restaurantId || "cm2yr7k0b05lzu078hao7ngxv"}
        brandId={brandId || "cm1wdlft100a5u0j8w7dke35y"}
        orderTypeId={orderTypeId || "takeout"}
      />
    </>
  );
};

export default Home;
