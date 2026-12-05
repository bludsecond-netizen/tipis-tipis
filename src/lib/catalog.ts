/**
 * Product catalog.
 *
 * EVERYTHING IN THIS FILE IS SAMPLE DATA. No formula exists yet: the names,
 * notes, concentrations and prices below are placeholders written to design and
 * test the catalog and product pages. They are flagged as samples on every page
 * that shows them (see `catalogMeta.sample`). Replace them with the perfumer's
 * verified composition and the real price list before launch, then set
 * `catalogMeta.sample` to false.
 */

import type { Localized } from './brand'

export const catalogMeta = {
  /** While true, every catalog surface shows a "sample data" notice. */
  sample: true,
  currency: 'IDR' as const,
}

export type Family =
  | 'amber-woody'
  | 'green-earthy'
  | 'incense'
  | 'floral-leather'
  | 'musky-powdery'
  | 'citrus-chypre'

export type ConcentrationId = 'edp' | 'extrait'

export type Concentration = {
  id: ConcentrationId
  name: Localized
  /** Typical industry range of perfume oil, in percent. Not this product's formula. */
  range: [number, number]
  body: Localized
}

export type Size = {
  /** Stable id used as the cart variant id, e.g. '50ml'. */
  id: string
  ml: number
  /** Whole rupiah, integer. SAMPLE price. */
  priceIdr: number
}

export type GalleryImage = {
  src: string
  alt: Localized
  /** CSS object-position, so one source image can be framed differently. */
  focal: string
}

export type Product = {
  slug: string
  numeral: string
  name: Localized
  family: Family
  concentration: ConcentrationId
  /** Short line under the name. */
  tagline: Localized
  description: Localized
  notes: {
    top: Localized[]
    heart: Localized[]
    base: Localized[]
  }
  sizes: Size[]
  gallery: GalleryImage[]
  /** Liquid colour for the drawn vessel. */
  tint: string
  /** Optional link to an archive story this sample is imagined from. */
  storySlug?: string
}

export const families: Record<Family, Localized> = {
  'amber-woody': { en: 'Amber woody', id: 'Amber kayu' },
  'green-earthy': { en: 'Green earthy', id: 'Hijau bersahaja' },
  incense: { en: 'Incense & resin', id: 'Dupa & resin' },
  'floral-leather': { en: 'Floral leather', id: 'Bunga & kulit' },
  'musky-powdery': { en: 'Musky powdery', id: 'Musk berbedak' },
  'citrus-chypre': { en: 'Citrus chypre', id: 'Sitrus chypre' },
}

export const concentrations: Record<ConcentrationId, Concentration> = {
  edp: {
    id: 'edp',
    name: { en: 'Eau de Parfum', id: 'Eau de Parfum' },
    range: [15, 20],
    body: {
      en: 'The most common concentration for fine fragrance. Eau de Parfum usually carries roughly 15–20% perfume oil.',
      id: 'Konsentrasi paling umum untuk parfum mewah. Eau de Parfum biasanya mengandung sekitar 15–20% minyak parfum.',
    },
  },
  extrait: {
    id: 'extrait',
    name: { en: 'Extrait de Parfum', id: 'Extrait de Parfum' },
    range: [20, 30],
    body: {
      en: 'The densest concentration. Extrait de Parfum usually carries roughly 20–30% perfume oil and is applied sparingly.',
      id: 'Konsentrasi paling pekat. Extrait de Parfum biasanya mengandung sekitar 20–30% minyak parfum dan dipakai sedikit saja.',
    },
  },
}

const n = (en: string, id: string): Localized => ({ en, id })

const bottleShot = (focal = '50% 50%'): GalleryImage => ({
  src: '/img/bottle.jpg',
  alt: n(
    'Concept still life: a smoked glass flacon with a brass cap. Not the real bottle.',
    'Still life konsep: flakon kaca gelap dengan tutup kuningan. Bukan botol asli.',
  ),
  focal,
})

const cathedralShot = (focal = '50% 50%'): GalleryImage => ({
  src: '/img/cathedral.jpg',
  alt: n(
    'Concept imagery: a dark cathedral nave in a single shaft of light.',
    'Citra konsep: lorong katedral gelap dalam satu berkas cahaya.',
  ),
  focal,
})

export const products: Product[] = [
  {
    slug: 'the-last-window',
    numeral: 'I',
    name: n('The Last Window', 'Jendela Terakhir'),
    family: 'amber-woody',
    concentration: 'extrait',
    tagline: n('Lamp-warm wood and the last familiar light', 'Kayu hangat lampu dan cahaya akrab terakhir'),
    description: n(
      'A sample composition imagined from the first archive story: a lamp left on in a room that has already been sold. Warm wax and iris over pale sandalwood.',
      'Komposisi contoh yang dibayangkan dari cerita arsip pertama: lampu yang dibiarkan menyala di kamar yang sudah terjual. Lilin hangat dan iris di atas cendana pucat.',
    ),
    notes: {
      top: [n('Bergamot', 'Bergamot'), n('Pink pepper', 'Lada merah muda')],
      heart: [n('Iris', 'Iris'), n('Beeswax', 'Lilin lebah')],
      base: [n('Sandalwood', 'Cendana'), n('Vanilla', 'Vanila'), n('Amber accord', 'Akor amber')],
    },
    sizes: [
      { id: '50ml', ml: 50, priceIdr: 4_250_000 },
      { id: '100ml', ml: 100, priceIdr: 6_900_000 },
    ],
    gallery: [
      bottleShot('50% 55%'),
      {
        src: '/img/window.jpg',
        alt: n(
          'Concept imagery: a tall gothic window glowing above a dying lamp.',
          'Citra konsep: jendela gotik tinggi bercahaya di atas lampu yang hampir padam.',
        ),
        focal: '50% 42%',
      },
      cathedralShot('40% 50%'),
    ],
    tint: '#9a6a34',
    storySlug: 'the-last-window',
  },
  {
    slug: 'the-house-after-rain',
    numeral: 'II',
    name: n('The House After Rain', 'Rumah Selepas Hujan'),
    family: 'green-earthy',
    concentration: 'edp',
    tagline: n('Wet stone, garden green, an old gate', 'Batu basah, hijau taman, gerbang tua'),
    description: n(
      'A sample composition imagined from the second archive story: returning to a house years later, just after rain. Green galbanum, wet stone and moss.',
      'Komposisi contoh yang dibayangkan dari cerita arsip kedua: kembali ke sebuah rumah bertahun-tahun kemudian, tepat selepas hujan. Galbanum hijau, batu basah, dan lumut.',
    ),
    notes: {
      top: [n('Galbanum', 'Galbanum'), n('Petitgrain', 'Petitgrain')],
      heart: [n('Geranium', 'Geranium'), n('Wet stone accord', 'Akor batu basah')],
      base: [n('Oakmoss', 'Lumut ek'), n('Patchouli', 'Nilam'), n('Cedar', 'Cedar')],
    },
    sizes: [
      { id: '50ml', ml: 50, priceIdr: 2_950_000 },
      { id: '100ml', ml: 100, priceIdr: 4_750_000 },
    ],
    gallery: [
      bottleShot('46% 50%'),
      {
        src: '/img/house.jpg',
        alt: n(
          'Concept imagery: a rain-wet colonial house at dusk.',
          'Citra konsep: rumah kolonial basah hujan saat senja.',
        ),
        focal: '50% 55%',
      },
      cathedralShot('60% 45%'),
    ],
    tint: '#5d6a45',
    storySlug: 'the-house-after-rain',
  },
  {
    slug: 'after-the-bell',
    numeral: 'III',
    name: n('After the Bell', 'Selepas Lonceng'),
    family: 'incense',
    concentration: 'extrait',
    tagline: n('Cold incense in a closed courtyard', 'Dupa dingin di halaman yang tertutup'),
    description: n(
      'A sample composition imagined from the third archive story: the silence after the last bell. Frankincense and dark rose over myrrh and labdanum.',
      'Komposisi contoh yang dibayangkan dari cerita arsip ketiga: keheningan setelah lonceng terakhir. Olibanum dan mawar gelap di atas mur dan labdanum.',
    ),
    notes: {
      top: [n('Elemi', 'Elemi'), n('Black pepper', 'Lada hitam')],
      heart: [n('Frankincense', 'Olibanum'), n('Dark rose', 'Mawar gelap')],
      base: [n('Myrrh', 'Mur'), n('Labdanum', 'Labdanum'), n('Oud accord', 'Akor oud')],
    },
    sizes: [
      { id: '50ml', ml: 50, priceIdr: 4_600_000 },
      { id: '100ml', ml: 100, priceIdr: 7_400_000 },
    ],
    gallery: [
      bottleShot('54% 50%'),
      {
        src: '/img/bell.jpg',
        alt: n(
          'Concept imagery: a bronze bell in a dark stone tower.',
          'Citra konsep: lonceng perunggu di menara batu gelap.',
        ),
        focal: '50% 40%',
      },
      cathedralShot('50% 30%'),
    ],
    tint: '#5a2a2e',
    storySlug: 'after-the-bell',
  },
  {
    slug: 'velvet-nave',
    numeral: 'IV',
    name: n('Velvet Nave', 'Lorong Beludru'),
    family: 'floral-leather',
    concentration: 'edp',
    tagline: n('Saffron, plum and worn suede', 'Safron, plum, dan suede yang usang'),
    description: n(
      'A sample composition with no archive story yet: burgundy velvet over cool stone. Saffron and plum open onto a soft leather heart.',
      'Komposisi contoh yang belum punya cerita arsip: beludru burgundy di atas batu dingin. Safron dan plum membuka ke jantung kulit yang lembut.',
    ),
    notes: {
      top: [n('Saffron', 'Safron'), n('Plum', 'Plum')],
      heart: [n('Leather accord', 'Akor kulit'), n('Tuberose', 'Sedap malam')],
      base: [n('Suede', 'Suede'), n('Benzoin', 'Kemenyan Sumatra'), n('Tonka bean', 'Biji tonka')],
    },
    sizes: [
      { id: '30ml', ml: 30, priceIdr: 1_950_000 },
      { id: '75ml', ml: 75, priceIdr: 3_850_000 },
    ],
    gallery: [bottleShot('50% 40%'), cathedralShot('35% 60%')],
    tint: '#6b2433',
  },
  {
    slug: 'vellum-hours',
    numeral: 'V',
    name: n('Vellum Hours', 'Jam Perkamen'),
    family: 'musky-powdery',
    concentration: 'edp',
    tagline: n('Old paper, orris and clean skin', 'Kertas tua, orris, dan kulit bersih'),
    description: n(
      'A sample composition with no archive story yet: the quiet of a reading room after closing. Soft aldehydes and orris settle into white musk.',
      'Komposisi contoh yang belum punya cerita arsip: sunyinya ruang baca setelah tutup. Aldehida lembut dan orris mengendap menjadi musk putih.',
    ),
    notes: {
      top: [n('Aldehydes', 'Aldehida'), n('Pear', 'Pir')],
      heart: [n('Orris', 'Orris'), n('Heliotrope', 'Heliotrop')],
      base: [n('White musk', 'Musk putih'), n('Cashmere wood', 'Kayu kasmir')],
    },
    sizes: [
      { id: '50ml', ml: 50, priceIdr: 2_450_000 },
      { id: '100ml', ml: 100, priceIdr: 3_950_000 },
    ],
    gallery: [bottleShot('58% 52%'), cathedralShot('65% 55%')],
    tint: '#b9a888',
  },
  {
    slug: 'the-silent-orangery',
    numeral: 'VI',
    name: n('The Silent Orangery', 'Kebun Jeruk yang Sunyi'),
    family: 'citrus-chypre',
    concentration: 'edp',
    tagline: n('Bitter orange and jasmine on mossy stone', 'Jeruk pahit dan melati di atas batu berlumut'),
    description: n(
      'A sample composition with no archive story yet: a glasshouse left unlocked. Bitter orange and neroli over jasmine sambac and moss.',
      'Komposisi contoh yang belum punya cerita arsip: rumah kaca yang dibiarkan tidak terkunci. Jeruk pahit dan neroli di atas melati sambac dan lumut.',
    ),
    notes: {
      top: [n('Bitter orange', 'Jeruk pahit'), n('Neroli', 'Neroli')],
      heart: [n('Jasmine sambac', 'Melati sambac'), n('Orange blossom', 'Bunga jeruk')],
      base: [n('Oakmoss', 'Lumut ek'), n('Ambrette', 'Ambrette')],
    },
    sizes: [
      { id: '50ml', ml: 50, priceIdr: 2_650_000 },
      { id: '100ml', ml: 100, priceIdr: 4_250_000 },
    ],
    gallery: [bottleShot('42% 48%'), cathedralShot('50% 70%')],
    tint: '#b07a2c',
  },
]

export const findProduct = (slug: string) => products.find((p) => p.slug === slug)

export const lowestPrice = (product: Product) =>
  Math.min(...product.sizes.map((size) => size.priceIdr))

const idr = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

/** "Rp 4.250.000" — whole rupiah, Indonesian grouping, in both languages. */
export const formatIdr = (value: number) => idr.format(value).replace(/ /g, ' ')

/** Copy for the catalog pages, kept here so it ships with the data it describes. */
export const catalogUi = {
  eyebrow: { en: 'The fragrances · sample catalog', id: 'Parfum · katalog contoh' },
  title: { en: 'The Fragrances', id: 'Parfum' },
  lead: {
    en: 'Six compositions laid out the way the house will present them: notes, concentration, sizes and price in rupiah.',
    id: 'Enam komposisi, disusun seperti cara rumah ini akan menampilkannya: notes, konsentrasi, ukuran, dan harga dalam rupiah.',
  },
  sampleBadge: { en: 'Sample', id: 'Contoh' },
  sampleTitle: { en: 'Sample data', id: 'Data contoh' },
  sampleBody: {
    en: 'Every name, note, concentration and price on these pages is a placeholder written to design the shop. None of these fragrances exists yet. Real compositions and prices will replace them before anything is sold.',
    id: 'Semua nama, notes, konsentrasi, dan harga di halaman ini adalah contoh untuk merancang toko. Belum satu pun parfum ini benar-benar ada. Komposisi dan harga asli akan menggantikannya sebelum apa pun dijual.',
  },
  filterFamily: { en: 'Family', id: 'Keluarga' },
  filterConcentration: { en: 'Concentration', id: 'Konsentrasi' },
  all: { en: 'All', id: 'Semua' },
  sort: { en: 'Sort', id: 'Urutkan' },
  sortFeatured: { en: 'Archive order', id: 'Urutan arsip' },
  sortPriceAsc: { en: 'Price: low to high', id: 'Harga: rendah ke tinggi' },
  sortPriceDesc: { en: 'Price: high to low', id: 'Harga: tinggi ke rendah' },
  results: { en: 'fragrances', id: 'parfum' },
  empty: { en: 'No fragrance matches these filters.', id: 'Tidak ada parfum yang cocok dengan filter ini.' },
  clear: { en: 'Clear filters', id: 'Hapus filter' },
  from: { en: 'From', id: 'Mulai' },
  view: { en: 'View fragrance', id: 'Lihat parfum' },
  back: { en: 'All fragrances', id: 'Semua parfum' },
  gallery: { en: 'Gallery', id: 'Galeri' },
  galleryVessel: { en: 'Drawn vessel', id: 'Gambar wadah' },
  galleryNote: {
    en: 'Concept imagery and a drawn vessel. Not photographs of a real product.',
    id: 'Citra konsep dan gambar wadah. Bukan foto produk nyata.',
  },
  prevImage: { en: 'Previous image', id: 'Gambar sebelumnya' },
  nextImage: { en: 'Next image', id: 'Gambar berikutnya' },
  showImage: { en: 'Show image', id: 'Tampilkan gambar' },
  size: { en: 'Size', id: 'Ukuran' },
  price: { en: 'Price', id: 'Harga' },
  perMl: { en: 'per ml', id: 'per ml' },
  priceNote: {
    en: 'Sample price in rupiah, for layout only.',
    id: 'Harga contoh dalam rupiah, hanya untuk tata letak.',
  },
  purchase: { en: 'Add to cart', id: 'Tambah ke keranjang' },
  purchaseDisabled: {
    en: 'Purchasing is not open: this is sample data and checkout is not configured.',
    id: 'Pembelian belum dibuka: ini data contoh dan pembayaran belum dikonfigurasi.',
  },
  notesTitle: { en: 'The notes', id: 'Notes' },
  notesLead: {
    en: 'How the composition is imagined to unfold on skin, from the first minutes to the dry-down.',
    id: 'Bagaimana komposisi ini dibayangkan terbuka di kulit, dari menit pertama hingga akhir.',
  },
  top: { en: 'Top', id: 'Atas' },
  heart: { en: 'Heart', id: 'Tengah' },
  base: { en: 'Base', id: 'Dasar' },
  topHint: { en: 'First minutes', id: 'Menit pertama' },
  heartHint: { en: 'The first hours', id: 'Jam-jam pertama' },
  baseHint: { en: 'What remains', id: 'Yang tersisa' },
  concentrationTitle: { en: 'Concentration', id: 'Konsentrasi' },
  concentrationScale: { en: 'Perfume oil, typical range', id: 'Minyak parfum, kisaran umum' },
  concentrationNote: {
    en: 'The range shown is the usual industry range for this concentration, not this formula.',
    id: 'Kisaran yang ditampilkan adalah kisaran umum industri untuk konsentrasi ini, bukan formula parfum ini.',
  },
  family: { en: 'Family', id: 'Keluarga' },
  storyTitle: { en: 'The story behind it', id: 'Cerita di baliknya' },
  storyLink: { en: 'Read the chapter', id: 'Baca bab' },
  noStory: {
    en: 'No archive story has been written for this sample yet.',
    id: 'Belum ada cerita arsip untuk contoh ini.',
  },
  related: { en: 'Also in the catalog', id: 'Juga di katalog' },
} satisfies Record<string, Localized>
