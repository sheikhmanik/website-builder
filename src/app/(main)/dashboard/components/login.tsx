"use client";
import { validateLogin } from "../api";
//import Logo from "@/assets/images/logo.svg";
import Image from "next/image";
import { useState } from "react";
import { toast } from "react-toastify";

type Props = {
  onLogin: (token: string) => void;
};

export default function Login({ onLogin }: Props) {
  const [loading, setLoding] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async () => {
    setLoding(true);
    const resp = await validateLogin(username, password);
    setLoding(false);

    if (resp.status == 200 && resp.token) {
      onLogin(resp.token);
    } else {
      toast("Invalid request found", { type: "error" });
    }
  };

  return (
    <div className="w-full h-dvh flex flex-col sm:flex-row gap-5">
      <div className="bg-fuviiblue sm:flex-1 flex items-center justify-center">
        <img
          src="/images/logo_white.svg"
          alt="Fuvii"
          width={100}
          height={100}
          className="w-[60px] py-4 sm:py-0 sm:w-[40%] h-auto"
        />
      </div>
      <div className="flex-[2.5] p-5 flex items-center justify-center">
        <div className="w-full sm:max-w-[60%] border-solid border-[1px] border-black/20 rounded-lg p-7">
          <h2 className="text-lg font-bold text-primarydark">Login</h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSubmit();
            }}
          >
            <div className="relative float-label-input mt-5">
              <input
                type="text"
                id="username"
                name="username"
                placeholder=""
                className="block w-full bg-white focus:outline-none focus:shadow-outline border-solid border-[1px] border-[#292929]/30 rounded-md py-5 px-5 appearance-none leading-normal focus:border-blue-400"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <label
                htmlFor="Username (Email)"
                className="absolute top-5 left-2 text-gray-400 pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
              >
                Username (Email)
              </label>
              {/* <p className="text-sm font-normal text-red-600 mt-1">Enter valid business name</p> */}
            </div>
            <div className="relative float-label-input mt-5">
              <input
                type="password"
                id="password"
                name="password"
                placeholder=""
                className="block w-full bg-white focus:outline-none focus:shadow-outline border-solid border-[1px] border-[#292929]/30 rounded-md py-5 px-5 appearance-none leading-normal focus:border-blue-400"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                required
              />
              <label
                htmlFor="Password"
                className="absolute top-5 left-2 text-gray-400 pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
              >
                Password
              </label>
            </div>

            <div className="flex mt-6">
              <button
                type="submit"
                className="text-white font-semibold text-base w-full py-3.5 rounded-md bg-fuviiblue uppercase hover:bg-black"
              >
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
