import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from './products'
import type { Product } from './products'
import imgGlossyBlack from './imports/ChatGPT_Image_14_Agu_2026__23.22.30.png'
import logoImg from './imports/ChatGPT_Image_12_Agu_2026__18.56.28.png'

/* ─────────────────────────── SCROLL HELPER ─────────────────────── */
function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

/* ─────────────────────────── CONSTANTS ─────────────────────────── */
const WA_URL     = "https://wa.me/6285879294286?text=Halo%20ZEIRO%20SPORT%2C%20saya%20ingin%20bertanya%20tentang%20produk."
const SHOPEE_URL = "https://s.shopee.co.id/904LU6kDxP"
const TOPED_URL  = "https://www.tokopedia.com/zeiro-sport"
const LAZADA_URL = "https://s.lazada.co.id/s.ZqNwLz?c=x"
const TIKTOK_URL = "https://www.tiktok.com/@zeiro.sport?_r=1&_t=ZS-98om5fp8uP9"
const IG_URL     = "https://instagram.com/zeirosport"

/* ─────────────────────────── LOGO ──────────────────────────────── */
// Logo PNG has heavy black padding. These fractions define where the
// actual logo content sits within the full image canvas.
const LOGO = { ratio: 1456/816, ch: 0.24, cw: 0.88, pt: 0.38, pl: 0.06 }

function ZeiroLogo({ white = false, visibleH = 36 }: { white?: boolean; visibleH?: number }) {
  const imgH = visibleH / LOGO.ch
  const imgW = imgH * LOGO.ratio
  return (
    <div style={{ height: visibleH, width: imgW * LOGO.cw, overflow: "hidden", position: "relative", flexShrink: 0 }}>
      <img
        src={logoImg}
        alt="ZEIRO SPORT"
        style={{
          position: "absolute",
          height: imgH,
          width: "auto",
          top:  -imgH * LOGO.pt,
          left: -imgW * LOGO.pl,
          filter: white ? "none" : "invert(1)",
          userSelect: "none",
          pointerEvents: "none",
        } as React.CSSProperties}
      />
    </div>
  )
}

/* Hero logo — crop black padding, responsive via inline clamp */
function HeroLogo() {
  const getH = () => {
    const w = window.innerWidth
    return w < 640 ? 44 : w < 1024 ? 60 : 80
  }
  const [visibleH, setVisibleH] = useState(getH)
  useEffect(() => {
    const update = () => setVisibleH(getH())
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])
  const imgH = visibleH / LOGO.ch
  const imgW = imgH * LOGO.ratio
  return (
    <div
      className="hero-logo-img"
      style={{ height: visibleH, width: imgW * LOGO.cw, overflow: "hidden", position: "relative" }}
    >
      <img
        src={logoImg}
        alt="ZEIRO SPORT"
        style={{
          position: "absolute",
          height: imgH,
          width: "auto",
          top:  -imgH * LOGO.pt,
          left: -imgW * LOGO.pl,
          pointerEvents: "none",
          userSelect: "none",
        }}
      />
    </div>
  )
}

/* ─────────────────────────── NAVBAR ────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [shopOpen, setShopOpen]     = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener("scroll", fn)
    return () => window.removeEventListener("scroll", fn)
  }, [])

  const links = [
    { label: "Home",         section: "hero"    },
    { label: "Produk",       section: "produk"  },
    { label: "Custom",       section: "custom"  },
    { label: "Tentang Kami", section: "tentang" },
    { label: "FAQ",          section: "faq"     },
  ]

  const navStyle: React.CSSProperties = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    transition: "all 0.3s ease",
    backgroundColor: scrolled ? "rgba(8,9,11,0.92)" : "transparent",
    backdropFilter: scrolled ? "blur(14px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "1px solid transparent",
    boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.5)" : "none",
  }

  const linkStyle: React.CSSProperties = {
    color: "#B8BABD", textDecoration: "none",
    fontSize: 13, fontWeight: 600,
    letterSpacing: "0.08em", fontFamily: "Inter, sans-serif",
    textTransform: "uppercase", transition: "color 0.2s",
  }

  return (
    <>
      <nav style={navStyle}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
            <button onClick={() => scrollToSection("hero")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}><ZeiroLogo white /></button>

            {/* Center links */}
            <div className="zs-nav-links">
              {links.map(l => (
                <button key={l.label}
                  onClick={() => scrollToSection(l.section)}
                  style={{ ...linkStyle, background: "none", border: "none", cursor: "pointer" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#B8BABD")}
                >{l.label}</button>
              ))}
            </div>

            {/* Right CTAs */}
            <div className="zs-nav-actions">
              <div style={{ position: "relative" }}>
                <button onClick={() => setShopOpen(v => !v)} style={{
                  background: "#fff", color: "#08090B", border: "none",
                  padding: "10px 22px", fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 16, letterSpacing: "0.08em", cursor: "pointer",
                  borderRadius: 2, display: "flex", alignItems: "center", gap: 6,
                }}>SHOP <span style={{ fontSize: 10, marginTop: 1 }}>▾</span></button>

                {shopOpen && (
                  <div style={{
                    position: "absolute", top: "calc(100% + 8px)", right: 0,
                    background: "#17181B", border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 4, padding: 8, minWidth: 210, zIndex: 300,
                  }}>
                    <p style={{ color: "#B8BABD", fontSize: 11, padding: "4px 12px 10px", letterSpacing: "0.12em", fontFamily: "Inter", textTransform: "uppercase", margin: 0 }}>SHOP ZEIRO</p>
                    {[
                      { label: "Shopee",    href: SHOPEE_URL, color: "#EE4D2D" },
                      { label: "Tokopedia", href: TOPED_URL,  color: "#03AC0E" },
                      { label: "Lazada",    href: LAZADA_URL, color: "#6B74FF" },
                      { label: "TikTok",    href: TIKTOK_URL, color: "#fff"    },
                    ].map(m => (
                      <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" onClick={() => setShopOpen(false)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", color: "#fff", textDecoration: "none", borderRadius: 2, transition: "background 0.2s" }}
                        onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
                        onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                      >
                        <span style={{ color: m.color, fontSize: 12 }}>◆</span>
                        <span style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 14 }}>{m.label}</span>
                        <span style={{ marginLeft: "auto", color: "#B8BABD", fontSize: 13 }}>→</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" style={{
                border: "1px solid rgba(255,255,255,0.3)", color: "#fff",
                padding: "10px 22px", fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 16, letterSpacing: "0.08em", textDecoration: "none", borderRadius: 2,
                transition: "border-color 0.2s",
              }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)")}
              >CHAT ADMIN</a>
            </div>

            {/* Hamburger */}
            <button className="zs-hamburger" onClick={() => setMobileOpen(v => !v)}>
              <div style={{ width: 24, height: 2, background: "#fff", marginBottom: 5, transition: "transform 0.3s", transform: mobileOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
              <div style={{ width: 18, height: 2, background: "#fff", marginBottom: 5, opacity: mobileOpen ? 0 : 1, transition: "opacity 0.2s" }} />
              <div style={{ width: 24, height: 2, background: "#fff", transition: "transform 0.3s", transform: mobileOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{ background: "#0c0d0f", borderTop: "1px solid rgba(255,255,255,0.08)", padding: "16px 24px 24px" }}>
            {links.map(l => (
              <button key={l.label}
                onClick={() => { setMobileOpen(false); scrollToSection(l.section) }}
                style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", cursor: "pointer", color: "#fff", padding: "14px 0", fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: "0.05em", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {l.label}
              </button>
            ))}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
              <a href={SHOPEE_URL} style={{ background: "#EE4D2D", color: "#fff", textAlign: "center", padding: "14px", textDecoration: "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: "0.08em", borderRadius: 2 }}>BELI DI SHOPEE →</a>
              <a href={TOPED_URL}  style={{ background: "#03AC0E", color: "#fff", textAlign: "center", padding: "14px", textDecoration: "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: "0.08em", borderRadius: 2 }}>BELI DI TOKOPEDIA →</a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" style={{ border: "1px solid rgba(255,255,255,0.3)", color: "#fff", textAlign: "center", padding: "14px", textDecoration: "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: "0.08em", borderRadius: 2 }}>CHAT ADMIN →</a>
            </div>
          </div>
        )}
      </nav>
      {shopOpen && <div style={{ position: "fixed", inset: 0, zIndex: 99 }} onClick={() => setShopOpen(false)} />}
    </>
  )
}

/* ─────────────────────────── HERO ──────────────────────────────── */
function Hero() {
  return (
    <section id="hero" style={{ position: "relative", minHeight: "100vh", background: "#08090B", overflow: "hidden", display: "flex", alignItems: "center" }}>
      {/* BG image */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url(https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1600&h=900&fit=crop&auto=format)",
        backgroundSize: "cover", backgroundPosition: "center 35%",
        filter: "grayscale(75%)", opacity: 0.32,
      }} />
      {/* overlays */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, rgba(8,9,11,0.97) 0%, rgba(8,9,11,0.62) 55%, rgba(8,9,11,0.85) 100%)" }} />

      {/* Decorative grid lines */}
      {[15, 30, 50, 70].map(pct => (
        <div key={pct} style={{ position: "absolute", top: 0, bottom: 0, left: `${pct}%`, width: 1, background: "rgba(255,255,255,0.025)" }} />
      ))}
      <div style={{ position: "absolute", top: "38%", left: 0, right: 0, height: 1, background: "rgba(255,255,255,0.025)" }} />

      {/* Technical label */}
      <div style={{ position: "absolute", top: 88, left: 32, color: "rgba(255,255,255,0.2)", fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase" }}>
        ZRS / 001 — FOOTBALL EQUIPMENT
      </div>

      {/* Big decorative text */}
      <div style={{ position: "absolute", right: "-3%", bottom: "2%", fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(120px, 22vw, 320px)", color: "rgba(255,255,255,0.025)", lineHeight: 1, userSelect: "none", letterSpacing: "-0.04em", pointerEvents: "none" }}>
        ZRS
      </div>

      {/* Content */}
      <div style={{ position: "relative", maxWidth: 1440, margin: "0 auto", padding: "120px 32px 80px", width: "100%" }}>
        <div style={{ maxWidth: 720 }}>

          {/* ── Animated logo ── */}
          <div className="hero-logo-wrap" style={{ marginBottom: 40 }}>
            <HeroLogo />
            <div className="hero-logo-line" />
          </div>

          <h1 className="hero-headline" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(72px, 10.5vw, 128px)", lineHeight: 0.9, color: "#fff", margin: "0 0 28px", letterSpacing: "0.02em" }}>
            PROTECT.<br />PERFORM.<br />DOMINATE.
          </h1>

          <p className="hero-sub" style={{ fontFamily: "Inter, sans-serif", fontSize: 18, color: "#B8BABD", marginBottom: 44, lineHeight: 1.65, maxWidth: 440 }}>
            Perlengkapan sepak bola untuk pemain yang bermain serius.
          </p>

          <div className="hero-ctas" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 52 }}>
            <Btn href="#produk" variant="primary-white">LIHAT PRODUK →</Btn>
            <Btn href="#custom" variant="ghost-white">CUSTOM DEKER →</Btn>
          </div>

          <div className="hero-markets" style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.18em", textTransform: "uppercase" }}>AVAILABLE ON</span>
            {[{ label: "Shopee", href: SHOPEE_URL, hc: "#EE4D2D" }, { label: "Tokopedia", href: TOPED_URL, hc: "#03AC0E" }].map(m => (
              <span key={m.label}>
                <a href={m.href} style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none", fontFamily: "Inter", fontWeight: 600, fontSize: 13, letterSpacing: "0.04em", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = m.hc)}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
                >{m.label}</a>
                {m.label === "Shopee" && <span style={{ color: "rgba(255,255,255,0.18)", margin: "0 8px" }}>·</span>}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Vertical label */}
      <div style={{ position: "absolute", bottom: 32, right: 32, color: "rgba(255,255,255,0.18)", fontFamily: "Inter, sans-serif", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", writingMode: "vertical-rl" }}>
        PERFORMANCE SERIES
      </div>
    </section>
  )
}

/* ─────────────────────────── TRUST STRIP ───────────────────────── */
function TrustStrip() {
  const items = [
    { mark: "⬡", label: "OFFICIAL ZEIRO SPORT", color: "#fff" },
    { mark: "◈", label: "PRODUK ORIGINAL",       color: "#fff" },
    { mark: "◆", label: "AVAILABLE ON SHOPEE",    color: "#EE4D2D" },
    { mark: "◆", label: "AVAILABLE ON TOKOPEDIA", color: "#03AC0E" },
  ]
  return (
    <div style={{ background: "#17181B", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "18px 32px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0 56px" }}>
        {items.map((it, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 9, padding: "7px 0" }}>
            <span style={{ color: it.color, fontSize: 13 }}>{it.mark}</span>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: "#B8BABD", textTransform: "uppercase" }}>{it.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─────────────────────────── BUTTON ────────────────────────────── */
type BtnVariant = "primary-black" | "primary-white" | "ghost-white" | "ghost-black" | "shopee" | "tokopedia" | "whatsapp"

function Btn({ href, children, variant = "primary-black", target, fullWidth }: { href: string; children: React.ReactNode; variant?: BtnVariant; target?: string; fullWidth?: boolean }) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href && href.startsWith("#")) {
      e.preventDefault()
      scrollToSection(href.slice(1))
    }
  }
  const base: React.CSSProperties = {
    display: fullWidth ? "block" : "inline-block",
    textAlign: "center",
    padding: "13px 28px",
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: 16, letterSpacing: "0.09em",
    textDecoration: "none", borderRadius: 2,
    border: "1px solid transparent",
    cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s, background 0.2s, color 0.2s, border-color 0.2s",
  }
  const variants: Record<BtnVariant, React.CSSProperties> = {
    "primary-black": { background: "#08090B", color: "#fff" },
    "primary-white": { background: "#fff",    color: "#08090B" },
    "ghost-white":   { background: "transparent", color: "#fff", borderColor: "rgba(255,255,255,0.38)" },
    "ghost-black":   { background: "transparent", color: "#08090B", borderColor: "#08090B" },
    "shopee":        { background: "#EE4D2D", color: "#fff" },
    "tokopedia":     { background: "#03AC0E", color: "#fff" },
    "whatsapp":      { background: "#25D366", color: "#fff" },
  }
  return (
    <a href={href} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined}
      onClick={handleClick}
      style={{ ...base, ...variants[variant] }}
      onMouseEnter={e => { const el = e.currentTarget; el.style.transform = "translateY(-2px)"; el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.25)" }}
      onMouseLeave={e => { const el = e.currentTarget; el.style.transform = "none"; el.style.boxShadow = "none" }}
    >{children}</a>
  )
}

/* ─────────────────────────── PRODUCT CARD ──────────────────────── */
function ProductCard({ p }: { p: Product }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "#fff", borderRadius: 3, overflow: "hidden",
        border: "1px solid #e6e6e4",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        transform: hov ? "translateY(-5px)" : "none",
        boxShadow: hov ? "0 20px 48px rgba(0,0,0,0.12)" : "0 2px 8px rgba(0,0,0,0.04)",
        display: "flex", flexDirection: "column",
      }}
    >
      <div style={{ position: "relative", overflow: "hidden", aspectRatio: "4/5", background: "#f0eeeb" }}>
        <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", transition: "transform 0.45s ease", transform: hov ? "scale(1.05)" : "scale(1)" }} />
        {p.badge && (
          <div style={{ position: "absolute", top: 12, left: 12, background: "#08090B", color: "#fff", padding: "4px 10px", fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: 2 }}>
            {p.badge}
          </div>
        )}
      </div>

      <div style={{ padding: "16px 16px 20px", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", color: "#B8BABD", textTransform: "uppercase", marginBottom: 6 }}>{p.category}</div>
        <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: "0.04em", color: "#08090B", margin: "0 0 8px", lineHeight: 1 }}>{p.name}</h3>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#666", lineHeight: 1.55, flex: 1, marginBottom: 12 }}>{p.desc}</p>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: "#08090B", marginBottom: 14, letterSpacing: "0.04em" }}>{p.price}</div>

        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <Link to={`/produk/${p.id}`} style={{ display: "block", textAlign: "center", background: "#08090B", color: "#fff", padding: "13px 28px", textDecoration: "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: "0.09em", borderRadius: 2, transition: "transform 0.2s, box-shadow 0.2s" }}
            onMouseEnter={e => { const el = e.currentTarget; el.style.transform = "translateY(-2px)"; el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.25)" }}
            onMouseLeave={e => { const el = e.currentTarget; el.style.transform = "none"; el.style.boxShadow = "none" }}
          >LIHAT DETAIL →</Link>
          {p.custom
            ? <Btn href={p.wa} variant="whatsapp" fullWidth target="_blank">CUSTOM VIA WHATSAPP</Btn>
            : <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                <a href={p.shopee} target="_blank" rel="noopener noreferrer" style={{ flex: 1, textAlign: "center", background: "#FEF0ED", color: "#EE4D2D", border: "1px solid #EE4D2D", padding: "9px 4px", textDecoration: "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: "0.06em", borderRadius: 2, whiteSpace: "nowrap" }}>SHOPEE</a>
                <a href={p.toped}  target="_blank" rel="noopener noreferrer" style={{ flex: 1, textAlign: "center", background: "#EDF9EE", color: "#03AC0E", border: "1px solid #03AC0E", padding: "9px 4px", textDecoration: "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: "0.06em", borderRadius: 2, whiteSpace: "nowrap" }}>TOKOPEDIA</a>
                <a href={p.lazada} target="_blank" rel="noopener noreferrer" style={{ flex: 1, textAlign: "center", background: "#ECEEFF", color: "#0F146D", border: "1px solid #0F146D", padding: "9px 4px", textDecoration: "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: "0.06em", borderRadius: 2, whiteSpace: "nowrap" }}>LAZADA</a>
              </div>
          }
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────── PRODUCT SECTION ───────────────────── */
function ProductSection() {
  const [filter, setFilter] = useState("all")
  const FILTERS = [
    { id: "all",       label: "ALL" },
    { id: "deker",     label: "DEKER SHINGUARD" },
    { id: "custom",    label: "CUSTOM" },
    { id: "anti-slip", label: "ANTI-SLIP SOCKS" },
  ]
  const list = filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.slug === filter)

  return (
    <section id="produk" style={{ background: "#fff", padding: "96px 32px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ marginBottom: 56 }}>
          <SectionLabel dark label="SHOP ZEIRO" />
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(52px, 6.5vw, 88px)", color: "#08090B", margin: "0 0 12px", letterSpacing: "0.02em", lineHeight: 0.92 }}>SHOP ZEIRO</h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 17, color: "#666", maxWidth: 420, lineHeight: 1.6, margin: 0 }}>Temukan gear yang siap menemani permainanmu.</p>
        </div>

        {/* Filter */}
        <div style={{ display: "flex", gap: 8, marginBottom: 44, flexWrap: "wrap" }}>
          {FILTERS.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              padding: "9px 20px", border: "1px solid " + (filter === f.id ? "#08090B" : "#d4d4d0"),
              background: filter === f.id ? "#08090B" : "transparent",
              color: filter === f.id ? "#fff" : "#08090B",
              borderRadius: 2, cursor: "pointer", fontFamily: "Inter, sans-serif",
              fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
              transition: "all 0.2s",
            }}>{f.label}</button>
          ))}
        </div>

        <div className="zs-product-grid">
          {list.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── SECTION LABEL ─────────────────────── */
function SectionLabel({ label, dark = false }: { label: string; dark?: boolean }) {
  const c = dark ? "#08090B" : "rgba(255,255,255,0.3)"
  const tc = dark ? "#B8BABD" : "#B8BABD"
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
      <div style={{ width: 28, height: 1.5, background: c }} />
      <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.18em", color: tc, fontWeight: 700, textTransform: "uppercase" }}>{label}</span>
    </div>
  )
}

/* ─────────────────────────── FEATURED PRODUCT ──────────────────── */
function FeaturedProduct() {
  return (
    <section style={{ background: "#F4F4F2", padding: "96px 32px", overflow: "hidden" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div className="zs-grid-2">
          {/* Image */}
          <div style={{ position: "relative" }}>
            <div style={{ borderRadius: 4, overflow: "hidden", background: "#e0dedb", aspectRatio: "3/4" }}>
              <img src={imgGlossyBlack} alt="Deker Zeiro Glossy Black" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ position: "absolute", top: -18, left: -18, width: 72, height: 72, border: "1.5px solid rgba(0,0,0,0.1)", borderRadius: 3, pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: 28, right: -20, background: "#08090B", color: "#fff", padding: "12px 20px", fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" }}>
              PERFORMANCE SERIES
            </div>
          </div>

          {/* Text */}
          <div>
            <SectionLabel dark label="FEATURED" />
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(44px, 5.5vw, 80px)", color: "#08090B", margin: "0 0 6px", letterSpacing: "0.02em", lineHeight: 0.92 }}>BUILT FOR THE GAME.</h2>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(28px, 3.5vw, 48px)", color: "#B8BABD", marginBottom: 28, letterSpacing: "0.04em", lineHeight: 1 }}>DEKER ZEIRO SERIES</div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: "#08090B", letterSpacing: "0.05em", lineHeight: 1.3, marginBottom: 28 }}>LIGHTWEIGHT.<br />SECURE.<br />READY.</div>

            {/* Varian selector */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: "#B8BABD", textTransform: "uppercase", marginBottom: 10 }}>PILIH VARIAN</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[
                  { label: "Glossy Black", price: "Rp 19.999", dot: "#1a1a1a" },
                  { label: "Doff Polos",   price: "Rp 22.000", dot: "#3a3a3a" },
                  { label: "Glossy White", price: "Rp 19.999", dot: "#f5f5f5", border: "#ccc" },
                  { label: "New Doff",     price: "Rp 23.999", dot: "#2a2a2a" },
                ].map((v, i) => (
                  <div key={v.label} style={{ display: "flex", alignItems: "center", gap: 7, border: `1px solid ${i === 0 ? "#08090B" : "#d4d4d0"}`, padding: "7px 12px", borderRadius: 2, background: i === 0 ? "#08090B" : "transparent" }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: v.dot, border: v.border ? `1px solid ${v.border}` : "none", flexShrink: 0 }} />
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: i === 0 ? "#fff" : "#333" }}>{v.label}</span>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: i === 0 ? "rgba(255,255,255,0.7)" : "#B8BABD" }}>{v.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: "#08090B", marginBottom: 28, letterSpacing: "0.04em" }}>Mulai Rp 19.999</div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 380 }}>
              {[
                { href: SHOPEE_URL, bg: "#EE4D2D", label: "BELI DI SHOPEE →" },
                { href: TOPED_URL,  bg: "#03AC0E", label: "BELI DI TOKOPEDIA →" },
                { href: LAZADA_URL, bg: "#0F146D", label: "BELI DI LAZADA →" },
              ].map(m => (
                <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: m.bg, color: "#fff", padding: "14px 20px", textDecoration: "none", borderRadius: 2 }}>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>Official ZEIRO Store</span>
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: "0.08em" }}>{m.label}</span>
                </a>
              ))}
              <Btn href={WA_URL} variant="ghost-black" fullWidth target="_blank">TANYA ADMIN</Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── CUSTOM SECTION ────────────────────── */
function CustomSection() {
  return (
    <section id="custom" style={{ background: "#08090B", padding: "100px 32px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1517747614396-d21a78b850e8?w=1600&h=900&fit=crop&auto=format)", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.07, filter: "grayscale(100%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #08090B 40%, rgba(8,9,11,0.82) 100%)" }} />

      <div style={{ position: "relative", maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <SectionLabel label="USP — DIFERENSIASI UTAMA" />
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(60px, 9vw, 112px)", color: "#fff", lineHeight: 0.9, letterSpacing: "0.02em", margin: "0 0 20px" }}>
            YOUR PHOTO.<br />YOUR IDENTITY.
          </h2>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(24px, 3.5vw, 44px)", color: "#B8BABD", letterSpacing: "0.04em", marginBottom: 22 }}>DEKER CUSTOM FOTO</div>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 17, color: "rgba(255,255,255,0.58)", maxWidth: 540, margin: "0 auto", lineHeight: 1.75 }}>
            Buat deker yang lebih personal dengan desain yang mencerminkan karakter kamu, tim kamu, atau identitas pilihanmu.
          </p>
        </div>

        {/* Options */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 60 }}>
          {["FOTO", "NAMA", "NOMOR", "LOGO TIM", "DESAIN CUSTOM"].map(o => (
            <div key={o} style={{ border: "1px solid rgba(255,255,255,0.18)", padding: "8px 18px", color: "rgba(255,255,255,0.8)", fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", borderRadius: 2 }}>{o}</div>
          ))}
        </div>

        {/* Process */}
        <div className="zs-grid-4" style={{ marginBottom: 60 }}>
          {[
            { n: "01", t: "KIRIM REFERENSI", d: "Kirim foto, desain, atau referensi kepada tim ZEIRO SPORT via WhatsApp." },
            { n: "02", t: "DESIGN",          d: "Tim kami mempersiapkan desain sesuai referensi yang kamu kirimkan." },
            { n: "03", t: "KONFIRMASI",       d: "Kamu konfirmasi desain final sebelum proses produksi dimulai." },
            { n: "04", t: "PRODUKSI",         d: "Deker custom diproduksi dan siap dikirimkan kepadamu." },
          ].map((s, i) => (
            <div key={i} style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24 }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 52, color: "rgba(255,255,255,0.08)", lineHeight: 1, marginBottom: 12 }}>{s.n}</div>
              <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: "#fff", letterSpacing: "0.06em", margin: "0 0 10px" }}>{s.t}</h4>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "rgba(255,255,255,0.48)", lineHeight: 1.65, margin: 0 }}>{s.d}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <Btn href={WA_URL} variant="primary-white" target="_blank">CUSTOM VIA WHATSAPP →</Btn>
          <div style={{ marginTop: 14, fontFamily: "Inter, sans-serif", fontSize: 13, color: "rgba(255,255,255,0.35)", letterSpacing: "0.06em" }}>0858-7929-4286</div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── WHY ZEIRO ─────────────────────────── */
function WhyZeiro() {
  const items = [
    { icon: "⬡", title: "FOOTBALL FOCUSED",      desc: "Produk dengan fokus pada kebutuhan pemain sepak bola." },
    { icon: "◈", title: "LIGHTWEIGHT",            desc: "Nyaman digunakan untuk aktivitas sepak bola tanpa mengganggu pergerakan." },
    { icon: "◆", title: "MODERN DESIGN",          desc: "Desain modern dengan karakter kuat ZEIRO SPORT." },
    { icon: "⬢", title: "CUSTOM READY",           desc: "Pilihan custom untuk kebutuhan personal dan tim." },
    { icon: "◇", title: "DIRECT FROM PRODUCER",   desc: "Produk langsung dari produsen, tanpa perantara." },
    { icon: "▷", title: "EASY TO ORDER",          desc: "Produk reguler tersedia di Shopee dan Tokopedia. Mudah, cepat, aman." },
  ]
  return (
    <section style={{ background: "#F4F4F2", padding: "96px 32px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ marginBottom: 60 }}>
          <SectionLabel dark label="BRAND VALUES" />
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(52px, 6.5vw, 88px)", color: "#08090B", margin: 0, letterSpacing: "0.02em", lineHeight: 0.92 }}>WHY ZEIRO?</h2>
        </div>
        <div className="zs-grid-3 zs-why-grid">
          {items.map((it, i) => (
            <div key={i} className="zs-why-item"
              onMouseEnter={e => (e.currentTarget.style.background = "#f8f7f5")}
              onMouseLeave={e => (e.currentTarget.style.background = "#fff")}
            >
              <div style={{ fontSize: 18, color: "#08090B", marginBottom: 14 }}>{it.icon}</div>
              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 21, color: "#08090B", margin: "0 0 10px", letterSpacing: "0.04em" }}>{it.title}</h3>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#666", lineHeight: 1.65, margin: 0 }}>{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── MARKETPLACE ───────────────────────── */
function MarketplaceSection() {
  return (
    <section style={{ background: "#08090B", padding: "96px 32px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(52px, 6.5vw, 88px)", color: "#fff", margin: "0 0 14px", letterSpacing: "0.02em", lineHeight: 0.92 }}>SHOP ZEIRO YOUR WAY</h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 17, color: "#B8BABD", maxWidth: 480, margin: "0 auto", lineHeight: 1.65 }}>
            Pilih platform belanja favoritmu. Produk ZEIRO SPORT tersedia melalui official marketplace kami.
          </p>
        </div>
        {/* Top row: Shopee + Tokopedia */}
        <div className="zs-marketplace-grid" style={{ marginBottom: 16 }}>
          {[
            { name: "SHOPEE",    desc: "Temukan koleksi ZEIRO SPORT di official store kami.",                          color: "#EE4D2D", href: SHOPEE_URL, cta: "KUNJUNGI SHOPEE →" },
            { name: "TOKOPEDIA", desc: "Belanja produk ZEIRO SPORT melalui official store kami di Tokopedia.",         color: "#03AC0E", href: TOPED_URL,  cta: "KUNJUNGI TOKOPEDIA →" },
          ].map(m => (
            <div key={m.name} style={{ border: `1px solid ${m.color}44`, padding: "44px 36px", borderRadius: 4, transition: "border-color 0.3s, background 0.3s" }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = m.color; el.style.background = `${m.color}06` }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = `${m.color}44`; el.style.background = "transparent" }}
            >
              <div style={{ display: "inline-block", background: `${m.color}18`, border: `1px solid ${m.color}44`, padding: "4px 12px", marginBottom: 20, borderRadius: 2 }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", color: m.color, textTransform: "uppercase" }}>OFFICIAL STORE</span>
              </div>
              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(40px, 4.5vw, 60px)", color: "#fff", margin: "0 0 12px", letterSpacing: "0.04em", lineHeight: 1 }}>{m.name}</h3>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#B8BABD", lineHeight: 1.65, marginBottom: 28 }}>{m.desc}</p>
              <a href={m.href} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: m.color, color: "#fff", padding: "14px 28px", textDecoration: "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: "0.08em", borderRadius: 2, transition: "transform 0.2s, box-shadow 0.2s" }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.transform = "translateY(-2px)"; el.style.boxShadow = `0 8px 24px ${m.color}44` }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.transform = "none"; el.style.boxShadow = "none" }}
              >{m.cta}</a>
            </div>
          ))}
        </div>

        {/* Bottom row: Lazada + TikTok Shop */}
        <div className="zs-marketplace-grid">
          {[
            { name: "LAZADA",      desc: "Produk ZEIRO SPORT juga tersedia di Lazada melalui official store kami.", color: "#0F146D", href: LAZADA_URL, cta: "KUNJUNGI LAZADA →" },
            { name: "TIKTOK SHOP", desc: "Ikuti dan belanja langsung dari TikTok Shop official ZEIRO SPORT.",       color: "#fff",    href: TIKTOK_URL, cta: "KUNJUNGI TIKTOK →", dark: true },
          ].map(m => (
            <div key={m.name} style={{ border: `1px solid ${m.dark ? "rgba(255,255,255,0.15)" : m.color + "44"}`, padding: "36px 36px", borderRadius: 4, transition: "border-color 0.3s, background 0.3s", display: "flex", alignItems: "center", gap: 32, flexWrap: "wrap" }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = m.dark ? "rgba(255,255,255,0.4)" : m.color; el.style.background = m.dark ? "rgba(255,255,255,0.04)" : `${m.color}06` }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = m.dark ? "rgba(255,255,255,0.15)" : `${m.color}44`; el.style.background = "transparent" }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ display: "inline-block", background: m.dark ? "rgba(255,255,255,0.08)" : `${m.color}18`, border: `1px solid ${m.dark ? "rgba(255,255,255,0.15)" : m.color + "44"}`, padding: "4px 12px", marginBottom: 14, borderRadius: 2 }}>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", color: m.dark ? "#B8BABD" : m.color, textTransform: "uppercase" }}>OFFICIAL STORE</span>
                </div>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(32px, 3.5vw, 48px)", color: "#fff", margin: "0 0 10px", letterSpacing: "0.04em", lineHeight: 1 }}>{m.name}</h3>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#B8BABD", lineHeight: 1.6, margin: 0 }}>{m.desc}</p>
              </div>
              <a href={m.href} target="_blank" rel="noopener noreferrer" style={{ flexShrink: 0, display: "inline-block", background: m.dark ? "#fff" : m.color, color: m.dark ? "#08090B" : "#fff", padding: "13px 24px", textDecoration: "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: "0.08em", borderRadius: 2, whiteSpace: "nowrap", transition: "transform 0.2s, box-shadow 0.2s" }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.transform = "translateY(-2px)"; el.style.boxShadow = "0 8px 24px rgba(255,255,255,0.12)" }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.transform = "none"; el.style.boxShadow = "none" }}
              >{m.cta}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── TEAM ORDER ────────────────────────── */
function TeamOrder() {
  return (
    <section style={{ background: "#17181B", padding: "100px 32px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=1400&h=700&fit=crop&auto=format)", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.06, filter: "grayscale(100%)" }} />
      <div style={{ position: "relative", maxWidth: 1440, margin: "0 auto", textAlign: "center" }}>
        <SectionLabel label="BULK ORDER" />
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(60px, 8vw, 108px)", color: "#fff", lineHeight: 0.9, letterSpacing: "0.02em", margin: "0 0 22px" }}>GEAR UP<br />YOUR TEAM</h2>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 18, color: "#B8BABD", maxWidth: 500, margin: "0 auto 48px", lineHeight: 1.7 }}>
          Butuh perlengkapan untuk tim, akademi, komunitas, atau pembelian dalam jumlah banyak?
        </p>
        <Btn href={WA_URL} variant="primary-white" target="_blank">KONSULTASI VIA WHATSAPP →</Btn>
        <div style={{ marginTop: 14, fontFamily: "Inter, sans-serif", fontSize: 13, color: "rgba(255,255,255,0.35)", letterSpacing: "0.06em" }}>0858-7929-4286</div>
      </div>
    </section>
  )
}

/* ─────────────────────────── SOCIAL PROOF ──────────────────────── */
function SocialProof() {
  return (
    <section style={{ background: "#fff", padding: "96px 32px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ marginBottom: 48 }}>
          <SectionLabel dark label="REVIEWS" />
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(52px, 6vw, 80px)", color: "#08090B", margin: 0, letterSpacing: "0.02em", lineHeight: 0.92 }}>TRUSTED BY<br />PLAYERS</h2>
        </div>
        <div className="zs-grid-3">
          {[
            {
              name: "Rizky A.",
              location: "Surabaya",
              stars: 5,
              text: "Jujur awalnya ragu beli deker harga segini, takut kualitasnya asal-asalan. Eh ternyata diluar ekspektasi banget. Bahannya solid, nggak goyang waktu dipake latihan. Udah 2 bulan pake, kondisinya masih kayak baru. Worth it banget!",
              product: "Deker Glossy Black",
            },
            {
              name: "Fajar N.",
              location: "Karanganyar",
              stars: 5,
              text: "Pesan custom buat tim futsal gue, desainnya sesuai banget sama yang gue minta. Prosesnya cepet, adminnya responsif, nggak perlu bolak-balik revisi. Temen-temen satu tim semua suka, malah pada minta pesan lagi buat musim depan.",
              product: "Deker Custom Foto",
            },
            {
              name: "Dimas P.",
              location: "Solo",
              stars: 5,
              text: "Kaos kakinya enak banget, kaki nggak geser-geser di dalam sepatu padahal udah main 2 babak full. Biasanya kaki gue gampang lecet, tapi ini aman. Sama deker glossy white-nya juga bagus, keliatan bersih di lapangan.",
              product: "Kaos Kaki + Deker Glossy White",
            },
          ].map((r, i) => (
            <div key={i} style={{ background: "#F4F4F2", padding: "36px 28px", borderRadius: 3, display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Stars */}
              <div style={{ display: "flex", gap: 3 }}>
                {Array.from({ length: r.stars }).map((_, s) => (
                  <span key={s} style={{ color: "#F5A623", fontSize: 16 }}>★</span>
                ))}
              </div>
              {/* Quote */}
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#333", lineHeight: 1.75, margin: 0, flex: 1 }}>
                "{r.text}"
              </p>
              {/* Divider */}
              <div style={{ height: 1, background: "#e0dedb" }} />
              {/* Product tag */}
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#B8BABD", textTransform: "uppercase" }}>{r.product}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── INSTAGRAM ─────────────────────────── */
const IG_IMGS = [
  "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1517747614396-d21a78b850e8?w=400&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=400&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1543351611-58f69d7c1781?w=400&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1603544676595-79ccb8d421bf?w=400&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1625622176712-7b8be24e2aee?w=400&h=400&fit=crop&auto=format",
]

function InstagramSection() {
  return (
    <section style={{ background: "#08090B", padding: "96px 32px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <SectionLabel label="INSTAGRAM" />
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(52px, 6.5vw, 88px)", color: "#fff", margin: "0 0 6px", letterSpacing: "0.02em", lineHeight: 0.92 }}>FOLLOW THE GAME</h2>
          <a href={IG_URL} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "Inter, sans-serif", fontSize: 16, color: "#B8BABD", textDecoration: "none", fontWeight: 500 }}>@zeirosport</a>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "rgba(255,255,255,0.45)", marginTop: 10, lineHeight: 1.55 }}>Lihat produk terbaru, custom design, dan aktivitas ZEIRO SPORT.</p>
        </div>

        <div className="zs-instagram-grid">
          {IG_IMGS.map((src, i) => (
            <div key={i} style={{ aspectRatio: "1", overflow: "hidden", position: "relative", background: "#17181B" }}
              onMouseEnter={e => {
                const img = e.currentTarget.querySelector("img") as HTMLImageElement
                const ov  = e.currentTarget.querySelector(".ov") as HTMLElement
                if (img) img.style.transform = "scale(1.08)"
                if (ov)  ov.style.opacity = "1"
              }}
              onMouseLeave={e => {
                const img = e.currentTarget.querySelector("img") as HTMLImageElement
                const ov  = e.currentTarget.querySelector(".ov") as HTMLElement
                if (img) img.style.transform = "scale(1)"
                if (ov)  ov.style.opacity = "0"
              }}
            >
              <img src={src} alt={`ZEIRO SPORT ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(40%)", transition: "transform 0.4s ease" }} />
              <div className="ov" style={{ position: "absolute", inset: 0, background: "rgba(8,9,11,0.5)", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity 0.3s" }}>
                <span style={{ color: "#fff", fontSize: 22 }}>♥</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <Btn href={IG_URL} variant="ghost-white" target="_blank">FOLLOW @ZEIROSPORT →</Btn>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── ABOUT ─────────────────────────────── */
function AboutSection() {
  return (
    <section id="tentang" style={{ background: "#F4F4F2", padding: "96px 32px", overflow: "hidden" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div className="zs-grid-2">
          <div>
            <SectionLabel dark label="ABOUT" />
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(52px, 6.5vw, 88px)", color: "#08090B", margin: "0 0 24px", letterSpacing: "0.02em", lineHeight: 0.92 }}>BUILT FROM<br />FOOTBALL.</h2>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 17, color: "#444", lineHeight: 1.85, marginBottom: 40 }}>
              ZEIRO SPORT hadir untuk menyediakan perlengkapan football yang menggabungkan fungsi, kenyamanan, dan karakter. Kami menghadirkan produk untuk pemain yang ingin tampil percaya diri dan tetap nyaman saat bermain.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {["Produsen Deker & Perlengkapan Football", "Berbasis di Karanganyar, Jawa Tengah"].map((txt, i) => (
                <div key={i} style={{ borderLeft: "2px solid #08090B", paddingLeft: 16 }}>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#555", lineHeight: 1.55, margin: 0, fontWeight: 500 }}>{txt}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ aspectRatio: "4/5", background: "#e0dedb", borderRadius: 4, overflow: "hidden" }}>
            <img src="https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=800&h=1000&fit=crop&auto=format" alt="ZEIRO SPORT football" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(30%)" }} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── LOCATION ──────────────────────────── */
const GMAPS_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3954.0!2d111.1167!3d-7.6833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5f7b4b4b4b4b%3A0x0!2sJumapolo%2C%20Karanganyar%2C%20Jawa%20Tengah!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
const GMAPS_LINK  = "https://maps.google.com/?q=Jumapolo,Kabupaten+Karanganyar,Jawa+Tengah+57783,Indonesia"

function LocationSection() {
  return (
    <section style={{ background: "#17181B", padding: "96px 32px 0" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <SectionLabel label="LOCATION" />
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(52px, 6.5vw, 88px)", color: "#fff", margin: "0 0 12px", letterSpacing: "0.02em", lineHeight: 0.92 }}>VISIT ZEIRO SPORT</h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 17, color: "#B8BABD", maxWidth: 420, margin: "0 auto", lineHeight: 1.65 }}>ZEIRO SPORT berlokasi di Kabupaten Karanganyar, Jawa Tengah.</p>
        </div>

        <div className="zs-location-grid" style={{ marginBottom: 0 }}>
          {/* Address */}
          <div style={{ border: "1px solid rgba(255,255,255,0.08)", padding: "36px 28px", borderRadius: "4px 4px 0 0" }}>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", color: "#B8BABD", textTransform: "uppercase", marginBottom: 16 }}>ALAMAT LENGKAP</div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#fff", lineHeight: 1.85, margin: "0 0 24px" }}>
              Sembuh, RT.04/RW.06,<br />Sembuh, Jatirejo,<br />Kec. Jumapolo,<br />Kabupaten Karanganyar,<br />Jawa Tengah 57783, Indonesia
            </p>
            <a href={GMAPS_LINK} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", border: "1px solid rgba(255,255,255,0.28)", color: "#fff", padding: "12px 22px", textDecoration: "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: "0.08em", borderRadius: 2, transition: "border-color 0.2s, background 0.2s" }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = "#fff"; el.style.background = "rgba(255,255,255,0.06)" }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = "rgba(255,255,255,0.28)"; el.style.background = "transparent" }}
            >BUKA DI GOOGLE MAPS →</a>
          </div>
          {/* WhatsApp */}
          <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderLeft: "none", padding: "36px 28px" }}>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", color: "#B8BABD", textTransform: "uppercase", marginBottom: 16 }}>WHATSAPP ADMIN</div>
            <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: "#fff", margin: "0 0 10px", letterSpacing: "0.04em" }}>0858-7929-4286</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#B8BABD", lineHeight: 1.55, marginBottom: 24 }}>Konsultasi produk, custom order, dan pertanyaan lainnya.</p>
            <Btn href={WA_URL} variant="whatsapp" target="_blank">CHAT SEKARANG →</Btn>
          </div>
          {/* Instagram */}
          <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderLeft: "none", padding: "36px 28px" }}>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", color: "#B8BABD", textTransform: "uppercase", marginBottom: 16 }}>INSTAGRAM</div>
            <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, color: "#fff", margin: "0 0 10px", letterSpacing: "0.04em" }}>@zeirosport</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#B8BABD", lineHeight: 1.55, marginBottom: 24 }}>Ikuti kami untuk update produk terbaru dan konten ZEIRO SPORT.</p>
            <Btn href={IG_URL} variant="ghost-white" target="_blank">FOLLOW →</Btn>
          </div>
        </div>

        {/* Google Maps embed */}
        <div style={{ position: "relative", overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {/* Overlay label */}
          <div style={{ position: "absolute", top: 20, left: 20, zIndex: 10, background: "rgba(8,9,11,0.88)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.1)", padding: "14px 20px", borderRadius: 4 }}>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "0.16em", color: "#B8BABD", textTransform: "uppercase", marginBottom: 6 }}>LOKASI KAMI</div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: "#fff", letterSpacing: "0.04em", marginBottom: 4 }}>ZEIRO SPORT</div>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#B8BABD" }}>Jumapolo, Karanganyar — Jawa Tengah</div>
          </div>
          <iframe
            title="Lokasi ZEIRO SPORT — Jumapolo, Karanganyar, Jawa Tengah"
            src={GMAPS_EMBED}
            width="100%"
            height="420"
            style={{ border: "none", display: "block", filter: "grayscale(85%) invert(92%) contrast(90%)", opacity: 0.85 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            aria-label="Peta lokasi ZEIRO SPORT di Jumapolo, Kabupaten Karanganyar, Jawa Tengah"
          />
          {/* Bottom gradient fade into footer */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 80, background: "linear-gradient(transparent, #17181B)", pointerEvents: "none" }} />
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── FAQ ───────────────────────────────── */
const FAQS = [
  { q: "Apa saja produk ZEIRO SPORT?", a: "ZEIRO SPORT menyediakan Deker Shinguard, Deker Zeiro Mini, Deker Custom Foto, dan Kaos Kaki Anti Slip — semua dirancang khusus untuk pemain sepak bola." },
  { q: "Apakah produk tersedia di Shopee?", a: "Ya, produk ZEIRO SPORT tersedia di Shopee melalui official store kami. Kunjungi toko Shopee untuk melihat koleksi lengkap dan harga terkini." },
  { q: "Apakah produk tersedia di Tokopedia?", a: "Ya, produk ZEIRO SPORT tersedia di Tokopedia melalui official store kami. Kunjungi toko Tokopedia untuk melihat koleksi lengkap." },
  { q: "Bagaimana cara membeli produk?", a: "Produk reguler dapat dibeli langsung melalui Shopee atau Tokopedia. Untuk produk custom, hubungi WhatsApp Admin kami di 0858-7929-4286." },
  { q: "Apakah bisa custom deker?", a: "Ya! ZEIRO SPORT menyediakan layanan Deker Custom Foto. Kamu bisa custom dengan foto, nama, nomor, logo tim, atau desain pilihan sendiri." },
  { q: "Bagaimana proses custom deker?", a: "Kirim referensi via WhatsApp → Tim kami siapkan desain → Kamu konfirmasi → Produksi dimulai. Hubungi 0858-7929-4286 untuk memulai." },
  { q: "Apakah bisa order untuk tim?", a: "Ya, ZEIRO SPORT melayani pembelian untuk tim, akademi, dan komunitas. Hubungi WhatsApp Admin untuk konsultasi bulk order." },
  { q: "Bagaimana cara mengetahui harga produk?", a: "Harga tersedia di halaman produk di Shopee dan Tokopedia. Untuk custom dan bulk order, hubungi WhatsApp Admin di 0858-7929-4286." },
]

function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="faq" style={{ background: "#fff", padding: "96px 32px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div className="zs-faq-grid">
          <div>
            <SectionLabel dark label="FAQ" />
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px, 5vw, 72px)", color: "#08090B", margin: "0 0 20px", letterSpacing: "0.02em", lineHeight: 0.92 }}>PERTANYAAN<br />UMUM</h2>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#666", lineHeight: 1.7, marginBottom: 28 }}>Tidak menemukan jawaban? Hubungi kami via WhatsApp.</p>
            <Btn href={WA_URL} variant="ghost-black" target="_blank">CHAT ADMIN →</Btn>
          </div>

          <div>
            {FAQS.map((f, i) => (
              <div key={i} style={{ borderBottom: "1px solid #e6e6e4" }}>
                <button onClick={() => setOpen(open === i ? null : i)} style={{ width: "100%", textAlign: "left", background: "none", border: "none", cursor: "pointer", padding: "22px 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 16, fontWeight: 600, color: "#08090B", lineHeight: 1.4 }}>{f.q}</span>
                  <span style={{ fontSize: 22, color: "#B8BABD", transition: "transform 0.3s", transform: open === i ? "rotate(45deg)" : "rotate(0)", flexShrink: 0 }}>+</span>
                </button>
                <div style={{ overflow: "hidden", maxHeight: open === i ? "600px" : "0", transition: "max-height 0.4s ease", paddingBottom: open === i ? 22 : 0 }}>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#555", lineHeight: 1.75, margin: 0 }}>{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── FINAL CTA ─────────────────────────── */
function FinalCTA() {
  return (
    <section style={{ background: "#08090B", padding: "120px 32px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: "-4%", top: "50%", transform: "translateY(-50%)", fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(120px, 22vw, 360px)", color: "rgba(255,255,255,0.025)", lineHeight: 1, userSelect: "none", letterSpacing: "-0.04em", pointerEvents: "none" }}>READY</div>
      <div style={{ position: "relative", maxWidth: 1440, margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(64px, 10vw, 128px)", color: "#fff", lineHeight: 0.88, letterSpacing: "0.02em", margin: "0 0 18px" }}>READY TO PLAY?</h2>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 18, color: "#B8BABD", marginBottom: 64, letterSpacing: "0.04em" }}>Gear up with ZEIRO SPORT.</p>
        <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { tag: "SHOP SHOPEE",      href: SHOPEE_URL, v: "shopee"     as BtnVariant, cta: "BELI DI SHOPEE →",    t: "_blank" },
            { tag: "SHOP TOKOPEDIA",   href: TOPED_URL,  v: "tokopedia"  as BtnVariant, cta: "BELI DI TOKOPEDIA →", t: "_blank" },
            { tag: "SHOP LAZADA",      href: LAZADA_URL, v: "primary-white" as BtnVariant, cta: "BELI DI LAZADA →", t: "_blank" },
            { tag: "TIKTOK SHOP",      href: TIKTOK_URL, v: "ghost-white" as BtnVariant, cta: "TIKTOK SHOP →",     t: "_blank" },
            { tag: "CUSTOM / CONSULT", href: WA_URL,     v: "ghost-white" as BtnVariant, cta: "CHAT WHATSAPP →",   t: "_blank" },
          ].map(c => (
            <div key={c.tag} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.16em", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginBottom: 12 }}>{c.tag}</div>
              <Btn href={c.href} variant={c.v} target={c.t}>{c.cta}</Btn>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── FOOTER ────────────────────────────── */
function Footer() {
  const cols: { head: string; items: { label: string; href?: string; section?: string; hc?: string }[] }[] = [
    { head: "NAVIGATE", items: [
      { label: "Home",         section: "hero" },
      { label: "Produk",       section: "produk" },
      { label: "Custom",       section: "custom" },
      { label: "Tentang Kami", section: "tentang" },
      { label: "FAQ",          section: "faq" },
    ]},
    { head: "SHOP", items: [
      { label: "Shopee",    href: SHOPEE_URL, hc: "#EE4D2D" },
      { label: "Tokopedia", href: TOPED_URL,  hc: "#03AC0E" },
      { label: "Lazada",    href: LAZADA_URL, hc: "#6B74FF" },
      { label: "TikTok",    href: TIKTOK_URL, hc: "#fff"    },
    ]},
    { head: "CONTACT", items: [
      { label: "0858-7929-4286", href: WA_URL },
      { label: "@zeirosport",    href: IG_URL },
    ]},
  ]

  return (
    <footer style={{ background: "#08090B", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "60px 32px 28px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div className="zs-footer-grid">
          {/* Brand col */}
          <div>
            <ZeiroLogo white visibleH={44} />
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#B8BABD", marginTop: 16, lineHeight: 1.55, maxWidth: 260 }}>FOOTBALL EQUIPMENT FOR THE GAME.</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 18, lineHeight: 1.85 }}>
              Sembuh, RT.04/RW.06, Sembuh,<br />Jatirejo, Kec. Jumapolo,<br />Kab. Karanganyar, Jawa Tengah 57783
            </p>
          </div>
          {/* Nav cols */}
          {cols.map(col => (
            <div key={col.head}>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", color: "#B8BABD", textTransform: "uppercase", marginBottom: 20 }}>{col.head}</div>
              {col.items.map(it => {
                const itemStyle: React.CSSProperties = { display: "block", fontFamily: "Inter, sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)", marginBottom: 11, transition: "color 0.2s" }
                const hover = {
                  enter: (e: React.MouseEvent<HTMLElement>) => (e.currentTarget.style.color = it.hc || "#fff"),
                  leave: (e: React.MouseEvent<HTMLElement>) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)"),
                }
                if (it.section) {
                  return (
                    <button key={it.label} onClick={() => scrollToSection(it.section!)}
                      style={{ ...itemStyle, background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: 0 }}
                      onMouseEnter={hover.enter} onMouseLeave={hover.leave}
                    >{it.label}</button>
                  )
                }
                return (
                  <a key={it.label} href={it.href ?? "#"} target="_blank" rel="noopener noreferrer"
                    style={{ ...itemStyle, textDecoration: "none" }}
                    onMouseEnter={hover.enter} onMouseLeave={hover.leave}
                  >{it.label}</a>
                )
              })}
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 22, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.28)", margin: 0 }}>© 2026 ZEIRO SPORT. All Rights Reserved.</p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.28)", margin: 0, letterSpacing: "0.1em" }}>FOOTBALL EQUIPMENT — PERLENGKAPAN SEPAK BOLA</p>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────── FLOATING ACTIONS ──────────────────── */
function FloatingActions() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 200, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 }}>
      {expanded && (
        <>
          <a href={SHOPEE_URL} target="_blank" rel="noopener noreferrer" className="zs-float-item" style={{ display: "flex", alignItems: "center", gap: 8, background: "#EE4D2D", color: "#fff", padding: "10px 18px", borderRadius: 40, textDecoration: "none", fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 16px rgba(238,77,45,0.45)", whiteSpace: "nowrap" }}>Shopee →</a>
          <a href={TOPED_URL}  target="_blank" rel="noopener noreferrer" className="zs-float-item" style={{ display: "flex", alignItems: "center", gap: 8, background: "#03AC0E", color: "#fff", padding: "10px 18px", borderRadius: 40, textDecoration: "none", fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 16px rgba(3,172,14,0.45)", whiteSpace: "nowrap" }}>Tokopedia →</a>
          <a href={LAZADA_URL} target="_blank" rel="noopener noreferrer" className="zs-float-item" style={{ display: "flex", alignItems: "center", gap: 8, background: "#0F146D", color: "#fff", padding: "10px 18px", borderRadius: 40, textDecoration: "none", fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 16px rgba(15,20,109,0.55)", whiteSpace: "nowrap" }}>Lazada →</a>
          <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="zs-float-item" style={{ display: "flex", alignItems: "center", gap: 8, background: "#010101", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", padding: "10px 18px", borderRadius: 40, textDecoration: "none", fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 16px rgba(0,0,0,0.5)", whiteSpace: "nowrap" }}>TikTok →</a>
          <a href={WA_URL}     target="_blank" rel="noopener noreferrer" className="zs-float-item" style={{ display: "flex", alignItems: "center", gap: 8, background: "#25D366", color: "#fff", padding: "10px 18px", borderRadius: 40, textDecoration: "none", fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 16px rgba(37,211,102,0.45)", whiteSpace: "nowrap" }}>WhatsApp →</a>
        </>
      )}
      <button onClick={() => setExpanded(v => !v)} style={{
        width: 52, height: 52, borderRadius: "50%", background: "#08090B", color: "#fff",
        border: "1px solid rgba(255,255,255,0.2)", fontSize: 24, cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
        transition: "transform 0.25s ease",
        transform: expanded ? "rotate(45deg)" : "rotate(0)",
      }}>+</button>
    </div>
  )
}

/* ─────────────────────────── APP ───────────────────────────────── */
export default function App() {
  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />
      <Hero />
      <TrustStrip />
      <ProductSection />
      <FeaturedProduct />
      <CustomSection />
      <WhyZeiro />
      <MarketplaceSection />
      <TeamOrder />
      <SocialProof />
      <InstagramSection />
      <AboutSection />
      <LocationSection />
      <FAQ />
      <FinalCTA />
      <Footer />
      <FloatingActions />
    </div>
  )
}
