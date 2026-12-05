import HomeClient from "./home-client";
import { getHomepageSchema } from "../src/lib/seoSchemas";

const BASE_URL = "https://www.petalsandwords.com";

export const metadata = {
  title: {
    absolute: "Free Online Bouquet Maker | Digital Flowers & Christmas Gifts",
  },
  description:
    "Send a digital bouquet for birthdays, anniversaries, or just because—or decorate a cute virtual Christmas tree with snow & music. Instant, no signup.",
  keywords:
    "free online bouquet maker, online bouquet maker, digital bouquet, send digital flowers, virtual bouquet maker, digital flowers with a note, christmas gift, virtual christmas tree, petals and words",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Free Online Bouquet Maker | Digital Flowers & Christmas Gifts",
    description:
      "Create and send digital flower bouquets with a personal note—or decorate a snowy virtual Christmas tree with fairy lights & music. No signup needed.",
    url: BASE_URL,
    siteName: "Petals & Words",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/logo-transparent.png`,
        width: 512,
        height: 512,
        alt: "Petals & Words - Digital Bouquets & Christmas Gifts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online Bouquet Maker | Digital Flowers & Christmas Gifts",
    description:
      "Send a digital flower bouquet with a note, or decorate a cute virtual Christmas tree online. No signup needed.",
    images: [`${BASE_URL}/logo-transparent.png`],
  },
};

export default function Page() {
  const homepageSchema = getHomepageSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageSchema),
        }}
      />
      <HomeClient />
    </>
  );
}
