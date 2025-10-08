import MetaTags from "@/components/meta_tags";
import ContactUs from "../../components/contact/ContactUs";
import { fetchMetadata } from "../../components/store/fetchMeta";

export default async function Contact({
  params,
}: {
  params: { brandslug: string };
}) {
  const navbarItems = await fetchMetadata(params.brandslug);
  const itemsArray = navbarItems?.find((s: any) => s.href === "/about") ?? {
    title: "",
    description: "",
    keywords: "",
  };
  const { title, description, keywords } = itemsArray;

  return (
    <>
      <MetaTags title={title} descrition={description} keywords={keywords} />
      <ContactUs />
    </>
  );
}
