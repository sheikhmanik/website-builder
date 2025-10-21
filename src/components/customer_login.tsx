import {
  getCountryPhoneCode,
  resendLoginOtp,
  sendLoginOtp,
  updateProfile,
  verifyOtp,
} from "../api";
import { useUser } from "@/context/user_context";
import { FC, useEffect, useState } from "react";
import { IoIosClose } from "react-icons/io";
import { toast } from "react-toastify";
import { FaCaretDown } from "react-icons/fa";
import CountryCodeSearchPopup from "./consumer_country_search";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import CustomLoading from "./custom_loading";
import LoginTerms from "./login_terms";

type Props = {
  onCancel: () => void;
  onComplete: (userId: string) => void;
  showAsPage?: boolean;
};

const Login: FC<Props> = ({ onCancel, onComplete, showAsPage }) => {
  const [code, setCode] = useState("91");
  const [username, setUsername] = useState("");
  const [showTerms, setShowTerms] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCodeSearch, setShowCodeSearch] = useState(false);
  const [mobileLogin, setMobileLogin] = useState(true);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  // const { setPopupLogin, setUserId } = useUser();

  const countryCodes = [
    { value: "93", text: "93 (Afghanistan)" },
    { value: "355", text: "355 (Albania)" },
    { value: "213", text: "213 (Algeria)" },
    { value: "1-684", text: "1-684 (American Samoa)" },
    { value: "376", text: "376 (Andorra)" },
    { value: "244", text: "244 (Angola)" },
    { value: "1-264", text: "1-264 (Anguilla)" },
    { value: "672", text: "672 (Antarctica)" },
    { value: "1-268", text: "1-268 (Antigua and Barbuda)" },
    { value: "54", text: "54 (Argentina)" },
    { value: "374", text: "374 (Armenia)" },
    { value: "297", text: "297 (Aruba)" },
    { value: "61", text: "61 (Australia)" },
    { value: "43", text: "43 (Austria)" },
    { value: "994", text: "994 (Azerbaijan)" },
    { value: "1-242", text: "1-242 (Bahamas)" },
    { value: "973", text: "973 (Bahrain)" },
    { value: "880", text: "880 (Bangladesh)" },
    { value: "1-246", text: "1-246 (Barbados)" },
    { value: "375", text: "375 (Belarus)" },
    { value: "32", text: "32 (Belgium)" },
    { value: "501", text: "501 (Belize)" },
    { value: "229", text: "229 (Benin)" },
    { value: "1-441", text: "1-441 (Bermuda)" },
    { value: "975", text: "975 (Bhutan)" },
    { value: "591", text: "591 (Bolivia)" },
    { value: "387", text: "387 (Bosnia and Herzegovina)" },
    { value: "267", text: "267 (Botswana)" },
    { value: "55", text: "55 (Brazil)" },
    { value: "246", text: "246 (British Indian Ocean Territory)" },
    { value: "1-284", text: "1-284 (British Virgin Islands)" },
    { value: "673", text: "673 (Brunei)" },
    { value: "359", text: "359 (Bulgaria)" },
    { value: "226", text: "226 (Burkina Faso)" },
    { value: "257", text: "257 (Burundi)" },
    { value: "855", text: "855 (Cambodia)" },
    { value: "237", text: "237 (Cameroon)" },
    { value: "1", text: "1 (Canada)" },
    { value: "238", text: "238 (Cape Verde)" },
    { value: "1-345", text: "1-345 (Cayman Islands)" },
    { value: "236", text: "236 (Central African Republic)" },
    { value: "235", text: "235 (Chad)" },
    { value: "56", text: "56 (Chile)" },
    { value: "86", text: "86 (China)" },
    { value: "61", text: "61 (Christmas Island)" },
    { value: "61", text: "61 (Cocos Islands)" },
    { value: "57", text: "57 (Colombia)" },
    { value: "269", text: "269 (Comoros)" },
    { value: "682", text: "682 (Cook Islands)" },
    { value: "506", text: "506 (Costa Rica)" },
    { value: "385", text: "385 (Croatia)" },
    { value: "53", text: "53 (Cuba)" },
    { value: "599", text: "599 (Curacao)" },
    { value: "357", text: "357 (Cyprus)" },
    { value: "420", text: "420 (Czech Republic)" },
    { value: "243", text: "243 (Democratic Republic of the Congo)" },
    { value: "45", text: "45 (Denmark)" },
    { value: "253", text: "253 (Djibouti)" },
    { value: "1-767", text: "1-767 (Dominica)" },
    { value: "1-809", text: "1-809 (Dominican Republic)" },
    { value: "1-829", text: "1-829 (Dominican Republic)" },
    { value: "1-849", text: "1-849 (Dominican Republic)" },
    { value: "670", text: "670 (East Timor)" },
    { value: "593", text: "593 (Ecuador)" },
    { value: "20", text: "20 (Egypt)" },
    { value: "503", text: "503 (El Salvador)" },
    { value: "240", text: "240 (Equatorial Guinea)" },
    { value: "291", text: "291 (Eritrea)" },
    { value: "372", text: "372 (Estonia)" },
    { value: "251", text: "251 (Ethiopia)" },
    { value: "500", text: "500 (Falkland Islands)" },
    { value: "298", text: "298 (Faroe Islands)" },
    { value: "679", text: "679 (Fiji)" },
    { value: "358", text: "358 (Finland)" },
    { value: "33", text: "33 (France)" },
    { value: "689", text: "689 (French Polynesia)" },
    { value: "241", text: "241 (Gabon)" },
    { value: "220", text: "220 (Gambia)" },
    { value: "995", text: "995 (Georgia)" },
    { value: "49", text: "49 (Germany)" },
    { value: "233", text: "233 (Ghana)" },
    { value: "350", text: "350 (Gibraltar)" },
    { value: "30", text: "30 (Greece)" },
    { value: "299", text: "299 (Greenland)" },
    { value: "1-473", text: "1-473 (Grenada)" },
    { value: "1-671", text: "1-671 (Guam)" },
    { value: "502", text: "502 (Guatemala)" },
    { value: "44-1481", text: "44-1481 (Guernsey)" },
    { value: "224", text: "224 (Guinea)" },
    { value: "245", text: "245 (Guinea-Bissau)" },
    { value: "592", text: "592 (Guyana)" },
    { value: "509", text: "509 (Haiti)" },
    { value: "504", text: "504 (Honduras)" },
    { value: "852", text: "852 (Hong Kong)" },
    { value: "36", text: "36 (Hungary)" },
    { value: "354", text: "354 (Iceland)" },
    { value: "91", text: "91 (India)" },
    { value: "62", text: "62 (Indonesia)" },
    { value: "98", text: "98 (Iran)" },
    { value: "964", text: "964 (Iraq)" },
    { value: "353", text: "353 (Ireland)" },
    { value: "44-1624", text: "44-1624 (Isle of Man)" },
    { value: "972", text: "972 (Israel)" },
    { value: "39", text: "39 (Italy)" },
    { value: "225", text: "225 (Ivory Coast)" },
    { value: "1-876", text: "1-876 (Jamaica)" },
    { value: "81", text: "81 (Japan)" },
    { value: "44-1534", text: "44-1534 (Jersey)" },
    { value: "962", text: "962 (Jordan)" },
    { value: "7", text: "7 (Kazakhstan)" },
    { value: "254", text: "254 (Kenya)" },
    { value: "686", text: "686 (Kiribati)" },
    { value: "383", text: "383 (Kosovo)" },
    { value: "965", text: "965 (Kuwait)" },
    { value: "996", text: "996 (Kyrgyzstan)" },
    { value: "856", text: "856 (Laos)" },
    { value: "371", text: "371 (Latvia)" },
    { value: "961", text: "961 (Lebanon)" },
    { value: "266", text: "266 (Lesotho)" },
    { value: "231", text: "231 (Liberia)" },
    { value: "218", text: "218 (Libya)" },
    { value: "423", text: "423 (Liechtenstein)" },
    { value: "370", text: "370 (Lithuania)" },
    { value: "352", text: "352 (Luxembourg)" },
    { value: "853", text: "853 (Macau)" },
    { value: "389", text: "389 (Macedonia)" },
    { value: "261", text: "261 (Madagascar)" },
    { value: "265", text: "265 (Malawi)" },
    { value: "60", text: "60 (Malaysia)" },
    { value: "960", text: "960 (Maldives)" },
    { value: "223", text: "223 (Mali)" },
    { value: "356", text: "356 (Malta)" },
    { value: "692", text: "692 (Marshall Islands)" },
    { value: "222", text: "222 (Mauritania)" },
    { value: "230", text: "230 (Mauritius)" },
    { value: "262", text: "262 (Mayotte)" },
    { value: "52", text: "52 (Mexico)" },
    { value: "691", text: "691 (Micronesia)" },
    { value: "373", text: "373 (Moldova)" },
    { value: "377", text: "377 (Monaco)" },
    { value: "976", text: "976 (Mongolia)" },
    { value: "382", text: "382 (Montenegro)" },
    { value: "1-664", text: "1-664 (Montserrat)" },
    { value: "212", text: "212 (Morocco)" },
    { value: "258", text: "258 (Mozambique)" },
    { value: "95", text: "95 (Myanmar)" },
    { value: "264", text: "264 (Namibia)" },
    { value: "674", text: "674 (Nauru)" },
    { value: "977", text: "977 (Nepal)" },
    { value: "31", text: "31 (Netherlands)" },
    { value: "599", text: "599 (Netherlands Antilles)" },
    { value: "687", text: "687 (New Caledonia)" },
    { value: "64", text: "64 (New Zealand)" },
    { value: "505", text: "505 (Nicaragua)" },
    { value: "227", text: "227 (Niger)" },
    { value: "234", text: "234 (Nigeria)" },
    { value: "683", text: "683 (Niue)" },
    { value: "850", text: "850 (North Korea)" },
    { value: "1-670", text: "1-670 (Northern Mariana Islands)" },
    { value: "47", text: "47 (Norway)" },
    { value: "968", text: "968 (Oman)" },
    { value: "92", text: "92 (Pakistan)" },
    { value: "680", text: "680 (Palau)" },
    { value: "970", text: "970 (Palestine)" },
    { value: "507", text: "507 (Panama)" },
    { value: "675", text: "675 (Papua New Guinea)" },
    { value: "595", text: "595 (Paraguay)" },
    { value: "51", text: "51 (Peru)" },
    { value: "63", text: "63 (Philippines)" },
    { value: "64", text: "64 (Pitcairn)" },
    { value: "48", text: "48 (Poland)" },
    { value: "351", text: "351 (Portugal)" },
    { value: "1-787, 1-939", text: "1-787, 1-939 (Puerto Rico)" },
    { value: "974", text: "974 (Qatar)" },
    { value: "242", text: "242 (Republic of the Congo)" },
    { value: "262", text: "262 (Reunion)" },
    { value: "40", text: "40 (Romania)" },
    { value: "7", text: "7 (Russia)" },
    { value: "250", text: "250 (Rwanda)" },
    { value: "590", text: "590 (Saint Barthelemy)" },
    { value: "290", text: "290 (Saint Helena)" },
    { value: "1-869", text: "1-869 (Saint Kitts and Nevis)" },
    { value: "1-758", text: "1-758 (Saint Lucia)" },
    { value: "590", text: "590 (Saint Martin)" },
    { value: "508", text: "508 (Saint Pierre and Miquelon)" },
    { value: "1-784", text: "1-784 (Saint Vincent and the Grenadines)" },
    { value: "685", text: "685 (Samoa)" },
    { value: "378", text: "378 (San Marino)" },
    { value: "239", text: "239 (Sao Tome and Principe)" },
    { value: "966", text: "966 (Saudi Arabia)" },
    { value: "221", text: "221 (Senegal)" },
    { value: "381", text: "381 (Serbia)" },
    { value: "248", text: "248 (Seychelles)" },
    { value: "232", text: "232 (Sierra Leone)" },
    { value: "65", text: "65 (Singapore)" },
    { value: "1-721", text: "1-721 (Sint Maarten)" },
    { value: "421", text: "421 (Slovakia)" },
    { value: "386", text: "386 (Slovenia)" },
    { value: "677", text: "677 (Solomon Islands)" },
    { value: "252", text: "252 (Somalia)" },
    { value: "27", text: "27 (South Africa)" },
    { value: "82", text: "82 (South Korea)" },
    { value: "211", text: "211 (South Sudan)" },
    { value: "34", text: "34 (Spain)" },
    { value: "94", text: "94 (Sri Lanka)" },
    { value: "249", text: "249 (Sudan)" },
    { value: "597", text: "597 (Suriname)" },
    { value: "47", text: "47 (Svalbard and Jan Mayen)" },
    { value: "268", text: "268 (Swaziland)" },
    { value: "46", text: "46 (Sweden)" },
    { value: "41", text: "41 (Switzerland)" },
    { value: "963", text: "963 (Syria)" },
    { value: "886", text: "886 (Taiwan)" },
    { value: "992", text: "992 (Tajikistan)" },
    { value: "255", text: "255 (Tanzania)" },
    { value: "66", text: "66 (Thailand)" },
    { value: "228", text: "228 (Togo)" },
    { value: "690", text: "690 (Tokelau)" },
    { value: "676", text: "676 (Tonga)" },
    { value: "1-868", text: "1-868 (Trinidad and Tobago)" },
    { value: "216", text: "216 (Tunisia)" },
    { value: "90", text: "90 (Turkey)" },
    { value: "993", text: "993 (Turkmenistan)" },
    { value: "1-649", text: "1-649 (Turks and Caicos Islands)" },
    { value: "688", text: "688 (Tuvalu)" },
    { value: "1-340", text: "1-340 (U.S. Virgin Islands)" },
    { value: "256", text: "256 (Uganda)" },
    { value: "380", text: "380 (Ukraine)" },
    { value: "971", text: "971 (United Arab Emirates)" },
    { value: "44", text: "44 (United Kingdom)" },
    { value: "1", text: "1 (United States)" },
    { value: "598", text: "598 (Uruguay)" },
    { value: "998", text: "998 (Uzbekistan)" },
    { value: "678", text: "678 (Vanuatu)" },
    { value: "379", text: "379 (Vatican)" },
    { value: "58", text: "58 (Venezuela)" },
    { value: "84", text: "84 (Vietnam)" },
    { value: "681", text: "681 (Wallis and Futuna)" },
    { value: "212", text: "212 (Western Sahara)" },
    { value: "967", text: "967 (Yemen)" },
    { value: "260", text: "260 (Zambia)" },
    { value: "263", text: "263 (Zimbabwe)" },
  ];

  useEffect(() => {
    (async () => {
      const resp = await getCountryPhoneCode();
      if (resp && resp.phoneCode) {
        setCode(resp.phoneCode.toString());
      }
    })();
  }, []);

  function isValidPhoneNumber(phone: string) {
    const phoneNumber = parsePhoneNumberFromString(phone);
    return phoneNumber?.isValid() || false;
  }

  const doSendOtp = async () => {
    if (mobileLogin && !isValidPhoneNumber(`+${code}${username}`)) {
      toast.error("Invalid phone number found");
      return;
    }

    setLoading(true);
    const resp = await sendLoginOtp(username, code, mobileLogin);

    if (code.toString() != "966") {
      setLoading(false);
      if (resp?.message == "success") {
        setIsOtpSent(true);
        toast.success("An OTP has been sent to your mobile.");
      } else {
        toast.error("Something went wrong. Please try again later.");
      }
    } else {
      // Bypass for Saudi Arabia
      setOtpCode("123456");
    }
  };

  useEffect(() => {
    if (otpCode && code.toString() == "966") {
      doVerifyOtp();
    }
  }, [otpCode]);

  const onResendOtp = async () => {
    await resendLoginOtp(username, mobileLogin);
    toast.success(
      `An OTP has been sent to your ${mobileLogin ? "mobile" : "email"}.`
    );
  };

  const doVerifyOtp = async () => {
    setLoading(true);
    const resp = await verifyOtp(username, otpCode, mobileLogin);
    setLoading(false);

    if (resp?.message == "success") {
      if (resp.name != "" && resp.name.toLowerCase() != "customer") {
        window.localStorage.setItem("userId", resp.id);
        window.localStorage.setItem("name", resp.name);
        window.localStorage.setItem("channelName", resp.channelName);
        //setUserId(resp.id);
        //setPopupLogin(false);
        onComplete(resp.id);
      } else {
        setProfileId(resp.id);
      }
    } else {
      toast.error("Invalid request or wrong OTP. Please try again later.");
    }
  };

  const doUpdateProfile = async () => {
    if (!profileId) return;

    let chName = name.length > 8 ? name.substring(0, 8) : name;
    chName = `${chName}${Math.floor(100000 + Math.random() * 999999)}`;

    const resp = await updateProfile({
      id: profileId,
      name,
      email: email || undefined,
      channelName: chName,
    });

    if (resp?.message == "success") {
      window.localStorage.setItem("userId", profileId);
      window.localStorage.setItem("name", name);
      window.localStorage.setItem("channelName", chName);
      // complete
      onComplete(profileId);
      // setUserId(profileId);
      // setPopupLogin(false);
    } else {
      toast.error("Invalid request. Please try again later.");
    }
  };

  return (
    <div
      className={`${
        showAsPage
          ? "w-full"
          : "fixed w-full h-full bg-black/30 left-0 top-0 z-50"
      }`}
    >
      <div className="w-full sm:w-[60%] h-full mx-auto relative">
        {profileId ? (
          <div
            className={`${
              showAsPage
                ? "bg-white w-full p-10 rounded-lg border-solid border-[#ccc] border-[1px]"
                : "h-[80%] bg-white w-full absolute left-0 bottom-0 p-5"
            }`}
          >
            <div className="flex flex-row items-center">
              <h2 className="text-base font-bold flex-1">Update Profile</h2>
              {!showAsPage && (
                <IoIosClose size={35} color="#000" onClick={() => onCancel()} />
              )}
            </div>
            <form
              method="post"
              action=""
              onSubmit={(e) => {
                e.preventDefault();
                doUpdateProfile();
              }}
            >
              <input
                type="text"
                placeholder="Enter Your Name"
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full p-4 border-solid border-[1px] border-[#999] rounded-md text-lg font-semibold mt-5"
              />
              {/* <input
                type="text"
                placeholder="Enter Your Email (optional)"
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-4 border-solid border-[1px] border-[#999] rounded-md text-lg font-semibold mt-5"
              /> */}
              {loading ? (
                <div className="mt-6 flex flex-row justify-center">
                  <CustomLoading className="w-10 h-10" />
                </div>
              ) : (
                <button
                  type="submit"
                  className="bg-[#7061f0] w-full text-base font-semibold text-white mt-6 py-4 rounded-md"
                >
                  Update Profile
                </button>
              )}
            </form>
          </div>
        ) : isOtpSent ? (
          <div
            className={`${
              showAsPage
                ? "bbg-white w-full p-10 rounded-lg border-solid border-[#ccc] border-[1px]"
                : "h-[80%] bg-white w-full absolute left-0 bottom-0 p-5"
            }`}
          >
            <div className="flex flex-row items-center">
              <h2 className="text-base font-bold flex-1">Verify OTP</h2>
              {!showAsPage && (
                <IoIosClose size={35} color="#000" onClick={() => onCancel()} />
              )}
            </div>
            <form
              method="post"
              action=""
              onSubmit={(e) => {
                e.preventDefault();
                doVerifyOtp();
              }}
            >
              <h3 className="text-lg font-normal text-center mt-4">
                Enter the code we have sent via {mobileLogin ? "SMS" : "email"}
              </h3>
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                onChange={(e) => setOtpCode(e.target.value)}
                required
                className="w-full p-4 border-solid border-[1px] border-[#999] rounded-md text-lg font-semibold mt-5"
              />
              <button
                type="button"
                onClick={() => onResendOtp()}
                className="text-sm text-black/50 mt-4 text-center w-full underline"
              >
                Not received the code? Resent OTP.
              </button>
              {loading ? (
                <div className="mt-6 flex flex-row justify-center">
                  <CustomLoading className="w-10 h-10" />
                </div>
              ) : (
                <button
                  type="submit"
                  className="bg-[#7061f0] w-full text-base font-semibold text-white mt-6 py-4 rounded-md"
                >
                  Verify OTP
                </button>
              )}
            </form>
          </div>
        ) : (
          <div
            className={`${
              showAsPage
                ? "bg-white w-full p-10 rounded-lg border-solid border-[#ccc] border-[1px]"
                : "h-[80%] bg-white w-full absolute left-0 bottom-0 p-5"
            }`}
          >
            <div className="flex flex-row items-center">
              <h2 className="text-base font-bold flex-1">Login / Signup</h2>
              {!showAsPage && (
                <IoIosClose size={35} color="#000" onClick={() => onCancel()} />
              )}
            </div>
            <form
              method="post"
              action=""
              onSubmit={(e) => {
                e.preventDefault();
                doSendOtp();
              }}
            >
              {/* <h3 className="text-xl font-normal text-center mt-4">
                Scan. Order. Pay.
              </h3>
              <h3 className="text-xl font-semibold text-center">
                Get REWARDED
              </h3> */}
              {mobileLogin ? (
                <>
                  <div className="flex flex-row gap-1 mt-5">
                    <button
                      type="button"
                      onClick={() => setShowCodeSearch(true)}
                      className="px-5 py-4 border-solid border-[1px] border-[#999] rounded-md text-lg font-semibold flex flex-row items-center gap-1"
                    >
                      <p>{code}</p>
                      <FaCaretDown className="text-base text-black" />
                    </button>
                    <input
                      type="text"
                      placeholder="Your Mobile Number"
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="flex-1 p-4 border-solid border-[1px] border-[#999] rounded-md text-lg font-semibold"
                    />
                  </div>
                  <p className="text-sm text-black/50 mt-2">
                    We will send an OTP to confirm your number
                  </p>
                  <button
                    type="button"
                    onClick={() => setMobileLogin(false)}
                    className="text-sm cursor-pointer text-fuviiblue underline mt-3 font-semibold"
                  >
                    Login / Signup with Email
                  </button>
                </>
              ) : (
                <>
                  <div className="flex flex-row gap-1 mt-5">
                    <input
                      type="text"
                      placeholder="Your Email"
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="flex-1 p-4 border-solid border-[1px] border-[#999] rounded-md text-lg font-semibold"
                    />
                  </div>
                  <p className="text-sm text-black/50 mt-2">
                    We will send an OTP to confirm your email
                  </p>
                  <button
                    type="button"
                    onClick={() => setMobileLogin(true)}
                    className="text-sm cursor-pointer text-fuviiblue underline mt-3 font-semibold"
                  >
                    Login / Signup with Mobile Number
                  </button>
                </>
              )}

              <div className="flex flex-row items-center gap-2 mt-6">
                <input
                  checked={termsAccepted}
                  required
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  type="checkbox"
                  className="w-[20px] h-[20px]"
                />
                <p className="text-sm font-normal">
                  I accept the{" "}
                  <span
                    onClick={() => setShowTerms(true)}
                    className="text-[#7061f0] underline cursor-pointer"
                  >
                    terms & conditions
                  </span>{" "}
                  and consent to receive emails from Fuvii, including account
                  updates and promotional offers. You can unsubscribe anytime
                </p>
              </div>
              {loading ? (
                <div className="mt-6 flex flex-row justify-center">
                  <CustomLoading className="w-10 h-10" />
                </div>
              ) : (
                <button
                  type="submit"
                  className="bg-[#7061f0] w-full text-base font-semibold text-white mt-6 py-4 rounded-md"
                >
                  Continue
                </button>
              )}
            </form>
          </div>
        )}
        {showCodeSearch && (
          <CountryCodeSearchPopup
            items={countryCodes}
            onClose={() => setShowCodeSearch(false)}
            onSelectItem={(item) => {
              setCode(item.value);
              setShowCodeSearch(false);
            }}
          />
        )}
        {showTerms && <LoginTerms onClose={() => setShowTerms(false)} />}
      </div>
    </div>
  );
};

export default Login;
