"use client";
import { IoClose } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineMail } from "react-icons/md";
import { MdOutlineKey } from "react-icons/md";
import { signIn, signOut, useSession } from "next-auth/react";
import { FaCaretDown, FaPhoneAlt, FaRegUser } from "react-icons/fa";
import Link from "next/link";
import { FC, useMemo, useState } from "react";
import { getCountryCodes } from "@/utils";
import { CountryCode, getExampleNumber } from "libphonenumber-js";
import examples from "libphonenumber-js/mobile/examples";
import CountryCodeSearchPopup from "./country_code_search";
import { toast } from "react-toastify";
import { getLoginOtp, verifyLoginOtp } from "@/api";
import { useUser } from "@/context/user_context";

type Props = {
  onClose: () => void;
  onShowSignup: () => void;
  inlineWindow?: boolean;
};

const WebLogin: FC<Props> = ({ onClose, onShowSignup, inlineWindow }) => {
  const [loading, setLoading] = useState(false);
  const [useEmailLogin, setUseEmailLogin] = useState(true);
  //const [showPinBox, setShowPinBox] = useState(false);
  const [code, setCode] = useState("91");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [showCodeSearch, setShowCodeSearch] = useState(false);
  const [id, setId] = useState("");
  const [otp, setOtp] = useState("");
  const { data: session } = useSession();
  const codes = getCountryCodes();
  const { setLogin } = useUser();

  const placeHolder = useMemo(() => {
    const cc = getCountryCodes().find((c) => c.dial_code == code)?.code;
    if (cc) {
      const exampleNumber = getExampleNumber(cc as CountryCode, examples);
      const result = exampleNumber?.formatNational();
      if (result && result.indexOf("0") == 0) {
        return result.replace("0", "");
      }
      return result;
    }
    return "Enter phone number";
  }, [code]);

  const handleSendOtp = async () => {
    if (useEmailLogin) {
      if (!email) {
        toast.error("Email is required");
        return;
      }

      setLoading(true);
      const resp = await getLoginOtp({
        code,
        username: email,
        isEmailLogin: true,
      });

      if (resp.id) {
        // Success. Show OTP
        setId(resp.id);
      } else {
        toast.error(resp.message ?? "Invalid request found");
      }
      setLoading(false);
    } else {
      if (!mobile) {
        toast.error("Mobile number is required");
        return;
      }
      setLoading(true);
      const resp = await getLoginOtp({
        code,
        username: mobile,
        isEmailLogin: false,
      });

      if (resp.id) {
        // Success. Show OTP
        setId(resp.id);
      } else {
        toast.error(resp.message ?? "Invalid request found");
      }
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    setLoading(true);
    const resp = await verifyLoginOtp({
      id,
      otp,
      isEmailLogin: useEmailLogin,
    });

    if (resp.id) {
      // Success. Update Login
      setLogin(resp.id, resp.name);
      onClose();
    } else {
      toast.error(resp.message ?? "Invalid request found");
    }
    setLoading(false);
  };

  return (
    <div
      className={
        inlineWindow
          ? "w-full"
          : "fixed w-full h-dvh bg-black/30 left-0 top-0 z-50"
      }
    >
      <div className="bg-white h-full overflow-auto w-[95%] max-w-[500px] mx-auto py-10 px-5">
        {!inlineWindow && (
          <div className="flex flex-row items-center">
            <h3 className="flex-1 text-lg font-bold">Login</h3>
            <IoClose size={25} color="#000" onClick={() => onClose()} />
          </div>
        )}
        <p
          className={
            inlineWindow
              ? "text-base font-medium text-center"
              : "text-base font-medium text-center mt-7"
          }
        >
          Don&apos;t have an account?{" "}
          <button
            onClick={() => onShowSignup()}
            className="text-fuviiblue underline"
          >
            Sign up
          </button>
        </p>
        <button
          onClick={() => signIn("google")}
          className="flex flex-row items-center mx-auto gap-3 border-solid border-[1px] border-fuviiblue rounded-md px-10 py-3.5 cursor-pointer mt-7"
        >
          <FcGoogle size={22} />
          <p className="text-base font-medium text-black">Login with Google</p>
        </button>
        <div className="w-full relative mt-7">
          <p className="text-center text-sm font-medium text-black/50 bg-white px-1.5 z-10 w-fit mx-auto relative">
            OR
          </p>
          <div className="h-[1px] bg-black/30 absolute w-full top-1/2 -translate-y-1/2"></div>
        </div>
        <div className="mt-7 flex flex-col gap-3.5">
          {id ? (
            <>
              <div className="bg-fuviigreen/30 p-3.5 rounded-md">
                <p className="text-sm text-fuviigreen font-medium">
                  Enter the OTP send to your{" "}
                  {useEmailLogin ? "email" : "mobile number"}
                </p>
              </div>
              <div className="flex flex-row gap-3 items-center bg-black/10 rounded-sm py-3 px-5">
                <MdOutlineKey size={25} color="#000" />
                <div className="flex flex-col flex-1 gap-[2px]">
                  <p className="text-sm font-normal text-black">
                    Enter {useEmailLogin ? "Email" : "Mobile"} OTP
                  </p>
                  <input
                    type="PIN"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="*********"
                    className="text-lg font-medium text-black border-solid border-b-[1px] border-b-black/20 placeholder-black/25"
                  />
                </div>
              </div>
              <button
                onClick={() => handleLogin()}
                className="w-full bg-fuviiblue py-3 rounded-md text-lg font-medium text-white cursor-pointer"
              >
                Login
              </button>
            </>
          ) : (
            <>
              {useEmailLogin ? (
                <>
                  <div className="flex flex-row gap-3 items-center bg-black/10 rounded-sm py-3 px-5">
                    <MdOutlineMail size={25} color="#000" />
                    <div className="flex flex-col flex-1 gap-[2px]">
                      <p className="text-sm font-normal text-black">
                        Your Email
                      </p>
                      <input
                        type="text"
                        placeholder="abc@mail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="text-lg font-medium text-black border-solid border-b-[1px] border-b-black/20 placeholder-black/25"
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => setUseEmailLogin(false)}
                    className="text-sm text-fuviiblue text-left cursor-pointer hover:underline"
                  >
                    Login with Mobile Number
                  </button>
                </>
              ) : (
                <>
                  <div className="flex flex-row gap-3 items-center bg-black/10 rounded-sm py-3 px-5">
                    <FaPhoneAlt size={20} color="text-black" />
                    <div className="flex flex-col flex-1 gap-[2px]">
                      <p className={`text-sm font-normal text-black`}>
                        Your Mobile No.
                      </p>
                      <div className="flex flex-row items-center w-full gap-3.5">
                        <button
                          type="button"
                          onClick={() => setShowCodeSearch(true)}
                          className="border-solid border-b-[1px] border-b-black/20 text-lg font-medium flex flex-row items-center gap-1"
                        >
                          <p>{code}</p>
                          <FaCaretDown className="text-sm text-black" />
                        </button>
                        <input
                          type="text"
                          value={mobile}
                          onChange={(e) => {
                            setMobile(e.target.value);
                            //setError((prev) => ({ ...prev, mobile: "" }));
                          }}
                          placeholder={placeHolder}
                          className="text-lg font-medium text-black border-solid border-b-[1px] border-b-black/20 flex-1 placeholder-black/25"
                        />
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setUseEmailLogin(true)}
                    className="text-sm text-fuviiblue text-left cursor-pointer hover:underline"
                  >
                    Login with Email
                  </button>
                </>
              )}
              <button
                onClick={() => handleSendOtp()}
                className="w-full bg-fuviiblue py-3 rounded-md text-lg font-medium text-white cursor-pointer"
              >
                Send {useEmailLogin ? "Email" : "Mobile"} OTP
              </button>
            </>
          )}
        </div>
      </div>
      {showCodeSearch && (
        <CountryCodeSearchPopup
          items={codes}
          onClose={() => setShowCodeSearch(false)}
          onSelectItem={(item) => {
            setCode(item.dial_code);
            setShowCodeSearch(false);
          }}
        />
      )}
    </div>
  );
};

export default WebLogin;
