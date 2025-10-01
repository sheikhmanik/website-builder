import MetaTags from "@/components/meta_tags";
import Menus from "../../components/menu/Menus";
import { fetchMetadata } from "../../components/store/fetchMeta";

export default async function Contact() {

  const navbarItems = await fetchMetadata();
  const itemArray = navbarItems.find((s: any) => s.href === "/menu")
  const { title, description, keywords } = itemArray;

  return (
    <>
      <MetaTags
        title={title}
        descrition={description}
        keywords={keywords}
      />
      <Menus />
    </>
  );
}
