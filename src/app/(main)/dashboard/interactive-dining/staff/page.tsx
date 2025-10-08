"use client";
import { FC, useEffect, useState } from "react";
import Loading from "../../components/loading";
import { useRestaurant } from "../../context/restaurant_context";
import { getRestaurantStaff } from "../../api";
import { StaffData } from "../../types";
import { format } from "date-fns";
import ModalWindow from "../../components/modal_window";
import AddEditStaff from "./new_staff";

type Props = object;

const ManageStaff: FC<Props> = () => {
  const [loading, setLoading] = useState(false);
  const [addEditStaff, setAddEditStaff] = useState(false);
  const [staff, setStaff] = useState<StaffData | null>(null);
  const [users, setUsers] = useState<StaffData[]>([]);
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (!restaurant) return;
    loadStaff();
  }, [restaurant]);

  const loadStaff = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp = await getRestaurantStaff(restaurant.id);
    setUsers(resp);
    setLoading(false);
  };

  return (
    <div>
      <div className="flex flex-row">
        <h2 className="text-base font-bold flex-1">Manage Staff</h2>
        <button
          onClick={() => setAddEditStaff(true)}
          className="bg-fuviiblue rounded-sm px-3 py-2 text-white text-xs"
        >
          Add New Staff
        </button>
      </div>
      <div className="mt-5">
        <table cellPadding={0} cellSpacing={0} className="data-table w-full">
          <thead>
            <tr>
              <th>Sno</th>
              <th>Staff Name</th>
              <th>Staff Mobile</th>
              <th>Permissions</th>
              <th>Created on</th>
              <th>Edit Staff</th>
            </tr>
          </thead>
          <tbody>
            {users.map((item, idx) => (
              <tr key={item.id}>
                <td>{idx + 1}</td>
                <td>{item.user.name}</td>
                <td>{item.user.mobile}</td>
                <td>{item.user.permissions.join(", ")}</td>
                <td>{format(new Date(item.joinedAt), "dd-MM-yyyy h:mm a")}</td>
                <td>
                  <button
                    onClick={() => {
                      setStaff(item);
                      setAddEditStaff(true);
                    }}
                    className="text-sm text-blue-500 underline w-full"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ModalWindow
        showWindow={addEditStaff}
        onCloseWindow={() => {
          setStaff(null);
          setAddEditStaff(false);
        }}
        title="Add / Edit Restaurant Staff"
      >
        <div className="max-w-[450px] mt-3">
          <AddEditStaff
            {...{
              staff,
              onComplete: () => {
                setAddEditStaff(false);
                setStaff(null);
                loadStaff();
              },
            }}
          />
        </div>
      </ModalWindow>

      <Loading loading={loading} />
    </div>
  );
};

export default ManageStaff;
