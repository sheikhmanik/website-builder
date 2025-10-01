import MetaTags from "@/components/meta_tags";
import TestimonialComponent from "../../components/testimonial/TestimonialCmp";
import { fetchMetadata } from "../../components/store/fetchMeta";

export default async function Testimonial() {

  const navbarItems = await fetchMetadata();
  const itemArray = navbarItems.find((s: any) => s.href === "/testimonials")
  const { title, description, keywords } = itemArray;

  return (
    <>
      <MetaTags
        title={title}
        descrition={description}
        keywords={keywords}
      />
      <TestimonialComponent />
    </>
  )
}
