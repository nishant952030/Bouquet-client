import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import ClientProviders from "./client-providers";
import { getOrganizationAndWebsiteSchema } from "../src/lib/seoSchemas";

export const metadata = {
  metadataBase: new URL("https://www.petalsandwords.com"),
  title: {
    default: "Christmas Gift & Virtual Christmas Tree Maker | Petals & Words",
    template: "%s | Petals & Words",
  },
  description:
    "Send a unique Christmas gift online: decorate a cute virtual Christmas tree with snow, fairy lights, a 3D snowman & music—or send a digital flower bouquet.",
  keywords:
    "christmas gift, christmas gifts, christmas gift ideas, cute christmas gift, unique christmas gift, christmas gifts online, virtual christmas tree maker, decorate christmas tree online, christmas gift for girlfriend, christmas gift for mom, petals and words",
  authors: [{ name: "Petals & Words", url: "https://www.petalsandwords.com" }],
  creator: "Petals & Words",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Petals & Words",
    images: [
      {
        url: "/logo-transparent.png",
        width: 512,
        height: 512,
        alt: "Petals & Words",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/logo-transparent.png"],
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
};

export default function RootLayout({ children }) {
  const orgSchema = getOrganizationAndWebsiteSchema();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var clean = function() {
                    var el = document.querySelectorAll('[bis_skin_checked]');
                    for (var i = 0; i < el.length; i++) el[i].removeAttribute('bis_skin_checked');
                  };
                  if (typeof MutationObserver !== 'undefined') {
                    new MutationObserver(function(mutations) {
                      for (var i = 0; i < mutations.length; i++) {
                        var m = mutations[i];
                        if (m.type === 'attributes' && m.attributeName === 'bis_skin_checked') {
                          m.target.removeAttribute('bis_skin_checked');
                        }
                      }
                    }).observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['bis_skin_checked'] });
                  }
                  clean();
                  window.addEventListener('DOMContentLoaded', clean);
                } catch(e) {}
              })();
            `,
          }}
        />
        {/* Preconnect to Font domains for zero-render blocking on 3G/4G */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400&family=Manrope:wght@400;500;600;700;800&family=Noto+Serif:ital,wght@0,400;0,600;1,400&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
        {/* Preload critical visual logo asset with fetchpriority="high" */}
        <link rel="preload" href="/logo-transparent.png" as="image" fetchPriority="high" />

        {/* Global Organization & WebSite JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(orgSchema),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <ClientProviders>
          {children}
        </ClientProviders>
        <Analytics />
      </body>
    </html>
  );
}
