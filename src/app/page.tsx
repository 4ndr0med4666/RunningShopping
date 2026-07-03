"use client";

import Image from "next/image";
import { Search, User, Heart, ShoppingCart } from "lucide-react";
import Link from "next/link";

const BRANDS = [
  "L'Oréal Professionnel", "Moroccanoil", "Alfaparf Milano",
  "Olaplex", "Wella Professionals", "Redken", "Kérastase",
  "Schwarzkopf", "Revlon Professional", "Goldwell",
  "L'Oréal Professionnel", "Moroccanoil", "Alfaparf Milano",
  "Olaplex", "Wella Professionals", "Redken", "Kérastase",
  "Schwarzkopf", "Revlon Professional", "Goldwell",
];

const PRODUCTS = [
  { brand: "L'Oréal", name: "Série Expert Vitamino Color", price: "$89.00", rating: "4.8", img: "/product_serum_1783055719937.png" },
  { brand: "Moroccanoil", name: "Treatment Original 100ml", price: "$75.00", rating: "4.9", img: "/texture_cream_1783055728584.png" },
  { brand: "Olaplex", name: "Bond Smoother No.6", price: "$68.00", rating: "4.8", img: "/product_serum_1783055719937.png" },
  { brand: "Wella", name: "Fusion Intense Repair Mask", price: "$52.00", rating: "4.7", img: "/texture_cream_1783055728584.png" },
  { brand: "Alfaparf", name: "Semi Di Lino Moisture Shampoo", price: "$44.00", rating: "4.6", img: "/texture_cream_1783055728584.png" },
  { brand: "Kérastase", name: "Elixir Ultime Original Oil", price: "$92.00", rating: "4.9", img: "/product_serum_1783055719937.png" },
  { brand: "Redken", name: "All Soft Mega Curls Shampoo", price: "$38.00", rating: "4.7", img: "/texture_cream_1783055728584.png" },
  { brand: "Schwarzkopf", name: "BC Bonacure Repair Rescue", price: "$42.00", rating: "4.6", img: "/product_serum_1783055719937.png" },
];

export default function Home() {
  return (
    <div className="stage">
      {/* Abstract background blobs */}
      <div className="stage-blob stage-blob-1" />
      <div className="stage-blob stage-blob-2" />
      <div className="stage-blob stage-blob-3" />
      <div className="stage-blob stage-blob-4" />

      {/* ══ CENTRAL PANEL ══ */}
      <div className="panel">

        {/* ── NAVBAR ── */}
        <nav className="navbar">
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center" }}>
            <Image
              src="/LogoSinFondo.png"
              alt="Running Shopping"
              width={200}
              height={74}
              style={{ objectFit: "contain", objectPosition: "left" }}
              priority
            />
          </Link>

          {/* Links */}
          <div className="navbar-links">
            <a href="#" className="active">Home</a>
            <a href="#">Catálogo</a>
            <a href="#">Marcas</a>
            <a href="#">Novedades</a>
            <a href="#">Ofertas</a>
          </div>

          {/* Search + Icons */}
          <div className="navbar-right">
            <div className="search-box">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input type="text" placeholder="Buscar productos..." />
            </div>
            <button className="icon-btn" aria-label="Mi cuenta"><User size={18} strokeWidth={1.5} /></button>
            <button className="icon-btn" aria-label="Favoritos"><Heart size={18} strokeWidth={1.5} /></button>
            <button className="icon-btn cart" aria-label="Carrito">
              <ShoppingCart size={18} strokeWidth={1.5} />
              <span className="cart-badge">0</span>
            </button>
          </div>
        </nav>

        {/* ── HERO BANNER ── */}
        <div className="hero-banner">
          <Image src="/hero_banner.png" alt="Premium Beauty Products" fill style={{ objectFit: "cover" }} priority />
          <div className="hero-banner-overlay" />
          <div className="hero-banner-copy">
            <p className="hero-eyebrow">Distribuidora de productos premium</p>
            <h1 className="hero-title">Tu belleza,<br />bien asesorada.</h1>
            <p className="hero-desc">
              Descubre nuestra colección curada de productos profesionales de skincare,
              maquillaje y cuidado capilar de marcas reconocidas mundialmente.
            </p>
            <button className="hero-cta">
              SHOP PREMIUM BEAUTY
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
          </div>
        </div>

        {/* ── BRANDS TICKER ── */}
        <div className="brands-ticker">
          <div className="brands-ticker-track">
            {BRANDS.map((brand, i) => (
              <span key={i} className="brand-item">
                {brand}
                <span className="brand-dot" />
              </span>
            ))}
          </div>
        </div>

        {/* ── FEATURED PRODUCTS ── */}
        <div className="products-section">
          <div className="products-header">
            <h2>Productos Destacados</h2>
            <a href="#" className="see-all">Ver todo →</a>
          </div>

          <div className="products-grid">
            {PRODUCTS.map((p, i) => (
              <div key={i} className="product-card">
                <div className="product-img">
                  <Image src={p.img} alt={p.name} fill style={{ objectFit: "cover" }} />
                  <span className="product-brand-badge">{p.brand}</span>
                </div>
                <div className="product-info">
                  <p className="product-brand">{p.brand}</p>
                  <p className="product-name">{p.name}</p>
                  <div className="product-footer">
                    <span className="product-price">{p.price}</span>
                    <span className="product-rating">★ {p.rating}</span>
                  </div>
                  <button className="add-to-cart">Agregar al carrito</button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>{/* end .panel */}
    </div>
  );
}
