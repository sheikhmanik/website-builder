"use client";
import { FC, useEffect, useRef, useState } from "react";
import Loading from "../../components/loading";
import { useRestaurant } from "../../context/restaurant_context";
import { getDiningTables, updateDiningTable } from "../../api";
import {
  DiningSpaceData,
  DiningSpaceItem,
  DiningTableApiData,
} from "../../types";
import { CiEdit } from "react-icons/ci";
import Modal from "../../components/modal";
import CreateNewTables from "./create_table";
import CreateDiningSpace from "./create_space";
import { DinningSpace, Table } from "@/types/prisma";
import { toast } from "react-toastify";

type Props = object;

const DiningTables: FC<Props> = () => {
  const [loading, setLoading] = useState(false);
  const [spaces, setSpaces] = useState<DiningSpaceData[]>([]);
  const [selectedSpace, setSelectedSpace] = useState<DiningSpaceItem | null>(
    null
  );
  const [showAddNewTable, setShowAddNewTable] = useState(false);
  const [showAddNewSpace, setShowAddNewSpace] = useState(false);
  const [creatingTable, setCreatingTable] = useState(false);
  const [recId, setRecId] = useState("");
  const [name, setName] = useState("");
  const [minCapacity, setMinCapacity] = useState(2);
  const [maxCapacity, setMaxCapacity] = useState(4);
  const [showQRCode, setShowQRCode] = useState(false);
  const qrRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (!restaurant) return;
    loadTables();
  }, [restaurant]);

  const loadTables = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp: {
      tables: DiningTableApiData[];
      spaces: { id: string; name: string }[];
    } = await getDiningTables(restaurant.id);

    const tmpSpaces: Record<string, DiningSpaceData> = {};
    resp.spaces.forEach((sp) => {
      if (!tmpSpaces[sp.id]) {
        tmpSpaces[sp.id] = {
          id: sp.id,
          name: sp.name,
          tables: [],
        };
      }
    });

    resp.tables?.forEach((item) => {
      if (!tmpSpaces[item.dinningSpace.id]) {
        tmpSpaces[item.dinningSpace.id] = {
          id: item.dinningSpace.id,
          name: item.dinningSpace.name,
          tables: [],
        };
      }

      tmpSpaces[item.dinningSpace.id].tables.push({
        id: item.id,
        name: item.name,
        dinningSpaceId: item.dinningSpace.id,
        minCapacity: item.minCapacity,
        maxCapacity: item.maxCapacity,
      });
    });
    setSpaces(Object.values(tmpSpaces));
    setLoading(false);
  };

  const onAddMoreTable = (space: DiningSpaceItem) => {
    setSelectedSpace(space);
    setShowAddNewTable(true);
  };

  const onAddUpdateSpace = (space?: DiningSpaceItem) => {
    if (space) {
      setSelectedSpace(space);
    }
    setShowAddNewSpace(true);
  };

  const onEditTable = (table: Table, space: DinningSpace) => {
    setCreatingTable(true);
    setRecId(table.id);
    setName(table.name);
    setMaxCapacity(table.maxCapacity ?? 4);
    setMinCapacity(table.minCapacity ?? 2);
    setSelectedSpace(space);
  };

  const handleCreateTable = async () => {
    if (!restaurant) return;

    if (!name || !selectedSpace?.id)
      return toast.error("Please provide table's name the dinning space");

    if (
      spaces
        .reduce(
          (acc: { id: string; name: string; dinningSpaceId: string }[], s) => {
            s.tables.forEach((t) => {
              acc.push({
                id: t.id,
                name: t.name,
                dinningSpaceId: t.dinningSpaceId,
              });
            });
            return acc;
          },
          []
        )
        .find(
          (t) =>
            t.name.toLowerCase() === name.toLowerCase() &&
            t.dinningSpaceId === selectedSpace?.id &&
            t.id != recId
        )
    ) {
      return toast.error(
        "Table with this name already exists in this dinning space"
      );
    }

    setLoading(true);
    const res = await updateDiningTable({
      name,
      dinningSpaceId: selectedSpace?.id,
      restaurantId: restaurant.id,
      minCapacity,
      maxCapacity,
      id: recId,
    });

    toast.success("Table successfully updated");
    setCreatingTable(false);
    setRecId("");
    setName("");
    setLoading(false);
    setSelectedSpace(null);
    loadTables();
  };

  //   const downloadQRCode = async (item: { id: string; name: string }) => {
  //     if (qrRefs.current[item.id]) {
  //       const qrDiv = qrRefs.current[item.id];
  //       if (qrDiv) {
  //         const canvas = await html2canvas(qrDiv, {
  //           scale: 1,
  //           backgroundColor: null,
  //         });
  //         canvas.toBlob((blob) => {
  //           if (blob) {
  //             saveAs(blob, `qr-code-${item.name}.png`);
  //           }
  //         });
  //       }
  //     }
  //   };

  return (
    <div>
      <div className="flex flex-row gap-3 items-center">
        <h2 className="text-base font-bold flex-1">Manage Dining Tables</h2>
        <button
          onClick={() => onAddUpdateSpace()}
          className="text-xs text-white bg-fuviiblue rounded-md px-5 py-3"
        >
          Add New Dining Space
        </button>
      </div>

      <div className="mt-5">
        {spaces.length == 0 && (
          <>
            <p>No tables found at this moment.</p>
            <button
              onClick={() => onAddUpdateSpace()}
              className="text-xs text-white bg-fuviiblue rounded-md px-5 py-3 mt-2"
            >
              Add New Dining Space
            </button>
          </>
        )}
        {spaces.map((sp) => (
          <div key={sp.id} className="p-5 border border-[#999] rounded-md mb-5">
            <h2 className="text-sm font-semibold flex flex-row items-center gap-2">
              <span>{sp.name}</span>
              <button
                onClick={() => onAddUpdateSpace({ id: sp.id, name: sp.name })}
              >
                <CiEdit size={18} color="#000" />
              </button>
              <button
                onClick={() => onAddMoreTable({ id: sp.id, name: sp.name })}
                className="text-xs underline text-blue-500 ml-5"
              >
                Add more tables
              </button>
              {/* 404 * 228 QR width: 182, table name: 52px */}
              {/* <button
                onClick={() => setShowQRCode(true)}
                className="text-xs underline text-blue-500 ml-5"
              >
                Generate QR Codes
              </button> */}
            </h2>
            <div className="flex flex-row items-center flex-wrap gap-3 mt-3">
              {sp.tables.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onEditTable(item, sp)}
                  className="border border-black text-sm font-normal rounded-md flex flex-row items-center gap-1 px-4 py-2"
                >
                  <span>{item.name}</span>
                  <CiEdit size={18} color="#000" />
                </button>
              ))}
            </div>
            {/* {showQRCode && (
              <div className="flex flex-row flex-wrap gap-3 mt-3">
                {sp.tables.map((item) => (
                  <div key={item.id}>
                    <div
                      ref={(el) => {
                        qrRefs.current[item.id] = el;
                      }}
                      className="w-[400px] h-[225px] flex flex-col"
                    >
                      <p className="text-[20px] text-right font-bold mr-[50px]">
                        {item.name}
                      </p>
                      <div className="w-[175px] h-[175px] m-auto flex-1 justify-center items-center">
                        <QRCodeCanvas
                          value={`https://fuvii.com/qr/index.html?restaurantId=${restaurant?.id}&brandId=${restaurant?.brandId}&tableName=${item.name}`}
                          size={175}
                        />
                      </div>
                      <div className="h-[20px]">&nbsp;</div>
                    </div>
                    <button
                      className="w-full text-center underline mt-3"
                      onClick={() => downloadQRCode(item)}
                    >
                      Download {item.name} QR Code
                    </button>
                  </div>
                ))}
              </div>
            )} */}
          </div>
        ))}
      </div>

      {showAddNewTable && selectedSpace && (
        <Modal isOpen={true} onClose={() => setShowAddNewTable(false)}>
          <CreateNewTables
            {...{
              reloadList: () => {
                setShowAddNewTable(false);
                setSelectedSpace(null);
                loadTables();
              },
              diningSpace: selectedSpace,
            }}
          />
        </Modal>
      )}

      {showAddNewSpace && (
        <Modal
          isOpen={true}
          onClose={() => {
            setSelectedSpace(null);
            setShowAddNewSpace(false);
          }}
        >
          <div className="w-full max-w-[450px]">
            <CreateDiningSpace
              {...{
                onComplete: () => {
                  setShowAddNewSpace(false);
                  setSelectedSpace(null);
                  loadTables();
                },
                diningSpace: selectedSpace,
              }}
            />
          </div>
        </Modal>
      )}

      {creatingTable && (
        <Modal isOpen={true} onClose={setCreatingTable}>
          <div className="grid place-content-center h-full">
            <label htmlFor="Business Name" className="mb-6">
              <p className="capitalize text-[15px] mb-1 drop-shadow-">
                Dining Table Name <span className="text-red-600">*</span>
              </p>
              <input
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-md placeholder:capitalize placeholder:text-sm text-sm px-4 py-3 bg-white border-solid border-[1px] border-[#ccc]"
                placeholder="Dining Table Name"
                value={name}
              />
            </label>

            <label htmlFor="Business Name" className="mb-6">
              <p className="capitalize text-[15px] mb-1 drop-shadow-">
                Min. Capacity <span className="text-red-600">*</span>
              </p>
              <input
                onChange={(e) => setMinCapacity(+e.target.value)}
                type="number"
                required
                className="w-full rounded-md placeholder:capitalize placeholder:text-sm text-sm px-4 py-3 bg-white border-solid border-[1px] border-[#ccc]"
                placeholder="Dining Table Name"
                value={minCapacity}
              />
            </label>

            <label htmlFor="Business Name" className="mb-6">
              <p className="capitalize text-[15px] mb-1 drop-shadow-">
                Max. Capacity <span className="text-red-600">*</span>
              </p>
              <input
                onChange={(e) => setMaxCapacity(+e.target.value)}
                type="number"
                required
                className="w-full rounded-md placeholder:capitalize placeholder:text-sm text-sm px-4 py-3 bg-white border-solid border-[1px] border-[#ccc]"
                placeholder="Dining Table Name"
                value={maxCapacity}
              />
            </label>

            <p>Select Dinning Space</p>

            <div className="flex flex-wrap gap-3 my-3">
              {spaces.map((s) => (
                <button
                  className={`flex gap-1 items-center text-xs px-4 py-1 rounded-md  w-fit ${
                    s.id === selectedSpace?.id
                      ? "bg-blue-500 text-white"
                      : "bg-gray-300/90"
                  } `}
                  key={s.id}
                  onClick={() => setSelectedSpace(s)}
                >
                  {s.name}
                </button>
              ))}
            </div>

            <button
              onClick={handleCreateTable}
              className={`mt-4 text-white font-bold rounded-md text-sm py-3 shadow-lg ${
                name ? "bg-fuviiblue" : "bg-slate-400"
              }`}
            >
              Submit
            </button>
          </div>
        </Modal>
      )}

      <Loading loading={loading} />
    </div>
  );
};

export default DiningTables;
