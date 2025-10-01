import MetaTags from "@/components/meta_tags";
import ContactUs from "../../components/contact/ContactUs";
import { fetchMetadata } from "../../components/store/fetchMeta";

export default async function Contact() {

  const navbarItems = await fetchMetadata();
  const itemsArray = navbarItems.find((s: any) => s.href === "/contact")
  const { title, description, keywords } = itemsArray;

  return (
    <>
      <MetaTags
        title={title}
        descrition={description}
        keywords={keywords}
      />
      <ContactUs />
    </>
  )
}
