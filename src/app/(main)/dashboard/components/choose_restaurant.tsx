"use client";
import { Dispatch, FC, SetStateAction } from "react";
import { MdArrowForwardIos } from "react-icons/md";
import { Restaurant } from "../types";
//import Logo from "@/assets/images/logo.svg";
import Image from "next/image";

type Props = {
  restaurants: Restaurant[];
  setRestaurant: Dispatch<SetStateAction<Restaurant | null>>;
};

const ChooseRestaurant: FC<Props> = ({ restaurants, setRestaurant }) => {
  return (
    <div className="fixed w-full h-dvh left-0 top-0 flex flex-col lg:flex-row gap-5">
      <div className="bg-fuviiblue flex-1 flex items-center justify-center">
        <img
          src="/images/logo_white.svg"
          alt="Fuvii"
          width={100}
          height={100}
          className="w-[60px] py-4 sm:py-0 sm:w-[40%] h-auto"
        />
      </div>
      <div className="sm:flex-[2.5] h-full overflow-auto ">
        <div className="bg-white rounded-md p-4 sm:w-[50%] sm:max-w-[500px]">
          <h2 className="text-lg font-semibold px-3.5 underline">
            Choose Restaurant
          </h2>
          <div className="flex flex-col">
            {restaurants?.map((r) => (
              <div
                key={r.id}
                className="border-solid border-b-[1px] border-b-gray-300 py-3.5 px-3.5 flex flex-row items-center cursor-pointer hover:bg-blue-400/30"
                onClick={() => setRestaurant(r)}
              >
                <div className="flex-1">
                  <h3 className="text-base font-medium capitalize">
                    {r.name.toLowerCase()}
                  </h3>
                  <p className="text-sm">{r.area}</p>
                </div>
                <MdArrowForwardIos size={20} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChooseRestaurant;
