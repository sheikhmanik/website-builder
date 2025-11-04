"use client";

import Image from "next/image";
import { useWebsiteData } from "../../store/WebsiteDataContext";
import { useFont } from "../../store/FontContext";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
  buttonStyle: "filled" | "bordered";
};

type Menu = {
  id: number;
  title: string;
  description: string;
  price: string;
};

export default function Homemenu() {

  const { secondaryFont } = useFont();

  const fallbackHomemenuData = {
    layout: 5,
    header: "Menu",
    subHeader: "Our Delicious Menu",
    menuImg:
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/8099a33e9e504ab99b29e47bc07ea556.jpg",
    menusData: [
      {
        id: 1,
        title: "Margherita Pizza",
        description:
          "Classic Italian pizza with fresh mozzarella, basil, and tomato sauce.",
        price: "$9.99",
      },
      {
        id: 2,
        title: "Grilled Chicken Salad",
        description:
          "Grilled chicken breast served over mixed greens with cherry tomatoes, cucumbers, and vinaigrette.",
        price: "$11.50",
      },
      {
        id: 3,
        title: "Spaghetti Carbonara",
        description:
          "Pasta tossed in creamy sauce with pancetta, parmesan cheese, and black pepper.",
        price: "$13.75",
      },
      {
        id: 4,
        title: "Cheeseburger",
        description:
          "Juicy beef patty with cheddar cheese, lettuce, tomato, and pickles on a brioche bun.",
        price: "$10.25",
      },
    ],
    completeMenu: [
      {
        id: 1,
        category: "Starter Menu Items",
        image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/977c7a774c354f99af49a1930ff76491.jpg",
        items: [
          {
            id: 1,
            title: "Garlic Bread",
            description: "Toasted bread topped with garlic butter and herbs.",
            price: "$4.50",
          },
          {
            id: 2,
            title: "Bruschetta",
            description: "Grilled bread with diced tomatoes, basil, and olive oil.",
            price: "$5.75",
          },
          {
            id: 3,
            title: "Caesar Salad",
            description: "Crisp romaine lettuce with Caesar dressing and croutons.",
            price: "$6.25",
          },
        ],
      },
      {
        id: 2,
        category: "Main Menu Items",
        image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/977c7a774c354f99af49a1930ff76491.jpg",
        items: [
          {
            id: 4,
            title: "Margherita Pizza",
            description:
              "Classic Italian pizza with fresh mozzarella, basil, and tomato sauce.",
            price: "$9.99",
          },
          {
            id: 5,
            title: "Grilled Chicken Salad",
            description:
              "Grilled chicken breast served over mixed greens with cherry tomatoes, cucumbers, and vinaigrette.",
            price: "$11.50",
          },
          {
            id: 6,
            title: "Spaghetti Carbonara",
            description:
              "Pasta tossed in creamy sauce with pancetta, parmesan cheese, and black pepper.",
            price: "$13.75",
          },
          {
            id: 7,
            title: "Cheeseburger",
            description:
              "Juicy beef patty with cheddar cheese, lettuce, tomato, and pickles on a brioche bun.",
            price: "$10.25",
          },
        ],
      },
    ],
    buttons: [],
  };

  const { data, loading } = useWebsiteData();

  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const menuData = homepage?.data?.menu;

  const { layout, header, subHeader, menuImg, menusData = [], completeMenu = [], buttons } = { ...fallbackHomemenuData, ...menuData };

  return (
    <div className="bg-[var(--background)] text-[var(--text)] px-5">
      <div className="container mx-auto">
        <div className="flex items-center justify-center ">
          <div className="text-center mb-8 max-w-2xl">
            <div className="relative group">
              <h1
                className="text-md sm:text-lg font-light uppercase"
                dangerouslySetInnerHTML={{ __html: header }}
              />
            </div>
            <div className={`${secondaryFont.className} relative group`}> 
              <h2
                className="text-3xl sm:text-5xl font-bold"
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
            </div>
          </div>
        </div>

        {layout === 1 && (
          <div className={`${secondaryFont.className} container mx-auto px-4 py-8`}>
            <div className="relative mb-8">
              <Image
                alt="Menu Banner"
                width={1200}
                height={300}
                src={menuImg}
                className="w-full h-[300px] object-cover object-center"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {menusData.map((menu: Menu) => (
                <div
                  key={menu.id}
                  className="border-b pb-2 flex items-start justify-between gap-3"
                >
                  <div className="flex flex-col gap-3">
                    <div className="relative group">
                      <p
                        className="text-lg font-semibold "
                        dangerouslySetInnerHTML={{ __html: menu.title }}
                      />
                    </div>
                    <div className="relative group">
                      <p
                        className="text-sm  mt-1"
                        dangerouslySetInnerHTML={{ __html: menu.description }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <div className="relative group">
                      <p
                        className="text-lg font-bold"
                        dangerouslySetInnerHTML={{ __html: menu.price }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {layout === 2 && (
          <div className={`${secondaryFont.className} grid md:grid-cols-5 w-full mt-10 md:gap-10`}>
            <div className="md:col-span-3">
              {menusData.map((menu: Menu) => (
                <div
                  key={menu.id}
                  className="border-b pb-4 flex items-start justify-between mb-5"
                >
                  <div className="flex flex-col gap-3">
                    <div className="relative group">
                      <p
                        className="text-lg font-semibold"
                        dangerouslySetInnerHTML={{ __html: menu.title }}
                      />
                    </div>
                    <div className="relative group">
                      <p
                        className="text-sm  mt-1"
                        dangerouslySetInnerHTML={{ __html: menu.description }}
                      />
                    </div>
                  </div>

                  <div className="relative group">
                    <p
                      className="text-lg font-bold"
                      dangerouslySetInnerHTML={{ __html: menu.price }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="relative mb-8 col-span-2 w-full">
              <div className="w-full aspect-[4/3] md:aspect-auto">
                <Image
                  fill
                  alt="Menu Banner"
                  src={menuImg}
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        )}

        {layout === 3 && (
          <div className={`${secondaryFont.className} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-10`}>
            {menusData.map((item: Menu, idx: number) => (
              <div
                key={idx}
                className="rounded-2xl shadow-md hover:shadow-xl transition p-6 flex flex-col justify-between bg-[var(--card)] text-[var(--card-text)] "
              >
                <div>
                  <div className="relative group">
                    <h3
                      className="text-xl font-semibold text-[var(--card-text)]"
                      dangerouslySetInnerHTML={{ __html: item.title }}
                    />
                  </div>
                  <div className="relative group">
                    <h3
                      className=" mt-3 text-sm"
                      dangerouslySetInnerHTML={{ __html: item.description }}
                    />
                  </div>
                  <div className="relative group">
                    <h3
                      className="mt-4 text-lg font-bold"
                      dangerouslySetInnerHTML={{ __html: item.price }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {layout === 4 && (
          <div className="flex items-center justify-center">
            <div className="relative mb-8 col-span-2 w-full max-w-md h-[550px] group">
              <Image
                fill
                alt="Menu Banner"
                src={menuImg}
                className="object-cover object-center"
              />
            </div>
          </div>
        )}

        {layout === 5 && (
          <div className={`${secondaryFont.className} container mx-auto px-4 pt-5`}>
            {completeMenu.map((menu: any, index: number) => (
              <div
                key={menu.id}
                className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-16`}
              >
                <div className={`${index % 2 === 0 ? "order-1" : "md:order-2 order-1"}`}>
                  <div className="relative group">
                    <h3
                      className="text-2xl font-semibold mb-6"
                      dangerouslySetInnerHTML={{ __html: menu.category }}
                    />
                  </div>
      
                  <div className="flex flex-col gap-6">
                    {menu.items.map((item: any) => (
                      <div
                        key={item.id}
                        className="flex justify-between border-b pb-3"
                      >
                        <div className="max-w-[80%]">
                          <div className="relative group">
                            <p
                              className="font-medium text-lg"
                              dangerouslySetInnerHTML={{ __html: item.title }}
                            />
                          </div>
                          <div className="relative group">
                            <p 
                              className="text-gray-600 text-sm"
                              dangerouslySetInnerHTML={{ __html: item.description }}
                            />
                          </div>
                        </div>
                        <div className="relative group">
                          <p
                            className="font-semibold text-lg whitespace-nowrap"
                            dangerouslySetInnerHTML={{ __html: item.price }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div
                  className={`flex justify-center ${
                    index % 2 === 0 ? "order-2" : "md:order-1 order-2"
                  }`}
                >
                  <div className="relative group">
                    <Image
                      src={menu.image}
                      alt={menu.category}
                      width={400}
                      height={400}
                      className="rounded-xl shadow-lg object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
          {buttons?.map((button: CustomButton) => (
            <div key={button.id} className={`${secondaryFont.className} relative`}>
              <a
                style={{
                  backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                  color: button.textColor,
                  border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
                }}
                className="px-4 py-2 rounded-md font-medium shadow hover:opacity-90 transition cursor-pointer"
                href={
                  button.url.startsWith("http://") ||
                  button.url.startsWith("https://")
                    ? button.url
                    : `https://${button.url}`
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                {button.text}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
