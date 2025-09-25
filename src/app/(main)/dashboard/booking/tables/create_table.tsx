import { FC, useState, useEffect } from "react";
import { BiEditAlt } from "react-icons/bi";
import { FaCheck } from "react-icons/fa";
import { toast } from "react-toastify";
import { useRestaurant } from "../../context/restaurant_context";
import Loading from "../../components/loading";
import { createDiningTable, validateDiningTableName } from "../../api";

type Props = {
  reloadList: () => void;
  diningSpace: {
    id: string;
    name: string;
  };
};

const CreateNewTables: FC<Props> = ({ reloadList, diningSpace }) => {
  const { restaurant } = useRestaurant();
  const [loading, setLoading] = useState(false);
  const [tables, setTables] = useState(0);
  const [prefix, setPrefix] = useState("");
  const [tableData, setTableDate] = useState<{ name: string; edit: boolean }[]>(
    []
  );

  useEffect(() => {
    setTableDate(
      [...Array(tables || 0)].map((_, tIdx) => {
        return { name: `${prefix}${tIdx + 1}`, edit: false };
      })
    );
  }, [tables, prefix]);

  const handleNext = async () => {
    let errorMessage = "";
    if (!tables && !errorMessage) {
      errorMessage = "Number of Tables cannot be blank";
    }

    if (errorMessage) {
      toast(errorMessage, { type: "error" });
    } else {
      if (!restaurant) return;
      setLoading(true);

      // Validate table name before create
      const existingTables: string[] = [];
      await Promise.all(
        tableData.map((item) => {
          return new Promise(async (resolve) => {
            const resp = await validateDiningTableName({
              restaurantId: restaurant.id,
              name: item.name,
              diningSpaceId: diningSpace.id,
            });

            if (resp?.status?.toString() == "400") {
              existingTables.push(item.name);
            }

            resolve(true);
          });
        })
      );

      // Found some conflicts
      if (existingTables.length > 0) {
        toast(`Table(s) ${existingTables.join(", ")} already exists`, {
          type: "error",
        });
        setLoading(false);
        return;
      }

      await Promise.all(
        tableData.map((item) => {
          if (item.name) {
            return createDiningTable({
              diningSpaceId: diningSpace.id,
              name: item.name,
              restaurantId: restaurant.id,
            });
          } else {
            return Promise.resolve(true);
          }
        })
      );
      toast("Tables successfully updated", { type: "success" });
      setLoading(false);
      reloadList();
    }
  };

  return (
    <div className="flex flex-col">
      <div className=" bg-white flex flex-col">
        <div className="mt-2">
          <h2 className="text-base font-semibold text-[#1F4591] mt-5">
            Add New Dining Tables to {diningSpace.name}
          </h2>
        </div>

        <div className="flex flex-col border-solid border-[1px] border-[#1F4591] p-5 rounded-md mt-5">
          <div className="flex flex-row gap-5">
            <div className="flex-1">
              <p className="text-sm font-semibold mb-1">
                Enter No. of Tables you want to create
              </p>
              <div className="relative float-label-input flex-1">
                <input
                  type="text"
                  id="mobile"
                  placeholder=" "
                  className="block w-full bg-white focus:outline-none focus:shadow-outline border-solid border-[1px] border-[#292929]/30 rounded-md py-5 px-5 appearance-none leading-normal focus:border-blue-400"
                  value={tables || ""}
                  onChange={(e) => {
                    setTables(+e.target.value);
                  }}
                />
                <label
                  htmlFor="mobile"
                  className="absolute top-5 left-2 text-gray-400 pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
                >
                  Enter No. of Tables
                </label>
              </div>
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold mb-1">
                Table Prefix (optional){" "}
                <span className="text-xs font-normal mb-1">
                  (Ex: T1, TB1, G1, AC1)
                </span>
              </p>
              <div className="relative float-label-input flex-1">
                <input
                  type="text"
                  id="mobile"
                  placeholder=" "
                  className="block w-full bg-white focus:outline-none focus:shadow-outline border-solid border-[1px] border-[#292929]/30 rounded-md py-5 px-5 appearance-none leading-normal focus:border-blue-400"
                  value={prefix}
                  onChange={(e) => {
                    setPrefix(e.target.value);
                  }}
                />
                <label
                  htmlFor="mobile"
                  className="absolute top-5 left-2 text-gray-400 pointer-events-none transition duration-200 ease-in-outbg-white px-2 text-grey-darker"
                >
                  Table Prefix
                </label>
              </div>
            </div>
          </div>
          {tableData.length > 0 && (
            <div className="mt-6 flex flex-row flex-wrap gap-5">
              {tableData.map((item, tIdx) => (
                <button
                  key={tIdx}
                  className="bg-blue-200 text-[#1F4591] text-base font-medium border-solid border-[1px] border-[#1F4591] rounded-md px-3 py-3"
                >
                  {tableData[tIdx].edit ? (
                    <div className="flex flex-row items-center gap-3">
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => {
                          const tmpSpaces = [...tableData];
                          tmpSpaces[tIdx].name = e.target.value;
                          setTableDate(tmpSpaces);
                        }}
                        className="w-[60px] p-2 rounded-md text-lg font-semibold"
                      />
                      <FaCheck
                        size={20}
                        color={"#000"}
                        onClick={() => {
                          const tmpSpaces = [...tableData];
                          tmpSpaces[tIdx].edit = false;
                          setTableDate(tmpSpaces);
                        }}
                      />
                    </div>
                  ) : (
                    <div className="flex flex-row items-center gap-3">
                      <p className="text-lg font-semibold">
                        {tableData[tIdx].name}
                      </p>
                      <BiEditAlt
                        size={20}
                        color="#000"
                        onClick={() => {
                          const tmpSpaces = [...tableData];
                          tmpSpaces[tIdx].edit = true;
                          setTableDate(tmpSpaces);
                        }}
                      />
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex justify-end mt-6 pb-14">
          <button
            className="text-white font-semibold text-sm w-[45%] py-5 rounded-md bg-[#1F4591] uppercase hover:bg-blue-600"
            onClick={() => handleNext()}
          >
            Create New Dining Tables
          </button>
        </div>
      </div>
      <Loading loading={loading} />
    </div>
  );
};

export default CreateNewTables;
