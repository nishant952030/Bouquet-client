import Link from "next/link";

const BASE_URL = "https://www.petalsandwords.com";

export const metadata = {
  title: "Árbol de Navidad Virtual para Decorar y Enviar | Petals & Words",
  description:
    "Decora un tierno árbol de Navidad virtual con nieve, luces, un muñeco de nieve 3D, regalos para abrir y música navideña. Envía tu sorpresa en 60 segundos.",
  keywords:
    "árbol de navidad virtual para decorar y enviar, arbol de navidad virtual, tarjeta de navidad animada con musica, regalo de navidad digital, feliz navidad tarjeta interactiva",
  alternates: {
    canonical: `${BASE_URL}/es/arbol-de-navidad-virtual`,
    languages: {
      es: `${BASE_URL}/es/arbol-de-navidad-virtual`,
      en: `${BASE_URL}/virtual-christmas-tree`,
    },
  },
  openGraph: {
    title: "Árbol de Navidad Virtual para Decorar y Enviar | Petals & Words",
    description:
      "Personaliza un árbol de Navidad con nieve, luces, música de piano y un ramo de flores digitales en un solo enlace.",
    url: `${BASE_URL}/es/arbol-de-navidad-virtual`,
    siteName: "Petals & Words",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/christmas-tree-preview.png`,
        width: 1024,
        height: 1024,
        alt: "Árbol de Navidad Virtual - Petals & Words",
      },
    ],
  },
};

export default function ArbolDeNavidadVirtualPage() {
  return (
    <main
      lang="es"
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
          <Link href="/" style={{ fontSize: 13, fontWeight: 700, color: "#7c3f4f", textDecoration: "none" }}>
            ← Volver a Petals &amp; Words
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
            🎄 Edición Navidad 2026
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
            Decora un Árbol de Navidad Virtual y Envíalo Con Música
          </h1>

          <p style={{ fontSize: 15.5, lineHeight: 1.75, color: "#524343", maxWidth: 640, margin: "0 auto 28px" }}>
            Elige entre 4 tiernos árboles ilustrados, añade nieve, luces navideñas, un muñeco de
            nieve 3D animado, regalos sorpresa bajo el árbol y música de Feliz Navidad en piano.
            Compártelo al instante por WhatsApp.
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
              🎄 Decorar mi Árbol Ahora →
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
              💐 Añadir Ramo de Flores
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
