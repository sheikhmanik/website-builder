"use client";
import { FC, useEffect, useState } from "react";
import { RestaurantMenu, RestaurantMenuItem } from "../types";

type Props = {
  menuItems: RestaurantMenu[];
  selectedMenuItems: RestaurantMenuItem[];
  onComplete: (items: RestaurantMenuItem[]) => void;
};

const ChooseItemsPopup: FC<Props> = ({
  menuItems,
  onComplete,
  selectedMenuItems,
}) => {
  const [query, setQuery] = useState("");
  const [selectedItems, setSelectedItems] = useState<RestaurantMenuItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<RestaurantMenu[]>([]);

  useEffect(() => {
    setFilteredItems(menuItems);
    setSelectedItems(selectedMenuItems);
  }, [menuItems, selectedMenuItems]);

  useEffect(() => {
    if (query) {
      const filtered = menuItems
        .map((item) => {
          return {
            ...item,
            items: item.items.filter((mi) =>
              mi.name.toLowerCase().includes(query.toLowerCase())
            ),
          };
        })
        .filter((item) => item.items.length > 0);
      setFilteredItems(filtered);
    } else {
      setFilteredItems(menuItems);
    }
  }, [query]);

  return (
    <div className="flex flex-col gap-3 mt-3 max-h-[400px] overflow-auto">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search menu items"
        className="border border-[#999] rounded-md p-3 w-full text-sm"
      />
      <div className="flex-1 flex flex-col gap-5">
        {filteredItems.map((item) => (
          <div key={item.id}>
            <div>
              <h2 className="text-sm font-semibold">{item.name}</h2>
              <div className="flex-row flex gap-3 mt-1">
                <button
                  onClick={() => {
                    const allSelected = item.items.filter(
                      (mi) =>
                        !selectedItems.filter((si) => si.id == mi.id).length
                    );
                    setSelectedItems([...selectedItems, ...allSelected]);
                  }}
                  className="text-xs text-blue-600 underline"
                >
                  Select All
                </button>
                <button
                  onClick={() => {
                    setSelectedItems(
                      selectedItems.filter(
                        (i) => !item.items.filter((si) => si.id == i.id).length
                      )
                    );
                  }}
                  className="text-xs text-blue-600 underline"
                >
                  Deselect All
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-3 mt-4">
              {item.items.map((menuItem) => (
                <div
                  key={menuItem.id}
                  className="flex flex-row gap-3 items-center"
                >
                  <input
                    type="checkbox"
                    id={menuItem.id}
                    className="w-[17px] h-[17px]"
                    checked={
                      selectedItems.filter((si) => si.id == menuItem.id)
                        .length > 0
                    }
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedItems([...selectedItems, menuItem]);
                      } else {
                        setSelectedItems(
                          selectedItems.filter(
                            (item) => item.id !== menuItem.id
                          )
                        );
                      }
                    }}
                  />
                  <label htmlFor={menuItem.id}>
                    <p className="text-sm font-normal">{menuItem.name}</p>
                  </label>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => onComplete(selectedItems)}
        className="bg-fuviiblue text-sm font-semibold text-white py-3 rounded-md"
      >
        Submit
      </button>
    </div>
  );
};

export default ChooseItemsPopup;
