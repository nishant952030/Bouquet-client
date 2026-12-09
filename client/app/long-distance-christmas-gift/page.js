import Link from "next/link";

const BASE_URL = "https://www.petalsandwords.com";

export const metadata = {
  title: "Long Distance Christmas Gift Ideas Online | Tree & Flower Bundle",
  description:
    "Send a thoughtful long-distance Christmas gift online in 60 seconds: decorate a snowy virtual Christmas tree, bundle it with digital flowers, and share anywhere.",
  keywords:
    "long distance christmas gift ideas online, virtual christmas gift for boyfriend, virtual christmas gift for girlfriend, send flowers and christmas card online, cute virtual christmas card philippines, online christmas tree gift for ldr, maligayang pasko digital card with music",
  alternates: {
    canonical: `${BASE_URL}/long-distance-christmas-gift`,
  },
  openGraph: {
    title: "Long Distance Christmas Gift Ideas Online | Petals & Words",
    description:
      "Celebrate across miles or time zones: send an animated Christmas tree paired with a custom digital flower bouquet in one link.",
    url: `${BASE_URL}/long-distance-christmas-gift`,
    siteName: "Petals & Words",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/christmas-tree-preview.png`,
        width: 1024,
        height: 1024,
        alt: "Long Distance Christmas Gift - Petals & Words",
      },
    ],
  },
};

export default function LongDistanceChristmasGiftPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(170deg, #fff8f6 0%, #f9edf1 55%, #eef5fb 100%)",
        padding: "48px 16px 72px",
        color: "#3E2723",
        fontFamily: "'Manrope', sans-serif",
      }}
    >
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        <div style={{ marginBottom: 24 }}>
          <Link href="/" style={{ fontSize: 13, fontWeight: 700, color: "#7c3f4f", textDecoration: "none" }}>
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
              background: "#fff0f2",
              color: "#904856",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            💕 Made for Long-Distance &amp; LDR Couples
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
            Long-Distance Christmas Gifts That Feel Like You’re Right There
          </h1>

          <p style={{ fontSize: 15.5, lineHeight: 1.75, color: "#524343", maxWidth: 640, margin: "0 auto 28px" }}>
            Whether your partner, mom, or best friend is across the country or working abroad,
            send a snowy virtual Christmas tree paired with a custom flower bouquet and holiday
            piano music—delivered instantly on WhatsApp, Messenger, or Viber.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            <Link
              href="/create-tree"
              style={{
                padding: "14px 30px",
                borderRadius: 9999,
                background: "linear-gradient(135deg, #b64656 0%, #7c3f4f 100%)",
                color: "#fff",
                fontWeight: 700,
                fontSize: 14.5,
                textDecoration: "none",
              }}
            >
              🎄 Create Tree + Bouquet Bundle →
            </Link>
            <Link
              href="/create-hug-card"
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
              🤗 Send a Virtual Hug
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
