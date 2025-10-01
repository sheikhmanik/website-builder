import MetaTags from "@/components/meta_tags";
import AboutUs from "../../components/about/AboutUs";
import { fetchMetadata } from "../../components/store/fetchMeta";

export default async function About() {

  const navbarItems = await fetchMetadata();
  const itemsArray = navbarItems.find((s: any) => s.href === "/about")
  const { title, description, keywords } = itemsArray;

  return (
    <>
      <MetaTags
        title={title}
        descrition={description}
        keywords={keywords}
      />
      <AboutUs/>
    </>
  )
}
