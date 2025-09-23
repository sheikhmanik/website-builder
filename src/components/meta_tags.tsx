import { FC } from "react";

type Props = {
  title?: string;
  descrition?: string;
  keywords?: string;
};

const MetaTags: FC<Props> = ({ title, descrition, keywords }) => {
  return (
    <>
      <title>{title ?? "Fuvii"}</title>
      <meta
        name="description"
        content={
          descrition ??
          "Fuvii helps restaurants grow with AI agents for SEO, online orders, reservations & reviews. Build your restaurant website, Boost Google rankings & attract more customers."
        }
      />
      {keywords && <meta name="keywords" content={keywords} />}
    </>
  );
};

export default MetaTags;
