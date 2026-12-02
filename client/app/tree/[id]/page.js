import LegacyAppShell from "../../[...slug]/LegacyAppShell";

export const metadata = {
  title: "A Cute Christmas Tree For You 🎄 | Petals & Words",
  description: "Someone decorated a custom Christmas tree just for you!",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ViewTreePage() {
  return <LegacyAppShell />;
}
