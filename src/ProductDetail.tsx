import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { PRODUCTS, type Product } from './products'
import logoImg from './imports/ChatGPT_Image_12_Agu_2026__18.56.28.png'

const WA_URL = `https://wa.me/6285879294286?text=Halo%20ZEIRO%20SPORT%2C%20saya%20ingin%20bertanya%20tentang%20produk.`

/* ─── Logo — crop black padding from PNG ─── */
const LOGO = { ratio: 1456/816, ch: 0.24, cw: 0.88, pt: 0.38, pl: 0.06 }

function ZeiroLogo({ white = false, visibleH = 36 }: { white?: boolean; visibleH?: number }) {
  const imgH = visibleH / LOGO.ch
  const imgW = imgH * LOGO.ratio
  return (
    <div style={{ height: visibleH, width: imgW * LOGO.cw, overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
      <img
        src={logoImg}
        alt="ZEIRO SPORT"
        style={{
          position: 'absolute',
          height: imgH,
          width: 'auto',
          top:  -imgH * LOGO.pt,
          left: -imgW * LOGO.pl,
          filter: white ? 'none' : 'invert(1)',
          userSelect: 'none',
          pointerEvents: 'none',
        } as React.CSSProperties}
      />
    </div>
  )
}

/* ─── Marketplace button ─── */
function MktBtn({
  href, bg, label, sub,
}: { href: string; bg: string; label: string; sub: string }) {
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: bg, color: '#fff',
        padding: '16px 24px', textDecoration: 'none', borderRadius: 3,
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={e => { const el = e.currentTarget; el.style.transform = 'translateY(-2px)'; el.style.boxShadow = `0 8px 24px ${bg}66` }}
      onMouseLeave={e => { const el = e.currentTarget; el.style.transform = 'none'; el.style.boxShadow = 'none' }}
    >
      <div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.8, marginBottom: 2 }}>{sub}</div>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: '0.08em' }}>{label}</div>
      </div>
      <span style={{ fontSize: 22 }}>→</span>
    </a>
  )
}

/* ─── Image zoom viewer ─── */
function ImageViewer({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0)
  const [zoomed, setZoomed] = useState(false)

  return (
    <div>
      {/* Main image */}
      <div
        onClick={() => setZoomed(true)}
        style={{
          position: 'relative', borderRadius: 4, overflow: 'hidden',
          background: '#f0eeeb', aspectRatio: '1 / 1', cursor: 'zoom-in',
          marginBottom: images.length > 1 ? 12 : 0,
        }}
      >
        <img
          src={images[active]}
          alt={name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', transition: 'opacity 0.2s' }}
        />
        <div style={{ position: 'absolute', bottom: 12, right: 12, background: 'rgba(8,9,11,0.7)', color: '#fff', padding: '4px 10px', borderRadius: 2, fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em' }}>
          KLIK UNTUK ZOOM
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div style={{ display: 'flex', gap: 8 }}>
          {images.map((src, i) => (
            <div
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: 72, height: 72, borderRadius: 3, overflow: 'hidden',
                border: `2px solid ${active === i ? '#08090B' : 'transparent'}`,
                cursor: 'pointer', background: '#f0eeeb', flexShrink: 0,
                transition: 'border-color 0.2s',
              }}
            >
              <img src={src} alt={`${name} ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {zoomed && (
        <div
          onClick={() => setZoomed(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'rgba(0,0,0,0.92)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', cursor: 'zoom-out',
          }}
        >
          <img
            src={images[active]}
            alt={name}
            style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain', borderRadius: 4 }}
          />
          <button
            onClick={() => setZoomed(false)}
            style={{ position: 'absolute', top: 24, right: 24, background: 'none', border: 'none', color: '#fff', fontSize: 32, cursor: 'pointer', lineHeight: 1 }}
          >×</button>
        </div>
      )}
    </div>
  )
}

/* ─── Navbar (detail page) ─── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      backgroundColor: scrolled ? 'rgba(8,9,11,0.94)' : '#08090B',
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
      borderBottom: '1px solid rgba(255,255,255,0.07)',
      transition: 'background 0.3s',
    }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>
        <Link to="/" style={{ textDecoration: 'none' }}><ZeiroLogo white /></Link>
        <Link to="/#produk" style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#B8BABD', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', transition: 'color 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
          onMouseLeave={e => (e.currentTarget.style.color = '#B8BABD')}
        >
          <span style={{ fontSize: 18, lineHeight: 1 }}>←</span> SEMUA PRODUK
        </Link>
      </div>
    </nav>
  )
}

/* ─── Related products ─── */
function RelatedCard({ p }: { p: Product }) {
  const [hov, setHov] = useState(false)
  return (
    <Link
      to={`/produk/${p.id}`}
      style={{ textDecoration: 'none' }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div style={{
        background: '#fff', borderRadius: 3, overflow: 'hidden',
        border: '1px solid #e6e6e4',
        transition: 'transform 0.25s, box-shadow 0.25s',
        transform: hov ? 'translateY(-4px)' : 'none',
        boxShadow: hov ? '0 16px 40px rgba(0,0,0,0.1)' : '0 2px 8px rgba(0,0,0,0.04)',
      }}>
        <div style={{ aspectRatio: '1', overflow: 'hidden', background: '#f0eeeb' }}>
          <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov ? 'scale(1.05)' : 'scale(1)' }} />
        </div>
        <div style={{ padding: '14px 14px 18px' }}>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', color: '#B8BABD', textTransform: 'uppercase', marginBottom: 5 }}>{p.category}</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: '0.04em', color: '#08090B', lineHeight: 1, marginBottom: 6 }}>{p.name}</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, color: '#08090B', letterSpacing: '0.04em' }}>{p.price}</div>
        </div>
      </div>
    </Link>
  )
}

/* ─── MAIN PAGE ─── */
export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const product = PRODUCTS.find(p => p.id === id)

  // Scroll to top on mount / id change
  useEffect(() => { window.scrollTo(0, 0) }, [id])

  if (!product) {
    return (
      <div style={{ minHeight: '100vh', background: '#08090B', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
        <ZeiroLogo white />
        <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, color: '#B8BABD', letterSpacing: '0.04em' }}>PRODUK TIDAK DITEMUKAN</p>
        <Link to="/" style={{ border: '1px solid rgba(255,255,255,0.3)', color: '#fff', padding: '12px 28px', textDecoration: 'none', fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: '0.08em', borderRadius: 2 }}>← KEMBALI</Link>
      </div>
    )
  }

  const related = PRODUCTS.filter(p => p.id !== product.id && p.slug === product.slug).slice(0, 4)
  const allImages = [product.img]

  const breadcrumb = [
    { label: 'Home', href: '/' },
    { label: 'Produk', href: '/#produk' },
    { label: product.name },
  ]

  return (
    <div style={{ background: '#fff', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
      <Navbar />

      {/* Breadcrumb */}
      <div style={{ background: '#F4F4F2', borderBottom: '1px solid #e6e6e4', paddingTop: 70 }}>
        <div className="pd-breadcrumb-wrap" style={{ maxWidth: 1440, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', gap: 8, height: 48 }}>
          {breadcrumb.map((b, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {b.href
                ? <Link to={b.href} style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#B8BABD', textDecoration: 'none', fontWeight: 500, letterSpacing: '0.04em', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#08090B')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#B8BABD')}
                  >{b.label}</Link>
                : <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#08090B', fontWeight: 600, letterSpacing: '0.04em' }}>{b.label}</span>
              }
              {i < breadcrumb.length - 1 && <span style={{ color: '#d0d0ce', fontSize: 12 }}>›</span>}
            </span>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="pd-main-pad" style={{ maxWidth: 1440, margin: '0 auto', padding: '56px 32px' }}>
        <div className="pd-main-grid">

          {/* LEFT — Image */}
          <div className="pd-sticky" style={{ position: 'sticky', top: 88 }}>
            <ImageViewer images={allImages} name={product.name} />
          </div>

          {/* RIGHT — Info */}
          <div>
            {/* Badge */}
            {product.badge && (
              <div style={{ display: 'inline-block', background: '#08090B', color: '#fff', padding: '4px 12px', fontSize: 11, fontFamily: 'Inter, sans-serif', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', borderRadius: 2, marginBottom: 16 }}>
                {product.badge}
              </div>
            )}

            {/* Category */}
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 700, letterSpacing: '0.16em', color: '#B8BABD', textTransform: 'uppercase', marginBottom: 10 }}>
              {product.category}
            </div>

            {/* Name */}
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(40px, 4.5vw, 64px)', color: '#08090B', margin: '0 0 20px', letterSpacing: '0.02em', lineHeight: 0.95 }}>
              {product.name}
            </h1>

            {/* Price */}
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 36, color: '#08090B', letterSpacing: '0.04em', marginBottom: 24 }}>
              {product.price}
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: '#e6e6e4', marginBottom: 24 }} />

            {/* Description */}
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#444', lineHeight: 1.85, marginBottom: 32 }}>
              {product.desc}
            </p>

            {/* Features / keunggulan */}
            <div style={{ background: '#F4F4F2', borderRadius: 4, padding: '24px', marginBottom: 32 }}>
              {product.custom ? (
                <>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', color: '#B8BABD', textTransform: 'uppercase', marginBottom: 16 }}>HARGA BERDASARKAN UKURAN</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 0, border: '1px solid #e6e6e4', borderRadius: 3, overflow: 'hidden' }}>
                    {[
                      { size: 'Size S', desc: 'Ukuran kecil', price: 'Rp 45.000' },
                      { size: 'Size M', desc: 'Ukuran sedang', price: 'Rp 55.000' },
                      { size: 'Size L', desc: 'Ukuran besar', price: 'Rp 75.000' },
                    ].map((row, i) => (
                      <div key={row.size} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', background: i % 2 === 0 ? '#fff' : '#fafaf9', borderBottom: i < 2 ? '1px solid #e6e6e4' : 'none' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div style={{ width: 6, height: 6, background: '#08090B', transform: 'rotate(45deg)', flexShrink: 0 }} />
                          <div>
                            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: '0.06em', color: '#08090B' }}>{row.size}</span>
                            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#B8BABD', marginLeft: 8 }}>{row.desc}</span>
                          </div>
                        </div>
                        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: '0.04em', color: '#08090B' }}>{row.price}</span>
                      </div>
                    ))}
                  </div>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#B8BABD', margin: '12px 0 0', lineHeight: 1.6 }}>
                    Harga sudah termasuk desain. Hubungi admin untuk konsultasi ukuran yang tepat.
                  </p>
                </>
              ) : (
                <>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', color: '#B8BABD', textTransform: 'uppercase', marginBottom: 16 }}>KEUNGGULAN PRODUK</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {[
                      'Ringan & nyaman digunakan',
                      'Cocok untuk latihan & pertandingan',
                      'Desain modern dengan logo ZEIRO',
                      'Bahan berkualitas tahan lama',
                    ].map(f => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 6, height: 6, background: '#08090B', transform: 'rotate(45deg)', flexShrink: 0 }} />
                        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#333', fontWeight: 500 }}>{f}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* ── Purchase section ── */}
            {product.custom ? (
              /* Custom product → only WhatsApp */
              <div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', color: '#B8BABD', textTransform: 'uppercase', marginBottom: 14 }}>CARA ORDER</div>
                <a
                  href={product.wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#25D366', color: '#fff', padding: '18px 24px', textDecoration: 'none', borderRadius: 3, transition: 'transform 0.2s, box-shadow 0.2s' }}
                  onMouseEnter={e => { const el = e.currentTarget; el.style.transform = 'translateY(-2px)'; el.style.boxShadow = '0 8px 24px rgba(37,211,102,0.4)' }}
                  onMouseLeave={e => { const el = e.currentTarget; el.style.transform = 'none'; el.style.boxShadow = 'none' }}
                >
                  <div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', opacity: 0.85, marginBottom: 2 }}>KONSULTASI & ORDER CUSTOM</div>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: '0.08em' }}>CUSTOM VIA WHATSAPP →</div>
                  </div>
                  <span style={{ fontSize: 28 }}>💬</span>
                </a>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#888', marginTop: 12, lineHeight: 1.6 }}>
                  Kirim referensi foto, nama, atau desain via WhatsApp. Tim kami siap membantu proses custom-mu.
                </p>
              </div>
            ) : (
              /* Regular product → marketplace buttons */
              <div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', color: '#B8BABD', textTransform: 'uppercase', marginBottom: 14 }}>PILIH TEMPAT BELI</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                  <MktBtn href={product.shopee} bg="#EE4D2D" label="BELI DI SHOPEE →"    sub="Official ZEIRO Store" />
                  <MktBtn href={product.toped}  bg="#03AC0E" label="BELI DI TOKOPEDIA →" sub="Official ZEIRO Store" />
                  <MktBtn href={product.lazada} bg="#0F146D" label="BELI DI LAZADA →"    sub="Official ZEIRO Store" />
                </div>

                {/* Divider */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
                  <div style={{ flex: 1, height: 1, background: '#e6e6e4' }} />
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#B8BABD', fontWeight: 500 }}>atau</span>
                  <div style={{ flex: 1, height: 1, background: '#e6e6e4' }} />
                </div>

                {/* WhatsApp help */}
                <div style={{ border: '1px solid #e6e6e4', borderRadius: 3, padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                  <div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 2 }}>BUTUH BANTUAN?</div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#888' }}>Tanya admin via WhatsApp · 0858-7929-4286</div>
                  </div>
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer" style={{ background: '#25D366', color: '#fff', padding: '10px 20px', textDecoration: 'none', fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: '0.08em', borderRadius: 2, whiteSpace: 'nowrap' }}>
                    CHAT ADMIN →
                  </a>
                </div>
              </div>
            )}

            {/* Info strip */}
            <div style={{ display: 'flex', gap: 0, marginTop: 28, border: '1px solid #e6e6e4', borderRadius: 3, overflow: 'hidden' }}>
              {[
                { icon: '📦', label: 'Langsung dari produsen' },
                { icon: '✅', label: 'Produk original' },
                { icon: '💬', label: 'Konsultasi gratis' },
              ].map((it, i) => (
                <div key={i} style={{ flex: 1, padding: '14px 12px', display: 'flex', alignItems: 'center', gap: 8, borderRight: i < 2 ? '1px solid #e6e6e4' : 'none', background: '#fafaf9' }}>
                  <span style={{ fontSize: 16 }}>{it.icon}</span>
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600, color: '#555', lineHeight: 1.3 }}>{it.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Related products ── */}
      {related.length > 0 && (
        <div style={{ background: '#F4F4F2', padding: '72px 32px' }}>
          <div style={{ maxWidth: 1440, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
              <div style={{ width: 28, height: 1.5, background: '#08090B' }} />
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, letterSpacing: '0.18em', color: '#B8BABD', fontWeight: 700, textTransform: 'uppercase' }}>PRODUK SERUPA</span>
            </div>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(36px, 4vw, 56px)', color: '#08090B', margin: '0 0 36px', letterSpacing: '0.02em', lineHeight: 0.95 }}>
              PRODUK LAINNYA
            </h2>
            <div className="pd-related-grid">
              {related.map(p => <RelatedCard key={p.id} p={p} />)}
            </div>
          </div>
        </div>
      )}

      {/* ── Footer strip ── */}
      <div style={{ background: '#08090B', padding: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <Link to="/" style={{ textDecoration: 'none' }}><ZeiroLogo white /></Link>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.3)', margin: 0 }}>
          © 2026 ZEIRO SPORT. All Rights Reserved.
        </p>
        <Link to="/#produk" style={{ border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '10px 22px', textDecoration: 'none', fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: '0.08em', borderRadius: 2, transition: 'border-color 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.borderColor = '#fff')}
          onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
        >← SEMUA PRODUK</Link>
      </div>

      {/* Mobile sticky bottom bar */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 200, background: '#fff', borderTop: '1px solid #e6e6e4', padding: '12px 16px', display: 'flex', gap: 8 }} className="mobile-buy-bar">
        {product.custom ? (
          <a href={product.wa} target="_blank" rel="noopener noreferrer" style={{ flex: 1, textAlign: 'center', background: '#25D366', color: '#fff', padding: '14px', textDecoration: 'none', fontFamily: "'Bebas Neue', sans-serif", fontSize: 17, letterSpacing: '0.08em', borderRadius: 3 }}>
            CUSTOM VIA WHATSAPP →
          </a>
        ) : (
          <>
            <a href={product.shopee} target="_blank" rel="noopener noreferrer" style={{ flex: 1, textAlign: 'center', background: '#EE4D2D', color: '#fff', padding: '14px 8px', textDecoration: 'none', fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: '0.06em', borderRadius: 3 }}>SHOPEE</a>
            <a href={product.toped}  target="_blank" rel="noopener noreferrer" style={{ flex: 1, textAlign: 'center', background: '#03AC0E', color: '#fff', padding: '14px 8px', textDecoration: 'none', fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: '0.06em', borderRadius: 3 }}>TOKOPEDIA</a>
            <a href={product.lazada} target="_blank" rel="noopener noreferrer" style={{ flex: 1, textAlign: 'center', background: '#0F146D', color: '#fff', padding: '14px 8px', textDecoration: 'none', fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: '0.06em', borderRadius: 3 }}>LAZADA</a>
          </>
        )}
      </div>
    </div>
  )
}
