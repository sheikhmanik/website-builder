import Image from "next/image";
import { useWebsiteData } from "../../store/WebsiteDataContext";
import { useFont } from "../../store/FontContext";

interface Blog {
  title: string;
  excerpt: string;
  image: string;
}

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
  buttonStyle: "filled" | "bordered";
};

export default function Blogs({ slug }: { slug : string }) {

  const { secondaryFont } = useFont();

  const fallbackBlogsData = {
    layout: 1,
    header: "Latest Blogs",
    blogs: [
      {
        title: "How to Enjoy Fine Dining",
        excerpt:
          "Discover the art of fine dining and elevate your culinary experiences with our expert tips and insights.",
        image:
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/effe68a16a1b4daf85c39b5f592e9ab4.jpg",
      },
      {
        title: "Catering Trends 2025",
        excerpt:
          "Explore the latest catering trends and how they’re reshaping events and celebrations worldwide.",
        image:
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/9153542ab3684476a4ce0899eb9a6b45.jpg",
      },
      {
        title: "The Future of Customer Care",
        excerpt:
          "A look at how businesses are evolving customer care for a more personalized and human touch.",
        image:
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/269cbaae5b71447087294d6f3df9d600.jpg",
      },
    ],
    buttons: [] as CustomButton[],
  };

  const { data, loading } = useWebsiteData();

  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const blogsData = homepage?.data?.blogs;

  const { layout, header, blogs, buttons } = { ...fallbackBlogsData, ...blogsData };

  return (
    <div className="relative container mx-auto px-5">
      
      {/* Header */}

      <div className="flex items-center justify-center">
        <div className="relative group">
          <p
            className="text-3xl sm:text-4xl mb-2 md:mb-4 text-center lg:text-start"
            dangerouslySetInnerHTML={{ __html: header }}
          />
        </div>
      </div>


      {/* Blogs Layout */}

      {layout === 1 && (
        <div className={`${secondaryFont.className} space-y-8 mt-10`}>
          {blogs.map((blog: Blog, idx: number) => (
            <div
              key={idx}
              className="flex flex-col md:flex-row bg-[var(--card)] text-[var(--card-text)] rounded-2xl shadow-lg overflow-hidden transition hover:scale-[1.02]"
            >
              {/* Blog Image */}
              <div className="relative w-full md:w-1/3 h-56 group">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover md:rounded-l-xl"
                />
              </div>

              {/* Blog Content */}
              <div className="p-6 flex-1 flex flex-col justify-center">
                <div className="relative group inline-block">
                  <h3
                    className="text-xl font-semibold mb-3"
                    dangerouslySetInnerHTML={{ __html: blog.title }}
                  />
                </div>

                <div className="relative group inline-block mt-2">
                  <p
                    className="text-sm text-[var(--text-muted)] leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]"
                    dangerouslySetInnerHTML={{ __html: blog.excerpt }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {layout === 2 && (
        <div className={`${secondaryFont.className} grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10`}>
          {blogs.map((blog: Blog, idx: number) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center bg-[var(--card)] rounded-xl shadow-lg overflow-hidden transition hover:shadow-xl hover:-translate-y-1"
            >
              {/* Blog Image */}
              <div className="relative w-full h-48 group">
                <Image src={blog.image} alt={blog.title} fill className="object-cover" />
              </div>

              {/* Blog Content */}
              <div className="p-5 flex flex-col items-center">
                <div className="relative group inline-block">
                  <h3
                    className="text-lg font-bold mb-2"
                    dangerouslySetInnerHTML={{ __html: blog.title }}
                  />
                </div>

                <div className="relative group inline-block">
                  <p
                    className="text-sm text-[var(--text-muted)]"
                    dangerouslySetInnerHTML={{ __html: blog.excerpt }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className={`${secondaryFont.className} flex flex-wrap items-center justify-center gap-4 mt-5`}>
          {buttons?.map((button: CustomButton) => (
              <div key={button.id} className="relative">
                  <a
                      style={{
                        backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                        color: button.textColor,
                        border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
                      }}
                      className="px-4 py-2 rounded-md font-medium shadow hover:opacity-90 transition cursor-pointer"
                      href={button.url.startsWith("http://") || button.url.startsWith("https://") ? button.url : `https://${button.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                  >
                      {button.text}
                  </a>
              </div>
          ))}
      </div>

    </div>
  );
}
