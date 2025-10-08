export async function sendContactUsData(updateSection: any) {
  const data = {
    layout: 1,
    header: "Get in Touch With Us",
    subHeader:
      "Contact for a delightful dining experience. We are here to answer your queries.",
    email: "info@restaurant.com",
    address: "123, ABC Street, Surat, India",
    number: "+91 1234567890",
    image:
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f6cfa1232f34ae88eb7b9c84f51faed.jpg",
  };
  updateSection("contact", "contactus", data);
}
