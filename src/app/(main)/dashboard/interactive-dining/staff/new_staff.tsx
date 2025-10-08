"use client";
import { FC, useEffect, useState } from "react";
import Loading from "../../components/loading";
import { useRestaurant } from "../../context/restaurant_context";
import { toast } from "react-toastify";
import { StaffData } from "../../types";
import { createStaff } from "../../api";

type Props = {
  onComplete: () => void;
  staff?: StaffData | null;
};

const AddEditStaff: FC<Props> = ({ staff, onComplete }) => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [permissions, setPermissions] = useState<string[]>([]);
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (staff) {
      setName(staff.user.name);
      setEmail(staff.user.email);
      setMobile(staff.user.mobile);
      setPermissions(staff.user.permissions);
    }
  }, [staff]);

  const handleSubmit = async () => {
    if (!restaurant) return;

    if (permissions.length == 0) {
      toast("Please select at least one permission", { type: "error" });
      return;
    }

    setLoading(true);
    await createStaff({
      restaurantId: restaurant.id,
      id: staff?.id,
      name,
      mobile,
      email,
      password,
      permissions,
    });
    setLoading(false);

    toast("Staff details successfuly updated", { type: "success" });
    onComplete();
  };

  return (
    <div className="flex flex-col">
      <form
        method="post"
        action=""
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <div className="flex flex-col gap-3">
          <div className="relative float-label-input flex-1">
            <input
              type="text"
              id="name"
              required
              placeholder=""
              className="block w-full bg-white focus:outline-none focus:shadow-outline border-solid border-[1px] border-[#292929]/30 rounded-md py-5 px-5 appearance-none leading-normal focus:border-blue-400"
              value={name || ""}
              onChange={(e) => {
                setName(e.target.value);
              }}
            />
            <label
              htmlFor="name"
              className="absolute top-5 left-2 text-gray-400 pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
            >
              Set Staff Name
            </label>
          </div>

          <div className="relative float-label-input flex-1">
            <input
              type="text"
              id="mobile"
              placeholder=""
              required
              className="block w-full bg-white focus:outline-none focus:shadow-outline border-solid border-[1px] border-[#292929]/30 rounded-md py-5 px-5 appearance-none leading-normal focus:border-blue-400"
              value={mobile || ""}
              onChange={(e) => {
                setMobile(e.target.value);
              }}
            />
            <label
              htmlFor="mobile"
              className="absolute top-5 left-2 text-gray-400 pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
            >
              Staff 10-digit Phone Number
            </label>
          </div>

          <div className="relative float-label-input flex-1">
            <input
              type="text"
              id="email"
              placeholder=""
              className="block w-full bg-white focus:outline-none focus:shadow-outline border-solid border-[1px] border-[#292929]/30 rounded-md py-5 px-5 appearance-none leading-normal focus:border-blue-400"
              value={email || ""}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
            <label
              htmlFor="email"
              className="absolute top-5 left-2 text-gray-400 pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
            >
              Staff Email (optional)
            </label>
          </div>

          <div className="relative float-label-input flex-1">
            <input
              type="password"
              id="password"
              required
              placeholder=""
              className="block w-full bg-white focus:outline-none focus:shadow-outline border-solid border-[1px] border-[#292929]/30 rounded-md py-5 px-5 appearance-none leading-normal focus:border-blue-400"
              value={password || ""}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
            <label
              htmlFor="password"
              className="absolute top-5 left-2 text-gray-400 pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
            >
              Set Password
            </label>
          </div>

          <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
            <p className="text-sm font-semibold">Select staff permissions</p>
            <div className="flex flex-row flex-wrap gap-3">
              {[
                { id: "MANAGE_MENU", title: "Manage Menu" },
                { id: "MANAGE_OFFER", title: "Manage Offers" },
                { id: "MANAGE_STAFF", title: "Manage Staff" },
                { id: "CANCEL_ORDER", title: "Cancel Order" },
                { id: "CHEKCOUT_ORDER", title: "Checkout Order" },
                { id: "EDIT_KOT", title: "Edit / Modify Order" },
              ].map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => {
                    setPermissions((prev) =>
                      prev.includes(item.id)
                        ? prev.filter((x) => x !== item.id)
                        : [...prev, item.id]
                    );
                  }}
                  className={` border border-[#999] text-sm px-5 py-3 rounded-md ${
                    permissions.includes(item.id)
                      ? "bg-fuviiblue text-white"
                      : "bg-white text-black"
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>

          <button className="w-full font-semibold text-sm text-white bg-fuviiblue py-3 rounded-md">
            Submit
          </button>
        </div>
      </form>
      <Loading loading={loading} />
    </div>
  );
};

export default AddEditStaff;
