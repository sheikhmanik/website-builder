export async function sendGalleryHeroData(updateSection: any) {
  const data = {
    layout: 1,
    header: "culinary delights",
    subHeader: "Explore Exquisite Cuisine",
    image:
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c403455083d1429e8e3203cb7382dba9.jpg",
  };

  updateSection("gallery", "hero", data);
}

export async function sendGalleryData(updateSection: any) {
  const data = {
    layout: 1,
    header: "Delicious Highlights",
    subHeader:
      "Behold our mouth-watering collection of culinary masterpieces. Each image captures the essence of our outstanding cuisine.",
    photos: [
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f306d3f08124bb3b04174253c9f1051.avif", // gallery-2.avif
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cb255eceb6ec44a6a1bbc536d9a0b2c9.webp", // gallery-3.webp
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/8c69267f05324821974185c64bf920c2.jpg", // gallery-4.jpg
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/39c39e3273fb4d278664aa6fe351678e.webp", // gallery-5.webp
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/acc1d8c2f2184df4ba787fbfdc6a93c5.jpg", // gallery-6.jpg
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f306d3f08124bb3b04174253c9f1051.avif", // gallery-2.avif (again)
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cc175d0f92ff4315affd9018c70ca904.webp", // gallery-8.webp
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/e79baf8747cb42a3b43c0828e08d5b65.jpg", // gallery-9.jpg
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6cd45e20265b43f7aca473fdaf655ff1.jpg", // gallery-10.jpg
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/39c39e3273fb4d278664aa6fe351678e.webp", // gallery-5.webp (again)
    ],
  };
  updateSection("gallery", "gallerySection", data);
}
