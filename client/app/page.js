import HomeClient from "./home-client";
import { getHomepageSchema } from "../src/lib/seoSchemas";

const BASE_URL = "https://www.petalsandwords.com";

export const metadata = {
  title: "Decorate a Cute Christmas Tree & Send Digital Bouquets | Petals & Words",
  description:
    "Create and share a cute customizable Christmas tree with falling snow, twinkling fairy lights, and ornaments—or send a digital flower bouquet and holiday card. Free, instant, no signup.",
  keywords:
    "virtual christmas tree maker, decorate christmas tree online, cute christmas gift, send digital christmas tree, free online bouquet maker, digital christmas card, petals and words",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Decorate a Cute Christmas Tree & Send Digital Bouquets | Petals & Words",
    description:
      "Customize a cute Christmas tree with snow, fairy lights, and ornaments, or send a digital flower bouquet with music and a heartfelt note. Free & instant.",
    url: BASE_URL,
    siteName: "Petals & Words",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/logo-transparent.png`,
        width: 512,
        height: 512,
        alt: "Petals & Words Christmas Gifts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Decorate a Cute Christmas Tree & Send Digital Bouquets | Petals & Words",
    description:
      "Decorate a cute Christmas tree with snow, fairy lights & ornaments, or send digital flowers with a note. Free, no signup.",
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
