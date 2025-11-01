"use client";
import { RestaurantItem } from "../../types";
import { BrowserMultiFormatReader, IScannerControls } from "@zxing/browser";
import { FC, useEffect, useRef, useState } from "react";
import { IoClose } from "react-icons/io5";

type Props = {
  restaurant: RestaurantItem;
  onConnectToWaiter: () => void;
  onBookTable: () => void;
  onDetectScanData: (
    restaurantId: string,
    brandId: string,
    tableName?: string,
    qrGroupId?: string,
    tableId?: string
  ) => void;
  onClose: () => void;
  liveMode?: boolean;
};

const DineinScanQR: FC<Props> = ({
  onClose,
  restaurant,
  onConnectToWaiter,
  onBookTable,
  onDetectScanData,
  liveMode,
}) => {
  const [scannerActive, setScannerActive] = useState(true);
  const [showQr, setShowQr] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null); // store stream reference
  const controlsRef = useRef<IScannerControls | null>(null);
  const dataFound = useRef(false);

  const stopCamera = () => {
    // @ts-ignore
    dataFound.current = false;
    if (controlsRef.current) {
      controlsRef.current.stop();
      controlsRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const startScanner = async () => {
    const codeReader = new BrowserMultiFormatReader();
    //let controls: IScannerControls | null = null;
    try {
      const devices = await BrowserMultiFormatReader.listVideoInputDevices();
      // devices.forEach((device) => {
      //   console.log(device.label);
      // });
      let selectedDevice = devices.find(
        (device) =>
          device.label.toLowerCase().includes("back") ||
          device.label.toLowerCase().includes("rear") ||
          device.label.toLowerCase().includes("integrated")
      );

      if (!selectedDevice) {
        selectedDevice = devices[0];
      }

      controlsRef.current = await codeReader.decodeFromVideoDevice(
        selectedDevice.deviceId,
        videoRef.current!,
        (result, err) => {
          if (result && !dataFound.current) {
            //onScan(result.getText());
            const qrdata = result.getText();
            if (qrdata.toString().indexOf("restaurantId") >= 0) {
              dataFound.current = true; // set to true to prevent multiple scans
              // @ts-ignore
              controlsRef.current?.stop(); // stop after one scan
              stopCamera();
              setScannerActive(false);

              const parts = qrdata.toString().split("?")[1].split("&") ?? [];

              let restaurantId = "";
              let brandId = "";
              let tableName = "";
              let tableId = "";
              let orderType = "";
              let qrGroupId = "";
              let host = "";

              parts.forEach((pt) => {
                const keyValue = pt.split("=");
                if (keyValue[0].toString() == "restaurantId") {
                  restaurantId = keyValue[1].toString();
                }
                if (keyValue[0].toString() == "brandId") {
                  brandId = keyValue[1].toString();
                }
                if (keyValue[0].toString() == "tableName") {
                  tableName = keyValue[1].toString();
                }
                if (keyValue[0].toString() == "tableId") {
                  tableId = keyValue[1].toString();
                }
                if (keyValue[0].toString() == "orderType") {
                  orderType = keyValue[1].toString();
                }
                if (keyValue[0].toString() == "groupId") {
                  qrGroupId = keyValue[1].toString();
                }
                if (keyValue[0].toString() == "host") {
                  host = keyValue[1].toString();
                }
              });

              onClose();
              onDetectScanData(
                restaurantId,
                brandId,
                tableName,
                qrGroupId,
                tableId
              );
            }
          }
          if (err) {
            // console.warn(err);
          }
        }
      );

      // store the stream to stop later
      const stream = (videoRef.current?.srcObject as MediaStream) || null;
      streamRef.current = stream;
    } catch (e) {
      //setError('Camera access failed or no camera available.');
    }
  };

  useEffect(() => {
    if (videoRef.current) {
      startScanner();
    }

    return () => {
      //controls?.stop();
      console.log("stopCamera fired");
      stopCamera();
    };
  }, []);

  return (
    <div className="w-full sm:max-w-4xl mx-auto bg-white p-5 flex flex-col overflow-auto">
      <div className="flex flex-row items-center">
        <h2 className="flex-1 text-lg font-semibold">
          {liveMode ? "Scan QR code on the table" : "Scan Fuvii QR"}
        </h2>
        <IoClose
          size={20}
          color="#000"
          onClick={() => {
            stopCamera();
            onClose();
          }}
        />
      </div>
      {!liveMode && (
        <button
          onClick={() => setShowQr((prev) => !prev)}
          className="text-left text-xs text-fuviiblue underline"
        >
          {showQr ? "Hide" : "View"} Sample QR Code
        </button>
      )}
      {showQr && (
        <div className="mt-2 sm:mt-0">
          <img
            src={"/images/sample_qr.jpg"}
            alt=""
            className="max-w-[95%] mx-auto"
          />
        </div>
      )}
      <div>
        {scannerActive ? (
          <div className="flex-1 mt-3 overflow-hidden rounded-lg shadow-md relative">
            <video ref={videoRef} className="w-full h-full object-cover" />
            <div className="overlay">
              <div className="w-8 h-8 border-solid border-l-[#7061f0] border-l-[3px] border-t-[#7061f0] border-t-[3px] absolute left-[19%] top-[19%] rounded-tl-[8px] animate-scan"></div>
              <div className="w-8 h-8 border-solid border-r-[#7061f0] border-r-[3px] border-t-[#7061f0] border-t-[3px] absolute right-[19%] top-[19%] rounded-tr-[8px] animate-scan"></div>
              <div className="w-8 h-8 border-solid border-l-[#7061f0] border-l-[3px] border-b-[#7061f0] border-b-[3px] absolute left-[19%] bottom-[19%] rounded-bl-[8px] animate-scan"></div>
              <div className="w-8 h-8 border-solid border-r-[#7061f0] border-r-[3px] border-b-[#7061f0] border-b-[3px] absolute right-[19%] bottom-[19%] rounded-br-[8px] animate-scan"></div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center">
            <button
              onClick={() => {
                setScannerActive(true);
                startScanner();
              }}
              className="w-fit text-sm font-normal text-[#7061f0] underline"
            >
              Tap to scan QR code
            </button>
          </div>
        )}
      </div>
      <div className="mt-5">
        <p className="text-sm">
          If you are at the restaurant, scan the Fuvii QR code placed on your
          table to place your order.
        </p>
        <p className="text-sm mt-2">
          If there is no Fuvii QR at your table, tap the below link and we will
          connect you to a waiter.
        </p>
        <button
          onClick={() => {
            stopCamera();
            onConnectToWaiter();
          }}
          className="text-[#7061f0] underline text-sm mt-2"
        >
          Connect with waiter
        </button>
        <p className="text-xs">
          <strong>Note:</strong> Please do this only if you are at the
          restaurant.
        </p>
        <p className="text-sm text-center font-semibold my-3">(OR)</p>
        <p className="text-sm font-semibold">
          Want to visit this restaurant later?
        </p>
        <p className="text-sm">Click below to reserve your table in advance.</p>
        <button
          onClick={() => {
            stopCamera();
            onBookTable();
          }}
          className="w-full py-2.5 rounded-md bg-black/90 text-sm font-semibold text-white mt-2"
        >
          Book a Table
        </button>
      </div>
    </div>
  );
};

export default DineinScanQR;
