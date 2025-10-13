"use client";
import { FC, useEffect, useRef, useState } from "react";
import Loading from "../../components/loading";
import { useRestaurant } from "../../context/restaurant_context";
import { getDiningTables } from "../../api";
import {
  DiningSpaceData,
  DiningSpaceItem,
  DiningTableApiData,
} from "../../types";
import { CiEdit } from "react-icons/ci";
import Modal from "../../components/modal";
//import CreateNewTables from "./../create_table";
//import CreateDiningSpace from "./../create_space";
import { QRCodeCanvas } from "qrcode.react";
import html2canvas from "html2canvas";
import { saveAs } from "file-saver";
import Link from "next/link";

type Props = object;

const DiningTableQRCodes: FC<Props> = () => {
  const [loading, setLoading] = useState(false);
  const [spaces, setSpaces] = useState<DiningSpaceData[]>([]);
  const [selectedSpace, setSelectedSpace] = useState<DiningSpaceItem | null>(
    null
  );
  const [showAddNewTable, setShowAddNewTable] = useState(false);
  const [showAddNewSpace, setShowAddNewSpace] = useState(false);
  const [showQRCode, setShowQRCode] = useState(true);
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

  const downloadQRCode = async (item: { id: string; name: string }) => {
    if (qrRefs.current[item.id]) {
      const qrDiv = qrRefs.current[item.id];
      if (qrDiv) {
        const canvas = await html2canvas(qrDiv, {
          scale: 1,
          backgroundColor: null,
        });
        canvas.toBlob((blob) => {
          if (blob) {
            saveAs(blob, `qr-code-${item.name}.png`);
          }
        });
      }
    }
  };

  return (
    <div>
      <div className="flex flex-row gap-3 items-center">
        <h2 className="text-base font-bold flex-1">Download Tables QR Code</h2>
        <Link
          href={"/dashboard/booking/tables"}
          //onClick={() => setShowMenu(false)}
          className="text-base font-medium border-solid border-[1px] border-fuviiblue text-fuviiblue rounded-md px-5 py-2.5"
        >
          Manage Floors & Tables
        </Link>
      </div>

      <div className="mt-5">
        {spaces.map((sp) => (
          <div key={sp.id} className="p-5 border border-[#999] rounded-md mb-5">
            <h2 className="text-sm font-semibold flex flex-row items-center gap-2">
              <span>{sp.name}</span>
              {/* <button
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
              <button
                onClick={() => setShowQRCode(true)}
                className="text-xs underline text-blue-500 ml-5"
              >
                Generate QR Codes
              </button> */}
              {/* 404 * 228 QR width: 182, table name: 52px */}
            </h2>
            {/* <div className="flex flex-row items-center flex-wrap gap-3 mt-3">
              {sp.tables.map((item) => (
                <button
                  key={item.id}
                  className="border border-black text-sm font-normal rounded-md flex flex-row items-center gap-1 px-4 py-2"
                >
                  <span>{item.name}</span>
                  <CiEdit size={18} color="#000" />
                </button>
              ))}
            </div> */}
            {showQRCode && (
              <div className="flex flex-row flex-wrap gap-3 mt-3">
                {sp.tables.map((item) => (
                  <div key={item.id}>
                    <div className="w-[350px] border border-[#ccc] rounded-md p-2">
                      <div
                        ref={(el) => {
                          qrRefs.current[item.id] = el;
                        }}
                        className="w-[350px] h-[225px] flex flex-col bg-white"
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
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* {showAddNewTable && selectedSpace && (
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
      )} */}

      <Loading loading={loading} />
    </div>
  );
};

export default DiningTableQRCodes;
