import HomeClient from "./home-client";
import { getHomepageSchema } from "../src/lib/seoSchemas";

const BASE_URL = "https://www.petalsandwords.com";

export const metadata = {
  title: {
    absolute: "Cute Christmas Gift & Virtual Christmas Tree | Petals & Words",
  },
  description:
    "Send a thoughtful Christmas gift online in 60 seconds: decorate a snowy virtual Christmas tree with fairy lights & a 3D snowman, or send a custom flower bouquet.",
  keywords:
    "christmas gift, christmas gifts, christmas gift ideas, christmas gifts online, cute christmas gift, unique christmas gift, last minute christmas gift, christmas gift for girlfriend, christmas gift for boyfriend, christmas gift for mom, virtual christmas tree maker, decorate christmas tree online, petals and words",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Cute Christmas Gift & Virtual Christmas Tree | Petals & Words",
    description:
      "Looking for a cute Christmas gift? Decorate a snowy virtual Christmas tree with fairy lights, a 3D snowman & music—or pair it with a digital flower bouquet.",
    url: BASE_URL,
    siteName: "Petals & Words",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/christmas-tree-preview.png`,
        width: 1024,
        height: 1024,
        alt: "Cute Christmas Gift & Virtual Christmas Tree - Petals & Words",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cute Christmas Gift & Virtual Christmas Tree | Petals & Words",
    description:
      "Send a unique Christmas gift online: decorate a snowy Christmas tree with fairy lights & a 3D snowman, or send digital flowers with a note.",
    images: [`${BASE_URL}/christmas-tree-preview.png`],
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
