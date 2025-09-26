import { useEffect, useState } from "react";
import axios from "axios";
import Highlights from "./mini-comps/Highlights";
import FAQ from "./mini-comps/FAQ";
import Hero from "./mini-comps/Hero";
import HomepageGallery from "./mini-comps/HomeGallery";
import Homemenu from "./mini-comps/Homemenu";
import MiniContactDetails from "./mini-comps/MiniContact";
import AboutUs from "./mini-comps/AboutUs";
import Commitment from "./mini-comps/Commitment";
import Maps from "./mini-comps/Maps";
import Services from "./mini-comps/Services";
import Reviews from "./mini-comps/Reviews";
import Testimonials from "./mini-comps/Testimonials";
import Blogs from "./mini-comps/Blogs";

const componentMap: Record<string, React.ComponentType> = {
  aboutus: AboutUs,
  highlights: Highlights,
  homemenu: Homemenu,
  homegallery: HomepageGallery,
  miniContact: MiniContactDetails,
  faq: FAQ,
  commitment: Commitment,
  homepagemap: Maps,
  services: Services,
  reviews: Reviews,
  testimonials: Testimonials,
  blogs: Blogs,
};

export default function Homepage({ slug }: { slug: string }) {
  const [sections, setSections] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHomepage() {
      try {
        const res = await axios.post(
          "https://api.fuvii.com/website/content/get",
          {},
          { headers: { "Content-Type": "application/json" } }
        );

        const homepage = res.data.find(
          (section: any) => section.sectionName === "homepage"
        );

        const homepageSections = homepage.data.homepageSections.sections;

        if (homepageSections) {
          setSections(homepageSections);
        } else {
          setSections([
            "homeabout",
            "highlights",
            "homemenu",
            "homegallery",
            "miniContact",
            "faq",
            "commitment",
            "homepagemap",
            "services",
            "reviews",
            "testimonials",
            "blogs",
          ]);
        }
      } catch (error) {
        console.error("Error fetching homepage data:", error);
        setSections([
          "homeabout",
          "highlights",
          "homemenu",
          "homegallery",
          "miniContact",
          "faq",
          "commitment",
          "homepagemap",
          "services",
          "reviews",
          "testimonials",
          "blogs",
        ]);
      } finally {
        setLoading(false);
      }
    }

    fetchHomepage();
  }, []);

  if (loading)
    return (
      <div className="bg-[var(--background)] text-[var(--text)] py-10 flex items-center justify-center">
        Loading...
      </div>
    );

  return (
    <div className="bg-[var(--background)] text-[var(--text)]">
      <Hero />
      <div className="flex flex-col gap-15 py-15">
        {sections.map((key, index) => {
          const Component = componentMap[key];
          if (!Component) return null;
          return <Component key={`${key}-${index}`} />;
        })}
      </div>
    </div>
  );
}
