"use client";
import { getLocalStaff, updateLocalStaff } from "../../api";
import Loading from "../../components/loading";
import Modal from "../../components/modal";
import { useRestaurant } from "../../context/restaurant_context";
import { LocalStaff } from "../../types";
import moment from "moment";
import { FormEvent, useEffect, useState } from "react";
import { AiOutlineEdit } from "react-icons/ai";
import { toast } from "react-toastify";

export default function OnlineOrderStaff() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<LocalStaff[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const { restaurant } = useRestaurant();

  // Staff states
  const [id, setId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [status, setStatus] = useState("active");
  const [role, setRole] = useState("driver");

  useEffect(() => {
    if (!restaurant) return;

    loadData();
  }, [restaurant]);

  const loadData = async () => {
    if (!restaurant) return;

    setLoading(true);
    const data = await getLocalStaff(restaurant.id);
    setData(data);
    setLoading(false);
  };

  const setUpdateItem = (item: LocalStaff) => {
    setId(item.id ?? null);
    setName(item.name);
    setMobile(item.mobile);
    setRole(item.role);
    setOpenModal(true);
  };

  const onSubmitStaff = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!restaurant) return;

    if (!name.trim()) {
      toast("Please enter valid staff name", { type: "error" });
      return;
    }
    if (!mobile.trim()) {
      toast("Please enter valid staff phone", { type: "error" });
      return;
    }

    setLoading(true);
    const resp = await updateLocalStaff({
      restaurantId: restaurant.id,
      name: name.trim(),
      mobile: mobile.trim(),
      role,
      id,
    }).catch((err) => {
      toast(err, { type: "error" });
    });

    if (resp) {
      setOpenModal(false);
      setName("");
      setId("");
      setMobile("");
      //setRole("");
      loadData();
    }
    setLoading(false);
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex flex-row items-center">
        <h3 className="text-lg font-medium text-black flex-1">
          Manage Your Drivers
        </h3>
        <button
          onClick={() => {
            setName("");
            setId("");
            setMobile("");
            setOpenModal(true);
          }}
          className="bg-fuviiblue text-sm font-medium text-white px-5 py-2.5 rounded-md"
        >
          Add New Driver
        </button>
      </div>
      <div className="mt-5 w-full">
        {data.length > 0 && (
          <table cellPadding={0} cellSpacing={0} className="data-table w-full">
            <thead>
              <tr>
                <th>Sno</th>
                <th>Name</th>
                <th>Mobile</th>
                <th>Role</th>
                <th>Created on</th>
                <th>Update</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, idx) => (
                <tr key={item.id}>
                  <td className="text-center">{idx + 1}</td>
                  <td className="text-center">{item.name}</td>
                  <td className="text-center">{item.mobile}</td>
                  <td className="text-center">{item.role}</td>
                  <td className="text-center">
                    {moment(item.createdAt).format("DD-MM-YYYY HH:mm a")}
                  </td>
                  <td className="text-center">
                    <button
                      onClick={() => setUpdateItem(item)}
                      className="bg-fuviiblue text-white uppercase px-2 py-3 rounded-md w-[75%] flex items-center justify-center gap-2 mx-auto hover:bg-blue-700"
                    >
                      <AiOutlineEdit size={16} color="white" />
                      Update
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {data.length == 0 && (
          <p className="text-sm">
            No data found at this moment. Click to{" "}
            <button
              onClick={() => setOpenModal(true)}
              className="text-blue-500 underline"
            >
              Add New Staff
            </button>
          </p>
        )}
      </div>

      <Modal isOpen={openModal} onClose={setOpenModal}>
        <div className="p-5">
          <h2 className="text-xl">Add / Edit Drivers</h2>
          <p className="text-sm font-normal text-slate-500 mt-1">
            Restaurant: {restaurant?.name}, {restaurant?.area}
          </p>

          <form method="post" action="" onSubmit={(e) => onSubmitStaff(e)}>
            <div className="h-[75vh] w-[85%] overflow-auto flex flex-col gap-5 mt-8">
              <div className="flex flex-row items-center w-full gap-5">
                <p className="text-base font-normal text-black flex-1 text-right">
                  Staff Name
                </p>
                <input
                  type="text"
                  placeholder="Staff Name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="text-base flex-[2] font-normal text-black border-solid border-[#ccc] border-[1px] rounded-md p-3"
                />
              </div>
              <div className="flex flex-row items-center w-full gap-5">
                <p className="text-base font-normal text-black flex-1 text-right">
                  Staff Phone
                </p>
                <input
                  type="text"
                  value={mobile}
                  required
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Staff Phone"
                  className="text-base flex-[2] font-normal text-black border-solid border-[#ccc] border-[1px] rounded-md p-3"
                />
              </div>
              {/* <div className="flex flex-row items-center w-full gap-5">
                <p className="text-base font-normal text-black flex-1 text-right">
                  Emp. Code / ID
                </p>
                <input
                  type="text"
                  value={empId}
                  required
                  onChange={(e) => setEmpId(e.target.value)}
                  placeholder="Emp. Code / ID"
                  className="text-base flex-[2] font-normal text-black border-solid border-[#ccc] border-[1px] rounded-md p-3"
                />
              </div> */}
              {/* <div className="flex flex-row items-center w-full gap-5">
                <p className="text-base font-normal text-black flex-1 text-right">
                  Staff Role
                </p>
                <select
                  value={role}
                  required
                  onChange={(e) => setRole(e.target.value)}
                  className="text-base flex-[2] font-normal text-black border-solid border-[#ccc] border-[1px] rounded-md p-3"
                >
                  <option value={""}>-- Choose Role --</option>
                  <option value={"driver"}>Driver</option>
                  <option value={"steward"}>Steward</option>
                </select>
              </div> */}
              <div className="flex flex-row items-center w-full gap-5">
                <p className="text-base font-normal text-black flex-1 text-right">
                  Status
                </p>
                <select
                  value={status}
                  required
                  onChange={(e) => setStatus(e.target.value)}
                  className="text-base flex-[2] font-normal text-black border-solid border-[#ccc] border-[1px] rounded-md p-3"
                >
                  <option value={"active"}>Active</option>
                  <option value={"inactive"}>Inactive</option>
                </select>
              </div>
              <div className="flex flex-row items-center w-full gap-5">
                <p className="flex-1"></p>
                <button
                  type="submit"
                  className="flex-[2] p-4 bg-fuviiblue text-white text-base uppercase rounded-md"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        </div>
      </Modal>

      <Loading loading={loading} />
    </div>
  );
}
