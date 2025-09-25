"use client";
import { FC, useEffect, useState } from "react";
import { DiningSpaceItem } from "../../types";
import Loading from "../../components/loading";
import { createDiningSpace } from "../../api";
import { useRestaurant } from "../../context/restaurant_context";
import { toast } from "react-toastify";

type Props = {
  diningSpace?: DiningSpaceItem | null;
  onComplete: () => void;
};

const CreateDiningSpace: FC<Props> = ({ diningSpace, onComplete }) => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (diningSpace) {
      setName(diningSpace.name);
    }
  }, [diningSpace]);

  const handleSubmit = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp = await createDiningSpace({
      restaurantId: restaurant.id,
      name,
      id: diningSpace?.id,
    });
    setLoading(false);

    if (resp && resp.status == 400) {
      toast(resp.message, { type: "error" });
      return;
    } else {
      toast("Dining space successfully updated", { type: "success" });
      onComplete();
    }
  };

  return (
    <div>
      <h2 className="text-base font-semibold">Add / Edit Dining Space</h2>
      <form
        method="post"
        action=""
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <div className="flex flex-col gap-5 mt-5">
          <input
            type="text"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
            placeholder="Set dining space name"
            className="w-full text-base text-black p-3 rounded-md border border-[#999]"
          />

          <button className="w-full text-sm font-semibold bg-fuviiblue text-white rounded-md py-3">
            Submit
          </button>
        </div>
      </form>
      <Loading loading={loading} />
    </div>
  );
};

export default CreateDiningSpace;
