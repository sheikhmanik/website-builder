// src/async_functions/about.ts

export async function sendAboutUsData(updateSection: any) {
  const layout = 1;
  const header = "What we stand for?";
  const subHeader =
    "Indulge in a culinary journey, where flavors and traditions blend seamlessly to create memorable dining experiences. Our passion for authentic cuisine and warm hospitality sets us apart.";
  const foundingHeader = "📜 The Beginning";
  const foundingStory1 =
    "Founded in 1995 by Chef Antonio Rossi, our restaurant started as a humble family-owned eatery in the heart of the city. Driven by a deep passion for authentic culinary traditions, Chef Antonio dedicated himself to crafting dishes that celebrated time-honored recipes handed down through generations. The first years were a challenge, but through unwavering commitment to quality ingredients and heartfelt service, the restaurant began to gain recognition among local food enthusiasts.";
  const foundingStory2 =
    "As our reputation grew, so did our vision. By 2005, we expanded our menu to blend classic dishes with modern culinary techniques, offering a unique fusion that attracted food lovers from around the region. Today, we continue to honor our roots while innovating for the future, aiming to be a global destination for those seeking an unforgettable dining experience. Our story is not just about food, but about creating moments of joy, community, and cultural connection.";
  const image =
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/450466fbbc4247bab020f44c4d8570b8.jpg";

  updateSection("about", "aboutus", {
    layout,
    header,
    subHeader,
    image,
    foundingHeader,
    foundingStory1,
    foundingStory2,
  });
}
