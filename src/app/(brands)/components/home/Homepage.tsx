import { useEffect, useState } from "react";
import axios from "axios";
import Highlights from "./mini-comps/Highlights";
import FAQ from "./mini-comps/FAQ";
import Hero from "./mini-comps/Hero";
import HomepageGallery from "./mini-comps/Gallery";
import Homemenu from "./mini-comps/Menu";
import MiniContactDetails from "./mini-comps/Contact";
import AboutUs from "./mini-comps/AboutUs";
import Commitment from "./mini-comps/Commitment";
import Maps from "./mini-comps/Maps";
import Services from "./mini-comps/Services";
import Reviews from "./mini-comps/Reviews";
import Testimonials from "./mini-comps/Testimonials";
import Blogs from "./mini-comps/Blogs";
import TableReservation from "./mini-comps/TableReservation";
import Referral from "./mini-comps/Referral";
import LayoutOne from "./mini-comps/layouts/1";
import LayoutTwo from "./mini-comps/layouts/2";
import LayoutThree from "./mini-comps/layouts/3";
import LayoutFour from "./mini-comps/layouts/4";
import LayoutFive from "./mini-comps/layouts/5";
import LayoutSix from "./mini-comps/layouts/6";
import LayoutSeven from "./mini-comps/layouts/7";
import LayoutEight from "./mini-comps/layouts/8";
import LayoutNine from "./mini-comps/layouts/9";
import CardOne from "./mini-comps/layouts/Card1";
import CardTwo from "./mini-comps/layouts/Card2";
import CardThree from "./mini-comps/layouts/Card3";
import CardFour from "./mini-comps/layouts/Card4";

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
  tableReservation: TableReservation,
  referral: Referral,
  layout1: LayoutOne,
  layout2: LayoutTwo,
  layout3: LayoutThree,
  layout4: LayoutFour,
  layout5: LayoutFive,
  layout6: LayoutSix,
  layout7: LayoutSeven,
  layout8: LayoutEight,
  layout9: LayoutNine,
  card1: CardOne,
  card2: CardTwo,
  card3: CardThree,
  card4: CardFour,
};

export default function Homepage({ slug }: { slug: string }) {
  const [sections, setSections] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchHomepage() {
    try {
      const brandSlug = slug.replace("demo-", "");
      const res = await axios.post(
        slug.includes("demo-")
          ? "https://api.fuvii.com/website/draft/get"
          : "https://api.fuvii.com/website/content/get",
        {
          slug: brandSlug,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      const homepageSectionsOrder = res.data.find(
        (section: any) => section.sectionName === "homepageSectionsOrder"
      );
      
      const sectionData = homepageSectionsOrder.data.sections.sections;
      const orderedSections = sectionData.map((s: any) => s.type);
      console.log(orderedSections);

      if (orderedSections) {
        setSections(orderedSections);
      } else {
        setSections([
          "aboutus",
          "commitment",
          "homemenu",
          "tableReservation",
          "homegallery",
          "reviews",
          "faq",
          // "highlights",
          // "miniContact",
          // "homepagemap",
          // "services",
          // "testimonials",
          // "blogs",
          // "layout1",
          // "layout2",
          // "layout3",
          // "layout4",
          // "layout5",
          // "layout6",
          // "layout7",
          // "layout8",
          // "layout9",
          // "card1",
          // "card2",
          // "card3",
          // "card4",
        ]);
      }
    } catch (error) {
      console.error("Error fetching homepage data:", error);
      setSections([
        "aboutus",
        "commitment",
        "homemenu",
        "tableReservation",
        "homegallery",
        "reviews",
        "faq",
        // "highlights",
        // "miniContact",
        // "homepagemap",
        // "services",
        // "testimonials",
        // "blogs",
        // "layout1",
        // "layout2",
        // "layout3",
        // "layout4",
        // "layout5",
        // "layout6",
        // "layout7",
        // "layout8",
        // "layout9",
        // "card1",
        // "card2",
        // "card3",
        // "card4",
      ]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchHomepage();
  }, []);

  if (loading) {
    return (
      <div className="bg-[var(--background)] text-[var(--text)] py-10 flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-[var(--background)] text-[var(--text)]">
      <Hero />
      <div className="flex flex-col items-center justify-center">
        <div className="flex flex-col gap-20 py-15 w-full xl:w-[75%]">
          {sections.map((key, index) => {
            const Component = componentMap[key];
            if (!Component) return null;
            return <Component key={`${key}-${index}`} slug={slug} />;
          })}
        </div>
      </div>
    </div>
  );
}
