import imgGlossyBlack from './imports/ChatGPT_Image_14_Agu_2026__23.22.30.png'
import imgDoffPolos   from './imports/zeiro_doff_polos.png'
import imgGlossyWhite from './imports/ChatGPT_Image_14_Agu_2026__23.33.28.png'
import imgNewDoff     from './imports/ChatGPT_Image_15_Agu_2026__00.13.43__1_.png'
import imgCustom      from './imports/ChatGPT_Image_14_Agu_2026__23.36.50.png'
import imgKaosKaki    from './imports/8cd4f49f-1c12-4426-a322-bb38515280e5.png'

const SHOPEE_URL = 'https://s.shopee.co.id/904LU6kDxP'
const TOPED_URL  = 'https://www.tokopedia.com/zeiro-sport'
const LAZADA_URL = 'https://s.lazada.co.id/s.ZqNwLz?c=x'
const WA_URL     = 'https://wa.me/6285879294286?text=Halo%20ZEIRO%20SPORT%2C%20saya%20ingin%20bertanya%20tentang%20produk.'

export interface Product {
  id: string
  name: string
  category: string
  slug: string
  price: string
  badge?: string
  desc: string
  shopee: string
  toped: string
  lazada: string
  wa: string
  custom?: boolean
  img: string
}

export const PRODUCTS: Product[] = [
  {
    id: 'deker-glossy-black',
    name: 'DEKER ZEIRO GLOSSY BLACK',
    category: 'SHIN GUARD',
    slug: 'deker',
    price: 'Rp 19.999',
    badge: 'BESTSELLER',
    desc: 'Deker shinguard glossy hitam mengkilap dengan logo ZEIRO emboss. Tampilan premium, perlindungan solid untuk setiap sesi latihan dan pertandingan.',
    shopee: SHOPEE_URL, toped: TOPED_URL, lazada: LAZADA_URL, wa: WA_URL,
    img: imgGlossyBlack,
  },
  {
    id: 'deker-doff-polos',
    name: 'DEKER ZEIRO DOFF POLOS',
    category: 'SHIN GUARD',
    slug: 'deker',
    price: 'Rp 22.000',
    desc: 'Permukaan doff matte anti-silau. Ringan dan fleksibel, cocok untuk laga intensitas tinggi tanpa mengorbankan kenyamanan.',
    shopee: SHOPEE_URL, toped: TOPED_URL, lazada: LAZADA_URL, wa: WA_URL,
    img: imgDoffPolos,
  },
  {
    id: 'deker-glossy-white',
    name: 'DEKER ZEIRO GLOSSY WHITE',
    category: 'SHIN GUARD',
    slug: 'deker',
    price: 'Rp 19.999',
    desc: 'Deker shinguard glossy putih bersih dengan logo ZEIRO silver. Tampil clean dan percaya diri di lapangan.',
    shopee: SHOPEE_URL, toped: TOPED_URL, lazada: LAZADA_URL, wa: WA_URL,
    img: imgGlossyWhite,
  },
  {
    id: 'deker-new-doff',
    name: 'DEKER ZEIRO NEW DOFF',
    category: 'SHIN GUARD',
    slug: 'deker',
    price: 'Rp 23.999',
    badge: 'NEW',
    desc: 'Generasi baru deker doff ZEIRO SPORT. Desain ergonomis dengan finish matte premium dan logo ZEIRO timbul.',
    shopee: SHOPEE_URL, toped: TOPED_URL, lazada: LAZADA_URL, wa: WA_URL,
    img: imgNewDoff,
  },
  {
    id: 'deker-custom',
    name: 'DEKER CUSTOM FOTO',
    category: 'CUSTOM',
    slug: 'custom',
    price: 'Mulai Rp 45.000',
    badge: 'CUSTOM',
    desc: 'Deker dengan desain foto personalmu. Wujudkan identitasmu atau identitas tim dengan desain yang benar-benar unik. Tersedia dalam tiga ukuran dengan harga berbeda.',
    shopee: '', toped: '', lazada: '', wa: WA_URL, custom: true,
    img: imgCustom,
  },
  {
    id: 'kaos-kaki',
    name: 'KAOS KAKI ANTI SLIP',
    category: 'ANTI-SLIP SOCKS',
    slug: 'anti-slip',
    price: 'Rp XXX.XXX',
    desc: 'Kaos kaki football dengan grip anti-slip. Tetap stabil di dalam sepatu selama 90 menit penuh permainan.',
    shopee: SHOPEE_URL, toped: TOPED_URL, lazada: LAZADA_URL, wa: WA_URL,
    img: imgKaosKaki,
  },
]
