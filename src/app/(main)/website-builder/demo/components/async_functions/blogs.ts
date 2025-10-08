// src/async_functions/blogs.ts

interface Blog {
  title: string;
  excerpt: string;
  image: string;
}

export async function sendBlogsData(updateSection: any) {
  const layout = 1;
  const header = "Latest Blogs";
  const subHeader = "Stay updated with our latest news and articles";

  const blogs: Blog[] = [
    {
      title: "How to Enjoy Fine Dining",
      excerpt:
        "Discover the art of fine dining and elevate your culinary experiences with our expert tips and insights.",
      image:
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cb255eceb6ec44a6a1bbc536d9a0b2c9.webp",
    },
    {
      title: "Catering Trends 2025",
      excerpt:
        "Explore the latest catering trends and how they’re reshaping events and celebrations worldwide.",
      image:
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cc175d0f92ff4315affd9018c70ca904.webp",
    },
    {
      title: "The Future of Customer Care",
      excerpt:
        "A look at how businesses are evolving customer care for a more personalized and human touch.",
      image:
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/acc1d8c2f2184df4ba787fbfdc6a93c5.jpg",
    },
  ];

  updateSection("blogs", "blogData", {
    layout,
    header,
    subHeader,
    blogs,
  });
}
