import { IoClose } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineMail } from "react-icons/md";
import { MdOutlineKey } from "react-icons/md";
import { FaCaretDown, FaCheck, FaRegUser } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import Link from "next/link";
import { getCountryCodes } from "@/utils/index";
import { FC, useEffect, useMemo, useState } from "react";
import {
  getCountryPhoneCode,
  registerUser,
  verifyUserEmailOtp,
  verifyUserMobileOtp,
} from "@/api/index";
import parsePhoneNumberFromString, { CountryCode } from "libphonenumber-js";
import { getExampleNumber } from "libphonenumber-js";
import examples from "libphonenumber-js/examples.mobile.json";
import { signIn, signOut, useSession } from "next-auth/react";
import { toast } from "react-toastify";
import CountryCodeSearchPopup from "./country_code_search";
import { Sign } from "crypto";
import { useUser } from "@/context/user_context";

type Props = {
  onClose: () => void;
  onShowLogin: () => void;
};

const Signup: FC<Props> = ({ onClose, onShowLogin }) => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("91");
  const [mobile, setMobile] = useState("");
  const [showCodeSearch, setShowCodeSearch] = useState(false);
  const [error, setError] = useState<{
    name?: string;
    email?: string;
    mobile?: string;
    emailOtp?: string;
    mobileOtp?: string;
  }>({});
  const [userId, setUserId] = useState<string | null>(null);
  const [verifyEmail, setVerifyEmail] = useState(false);
  const [emailOtp, setEmailOtp] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);
  const [verifyMobile, setVerifyMobile] = useState(false);
  const [mobileOtp, setMobileOtp] = useState("");
  const [mobileVerified, setMobileVerified] = useState(false);
  const { data: session } = useSession();
  const { setLogin } = useUser();
  const codes = getCountryCodes();

  useEffect(() => {
    const getPhoneCode = async () => {
      const resp = await getCountryPhoneCode();
      if (resp && resp.phoneCode) {
        setCode(resp.phoneCode.toString());
      }
    };
    // Find phonw code using IP address
    getPhoneCode();
  }, []);

  useEffect(() => {
    if (session && session.user?.email) {
      setName(session.user.name!);
      setEmail(session.user.email!);
      setEmailVerified(true);
    }
  }, [session]);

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

  function isValidPhoneNumber(phone: string) {
    const phoneNumber = parsePhoneNumberFromString(phone);
    return phoneNumber?.isValid() || false;
  }

  function isValidEmail(userEmail: string) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(userEmail);
  }

  const onSubmit = async () => {
    if (loading) return;

    let errName = "";
    if (!name || name.length < 2) {
      errName = "Name must have atleast 2 characters";
    }

    let errEmail = "";
    if (!email || !isValidEmail(email)) {
      errEmail = "Valid email required";
    }

    let errMobile = "";
    if (!mobile || !isValidPhoneNumber(`+${code}${mobile}`)) {
      errMobile = "Valid mobile number required";
    }

    if (errName || errEmail || errMobile) {
      setError({
        name: errName,
        email: errEmail,
        mobile: errMobile,
      });
      return;
    }

    // Register user & send OTP to email & mobile
    setLoading(true);
    const resp: { id?: string; message?: string } = await registerUser({
      name,
      email,
      code,
      mobile,
    });
    setLoading(false);

    if (resp.id) {
      setUserId(resp.id);
      setVerifyEmail(true);
      setVerifyMobile(true);
    } else {
      toast.error(resp.message ?? "Invalid request found");
    }
  };

  const onVerifyEmail = async () => {
    setError((prev) => ({ ...prev, mobileOtp: "" }));
    if (!userId) {
      setError((prev) => ({ ...prev, emailOtp: "Invalid request found" }));
      return;
    }

    if (!emailOtp) {
      setError((prev) => ({ ...prev, emailOtp: "Valid OTP required" }));
      return;
    }

    setLoading(true);
    const resp: { status: number; message: string } = await verifyUserEmailOtp({
      id: userId,
      otp: emailOtp,
    });

    if (resp.status == 200) {
      setEmailOtp("");
      setEmailVerified(true);
    } else {
      setError((prev) => ({ ...prev, emailOtp: resp.message }));
    }
    setLoading(false);
  };

  const onVerifyMobile = async () => {
    setError((prev) => ({ ...prev, mobileOtp: "" }));
    if (!userId) {
      setError((prev) => ({ ...prev, mobileOtp: "Invalid request found" }));
      return;
    }

    if (!mobileOtp) {
      setError((prev) => ({ ...prev, mobileOtp: "Valid OTP required" }));
      return;
    }

    setLoading(true);
    const resp: { status: number; message: string } = await verifyUserMobileOtp(
      {
        id: userId,
        otp: mobileOtp,
      }
    );

    if (resp.status == 200) {
      setMobileOtp("");
      setMobileVerified(true);
    } else {
      setError((prev) => ({ ...prev, mobileOtp: resp.message }));
    }
    setLoading(false);
  };

  useEffect(() => {
    if (emailVerified && mobileVerified) {
      // Close window
      if (!userId) return;

      setLogin(userId, name);
      onClose();
    }
  }, [emailVerified, mobileVerified]);

  return (
    <div className="fixed w-full h-dvh bg-black/30 left-0 top-0 z-50">
      <div className="bg-white h-full overflow-auto w-[95%] max-w-[500px] mx-auto py-10 px-5">
        <div className="flex flex-row items-center">
          <h3 className="flex-1 text-lg font-bold">Sign Up</h3>
          <IoClose size={25} color="#000" onClick={() => onClose()} />
        </div>
        {!session && !verifyEmail && !verifyMobile && (
          <>
            <p className="text-base font-medium text-center mt-7">
              Already have an account?{" "}
              <button
                onClick={() => onShowLogin()}
                className="text-fuviiblue underline"
              >
                Log in
              </button>
            </p>
            <button
              onClick={() => signIn("google")}
              className="flex flex-row items-center mx-auto gap-3 border-solid border-[1px] border-fuviiblue rounded-md px-10 py-3.5 cursor-pointer mt-7"
            >
              <FcGoogle size={22} />
              <p className="text-base font-medium text-black">
                Sign up with Google
              </p>
            </button>
            <div className="w-full relative mt-7">
              <p className="text-center text-sm font-medium text-black/50 bg-white px-1.5 z-10 w-fit mx-auto relative">
                OR
              </p>
              <div className="h-[1px] bg-black/30 absolute w-full top-1/2 -translate-y-1/2"></div>
            </div>
          </>
        )}
        <div className="mt-7 flex flex-col gap-3.5">
          {!session && !verifyEmail && !verifyMobile && (
            <>
              <div className="flex flex-row gap-3 items-center bg-black/10 rounded-sm py-3 px-5">
                <FaRegUser
                  size={22}
                  className={`${error.name ? "text-red-500" : "text-black"}`}
                />
                <div className="flex flex-col flex-1 gap-[2px]">
                  <p
                    className={`text-sm font-normal ${
                      error.name ? "text-red-500" : "text-black"
                    }`}
                  >
                    Your Name
                  </p>
                  <input
                    type="text"
                    placeholder="Jane Smith"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setError((prev) => ({ ...prev, name: "" }));
                    }}
                    className="text-lg font-medium text-black border-solid border-b-[1px] border-b-black/20 placeholder-black/25"
                  />
                  {error.name && (
                    <p className="text-xs text-red-500 mt-1">{error.name}</p>
                  )}
                </div>
              </div>
              <div className="flex flex-row gap-3 items-center bg-black/10 rounded-sm py-3 px-5">
                <MdOutlineMail
                  size={25}
                  color={`${error.email ? "text-red-500" : "text-black"}`}
                />
                <div className="flex flex-col flex-1 gap-[2px]">
                  <p
                    className={`text-sm font-normal ${
                      error.email ? "text-red-500" : "text-black"
                    }`}
                  >
                    Your Email
                  </p>
                  <input
                    type="text"
                    placeholder="abc@mail.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError((prev) => ({ ...prev, email: "" }));
                    }}
                    className="text-lg font-medium text-black border-solid border-b-[1px] border-b-black/20 placeholder-black/25"
                  />
                  {error.email && (
                    <p className="text-xs text-red-500 mt-1">{error.email}</p>
                  )}
                </div>
              </div>
            </>
          )}

          {!verifyEmail && !verifyMobile && (
            <div className="flex flex-row gap-3 items-center bg-black/10 rounded-sm py-3 px-5">
              <FaPhoneAlt
                size={20}
                color={`${error.mobile ? "text-red-500" : "text-black"}`}
              />
              <div className="flex flex-col flex-1 gap-[2px]">
                <p
                  className={`text-sm font-normal ${
                    error.mobile ? "text-red-500" : "text-black"
                  }`}
                >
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
                      setError((prev) => ({ ...prev, mobile: "" }));
                    }}
                    placeholder={placeHolder}
                    className="text-lg font-medium text-black border-solid border-b-[1px] border-b-black/20 flex-1 placeholder-black/25"
                  />
                </div>
                {error.mobile && (
                  <p className="text-xs text-red-500 mt-1">{error.mobile}</p>
                )}
              </div>
            </div>
          )}

          {(verifyEmail || verifyMobile) && (
            <h3 className="text-base font-medium text-black">
              Verify Your Account
            </h3>
          )}

          {verifyEmail && (
            <div className="flex flex-row gap-3 items-center bg-black/10 rounded-sm py-3 px-5">
              <MdOutlineMail
                size={25}
                color={`${error.emailOtp ? "text-red-500" : "text-black"}`}
              />
              <div className="flex flex-col flex-1 gap-[2px]">
                <p
                  className={`text-sm font-normal ${
                    error.emailOtp ? "text-red-500" : "text-black"
                  }`}
                >
                  Enter OTP sent to your Email
                </p>
                <div className="flex flex-row gap-5">
                  <input
                    type="text"
                    placeholder="****"
                    value={emailOtp}
                    onChange={(e) => {
                      setEmailOtp(e.target.value);
                      setError((prev) => ({ ...prev, emailOtp: "" }));
                    }}
                    className="text-lg font-medium text-black border-solid border-b-[1px] border-b-black/20 flex-1 placeholder-black/25"
                  />
                  {emailVerified ? (
                    <button className="text-xs font-medium text-white bg-fuviigreen rounded-sm px-5 py-2 cursor-pointer flex flex-row items-center gap-1.5">
                      <FaCheck size={12} color="#fff" />
                      <span>Verified</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => onVerifyEmail()}
                      className="text-xs font-medium text-white bg-fuviiblue rounded-sm px-5 py-2 cursor-pointer"
                    >
                      {loading ? "Loading..." : "Verify"}
                    </button>
                  )}
                </div>
                {error.emailOtp && (
                  <p className="text-xs text-red-500 mt-1">{error.emailOtp}</p>
                )}
              </div>
            </div>
          )}

          {verifyMobile && (
            <div className="flex flex-row gap-3 items-center bg-black/10 rounded-sm py-3 px-5">
              <FaPhoneAlt
                size={20}
                color={`${error.mobileOtp ? "text-red-500" : "text-black"}`}
              />
              <div className="flex flex-col flex-1 gap-[2px]">
                <p
                  className={`text-sm font-normal ${
                    error.mobileOtp ? "text-red-500" : "text-black"
                  }`}
                >
                  Enter OTP sent to your Mobile
                </p>
                <div className="flex flex-row gap-5">
                  <input
                    type="text"
                    placeholder="****"
                    value={mobileOtp}
                    onChange={(e) => {
                      setMobileOtp(e.target.value);
                      setError((prev) => ({ ...prev, mobileOtp: "" }));
                    }}
                    className="text-lg font-medium text-black border-solid border-b-[1px] border-b-black/20 flex-1 placeholder-black/25"
                  />
                  {mobileVerified ? (
                    <button className="text-xs font-medium text-white bg-fuviigreen rounded-sm px-5 py-2 cursor-pointer flex flex-row items-center gap-1.5">
                      <FaCheck size={12} color="#fff" />
                      <span>Verified</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => onVerifyMobile()}
                      className="text-xs font-medium text-white bg-fuviiblue rounded-sm px-5 py-2 cursor-pointer"
                    >
                      {loading ? "Loading..." : "Verify"}
                    </button>
                  )}
                </div>
                {error.mobileOtp && (
                  <p className="text-xs text-red-500 mt-1">{error.mobileOtp}</p>
                )}
              </div>
            </div>
          )}

          {!verifyEmail && !verifyMobile && (
            <>
              <button
                className="w-full bg-fuviiblue py-3 rounded-md text-lg font-medium text-white cursor-pointer"
                onClick={() => onSubmit()}
              >
                {loading ? "Loading..." : "Sign Up"}
              </button>
              <p className="text-xs text-black text-center">
                By continuing, you agree to our{" "}
                <Link
                  href={"/terms"}
                  target="_blank"
                  className="text-fuviiblue underline"
                >
                  Terms of use
                </Link>{" "}
                and{" "}
                <Link
                  href={"/privacypolicy"}
                  target="_blank"
                  className="text-fuviiblue underline"
                >
                  Privacy Policy
                </Link>
                , and consent to receive emails from Fuvii, including account
                updates and promotional offers. You can unsubscribe anytime .
              </p>
            </>
          )}

          {session && (
            <button
              onClick={() => signOut()}
              className="text-xs text-fuviiblue underline"
            >
              Logout
            </button>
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

export default Signup;
