"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { ShoppingCart } from "lucide-react";
import ChristmasTreeStage from "../src/components/ChristmasTreeStage";
import { blogPosts } from "../src/data/blogPosts";
import { AUTO_DECORATE_PRESETS, TREE_OPTIONS } from "../src/data/christmasTreeCatalog";
import { loadGiftCart } from "../src/lib/giftCart";

const ALL_GIFTS = [
  {
    title: "Cute Christmas Tree",
    desc: "Pick a snowy tree, add fairy lights, a big snowman & custom ornaments.",
    icon: "🎄",
    path: "/create-tree",
    tag: "HOLIDAY",
    indiaOnly: false,
  },
  {
    title: "Digital Bouquet",
    desc: "Arrange real flower stems with a heartfelt note & music.",
    icon: "💐",
    path: "/create",
    tag: "",
    indiaOnly: false,
  },
  {
    title: "Greeting Card",
    desc: "A beautiful letter in a customisable envelope with wax seal.",
    icon: "💌",
    path: "/create-greeting-card",
    tag: "POPULAR",
    indiaOnly: false,
  },
  {
    title: "Shagun Envelope",
    desc: "Digital cash gift via UPI. Perfect for weddings & celebrations.",
    icon: "✉️",
    path: "/shagun",
    tag: "INDIA",
    indiaOnly: true,
  },
  {
    title: "Virtual Hug Card",
    desc: "Pull-to-open interactive warm hug card with ambient sound.",
    icon: "🤗",
    path: "/create-hug-card",
    tag: "",
    indiaOnly: false,
  },
];

const HOME_FAQS = [
  {
    q: "How do I decorate and send a cute Christmas tree online?",
    a: "Open the Christmas Tree Studio (/create-tree), pick from four cute illustrated trees, customize falling snow, twinkling fairy lights, a 3D animated snowman, and drag-and-drop ornaments, add a holiday note with Christmas piano music, and share your link instantly.",
  },
  {
    q: "What is a good virtual gift for Secret Santa, Monito Monita, or Christmas Eve?",
    a: "Petals & Words lets you pair a customizable snowy Christmas tree with a digital flower bouquet or wax-seal greeting card in one shareable link—ideal for remote Secret Santa, Monito Monita, Noche Buena, Advent, and long-distance family.",
  },
  {
    q: "Can I send a Christmas tree and a flower bouquet together in one link?",
    a: "Yes! After decorating your Christmas tree, choose 'Pair with a Bouquet' to add a custom flower bouquet to your Gift Cart. Checkout creates one bundle link where your recipient can unwrap both gifts one by one.",
  },
  {
    q: "How does my recipient open their Christmas gift?",
    a: "They simply tap your link on any phone or computer to see your decorated Christmas tree with falling snow, glowing lights, music, and your personal holiday note—and they can even shake it for extra snow.",
  },
];

const TESTIMONIALS_IN = [
  { quote: "I sent this in 2 minutes and it felt so personal, not generic at all.", author: "Aditi S.", city: "Mumbai" },
  { quote: "Sent this to my dad — he called me right after. First time in years.", author: "Rahul G.", city: "Bengaluru" },
  { quote: "It was raining and I just wanted to say I was thinking of her. This was perfect.", author: "Sneha P.", city: "Pune" },
  { quote: "The animations looked so cute on mobile. She cried happy tears.", author: "Priya M.", city: "Hyderabad" },
];

const TESTIMONIALS_GLOBAL = [
  { quote: "I sent this in 2 minutes and it felt so personal, not generic at all.", author: "Sarah K.", city: "New York" },
  { quote: "Ang cute ng animations! Ginamit ko for Pasko para sa Lola ko sa Davao.", author: "Bea M.", city: "Davao City" },
  { quote: "It was snowing and I just wanted to send a cozy holiday surprise. Perfect!", author: "Emma R.", city: "Toronto" },
  { quote: "The snowy tree and snowman looked so adorable on mobile. She loved it!", author: "Lily T.", city: "Sydney" },
  { quote: "Got the share link in seconds. Sent it on WhatsApp right away.", author: "Sofia M.", city: "Amsterdam" },
];

const GARLAND_BULBS = [
  "#ffd166",
  "#ff758f",
  "#90e0ef",
  "#ffe699",
  "#a8e6cf",
  "#ffadad",
  "#ffd166",
  "#caffbf",
  "#90e0ef",
  "#ff758f",
  "#ffe699",
  "#a8e6cf",
];

const SNOWFLAKES = [
  { left: "5%", size: 14, dur: "11s", delay: "0s", char: "❄️" },
  { left: "14%", size: 10, dur: "15s", delay: "2s", char: "•" },
  { left: "24%", size: 15, dur: "13s", delay: "4s", char: "❄️" },
  { left: "35%", size: 11, dur: "17s", delay: "1s", char: "✦" },
  { left: "48%", size: 13, dur: "12s", delay: "3s", char: "❄️" },
  { left: "61%", size: 10, dur: "16s", delay: "5s", char: "•" },
  { left: "73%", size: 15, dur: "14s", delay: "2.5s", char: "❄️" },
  { left: "85%", size: 12, dur: "13s", delay: "6s", char: "✦" },
  { left: "93%", size: 11, dur: "18s", delay: "1.5s", char: "❄️" },
];

const HERO_DECORATIONS = AUTO_DECORATE_PRESETS.slice(0, 7).map((item, idx) => ({
  ...item,
  uid: `hero-deco-${idx}`,
}));

function useCountry() {
  const [country, setCountry] = useState(() => {
    if (typeof window === "undefined") return null;
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      const locale = String(navigator?.language || "").toUpperCase();
      if (tz === "Asia/Manila" || locale.includes("-PH")) return "PH";
      if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta" || locale.includes("-IN")) return "IN";
    } catch { }
    return null;
  });

  useEffect(() => {
    if (country === "PH") return;
    fetch("https://api.country.is/")
      .then((r) => r.json())
      .then((d) => {
        if (d?.country) setCountry(d.country);
      })
      .catch(() => { });
  }, [country]);

  return country;
}

export default function HomeClient() {
  const router = useRouter();
  useTranslation();
  const country = useCountry();
  const isIndia = country === "IN";

  const GIFTS = useMemo(
    () => (isIndia ? ALL_GIFTS : ALL_GIFTS.filter((g) => !g.indiaOnly)),
    [isIndia]
  );
  const TESTIMONIALS = useMemo(
    () => (isIndia ? TESTIMONIALS_IN : TESTIMONIALS_GLOBAL),
    [isIndia]
  );
  const featuredPosts = useMemo(() => blogPosts.slice(0, 3), []);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [cartCount, setCartCount] = useState(() => loadGiftCart().length);

  useEffect(() => {
    const updateCount = () => setCartCount(loadGiftCart().length);
    window.addEventListener("gift-cart-updated", updateCount);
    window.addEventListener("storage", updateCount);
    return () => {
      window.removeEventListener("gift-cart-updated", updateCount);
      window.removeEventListener("storage", updateCount);
    };
  }, []);

  // Interactive Hero Winter Scene state
  const [heroTreeIdx, setHeroTreeIdx] = useState(1); // Default to Snowy Pastel Tree
  const [heroLights, setHeroLights] = useState("warm-gold");
  const [heroBurst, setHeroBurst] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsSliding(true);
      setTimeout(() => {
        setActiveIdx((v) => (v + 1) % TESTIMONIALS.length);
        setIsSliding(false);
      }, 200);
    }, 4200);
    return () => clearInterval(timer);
  }, [TESTIMONIALS.length]);

  useEffect(() => {
    const h = (e) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, []);

  const t_ = TESTIMONIALS[activeIdx];
  const heroTree = TREE_OPTIONS[heroTreeIdx] || TREE_OPTIONS[0];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(175deg, #fff9f7 0%, #f8eef4 42%, #eef5fb 100%)",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600;700;800&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');
        .ms{font-family:'Material Symbols Outlined';font-variation-settings:'FILL' 0,'wght' 300,'GRAD' 0,'opsz' 24;display:inline-block;vertical-align:middle;line-height:1}
        .ms-fill{font-variation-settings:'FILL' 1,'wght' 400,'GRAD' 0,'opsz' 24}
        @keyframes homeSnow{0%{transform:translateY(-20px) translateX(0) rotate(0deg);opacity:0}15%{opacity:.8}85%{opacity:.55}100%{transform:translateY(105vh) translateX(48px) rotate(220deg);opacity:0}}
        @keyframes bulbGlow{0%,100%{opacity:.55;transform:scale(.88)}50%{opacity:1;transform:scale(1.16)}}
        @keyframes treeBob{0%,100%{transform:translateY(0px)}50%{transform:translateY(-6px)}}
        @keyframes modalIn{from{opacity:0;transform:scale(.93)}to{opacity:1;transform:scale(1)}}
        @keyframes slideInUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        .snow-drop{position:absolute;top:-20px;pointer-events:none;animation:homeSnow linear infinite;color:#b8d7f9;text-shadow:0 2px 6px rgba(255,255,255,0.95)}
        .garland-bulb{width:10px;height:10px;border-radius:9999px;animation:bulbGlow 2s ease-in-out infinite}
        .shimmer-xmas{background:linear-gradient(135deg,#2e5a44 0%,#b64656 50%,#2e5a44 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
        .glass{background:rgba(255,255,255,.68);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);border:1px solid rgba(255,255,255,.92)}
        .glass2{background:rgba(255,255,255,.84);backdrop-filter:blur(28px);-webkit-backdrop-filter:blur(28px);border:1px solid rgba(255,255,255,.95)}
        .btn-festive{background:linear-gradient(135deg,#b64656 0%,#7c3f4f 100%);color:#fff;font-family:'Montserrat',sans-serif;font-weight:700;border-radius:9999px;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:all .22s;box-shadow:0 8px 24px rgba(155,62,76,.28);border:none;cursor:pointer;text-decoration:none}
        .btn-festive:hover{transform:translateY(-2px) scale(1.02);box-shadow:0 12px 30px rgba(155,62,76,.38)}
        .btn-pine{background:linear-gradient(135deg,#3b6e52 0%,#264d38 100%);color:#fff;font-family:'Montserrat',sans-serif;font-weight:700;border-radius:9999px;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:all .22s;box-shadow:0 8px 22px rgba(38,77,56,.26);border:none;cursor:pointer;text-decoration:none}
        .btn-pine:hover{transform:translateY(-2px) scale(1.02);box-shadow:0 12px 28px rgba(38,77,56,.36)}
        .btn-glass-s{background:rgba(255,255,255,.78);color:#5c2d33;border:1px solid rgba(214,194,193,.75);border-radius:9999px;font-family:'Montserrat',sans-serif;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:all .2s;text-decoration:none;cursor:pointer}
        .btn-glass-s:hover{background:#fff}
        .tree-preview-card{background:rgba(255,255,255,.78);border:1.5px solid rgba(255,255,255,.95);border-radius:24px;padding:16px 12px;text-align:center;text-decoration:none;transition:all .26s;box-shadow:0 8px 24px rgba(90,55,55,.06);display:flex;flex-direction:column;align-items:center}
        .tree-preview-card:hover{transform:translateY(-5px);background:#fff;border-color:#f3c5cc;box-shadow:0 16px 36px rgba(166,93,93,.14)}
        .blog-link{background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.88);border-radius:18px;transition:all .22s;display:block;text-decoration:none}
        .blog-link:hover{background:rgba(255,255,255,.9);transform:translateX(4px)}
        .tool-card{background:rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.9);border-radius:24px;transition:all .28s;display:flex;flex-direction:column;justify-content:space-between}
        .tool-card:hover{background:rgba(255,255,255,.96);box-shadow:0 16px 40px rgba(124,67,67,.12);transform:translateY(-3px)}
        .modal-bd{position:fixed;inset:0;z-index:50;background:rgba(47,19,24,.45);backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:center;padding:1.25rem}
        .modal-box{animation:modalIn .28s cubic-bezier(.22,1,.36,1);max-height:90vh;overflow-y:auto}
        .dot-ctrl{width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.76);border:1px solid rgba(214,194,193,.55);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#602d2d;transition:all .18s;flex-shrink:0}
        .dot-ctrl:hover{background:#fff}

        .hero-split{display:grid;grid-template-columns:minmax(0,1fr);gap:24px;align-items:center}
        .hero-split > *{min-width:0}
        @media(min-width:920px){
          .hero-split{grid-template-columns:minmax(0,1.08fr) minmax(0,0.92fr);gap:36px;text-align:left}
        }
        .hero-main{position:relative;z-index:10;padding:108px 16px 56px;max-width:1160px;margin:0 auto}
        .hero-card{margin:0 auto 40px;border-radius:36px;padding:clamp(22px,4.5vw,48px);position:relative;overflow:hidden;box-shadow:0 24px 64px rgba(124,67,67,.10);animation:slideInUp .7s cubic-bezier(.22,1,.36,1) both}
        .hero-badge{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:6px 14px;border-radius:9999px;background:rgba(255,255,255,.88);border:1px solid rgba(182,70,86,.22);box-shadow:0 2px 10px rgba(124,67,67,.06);margin-bottom:16px;max-width:100%}
        .hero-badge-text{font-family:Montserrat,sans-serif;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#7c3f4f;white-space:nowrap}
        .hero-title{font-family:'Playfair Display',serif;font-size:clamp(1.85rem,4.5vw,3.3rem);line-height:1.14;font-weight:600;color:#2f1318;margin:0 0 14px;overflow-wrap:break-word}
        .hero-desc{font-family:Montserrat,sans-serif;font-size:15.5px;line-height:1.72;color:#524343;max-width:520px;margin:0 0 24px;font-weight:400}
        .hero-ctas{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px}
        @media (max-width: 640px) {
          .hero-main{padding:78px 12px 44px}
          .hero-card{border-radius:28px;padding:18px 16px 22px;margin-bottom:28px}
          .hero-badge{padding:5px 11px;gap:6px;margin-bottom:12px}
          .hero-badge-text{font-size:9.5px;letter-spacing:.09em}
          .hero-title{font-size:1.72rem;line-height:1.15;margin-bottom:10px}
          .hero-desc{font-size:13.8px;line-height:1.6;margin-bottom:18px}
          .hero-ctas{gap:8px;margin-bottom:12px}
          .hero-cta-primary{width:100%;padding:12px 20px !important;font-size:13.5px !important}
          .hero-cta-secondary{flex:1 1 auto;padding:11px 16px !important;font-size:13px !important}
        }

        .home-header{position:fixed;top:14px;left:14px;right:14px;z-index:40;border-radius:9999px;box-shadow:0 8px 32px rgba(124,67,67,.08);max-width:1200px;margin:0 auto}
        .home-header-inner{display:flex;justify-content:space-between;align-items:center;padding:10px 24px;gap:12px}
        .home-header-logo{height:34px;width:auto;object-fit:contain;flex-shrink:0;display:block}
        .home-header-right{display:flex;align-items:center;gap:16px;flex-shrink:0}
        .home-blog-link{font-family:'Montserrat',sans-serif;font-size:13.5px;font-weight:600;color:#524343;text-decoration:none;transition:color .15s;white-space:nowrap}
        .home-blog-link:hover{color:#904856}
        .home-btn-gift{padding:9px 18px;font-size:13px;white-space:nowrap;flex-shrink:0}
        @media (max-width: 768px) {
          .home-header{top:10px;left:10px;right:10px}
          .home-header-inner{padding:7px 12px;gap:8px}
          .home-header-logo{height:26px}
          .home-header-right{gap:8px}
          .home-blog-link{display:none}
          .home-btn-gift{padding:7px 13px;font-size:12px;gap:5px}
        }
      `}</style>

      {/* Ambient Winter Background & Falling Snow */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            top: "-15%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 960,
            height: 750,
            background: "radial-gradient(circle, rgba(244,180,188,.22) 0%, transparent 70%)",
            borderRadius: "50%",
            filter: "blur(60px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "38%",
            left: "-10%",
            width: 550,
            height: 550,
            background: "rgba(165, 214, 185, 0.18)",
            borderRadius: "50%",
            filter: "blur(60px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "5%",
            right: "-5%",
            width: 600,
            height: 600,
            background: "rgba(195, 224, 250, 0.3)",
            borderRadius: "50%",
            filter: "blur(60px)",
          }}
        />
        {SNOWFLAKES.map((s, idx) => (
          <span
            key={idx}
            className="snow-drop"
            style={{
              left: s.left,
              fontSize: s.size,
              animationDuration: s.dur,
              animationDelay: s.delay,
            }}
          >
            {s.char}
          </span>
        ))}
      </div>

      {/* Navbar */}
      <header className="glass2 home-header">
        <div className="home-header-inner">
          <Link href="/" style={{ display: "flex", alignItems: "center" }}>
            <img src="/logo-transparent.png" alt="Petals and Words" className="home-header-logo" />
          </Link>
          <div className="home-header-right">
            <Link href="/create-tree" className="home-blog-link">
              🎄 Christmas Tree
            </Link>
            <Link href="/create" className="home-blog-link">
              💐 Bouquets
            </Link>
            <Link href="/blog" className="home-blog-link">
              Blog
            </Link>
            <Link
              href="/cart"
              aria-label="View Cart"
              title="Gift Cart"
              style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 38,
                height: 38,
                borderRadius: "9999px",
                background: "rgba(255,255,255,0.92)",
                border: "1px solid rgba(214,194,193,0.75)",
                color: "#5c2d33",
                textDecoration: "none",
                boxShadow: "0 2px 10px rgba(124,67,67,0.08)",
              }}
            >
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -4,
                    right: -4,
                    minWidth: 18,
                    height: 18,
                    padding: "0 4px",
                    borderRadius: 9999,
                    background: "#be185d",
                    color: "#fff",
                    fontSize: 10.5,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 2px 6px rgba(190,24,93,0.35)",
                  }}
                >
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <main className="hero-main">
        {/* Aesthetic Winter Wonderland Hero */}
        <section className="glass hero-card">
          {/* Draped Fairy Lights Garland along top edge */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "space-around",
              padding: "10px 24px 0",
              borderTop: "2px dashed rgba(210, 175, 130, 0.38)",
              pointerEvents: "none",
            }}
          >
            {GARLAND_BULBS.map((color, idx) => (
              <span
                key={idx}
                className="garland-bulb"
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 10px 2px ${color}`,
                  animationDelay: `${idx * 0.18}s`,
                  transform: idx % 2 === 0 ? "translateY(2px)" : "translateY(6px)",
                }}
              />
            ))}
          </div>

          <div className="hero-split" style={{ marginTop: 14 }}>
            {/* Left Copy & CTAs */}
            <div>
              <div className="hero-badge">
                <span style={{ fontSize: 13 }}>🎄</span>
                <span className="hero-badge-text">
                  Holiday Edition · Christmas 2026
                </span>
                <span style={{ fontSize: 13 }}>⛄</span>
              </div>

              <h1 className="hero-title">
                Send digital{" "}
                <em className="shimmer-xmas" style={{ fontStyle: "italic", fontWeight: 500 }}>
                  flowers &amp; Christmas trees
                </em>{" "}
                that feel like you
              </h1>

              <p className="hero-desc">
                Handcraft bespoke digital flower bouquets paired with heartfelt notes—or decorate a
                snowy Christmas tree with twinkling fairy lights, a big cute snowman, and holiday
                piano music in 60 seconds.
              </p>

              <div className="hero-ctas">
                <Link href="/create-tree" className="btn-pine hero-cta-primary" style={{ padding: "14px 28px", fontSize: 14 }}>
                  <span>🎄</span> Decorate a Christmas Tree
                  <span className="ms" style={{ fontSize: 18 }}>arrow_forward</span>
                </Link>
                <Link href="/create" className="btn-festive hero-cta-secondary" style={{ padding: "14px 24px", fontSize: 14 }}>
                  <span>💐</span> Make a Bouquet
                </Link>
                <button
                  type="button"
                  className="btn-glass-s hero-cta-secondary"
                  style={{ padding: "13px 20px", fontSize: 13.5 }}
                  onClick={() => setModalOpen(true)}
                >
                  <span className="ms" style={{ fontSize: 18 }}>redeem</span> All Gifts
                </button>
              </div>

              <p style={{ fontFamily: "Montserrat,sans-serif", fontSize: 12, color: "#7b6867", margin: 0 }}>
                <span className="ms" style={{ fontSize: 14, color: "#2e5a44", marginRight: 4 }}>verified</span>
                No login required · Ready in 60 seconds · Saved links never lost
              </p>
            </div>

            {/* Right: Live Aesthetic Decorated Snow Tree + Big Snowman Stage */}
            <div style={{ maxWidth: 380, width: "100%", margin: "0 auto" }}>
              <ChristmasTreeStage
                treeId={heroTree.id}
                themeId="snowy-night"
                snowMode="fluffy"
                lightMode={heroLights}
                topperId="glow-star"
                decorations={HERO_DECORATIONS}
                extras={["presents", "cocoa", "snowman"]}
                shakeBurst={heroBurst}
                toName="Someone Special"
                fromName="You"
              />

              {/* Interactive Mini Controls under Hero Scene */}
              <div
                style={{
                  marginTop: 12,
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                <button
                  type="button"
                  className="btn-glass-s"
                  style={{ padding: "7px 14px", fontSize: 12 }}
                  onClick={() => setHeroTreeIdx((i) => (i + 1) % TREE_OPTIONS.length)}
                >
                  🎄 Switch Tree ({heroTreeIdx + 1}/4)
                </button>
                <button
                  type="button"
                  className="btn-glass-s"
                  style={{ padding: "7px 14px", fontSize: 12 }}
                  onClick={() =>
                    setHeroLights((l) => (l === "warm-gold" ? "pastel-rainbow" : "warm-gold"))
                  }
                >
                  💡 Lights
                </button>
                <button
                  type="button"
                  className="btn-glass-s"
                  style={{ padding: "7px 14px", fontSize: 12 }}
                  onClick={() => setHeroBurst((b) => b + 1)}
                >
                  ❄️ More Snow
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Cute Christmas Trees Picker Strip */}
        <section style={{ marginBottom: 34 }}>
          <div style={{ textAlign: "center", marginBottom: 18 }}>
            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(1.45rem, 3vw, 2rem)",
                fontWeight: 600,
                color: "#2f1318",
                margin: "0 0 6px",
              }}
            >
              Pick Your Favorite Holiday Tree
            </h2>
            <p style={{ fontFamily: "Montserrat,sans-serif", fontSize: 13.5, color: "#524343", margin: 0 }}>
              Every tree comes with customizable snow, twinkling fairy lights, a big snowman, and ornaments.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 16 }}>
            {TREE_OPTIONS.map((tree, i) => (
              <Link key={tree.id} href="/create-tree" className="tree-preview-card">
                <span
                  style={{
                    fontFamily: "Montserrat,sans-serif",
                    fontSize: 10,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: ".1em",
                    color: "#2e5a44",
                    background: "#eaf4ec",
                    padding: "3px 10px",
                    borderRadius: 9999,
                    marginBottom: 8,
                  }}
                >
                  {tree.badge}
                </span>
                <img
                  src={tree.src}
                  alt={`${tree.name} - customizable digital Christmas tree`}
                  style={{
                    height: 126,
                    width: 126,
                    objectFit: "contain",
                    animation: `treeBob 3.6s ease-in-out ${i * 0.35}s infinite`,
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: 16,
                    fontWeight: 600,
                    color: "#2f1318",
                    marginTop: 8,
                  }}
                >
                  {tree.name}
                </span>
                <span
                  style={{
                    fontFamily: "Montserrat,sans-serif",
                    fontSize: 11.5,
                    color: "#7b6867",
                    marginTop: 3,
                  }}
                >
                  {tree.desc}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Holiday Features Strip (SEO Semantic Section) */}
        <section
          className="glass"
          style={{
            borderRadius: 30,
            padding: "clamp(22px, 4vw, 34px)",
            marginBottom: 30,
            boxShadow: "0 8px 32px rgba(124,67,67,.06)",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: 22 }}>
            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(1.45rem, 3vw, 2rem)",
                fontWeight: 600,
                color: "#2f1318",
                margin: "0 0 6px",
              }}
            >
              Everything You Need for Thoughtful Digital Christmas Gifts
            </h2>
            <p style={{ fontFamily: "Montserrat,sans-serif", fontSize: 13.5, color: "#524343", margin: 0 }}>
              Built for long-distance loved ones, Secret Santa surprises, and cozy holiday notes.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 16 }}>
            {[
              { emoji: "❄️", title: "Snow & Fairy Lights", desc: "Switch between gentle snowfall, blizzards, or sparkles with 5 glowing fairy light themes." },
              { emoji: "⛄", title: "Big Snowman & Ornaments", desc: "Add a big cute snowman beside your tree and drag baubles, candy canes, and bows anywhere." },
              { emoji: "🎵", title: "Christmas Piano & Guitar", desc: "Pair your tree or flower bouquet with cozy holiday music and an unfolded letter note." },
              { emoji: "⚡", title: "Saved Forever Link", desc: "No app download needed. Send your custom gift link in seconds—and recover saved links anytime." },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: "rgba(255,255,255,.76)",
                  borderRadius: 20,
                  padding: 18,
                  border: "1px solid rgba(255,255,255,.95)",
                }}
              >
                <div style={{ fontSize: 26, marginBottom: 8 }}>{item.emoji}</div>
                <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontWeight: 600, color: "#602d2d", margin: "0 0 6px" }}>
                  {item.title}
                </h3>
                <p style={{ fontFamily: "Montserrat,sans-serif", fontSize: 12.5, lineHeight: 1.6, color: "#524343", margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials & Floral Journal Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 26, marginBottom: 30 }}>
          <div
            className="glass"
            style={{
              borderRadius: 30,
              padding: "clamp(24px,4vw,36px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
              overflow: "hidden",
              boxShadow: "0 8px 32px rgba(124,67,67,.06)",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: -16,
                right: 12,
                fontSize: 130,
                lineHeight: 1,
                color: "rgba(214,194,193,.3)",
                fontFamily: "'Playfair Display',serif",
                fontStyle: "italic",
                pointerEvents: "none",
                userSelect: "none",
              }}
            >
              "
            </span>
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span className="ms ms-fill" style={{ fontSize: 20, color: "#904856" }}>favorite</span>
                  <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 19, fontWeight: 600, color: "#602d2d", margin: 0 }}>
                    Words from the Heart
                  </h2>
                </div>
                <div style={{ display: "flex", gap: 2, color: "#904856" }}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="ms ms-fill" style={{ fontSize: 15 }}>star</span>
                  ))}
                </div>
              </div>
              <div
                style={{
                  minHeight: 110,
                  display: "flex",
                  alignItems: "center",
                  opacity: isSliding ? 0 : 1,
                  transform: isSliding ? "translateX(-10px)" : "translateX(0)",
                  transition: "opacity .2s,transform .2s",
                }}
              >
                <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontStyle: "italic", lineHeight: 1.7, color: "#2f1318", margin: 0 }}>
                  "{t_.quote}"
                </p>
              </div>
            </div>
            <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid rgba(214,194,193,.42)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "50%",
                    background: "rgba(253,162,177,.38)",
                    border: "2px solid rgba(253,162,177,.6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#602d2d",
                    fontFamily: "'Playfair Display',serif",
                    fontWeight: 600,
                    fontSize: 17,
                  }}
                >
                  {(t_.author || "?")[0]}
                </div>
                <div>
                  <h4 style={{ fontFamily: "Montserrat,sans-serif", fontSize: 13, fontWeight: 700, color: "#602d2d", margin: 0 }}>{t_.author}</h4>
                  <p style={{ fontFamily: "Montserrat,sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase", color: "#857372", margin: 0 }}>{t_.city}</p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <button className="dot-ctrl" onClick={() => setActiveIdx((activeIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}>
                  <span className="ms" style={{ fontSize: 16 }}>arrow_back</span>
                </button>
                <div style={{ display: "flex", gap: 5 }}>
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIdx(i)}
                      style={{
                        width: i === activeIdx ? 10 : 7,
                        height: i === activeIdx ? 10 : 7,
                        borderRadius: "50%",
                        background: i === activeIdx ? "#602d2d" : "rgba(133,115,114,.4)",
                        border: "none",
                        cursor: "pointer",
                        transition: "all .2s",
                      }}
                    />
                  ))}
                </div>
                <button className="dot-ctrl" onClick={() => setActiveIdx((activeIdx + 1) % TESTIMONIALS.length)}>
                  <span className="ms" style={{ fontSize: 16 }}>arrow_forward</span>
                </button>
              </div>
            </div>
          </div>

          <div className="glass" style={{ borderRadius: 30, padding: "clamp(24px,4vw,36px)", display: "flex", flexDirection: "column", boxShadow: "0 8px 32px rgba(124,67,67,.06)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, paddingBottom: 14, borderBottom: "1px solid rgba(214,194,193,.42)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className="ms" style={{ fontSize: 22, color: "#904856" }}>auto_stories</span>
                <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 19, fontWeight: 600, color: "#602d2d", margin: 0 }}>The Floral Journal</h2>
              </div>
              <Link href="/blog" style={{ fontFamily: "Montserrat,sans-serif", fontSize: 12, fontWeight: 600, color: "#904856", textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
                View all <span className="ms" style={{ fontSize: 14 }}>arrow_forward</span>
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {featuredPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-link" style={{ padding: "13px 15px" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 13 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(253,162,177,.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 20 }}>🌸</div>
                    <div>
                      <div style={{ fontFamily: "Montserrat,sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#904856", marginBottom: 4 }}>Floral Lore · 4 min read</div>
                      <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 15, fontWeight: 500, color: "#2f1318", margin: 0, lineHeight: 1.45 }}>{post.title}</h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* SEO FAQ Section (matches JSON-LD FAQPage) */}
        <section
          className="glass"
          style={{
            borderRadius: 30,
            padding: "clamp(22px, 4vw, 34px)",
            boxShadow: "0 8px 32px rgba(124,67,67,.06)",
          }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: "clamp(1.35rem, 2.5vw, 1.8rem)",
              fontWeight: 600,
              color: "#2f1318",
              margin: "0 0 16px",
              textAlign: "center",
            }}
          >
            Frequently Asked Questions
          </h2>
          <div style={{ maxWidth: 780, margin: "0 auto", display: "flex", flexDirection: "column", gap: 10 }}>
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  style={{
                    background: "rgba(255,255,255,.82)",
                    borderRadius: 18,
                    border: "1px solid rgba(214,194,193,.45)",
                    overflow: "hidden",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "14px 18px",
                      background: "transparent",
                      border: "none",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 12,
                      cursor: "pointer",
                      fontFamily: "Montserrat,sans-serif",
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: "#4a2429",
                    }}
                  >
                    <span>{item.q}</span>
                    <span className="ms" style={{ fontSize: 18 }}>{isOpen ? "expand_less" : "expand_more"}</span>
                  </button>
                  {isOpen && (
                    <p
                      style={{
                        padding: "0 18px 14px",
                        margin: 0,
                        fontFamily: "Montserrat,sans-serif",
                        fontSize: 13,
                        lineHeight: 1.65,
                        color: "#524343",
                      }}
                    >
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Gifts & Tools Modal */}
      {modalOpen && (
        <div className="modal-bd" onClick={() => setModalOpen(false)}>
          <div
            className="modal-box glass2"
            style={{ maxWidth: 940, width: "100%", borderRadius: 40, padding: "clamp(24px,5vw,44px)", position: "relative" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalOpen(false)}
              style={{
                position: "absolute",
                top: 18,
                right: 18,
                width: 40,
                height: 40,
                borderRadius: "50%",
                background: "rgba(255,255,255,.88)",
                border: "1px solid rgba(214,194,193,.55)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "#602d2d",
                zIndex: 1,
              }}
            >
              <span className="ms" style={{ fontSize: 20 }}>close</span>
            </button>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 16px", borderRadius: 9999, background: "rgba(253,162,177,.28)", border: "1px solid rgba(253,162,177,.5)", marginBottom: 12 }}>
                <span className="ms" style={{ fontSize: 13, color: "#602d2d" }}>auto_fix_high</span>
                <span style={{ fontFamily: "Montserrat,sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase", color: "#602d2d" }}>Holiday &amp; Digital Gift Suite</span>
              </div>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.4rem,3vw,2rem)", fontWeight: 500, color: "#602d2d", margin: "0 0 8px" }}>
                Choose Your Gift to Customize
              </h2>
              <p style={{ fontFamily: "Montserrat,sans-serif", fontSize: 14, color: "#524343", margin: 0, fontWeight: 400 }}>
                Pick an interactive holiday tree, flower bouquet, or heartfelt card to send.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
              {GIFTS.map((gift) => (
                <div key={gift.path} className="tool-card" style={{ padding: 22 }}>
                  <div>
                    <div style={{ fontSize: 34, marginBottom: 14 }}>{gift.icon}</div>
                    <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontWeight: 600, color: "#602d2d", margin: "0 0 8px" }}>{gift.title}</h3>
                    <p style={{ fontFamily: "Montserrat,sans-serif", fontSize: 13, color: "#524343", lineHeight: 1.65, margin: "0 0 14px" }}>{gift.desc}</p>
                    {gift.tag && (
                      <span
                        style={{
                          display: "inline-block",
                          marginBottom: 14,
                          padding: "2px 10px",
                          borderRadius: 9999,
                          background: gift.tag === "HOLIDAY" ? "linear-gradient(135deg,#2e5a44,#487a56)" : "linear-gradient(135deg,#e91e63,#f48fb1)",
                          color: "#fff",
                          fontSize: 10,
                          fontWeight: 800,
                          letterSpacing: ".1em",
                        }}
                      >
                        {gift.tag}
                      </span>
                    )}
                  </div>
                  <button
                    className="btn-festive"
                    style={{ width: "100%", padding: "12px 0", fontSize: 14 }}
                    onClick={() => {
                      setModalOpen(false);
                      router.push(gift.path);
                    }}
                  >
                    Explore Tool <span className="ms" style={{ fontSize: 15 }}>arrow_forward</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer style={{ background: "rgba(255,240,241,.68)", borderTop: "1px solid rgba(214,194,193,.4)", position: "relative", zIndex: 10, marginTop: 52 }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "34px 24px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 18 }}>
          <div>
            <h4 style={{ fontFamily: "'Playfair Display',serif", fontSize: 19, fontWeight: 600, color: "#602d2d", margin: "0 0 4px" }}>Petals &amp; Words</h4>
            <p style={{ fontFamily: "Montserrat,sans-serif", fontSize: 12, color: "#857372", margin: 0 }}>
              © 2026 Petals &amp; Words. Handcrafted digital Christmas trees, bouquets &amp; heartfelt notes.
            </p>
          </div>
          <nav style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
            {[
              ["Christmas Tree", "/create-tree"],
              ["Bouquet Maker", "/create"],
              ["Greeting Card", "/create-greeting-card"],
              ["Virtual Hug", "/create-hug-card"],
              ["Blog", "/blog"],
            ].map(([label, to]) => (
              <Link key={to} href={to} style={{ fontFamily: "Montserrat,sans-serif", fontSize: 13, color: "#524343", textDecoration: "none", fontWeight: 500 }}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
