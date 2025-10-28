"use client";

import Image from "next/image";
import { useWebsiteData } from "../store/WebsiteDataContext";
import { useFont } from "../store/FontContext";

interface Menu {
  id: number;
  title: string;
  description: string;
  price: string;
}

export default function Menus() {

  const { secondaryFont } = useFont();

  const fallbackMenuData = {
    layout: 1,
    header: "Menu",
    subHeader: "Tantalizing Menu",
    menuImg: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6cd45e20265b43f7aca473fdaf655ff1.jpg",
    menusData: [
      {
        "id": 1,
        "title": "Margherita Pizza",
        "description": "Classic Italian pizza with fresh mozzarella, basil, and tomato sauce.",
        "price": "$9.99"
      },
      {
        "id": 2,
        "title": "Grilled Chicken Salad",
        "description": "Grilled chicken breast served over mixed greens with cherry tomatoes, cucumbers, and vinaigrette.",
        "price": "$11.50"
      },
      {
        "id": 3,
        "title": "Spaghetti Carbonara",
        "description": "Pasta tossed in creamy sauce with pancetta, parmesan cheese, and black pepper.",
        "price": "$13.75"
      },
      {
        "id": 4,
        "title": "Cheeseburger",
        "description": "Juicy beef patty with cheddar cheese, lettuce, tomato, and pickles on a brioche bun.",
        "price": "$10.25"
      },
      {
        "id": 5,
        "title": "Vegetable Stir-Fry",
        "description": "Assorted fresh vegetables stir-fried with garlic soy sauce and served with steamed rice.",
        "price": "$9.50"
      },
      {
        "id": 6,
        "title": "Tandoori Chicken",
        "description": "Chicken marinated in yogurt and spices, roasted in a traditional clay oven.",
        "price": "$12.99"
      },
      {
        "id": 7,
        "title": "Chocolate Lava Cake",
        "description": "Warm chocolate cake with a gooey molten center, served with vanilla ice cream.",
        "price": "$6.75"
      },
      {
        "id": 8,
        "title": "Mango Lassi",
        "description": "Refreshing yogurt-based drink blended with ripe mango pulp.",
        "price": "$3.99"
      }
    ]
  };

  const { data, loading } = useWebsiteData();

  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const menuSection = data.find((s: any) => s.sectionName === "menu");
  const menuData = menuSection?.data?.menuData;

  const {
    layout,
    header,
    subHeader,
    menuImg: image,
    menusData = [],
  } = { ...fallbackMenuData, ...menuData };

  return (
    <div className="bg-[var(--background)] text-[var(--text)] pt-15">
      <div className="container mx-auto px-4 pb-8 max-w-[1280px]">
        <div className="flex items-center justify-center ">
          <div className="text-center mb-8 pt-15 max-w-2xl">
            <div className="relative group">
              <h1
                className="text-2xl sm:text-4xl font-semibold"
                dangerouslySetInnerHTML={{ __html: header }}
              />
            </div>
            <div className={`${secondaryFont.className} relative group`}>
              <h2
                className="text-lg sm:text-xl mt-2"
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
            </div>
          </div>
        </div>

        {layout === 1 && (
          <div className={`${secondaryFont.className} container mx-auto px-4 py-8`}>
            <div className="relative mb-8">
              {image && (
                <Image
                  alt="Menu Banner"
                  width={1200}
                  height={300}
                  src={image}
                  className="w-full h-[300px] object-cover object-center"
                />
              )}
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
                        className="text-lg font-semibold"
                        dangerouslySetInnerHTML={{ __html: menu.title }}
                      />
                    </div>
                    <div className="relative group">
                      <p
                        className="text-sm mt-1"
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
                        className="text-lg font-semibold "
                        dangerouslySetInnerHTML={{ __html: menu.title }}
                      />
                    </div>
                    <div className="relative group">
                      <p
                        className="text-sm mt-1 "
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
                {image && (
                  <Image
                    fill
                    alt="Menu Banner"
                    src={image}
                    className="object-cover object-center"
                  />
                )}
              </div>
            </div>
          </div>
        )}

        {layout === 3 && (
          <div className={`${secondaryFont.className} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-10`}>
            {menusData.map((item: Menu, idx: number) => (
              <div
                key={idx}
                className="rounded-2xl shadow-md hover:shadow-xl transition p-6 flex flex-col justify-between bg-[var(--card)] text-[--card-text]"
              >
                <div>
                  <div className="relative group">
                    <h3
                      className="text-xl font-semibold "
                      dangerouslySetInnerHTML={{ __html: item.title }}
                    />
                  </div>
                  <div className="relative group">
                    <h3
                      className="mt-3 text-sm "
                      dangerouslySetInnerHTML={{ __html: item.description }}
                    />
                  </div>
                  <div className="relative group">
                    <h3
                      className="mt-4 text-lg font-bold "
                      dangerouslySetInnerHTML={{ __html: item.price }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
