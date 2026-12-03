import LegacyAppShell from "../[...slug]/LegacyAppShell";

const BASE_URL = "https://www.petalsandwords.com";

export const metadata = {
  title: "Decorate a Cute Christmas Tree | Custom Digital Gift | Petals & Words",
  description:
    "Choose a cute Christmas tree, customize falling snow, twinkling fairy lights, ornaments, and a holiday note to share with loved ones.",
  keywords:
    "virtual christmas tree, decorate christmas tree online, cute christmas gift, digital christmas tree, petals and words",
  alternates: { canonical: `${BASE_URL}/create-tree` },
  openGraph: {
    title: "Decorate a Cute Christmas Tree Online | Virtual Christmas Tree Maker",
    description:
      "Customize falling snow, fairy lights, a 3D animated snowman, and ornaments on a cute Christmas tree and share instantly.",
    url: `${BASE_URL}/create-tree`,
    siteName: "Petals & Words",
    type: "website",
    images: [{ url: `${BASE_URL}/christmas-tree-preview.png`, width: 1024, height: 1024, alt: "Cute Christmas Tree Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Decorate a Cute Christmas Tree Online | Virtual Christmas Tree Maker",
    description:
      "Customize snow, fairy lights, a 3D snowman, and ornaments on a cute Christmas tree.",
    images: [`${BASE_URL}/christmas-tree-preview.png`],
  },
};

export default function CreateTreePage() {
  return <LegacyAppShell />;
}
