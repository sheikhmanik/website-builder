"use client";
import { useRef, useState } from "react";
import { useRestaurant } from "../context/restaurant_context";
import { ExcelMenuData } from "../types";
import * as XLSX from "xlsx";
import { toast } from "react-toastify";
import { uploadExcelData } from "../api";
import Loading from "../components/loading";
import LocationCard from "../components/location_card";

export default function UploadSalesHistoryExcel() {
  const { restaurant } = useRestaurant();
  const [loading, setLoading] = useState(false);
  const [uploadError, setUploadError] = useState<string[]>([]);
  const [excelData, setExcelData] = useState<ExcelMenuData[]>([]);
  const excelExportData = useRef<Record<string, any>[]>([]);
  const fileInput = useRef<HTMLInputElement | null>(null);

  const generatedSlug = (name: string) => {
    const trash = /[^0-9a-z]/gi;
    return name.replace(trash, " ").trim().replace(/\s+/g, "-").toLowerCase();
  };

  const readExcelFile = (excelFile: FileList | null) => {
    if (!excelFile) return;
    const fileReader = new FileReader();
    fileReader.readAsArrayBuffer(excelFile[0]);

    fileReader.onload = (e) => {
      const bufferArray = e.target?.result;
      const wb = XLSX.read(bufferArray, {
        type: "buffer",
      });

      setUploadError([]);
      const errors: string[] = [];

      const sheetName = wb.SheetNames[0];
      const ws = wb.Sheets[sheetName];
      const data: any = XLSX.utils.sheet_to_json(ws);

      const finalExcelData: ExcelMenuData[] = [];
      data.forEach((menuItem: any, idx: number) => {
        if (!menuItem.Product_Name) {
          return;
        }

        if (!menuItem.Category) {
          errors.push(
            `Row: ${
              idx + 1
            }, Sheet: MENU ITEMS, Menu item category name cannot be blank`
          );
          return;
        }

        const data: ExcelMenuData = {
          Id: menuItem["Id (Auto generated)"] || menuItem.Id || "",
          ERP_Id: menuItem.ERP_Id || "",
          Main_Category: menuItem.Sub_Category ? menuItem.Category : "",
          Category: menuItem.Sub_Category
            ? menuItem.Sub_Category
            : menuItem.Category,
          // Main_Category: menuItem.Main_Category ?? '',
          // Category: menuItem.Category,
          Department: menuItem.Department,
          Product_Name: menuItem.Product_Name,
          Type:
            menuItem["Type (veg/nonveg)"]?.toLowerCase() == "veg" ||
            menuItem["Type"]?.toLowerCase() == "veg"
              ? "veg"
              : "non_veg",
          Alias: menuItem.Alias,
          Ean_Barcode: menuItem.Ean_Barcode,
          costPrice: menuItem.Purchase_Price || menuItem.Production_Price,
          sellingMargin: menuItem.Selling_Margin,
          marginPricing: menuItem["Margin_Pricing (yes/no)"] ? true : false,
          Description: menuItem.Description,
          Product_Tag: menuItem.Product_Tag,
          Purchase_Item: menuItem["Purchase_Item (yes/no)"],
          Purchase_Price: menuItem.Purchase_Price,
          Purchase_Unit: menuItem.Purchase_Unit,
          Production_Item: menuItem["Production_Item (yes/no)"],
          Production_Price: menuItem.Production_Price,
          Production_Unit: menuItem.Production_Unit,
          Stock_Unit: menuItem.Stock_Unit,
          Stock_Factor: menuItem.Stock_Factor,
          Production_Factor: menuItem.Production_Factor,
          Min_Stock: menuItem.Min_Stock,
          Inventory_Main_Category: menuItem.Inventory_Main_Category,
          Inventory_Sub_Category: menuItem.Inventory_Sub_Category,
          Prices: {},
          Modifiers: {},
          Taxes: {},
        };

        Object.keys(menuItem).forEach((key) => {
          if (
            key.indexOf("Price") >= 0 &&
            key.toLowerCase().indexOf("mod_") < 0
          ) {
            data.Prices[key] = +menuItem[key];
          }
          if (
            key.toLowerCase().indexOf("mod_") >= 0 &&
            menuItem[key] != "" &&
            !isNaN(menuItem[key]) &&
            parseFloat(menuItem[key]) >= 0
          ) {
            const modKey = key
              .toLowerCase()
              .trim()
              .replace("mod_", "")
              .replace("_price", "")
              .replace(/[^A-Z0-9]/gi, "");
            data.Modifiers[modKey.replace("mod_", "").replace("_price", "")] =
              +menuItem[key];
          }

          // Taxes
          if (
            key.toLowerCase().indexOf("tax_") >= 0 &&
            menuItem[key] &&
            menuItem[key].toLowerCase() == "yes"
          ) {
            const taxKey = key
              .toLowerCase()
              .trim()
              .replace("tax_", "")
              .replace("_price", "")
              .replace(/[^A-Z0-9]/gi, "");
            data.Taxes[taxKey.replace("tax_", "").replace("_price", "")] =
              menuItem[key];
          }
        });

        //console.log(data);
        finalExcelData.push(data);
      });

      const menuItemSlugs: string[] = [];
      finalExcelData.forEach((mi) => {
        menuItemSlugs.push(generatedSlug(mi.Product_Name));
      });

      if (errors.length > 0) {
        if (fileInput.current) {
          fileInput.current.value = "";
        }
      }
      setUploadError(errors);
      setExcelData(finalExcelData);
      // console.log(tmpModData);
      // console.log(finalExcelData);
    };
    fileReader.onerror = (error) => {
      console.log(error);
    };
  };

  const handleUpload = async () => {
    if (!excelData || !restaurant) return;
    if (uploadError.length > 0) {
      toast("Please fix the mentioned issues in the upload sheet.", {
        type: "error",
      });
      return;
    }
    setLoading(true);
    await uploadExcelData(
      restaurant.brand.businessId,
      restaurant.brandId,
      restaurant.id,
      excelData,
      [],
      []
    );
    toast("Menu successfuly updated", { type: "success" });
    setLoading(false);
  };

  return (
    <div>
      <div className="flex flex-row gap-3 items-center">
        <div className="flex-1">
          <h2 className="text-xl font-bold">Upload Your Menu Sales History</h2>
          <p className="text-sm mt-2">
            Easily upload your past menu item sales data to help us understand
            your best-selling dishes. This allows the system to generate
            accurate insights, recommendations, and reports for your
            restaurant&apos;s performance.
          </p>
        </div>
        <LocationCard />
      </div>
      <div className="mt-5">
        {uploadError.length > 0 && (
          <div className="flex flex-col gap-2 p-5 border-solid border-[1px] border-[#ccc] rounded-md">
            <p className="text-base font-semibold underline">
              Please fix the below errors:
            </p>
            {uploadError.map((e, idx) => (
              <p key={idx} className="text-base text-red-600">
                {e}
              </p>
            ))}
          </div>
        )}
        <input
          type="file"
          placeholder="Upload Menu Excel"
          ref={fileInput}
          onChange={(e) => {
            readExcelFile(e.target.files);
          }}
          className="p-5 border-solid border-[1px] rounded-md mt-5"
        />

        <button
          className="w-auto bg-blue-600 text-white font-bold text-[16px] py-6 px-10 rounded-md ml-5"
          onClick={handleUpload}
        >
          Upload Sales History
        </button>
      </div>
      <Loading loading={loading} />
    </div>
  );
}
