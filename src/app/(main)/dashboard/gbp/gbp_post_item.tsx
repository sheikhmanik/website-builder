import { format } from "date-fns";
import { Plus, SquarePen, X } from "lucide-react";
import { Dispatch, FC, SetStateAction, useState } from "react";
import Loading from "../components/loading";
import axios from "axios";

type Props = {
  index: number;
  postType: "update" | "offers" | "events" | null;
  placesJson: {
    place_id: string;
    place_info: any;
    llm_info: {
      locality: string[];
      dishes_list: string[];
    };
    extracted_data: {
      user_reviews_summary: string[];
      most_relevant_descriptions: string[];
    };
  } | null;
  item: {
    summary: string;
    highlight_dish: string;
    menu_items: string[];
    availDates: number[];
    postDate: number;
    postTime: number;
  };
  setDrafts: Dispatch<
    SetStateAction<
      {
        summary: string;
        highlight_dish: string;
        menu_items: string[];
        availDates: number[];
        postDate: number;
        postTime: number;
      }[]
    >
  >;
};

const GBP_PostItem: FC<Props> = ({
  item,
  index,
  setDrafts,
  postType,
  placesJson,
}) => {
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(item.highlight_dish);
  const [isChoosingItem, setIsChoosingItem] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isAddingNewTopic, setIsAddingNewTopic] = useState(false);
  const [newTopic, setNewTopic] = useState<string | null>(null);
  const [selectedTimeForQuickPost, setSelectedTimeForQuickPost] = useState<
    number | null
  >(item.postTime);
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);

  const hourlyTimes = Array.from({ length: 24 * 4 }, (_, i) => {
    const hour24 = Math.floor(i / 4); // 0–23
    const minutes = (i % 4) * 15; // 0, 15, 30, 45
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
    const period = hour24 < 12 ? "AM" : "PM";
    return {
      value: hour24 * 60 + minutes,
      text: `${hour12}:${minutes.toString().padStart(2, "0")} ${period}`,
    };
  });

  const [selectedDayAndDate, setSelectedDayAndDate] = useState<number>(
    item.postDate
  );

  function addingNewTopic() {
    if (newTopic && newTopic.trim() !== "") {
      setDrafts((prev) =>
        prev.map((p, idx) => {
          if (idx != index) {
            return p;
          } else {
            return { ...p, menu_items: [...p.menu_items, newTopic] };
          }
        })
      );
      setSelectedItem(newTopic);
      setNewTopic(null);
      setIsAddingNewTopic(false);
    }
  }

  const doCreateGBP_Post = async () => {
    setLoading(true);
    try {
      const { data } = await axios.post(
        `https://aiagent.fuvii.com/gbp/post/create`,
        {
          post_type:
            postType == "update"
              ? "update"
              : postType == "events"
              ? "event"
              : "offer",
          json_data: placesJson,
          highlight_dish: selectedItem,
        }
      );

      if (data?.summary || data?.text) {
        setDrafts((prev) =>
          prev.map((p, idx) => {
            if (idx != index) {
              return p;
            } else {
              return {
                ...p,
                summary: data.summary,
                highlight_dish: data.highlight_dish,
              };
            }
          })
        );
        setSelectedItem(data.highlight_dish);
      }
    } catch (error) {
      console.error("Error fetching autocomplete results:", error);
    }

    setLoading(false);
  };

  return (
    <>
      <div className="w-full bg-white p-5 rounded-md border-solid border-black/20 border-[1px] flex flex-row gap-10">
        <div className="flex-1">
          <div className="bg-white border-solid border-[1px] border-fuviiblue/50 flex flex-col items-start w-full max-w-[315px] rounded-xl p-5 gap-3">
            <div className="flex items-center justify-center gap-3">
              <img src="/images/google.png" alt="Google Icon" className="w-7" />
              <p className="text-[#3D3D3D] text-sm">
                Today, {format(new Date(), "hh:mm a")}
              </p>
            </div>
            <p className="text-sm">{item?.summary}</p>
            {/* <p className="text-sm text-[#1E73E8]">#SebsCafe #LotusStemManchurian #LotusStemManji #CrispyDelights #FoodieLove #SpicyAndCrispy #Foodinspire</p>
                          <img src="/images/postfood.png" alt="" /> */}
          </div>
          <div className="px-5 bg-white rounded-xl w-full max-w-[315px] flex items-center justify-center gap-5 mt-5">
            <p className="font-bold text-lg">
              Post is about{" "}
              <a href="#" className="underline">
                {item?.highlight_dish}
              </a>
            </p>
            <div
              className="flex items-center justify-center text-[#1E73E8] gap-1 text-xl cursor-pointer"
              onClick={() => setIsChoosingItem(true)}
            >
              <SquarePen size={20} />
              <p>Edit</p>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex flex-col items-start gap-8 sm:gap-10 w-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-[350px] mx-auto">
            <div className="space-y-4 sm:space-y-5 w-full">
              <p className="text-[#4A4D50] font-semibold text-base sm:text-lg md:text-xl">
                Post on Date
              </p>
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 w-full max-h-[400px] overflow-auto">
                {item.availDates.map((day, idx) => (
                  <div key={idx}>
                    <button
                      className={`${
                        selectedDayAndDate === day
                          ? "bg-[#1E73E8] text-white"
                          : "bg-[#F4F6F9] text-[#3D3D3D]"
                      } px-4 sm:px-5 py-2.5 sm:py-3 font-semibold rounded-xl w-full text-sm sm:text-base`}
                      onClick={() => {
                        setDrafts((prev) =>
                          prev.map((p, idx) => {
                            if (idx != index) {
                              return p;
                            } else {
                              return {
                                ...p,
                                postDate: day,
                              };
                            }
                          })
                        );
                        setSelectedDayAndDate(day);
                      }}
                    >
                      {format(new Date(day), "MMM dd, EEE")}
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4 sm:space-y-5 w-full">
              <p className="text-[#4A4D50] font-semibold text-base sm:text-lg md:text-xl">
                Post on Time
              </p>
              <div className="space-y-2 sm:space-y-3">
                {/* Top button showing selected time */}
                <button className="bg-[#1E73E8] text-white px-4 sm:px-5 py-2.5 sm:py-3 font-semibold rounded-xl w-full text-sm sm:text-base">
                  {
                    hourlyTimes.find((h) => h.value == selectedTimeForQuickPost)
                      ?.text
                  }
                </button>

                {/* Button to open custom time picker */}
                <div className="relative w-full">
                  <button
                    className="bg-[#F4F6F9] text-[#3D3D3D] px-4 sm:px-5 py-2.5 sm:py-3 font-medium rounded-xl w-full text-sm sm:text-base"
                    onClick={() => setIsTimePickerOpen((prev) => !prev)}
                  >
                    Select custom time
                  </button>

                  {/* Dropdown */}
                  {isTimePickerOpen && (
                    <div className="absolute z-10 mt-2 max-h-60 overflow-y-auto bg-white border border-gray-300 rounded-xl shadow-lg w-full max-w-[200px]">
                      {hourlyTimes.map((time) => (
                        <button
                          key={time.value}
                          className={`w-full text-left px-4 py-2 rounded-lg ${
                            selectedTimeForQuickPost === time.value
                              ? "bg-[#1E73E8] text-white"
                              : "bg-white text-gray-700 hover:bg-[#1E73E8] hover:text-white"
                          }`}
                          onClick={() => {
                            setDrafts((prev) =>
                              prev.map((p, idx) => {
                                if (idx != index) {
                                  return p;
                                } else {
                                  return {
                                    ...p,
                                    postTime: time.value,
                                  };
                                }
                              })
                            );
                            setSelectedTimeForQuickPost(time.value); // update top button
                            setIsTimePickerOpen(false); // close dropdown
                          }}
                        >
                          {time.text}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isChoosingItem && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
          <div className="bg-[#F4F6F9] rounded-xl shadow-lg p-6 w-[90%] max-w-md space-y-5">
            <p className="text-[#3D3D3D] text-xl font-semibold">
              Choose an item to re-generate
            </p>
            <div className="flex items-center justify-between w-full border-[#979797] border-b">
              <input
                type="text"
                className="w-full py-2 outline-0 font-semibold"
                placeholder={selectedItem}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button
                className="cursor-pointer"
                onClick={() => setInputValue("")}
              >
                <X />
              </button>
            </div>
            <div className="flex flex-wrap items-start gap-2">
              {item.menu_items
                .filter(
                  (item) =>
                    !inputValue ||
                    item.toLowerCase().includes(inputValue.toLowerCase())
                )
                .map((item, idx) => (
                  <button
                    className={`${
                      item === selectedItem
                        ? "bg-[#1E73E8] text-white"
                        : "border-[#979797] border text-[#979797]"
                    } px-6 py-2 rounded-full`}
                    onClick={() => setSelectedItem(item)}
                    key={idx}
                  >
                    {item}
                  </button>
                ))}
            </div>
            <div className="flex items-start w-full">
              {isAddingNewTopic ? (
                <div className="flex items-center justify-between w-full border-[#979797] border">
                  <input
                    type="text"
                    className="w-full p-2 outline-0"
                    placeholder="Add a fantastic item"
                    value={newTopic ?? ""}
                    onChange={(e) => setNewTopic(e.target.value)}
                  />
                  <button
                    className="px-4 py-2 bg-[#1E73E8] text-white cursor-pointer"
                    onClick={() => addingNewTopic()}
                  >
                    Add
                  </button>
                </div>
              ) : (
                <div
                  className="flex items-center justify-center text-[#1E73E8] font-bold gap-1 cursor-pointer"
                  onClick={() => setIsAddingNewTopic(true)}
                >
                  <Plus size={15} className="font-bold" />
                  <p>Add New Dish</p>
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-3">
              <button
                onClick={() => setIsChoosingItem(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 w-full sm:w-auto"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setIsChoosingItem(false);
                  doCreateGBP_Post();
                }}
                className="px-4 py-2 rounded-lg bg-[#7061F0] text-white w-full sm:w-auto"
              >
                Re-generate Post
              </button>
            </div>
          </div>
        </div>
      )}
      <Loading loading={loading} />
    </>
  );
};

export default GBP_PostItem;
