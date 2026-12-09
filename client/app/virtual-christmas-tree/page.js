import Link from "next/link";

const BASE_URL = "https://www.petalsandwords.com";

export const metadata = {
  title: "Decorate a Virtual Christmas Tree Online | Animated Musical E-Card",
  description:
    "Decorate a cute virtual Christmas tree online with falling snow, twinkling fairy lights, a 3D snowman, openable gifts & Christmas piano music. Send in 60 seconds.",
  keywords:
    "decorate a virtual christmas tree online, send a virtual christmas tree gift, interactive christmas tree ecard, animated christmas card with music, personalized musical christmas ecard, personalised musical christmas ecard, last minute digital christmas gift",
  alternates: {
    canonical: `${BASE_URL}/virtual-christmas-tree`,
    languages: {
      en: `${BASE_URL}/virtual-christmas-tree`,
      es: `${BASE_URL}/es/arbol-de-navidad-virtual`,
    },
  },
  openGraph: {
    title: "Decorate a Virtual Christmas Tree Online | Animated Musical E-Card",
    description:
      "Customize falling snow, fairy lights, a 3D waving snowman, openable gifts, and Christmas piano music—and send in one shareable link.",
    url: `${BASE_URL}/virtual-christmas-tree`,
    siteName: "Petals & Words",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/christmas-tree-preview.png`,
        width: 1024,
        height: 1024,
        alt: "Virtual Christmas Tree Online - Petals & Words",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Decorate a Virtual Christmas Tree Online | Petals & Words",
    description:
      "Build a cozy animated Christmas tree with snow, lights, music & a personal note.",
    images: [`${BASE_URL}/christmas-tree-preview.png`],
  },
};

export default function VirtualChristmasTreePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(170deg, #fff9f7 0%, #f8eef4 50%, #eef5fb 100%)",
        padding: "48px 16px 72px",
        color: "#3E2723",
        fontFamily: "'Manrope', sans-serif",
      }}
    >
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        <div style={{ marginBottom: 24 }}>
          <Link
            href="/"
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "#7c3f4f",
              textDecoration: "none",
            }}
          >
            ← Back to Petals &amp; Words
          </Link>
        </div>

        <section
          style={{
            background: "rgba(255,255,255,0.88)",
            borderRadius: 32,
            padding: "clamp(26px, 5vw, 48px)",
            border: "1px solid rgba(255,255,255,0.95)",
            boxShadow: "0 18px 48px rgba(124,67,67,0.08)",
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "5px 14px",
              borderRadius: 9999,
              background: "#eaf4ec",
              color: "#2e5a44",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            🎄 Animated Musical Christmas E-Card
          </span>

          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4.5vw, 3rem)",
              lineHeight: 1.15,
              margin: "16px 0 14px",
              color: "#2f1318",
            }}
          >
            Decorate a Virtual Christmas Tree Online &amp; Send With Music
          </h1>

          <p style={{ fontSize: 15.5, lineHeight: 1.75, color: "#524343", maxWidth: 640, margin: "0 auto 28px" }}>
            Looking for a personalized musical Christmas e-card that feels truly handmade? Choose
            from 4 cozy illustrated trees, customize falling snow and twinkling fairy lights, add a
            waving 3D snowman and openable wrapped gifts, and pair it with Christmas piano music.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            <Link
              href="/create-tree"
              style={{
                padding: "14px 30px",
                borderRadius: 9999,
                background: "linear-gradient(135deg, #3b6e52 0%, #264d38 100%)",
                color: "#fff",
                fontWeight: 700,
                fontSize: 14.5,
                textDecoration: "none",
              }}
            >
              🎄 Start Decorating Your Tree →
            </Link>
            <Link
              href="/create"
              style={{
                padding: "14px 26px",
                borderRadius: 9999,
                background: "#fff",
                border: "1.5px solid #d9b8bd",
                color: "#7c3f4f",
                fontWeight: 700,
                fontSize: 14.5,
                textDecoration: "none",
              }}
            >
              💐 Pair With a Flower Bouquet
            </Link>
          </div>
        </section>

        <section
          style={{
            marginTop: 28,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: 16,
          }}
        >
          {[
            {
              title: "One-Click Auto-Decorate",
              body: "Short on time? Click Auto-Decorate to arrange baubles, stars, bells, and candy canes instantly.",
            },
            {
              title: "AI Holiday Message Writer",
              body: "Not sure what to write? Use our built-in AI Message Writer to craft a warm, personal Christmas note.",
            },
            {
              title: "Openable Gifts & 3D Snowman",
              body: "Recipients can unwrap teddy bears, hot cocoa, and snow globes under the tree—and shake for extra snow.",
            },
          ].map((card) => (
            <div
              key={card.title}
              style={{
                background: "rgba(255,255,255,0.82)",
                borderRadius: 22,
                padding: 20,
                border: "1px solid rgba(255,255,255,0.95)",
              }}
            >
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, margin: "0 0 8px", color: "#602d2d" }}>
                {card.title}
              </h2>
              <p style={{ fontSize: 13.5, lineHeight: 1.65, color: "#524343", margin: 0 }}>{card.body}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
