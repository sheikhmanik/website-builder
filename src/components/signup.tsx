import { IoClose } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineMail } from "react-icons/md";
//import { MdOutlineKey } from "react-icons/md";
import { FaCaretDown, FaCheck, FaRegUser } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import Link from "next/link";
import { getCountryCodes } from "@/utils/index";
import { getNames } from "country-list";
import { FC, useEffect, useMemo, useRef, useState } from "react";
import {
  getCountryPhoneCode,
  registerUser,
  verifyUserEmailOtp,
  verifyUserMobileOtp,
  createBusiness,
  createBrand,
  createRestaurant,
  resendEmailOtp,
  resendMobileOtp,
  getBusiness,
  getBrand,
} from "@/api/index";
import parsePhoneNumberFromString, { CountryCode } from "libphonenumber-js";
import { getExampleNumber } from "libphonenumber-js";
import examples from "libphonenumber-js/examples.mobile.json";
import { signIn, signOut, useSession } from "next-auth/react";
import { toast } from "react-toastify";
import CountryCodeSearchPopup from "./country_code_search";
//import { Sign } from "crypto";
import { useUser } from "@/context/user_context";
//import { Info } from "lucide-react";
import { useRouter } from "next/navigation";

type Props = {
  onClose: () => void;
  onShowLogin: () => void;
  inlineWindow?: boolean;
};

const Signup: FC<Props> = ({ onClose, onShowLogin, inlineWindow }) => {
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
  const [enableResendEmailOtp, setEnableResendEmailOtp] = useState(false);
  const [enableResendMobileOtp, setEnableResendMobileOtp] = useState(false);
  const [emailCounter, setEmailCounter] = useState(0);
  const [mobileCounter, setMobileCounter] = useState(0);
  const [businessId, setBusinessId] = useState<string | null>(null);
  const [setupBusiness, setSetupBusiness] = useState(false);
  const [brandId, setBrandId] = useState<string | null>(null);
  const [setupBrand, setSetupBrand] = useState(false);
  const [setupRestaurant, setSetupRestaurant] = useState(false);
  const [signupCompleted, setSignupCompleted] = useState(false);
  const [formData, setFormData] = useState({
    businessName: "",
    country: "",
    address: "",
    city: "",
    location: "",
    pin: "",
    contact: "",
    gstVat: "",
    fssai: "",
  });
  const [growthTootls, setGrowthTootls] = useState<string[]>([]);
  const emailOtpCounter = useRef(0);
  const mobileOtpCounter = useRef(0);
  const { data: session } = useSession();
  const { setLogin } = useUser();
  const { replace } = useRouter();
  const codes = getCountryCodes();
  const countries = getNames();
  // 5th DESIGN's JS
  const tools = [
    {
      id: "website_builder",
      label: "Website for this outlet",
      link: "/website-builder",
    },
    {
      id: "online_ordering",
      label: "Online Ordering",
      link: "/dashboard/onlineorder/menu",
    },
    {
      id: "table_booking",
      label: "Table Reservations",
      link: "/dashboard/booking/settings",
    },
    {
      id: "interactive_dinein",
      label: "Interactive Dine-In",
      link: "/dashboard/booking/tables",
    },
    {
      id: "loyalty_program",
      label: "Loyalty Program",
      link: "/dashboard/loyalty/spendbased",
    },
    {
      id: "referral_rewards",
      label: "Referral Rewards",
      link: "/dashboard/referral-rewards",
    },
    {
      id: "marketing",
      label: "SMS & Whatsapp Marketing",
      link: "/dashboard/loyalty/marketing",
    },
    {
      id: "smart_upsell",
      label: "AI Smart Upsell",
      link: "/dashboard/loyalty/smart-upsell",
    },
    {
      id: "bill_boost",
      label: "Bill Boost Module",
      link: "/dashboard/loyalty/bill-boost",
    },
    {
      id: "feedbacks",
      label: "Reviews & Feedback Management",
      link: "/dashboard/googlereviews",
    },
    {
      id: "gbp_profile",
      label: "Google Business Profile",
      link: "/dashboard/gbp",
    },
  ];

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

  useEffect(() => {
    if (!userId || enableResendEmailOtp) {
      return;
    }

    const timer = window.setInterval(() => {
      emailOtpCounter.current += 1;
      setEmailCounter((prev) => prev + 1);

      if (emailOtpCounter.current >= 60) {
        setEnableResendEmailOtp(true);
      }
    }, 1500);

    return () => {
      clearInterval(timer);
    };
  }, [userId, enableResendEmailOtp]);

  useEffect(() => {
    if (!userId || enableResendMobileOtp) {
      return;
    }

    const timer = window.setInterval(() => {
      mobileOtpCounter.current += 1;
      setMobileCounter((prev) => prev + 1);

      if (mobileOtpCounter.current >= 60) {
        setEnableResendMobileOtp(true);
      }
    }, 1500);

    return () => {
      clearInterval(timer);
    };
  }, [userId, enableResendMobileOtp]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleTool = (id: string) => {
    setGrowthTootls((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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
      setSetupBusiness(true);
      //onClose();
    }
  }, [emailVerified, mobileVerified]);

  const doCreateBusiness = async () => {
    if (!userId) return;

    const resp = await createBusiness({
      id: businessId ?? undefined,
      name: formData.businessName,
      address: formData.address,
      city: formData.city,
      country: formData.country,
      gstin: formData.gstVat,
      pincode: formData.pin,
      userId,
    });

    if (resp?.businessId) {
      setFormData({
        businessName: "",
        country: "",
        address: "",
        city: "",
        location: "",
        pin: "",
        contact: "",
        gstVat: "",
        fssai: "",
      });
      setBusinessId(resp.businessId);
      setSetupBusiness(false);
      setSetupBrand(true);
    }
  };

  const doCreateBrand = async () => {
    if (!userId || !businessId) return;

    const resp = await createBrand({
      id: brandId ?? undefined,
      name: formData.businessName,
      businessId,
      userId,
    });

    if (resp?.brandId) {
      setFormData({
        businessName: "",
        country: "",
        address: "",
        city: "",
        location: "",
        pin: "",
        contact: "",
        gstVat: "",
        fssai: "",
      });
      setGrowthTootls(tools.map((t) => t.id));
      setBrandId(resp.brandId);
      setSetupBrand(false);
      setSetupRestaurant(true);
    }
  };

  const doCreateRestaurant = async () => {
    if (!userId || !businessId || !brandId) return;

    const resp = await createRestaurant({
      name: formData.businessName,
      address: formData.address,
      city: formData.city,
      country: formData.country,
      pincode: formData.pin,
      gstin: formData.gstVat,
      fssai: formData.fssai,
      location: formData.location,
      tools: growthTootls,
      businessId,
      brandId,
      userId,
    });

    if (resp?.restaurantId) {
      // alert(
      //   "Thank you for providing your details. One of our technical support person will contact you shortly, to setup your account."
      // );
      // onClose();
      setSetupRestaurant(false);
      setSignupCompleted(true);
      //replace("/dashboard/setup");
    }
  };

  const doResendEmailOtp = async () => {
    if (!userId || !enableResendEmailOtp) return;
    await resendEmailOtp(userId);
    setEmailCounter(0);
    emailOtpCounter.current = 0;
    setEnableResendEmailOtp(false);
    toast.success("OTP has been sent to your email");
  };

  const doResendMobileOtp = async () => {
    if (!userId || !enableResendMobileOtp) return;
    await resendMobileOtp(userId);
    setMobileCounter(0);
    mobileOtpCounter.current = 0;
    setEnableResendMobileOtp(false);
    toast.success("OTP has been sent to your mobile");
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
            <h3 className="flex-1 text-lg font-bold">Sign Up</h3>
            <IoClose size={25} color="#000" onClick={() => onClose()} />
          </div>
        )}
        {!session && !verifyEmail && !verifyMobile && (
          <>
            <p
              className={
                inlineWindow
                  ? "text-base font-medium text-center"
                  : "text-base font-medium text-center mt-7"
              }
            >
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

          {(verifyEmail || verifyMobile) &&
            (!mobileVerified || !emailVerified) && (
              <h3 className="text-base font-medium text-black">
                Verify Your Account
              </h3>
            )}

          {verifyEmail && (!mobileVerified || !emailVerified) && (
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
                    disabled={emailVerified}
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
                {!emailVerified && (
                  <button
                    onClick={() => doResendEmailOtp()}
                    className={`text-xs ${
                      enableResendEmailOtp
                        ? "text-fuviiblue underline"
                        : "text-black/50"
                    } cursor-pointer mt-1.5 w-full text-left`}
                  >
                    Resend Email OTP{" "}
                    {emailCounter < 60 &&
                      `(00:${60 - emailCounter < 10 ? "0" : ""}${
                        60 - emailCounter
                      })`}
                  </button>
                )}
                {error.emailOtp && (
                  <p className="text-xs text-red-500 mt-1">{error.emailOtp}</p>
                )}
              </div>
            </div>
          )}

          {verifyMobile && (!mobileVerified || !emailVerified) && (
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
                    disabled={mobileVerified}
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
                {!mobileVerified && (
                  <button
                    onClick={() => doResendMobileOtp()}
                    className={`text-xs ${
                      enableResendMobileOtp
                        ? "text-fuviiblue underline"
                        : "text-black/50"
                    } cursor-pointer mt-1.5 w-full text-left`}
                  >
                    Resend Mobile OTP{" "}
                    {mobileCounter < 60 &&
                      `(00:${60 - mobileCounter < 10 ? "0" : ""}${
                        60 - mobileCounter
                      })`}
                  </button>
                )}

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
                {loading ? "Loading..." : "Continue"}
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

          {/* {session && (
            <button
              onClick={() => signOut()}
              className="text-xs text-fuviiblue underline"
            >
              Logout
            </button>
          )} */}

          {setupBusiness && (
            <div className="flex flex-col items-center md:items-start gap-10">
              <p className="text-[#7061F0] text-2xl md:text-3xl font-medium text-center md:text-start px-4 md:px-0">
                Create Business to unlock your Fuvii dashboard
              </p>

              <div className="flex flex-col gap-5 max-w-lg w-full">
                <input
                  type="text"
                  placeholder="Business Name"
                  value={formData.businessName}
                  onChange={(e) => handleChange("businessName", e.target.value)}
                  className="border border-[#999999] rounded-lg p-4 outline-0"
                />

                <div className="relative w-full">
                  <select
                    className="appearance-none w-full border border-[#999999] rounded-lg p-4 pr-10 outline-0"
                    value={formData.country}
                    onChange={(e) => handleChange("country", e.target.value)}
                  >
                    <option value="" disabled>
                      Select Country
                    </option>
                    {countries.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
                    ▼
                  </div>
                </div>

                <input
                  type="text"
                  placeholder="Business Full Address*"
                  value={formData.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  className="border border-[#999999] rounded-lg p-4 outline-0"
                />

                <div className="w-full flex gap-3">
                  <input
                    type="text"
                    placeholder="City*"
                    value={formData.city}
                    onChange={(e) => handleChange("city", e.target.value)}
                    className="flex-1 border border-[#999999] rounded-lg p-4 outline-0 w-full"
                  />
                  <input
                    type="text"
                    placeholder="Pin/Zip Code*"
                    value={formData.pin}
                    onChange={(e) => handleChange("pin", e.target.value)}
                    className="flex-1 border border-[#999999] rounded-lg p-4 outline-0 w-full"
                  />
                </div>

                <input
                  type="text"
                  placeholder="GST / VAT (Optional)"
                  value={formData.gstVat}
                  onChange={(e) => handleChange("gstVat", e.target.value)}
                  className="border border-[#999999] rounded-lg p-4 outline-0"
                />

                <div className="w-full flex items-end justify-end">
                  <button
                    onClick={() => doCreateBusiness()}
                    className="bg-[#7061F0] rounded-md w-full py-3 font-bold text-xl text-white"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}

          {setupBrand && (
            <div className="flex flex-col items-center md:items-start gap-10">
              <p className="text-[#7061F0] text-2xl md:text-3xl font-medium text-center md:text-start px-4 md:px-0">
                Create Brand
              </p>
              <button
                className="text-xs text-fuviiblue underline mt-1.5"
                onClick={async () => {
                  if (!businessId) return;
                  setSetupBrand(false);
                  setSetupBusiness(true);
                  const resp = await getBusiness(businessId);
                  if (resp) {
                    setFormData({
                      businessName: resp.name,
                      country: resp.country,
                      address: resp.address,
                      city: resp.city,
                      location: resp.location,
                      pin: resp.pincode,
                      contact: resp.contact,
                      gstVat: resp.gstin,
                      fssai: "",
                    });
                  }
                }}
              >
                Go back & edit business details
              </button>

              <div className="flex flex-col gap-5 max-w-lg w-full">
                <input
                  type="text"
                  placeholder="Business Name"
                  value={formData.businessName}
                  onChange={(e) => handleChange("businessName", e.target.value)}
                  className="border border-[#999999] rounded-lg p-4 outline-0"
                />

                <div className="w-full flex items-end justify-end">
                  <button
                    onClick={() => doCreateBrand()}
                    className="bg-[#7061F0] rounded-md w-full py-3 font-bold text-xl text-white"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}

          {setupRestaurant && (
            <div className="flex flex-col items-center md:items-start gap-10">
              <p className="text-[#7061F0] text-2xl md:text-3xl font-medium text-center md:text-start px-4 md:px-0">
                Create Restaurant / Outlet
              </p>
              <button
                className="text-xs text-fuviiblue underline mt-1.5"
                onClick={async () => {
                  if (!brandId) return;
                  setSetupRestaurant(false);
                  setSetupBrand(true);
                  const resp = await getBrand(brandId);
                  if (resp) {
                    setFormData({
                      businessName: resp.name,
                      country: "",
                      address: "",
                      city: "",
                      location: "",
                      pin: "",
                      contact: "",
                      gstVat: "",
                      fssai: "",
                    });
                  }
                }}
              >
                Go back & edit brand details
              </button>

              <div className="flex flex-col gap-5 max-w-lg w-full">
                <input
                  type="text"
                  placeholder="Outlet Name"
                  value={formData.businessName}
                  onChange={(e) => handleChange("businessName", e.target.value)}
                  className="border border-[#999999] rounded-lg p-4 outline-0 w-full"
                />

                <div className="relative w-full">
                  <select
                    className="appearance-none w-full border border-[#999999] rounded-lg p-4 pr-10 outline-0"
                    value={formData.country}
                    onChange={(e) => handleChange("country", e.target.value)}
                  >
                    <option value="" disabled>
                      Select Country
                    </option>
                    {countries.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
                    ▼
                  </div>
                </div>

                <input
                  type="text"
                  placeholder="Outlet Phone Number (Optional)"
                  value={formData.contact}
                  onChange={(e) => handleChange("contact", e.target.value)}
                  className="border border-[#999999] rounded-lg p-4 outline-0 w-full"
                />

                <input
                  type="text"
                  placeholder="Outlet Full Address*"
                  value={formData.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  className="border border-[#999999] rounded-lg p-4 outline-0 w-full"
                />

                <div className="w-full flex flex-col md:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="City*"
                    value={formData.city}
                    onChange={(e) => handleChange("city", e.target.value)}
                    className="flex-1 border border-[#999999] rounded-lg p-4 outline-0 w-full"
                  />
                  <input
                    type="text"
                    placeholder="Area/Location*"
                    value={formData.location}
                    onChange={(e) => handleChange("location", e.target.value)}
                    className="flex-1 border border-[#999999] rounded-lg p-4 outline-0 w-full"
                  />
                  <input
                    type="text"
                    placeholder="Pin/Zip Code*"
                    value={formData.pin}
                    onChange={(e) => handleChange("pin", e.target.value)}
                    className="flex-1 border border-[#999999] rounded-lg p-4 outline-0 w-full"
                  />
                </div>

                <input
                  type="text"
                  placeholder="GST / VAT (Optional)*"
                  value={formData.gstVat}
                  onChange={(e) => handleChange("gstVat", e.target.value)}
                  className="border border-[#999999] rounded-lg p-4 outline-0 w-full"
                />
                <input
                  type="text"
                  value={formData.fssai}
                  onChange={(e) => handleChange("fssai", e.target.value)}
                  placeholder="FSSAI (Optional)"
                  className="border border-[#999999] rounded-lg p-4 outline-0 w-full"
                />

                {/* <div className="w-full max-w-3xl mx-auto">
                  <h3 className="font-semibold text-lg mb-4">
                    Select the tools you want for this outlet
                  </h3>
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
                    {tools.map((tool) => (
                      <div key={tool.id} className="flex gap-2">
                        <input
                          id={`tool-${tool.id}`}
                          type="checkbox"
                          checked={growthTootls.includes(tool.id)}
                          onChange={() => toggleTool(tool.id)}
                          className="h-5 w-5 accent-green-600 cursor-pointer"
                        />
                        <label
                          htmlFor={`tool-${tool.id}`}
                          className="cursor-pointer select-none"
                        >
                          {tool.label}
                        </label>
                        <Info
                          size={14}
                          className="text-gray-400 cursor-pointer"
                          onClick={() =>
                            console.log("Info clicked for:", tool.label)
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div> */}
                <div className="w-full flex items-end justify-end">
                  <button
                    onClick={() => doCreateRestaurant()}
                    className="bg-[#7061F0] rounded-md w-full py-3 font-bold text-xl text-white"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}

          {signupCompleted && (
            <div className="flex flex-col items-center md:items-start gap-5">
              <p className="text-[#7061F0] text-2xl md:text-3xl font-medium text-center md:text-start px-4 md:px-0">
                Almost There!
              </p>
              <p>
                Thanks for signing in. Your account is pending approval — one of
                our technical support person will contact you shortly, to setup
                your account.
              </p>
              <p>
                If you have any other queries, please contact Mr.Syed @{" "}
                <span className="font-medium">+91 91766 55717</span>
              </p>
            </div>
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
