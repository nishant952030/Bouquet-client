"use client";

import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { loadGiftCart } from "../lib/giftCart";

export default function Navbar({ showCart = true }) {
  const [cartCount, setCartCount] = useState(0);
  const [pathname, setPathname] = useState("/");

  useEffect(() => {
    const update = () => {
      setPathname(window.location.pathname || "/");
      setCartCount(loadGiftCart().length);
    };
    const raf = window.requestAnimationFrame(update);
    window.addEventListener("gift-cart-updated", update);
    window.addEventListener("storage", update);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("gift-cart-updated", update);
      window.removeEventListener("storage", update);
    };
  }, []);

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="pw-nav-wrap">
      <style>{`
        .pw-nav-wrap {
          position: sticky;
          top: 10px;
          z-index: 50;
          width: 100%;
          padding: 0 12px;
          margin: 10px auto 0;
          max-width: 1120px;
          box-sizing: border-box;
        }
        .pw-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          height: 52px;
          padding: 0 10px 0 16px;
          border-radius: 9999px;
          background: rgba(255, 252, 249, 0.82);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(115, 39, 55, 0.1);
          box-shadow: 0 6px 24px -10px rgba(95, 45, 55, 0.16);
        }
        .pw-nav-logo {
          display: inline-flex;
          align-items: center;
          flex-shrink: 0;
          text-decoration: none;
        }
        .pw-nav-logo img {
          height: 26px;
          width: auto;
          object-fit: contain;
          display: block;
        }
        .pw-nav-links {
          display: none;
          align-items: center;
          gap: 24px;
        }
        .pw-nav-link {
          font-family: 'Montserrat', sans-serif;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.015em;
          color: #5c4649;
          text-decoration: none;
          padding: 6px 2px;
          border-bottom: 1.5px solid transparent;
          transition: color 0.18s ease, border-color 0.18s ease;
          white-space: nowrap;
        }
        .pw-nav-link:hover,
        .pw-nav-link.active {
          color: #873244;
          border-bottom-color: rgba(135, 50, 68, 0.45);
        }
        .pw-nav-right {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }
        .pw-nav-home-pill {
          font-family: 'Montserrat', sans-serif;
          font-size: 12px;
          font-weight: 600;
          color: #6a2b38;
          text-decoration: none;
          padding: 6px 12px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.6);
          border: 1px solid rgba(115, 39, 55, 0.14);
          transition: background 0.18s ease;
          white-space: nowrap;
        }
        .pw-nav-home-pill:hover {
          background: rgba(255, 255, 255, 0.95);
        }
        .pw-nav-cart {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 9999px;
          color: #5c2d38;
          background: rgba(255, 255, 255, 0.72);
          border: 1px solid rgba(115, 39, 55, 0.14);
          text-decoration: none;
          transition: background 0.18s ease, transform 0.18s ease;
        }
        .pw-nav-cart:hover {
          background: #ffffff;
          transform: translateY(-1px);
        }
        .pw-nav-badge {
          position: absolute;
          top: -3px;
          right: -3px;
          min-width: 17px;
          height: 17px;
          padding: 0 4px;
          border-radius: 9999px;
          background: linear-gradient(135deg, #9f3d4f, #732737);
          color: #fff;
          font-family: 'Montserrat', sans-serif;
          font-size: 10px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(115, 39, 55, 0.35);
          line-height: 1;
        }
        @media (min-width: 768px) {
          .pw-nav-wrap {
            top: 14px;
            padding: 0 16px;
            margin-top: 14px;
          }
          .pw-nav {
            height: 58px;
            padding: 0 14px 0 22px;
          }
          .pw-nav-logo img {
            height: 30px;
          }
          .pw-nav-links {
            display: flex;
          }
          .pw-nav-home-pill {
            display: none;
          }
        }
      `}</style>

      <nav className="pw-nav" aria-label="Primary navigation">
        <a href="/" className="pw-nav-logo" aria-label="Petals & Words Home">
          <img src="/logo-transparent.png" alt="Petals & Words" />
        </a>

        <div className="pw-nav-links">
          <a href="/create-tree" className={`pw-nav-link${isActive("/create-tree") ? " active" : ""}`}>
            Trees
          </a>
          <a href="/create" className={`pw-nav-link${isActive("/create") && !isActive("/create-tree") ? " active" : ""}`}>
            Bouquets
          </a>
          <a href="/blog" className={`pw-nav-link${isActive("/blog") ? " active" : ""}`}>
            Blog
          </a>
        </div>

        <div className="pw-nav-right">
          {pathname !== "/" && (
            <a href="/" className="pw-nav-home-pill">
              Home
            </a>
          )}
          {showCart && (
            <a href="/cart" className="pw-nav-cart" aria-label="View Cart" title="Gift Cart">
              <ShoppingCart size={16} strokeWidth={1.9} />
              {cartCount > 0 && <span className="pw-nav-badge">{cartCount}</span>}
            </a>
          )}
        </div>
      </nav>
    </header>
  );
}
