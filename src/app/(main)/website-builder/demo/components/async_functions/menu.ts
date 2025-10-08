import menu from "../menu/menu.json";

export async function sendMenuData(updateSection: any) {
  const data = {
    layout: 1,
    header: "Menu",
    subHeader: "Tantalizing Menu",
    menuImg:
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6cd45e20265b43f7aca473fdaf655ff1.jpg",
    menusData: menu,
  };

  updateSection("menu", "menuData", data);
}
