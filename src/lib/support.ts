/**
 * Customer-care content: FAQ, shipping & returns, terms, contact copy.
 *
 * Rule for this file: only write what is true today. Anything that depends on
 * a business decision the owner has not made yet (prices, couriers, return
 * window, legal entity…) is a `Fact` with `value: null`. It renders as a
 * clearly labelled "awaiting confirmation" marker, never as an invented promise.
 * To publish a fact, replace `null` with a Localized value.
 */

import type { Localized } from './brand'

export type Fact = {
  label: Localized
  /** null = the owner has not confirmed this yet */
  value: Localized | null
  /** what the owner needs to supply, shown next to the pending marker */
  hint: Localized
}

export type PolicySection = {
  id: string
  title: Localized
  paragraphs?: Localized[]
  facts?: Fact[]
}

export type FaqItem = {
  id: string
  q: Localized
  a: Localized
  facts?: Fact[]
  link?: { to: string; label: Localized }
}

export type FaqGroup = { id: string; title: Localized; items: FaqItem[] }

/* ---------------------------------------------------------------- UI copy */

export const supportUi = {
  navHelp: { en: 'Client care', id: 'Layanan klien' },
  navFaq: { en: 'FAQ', id: 'Tanya jawab' },
  navShipping: { en: 'Shipping & returns', id: 'Pengiriman & retur' },
  navTerms: { en: 'Terms & privacy', id: 'Syarat & privasi' },
  navContact: { en: 'Contact', id: 'Kontak' },
  pending: { en: 'Awaiting confirmation', id: 'Menunggu konfirmasi' },
  pendingNote: {
    en: 'Items marked “awaiting confirmation” are decisions the house has not finalised. They are left visibly open rather than filled with a guess.',
    id: 'Bagian bertanda “menunggu konfirmasi” adalah keputusan yang belum difinalkan. Bagian itu sengaja dibiarkan terbuka, bukan diisi dengan tebakan.',
  },
  lastUpdated: { en: 'Last revised', id: 'Terakhir direvisi' },
  onThisPage: { en: 'On this page', id: 'Di halaman ini' },
  stillQuestions: { en: 'Still have a question?', id: 'Masih ada pertanyaan?' },
  stillQuestionsBody: {
    en: 'Write to the house directly. A person reads every message.',
    id: 'Tulis langsung kepada kami. Setiap pesan dibaca oleh manusia.',
  },
  toContact: { en: 'Contact the house', id: 'Hubungi kami' },

  /* contact page */
  contactEyebrow: { en: 'Correspondence', id: 'Korespondensi' },
  contactTitle: { en: 'Write to the house.', id: 'Tulis kepada kami.' },
  contactLead: {
    en: 'Questions about a fragrance, an order, a gift or a collaboration. Choose a subject, then continue on WhatsApp or by email — your message opens ready to send.',
    id: 'Pertanyaan tentang parfum, pesanan, hadiah, atau kolaborasi. Pilih topik, lalu lanjutkan lewat WhatsApp atau email — pesan Anda terbuka siap dikirim.',
  },
  subjectLegend: { en: 'Subject', id: 'Topik' },
  nameLabel: { en: 'Your name (optional)', id: 'Nama Anda (opsional)' },
  messageLabel: { en: 'Message (optional)', id: 'Pesan (opsional)' },
  messagePlaceholder: {
    en: 'A few words so we can answer properly…',
    id: 'Beberapa kata agar kami bisa menjawab dengan tepat…',
  },
  whatsappTitle: { en: 'WhatsApp', id: 'WhatsApp' },
  whatsappBody: {
    en: 'The quickest way to reach the house for orders, availability and gifting.',
    id: 'Cara tercepat menghubungi kami untuk pesanan, ketersediaan, dan hadiah.',
  },
  whatsappCta: { en: 'Continue on WhatsApp', id: 'Lanjutkan di WhatsApp' },
  emailTitle: { en: 'Email', id: 'Email' },
  emailBody: {
    en: 'For longer questions, press, wholesale and collaborations.',
    id: 'Untuk pertanyaan panjang, media, grosir, dan kolaborasi.',
  },
  emailCta: { en: 'Write an email', id: 'Tulis email' },
  channelOff: { en: 'Not configured yet', id: 'Belum dikonfigurasi' },
  channelOffBody: {
    en: 'This channel opens as soon as the house publishes its contact details. Nothing is sent from this page until then.',
    id: 'Kanal ini dibuka begitu kontak resmi diterbitkan. Sampai saat itu tidak ada yang terkirim dari halaman ini.',
  },
  hoursLabel: { en: 'Reply hours', id: 'Jam balasan' },
  hoursHint: {
    en: 'Days and hours replies are sent (WIB)',
    id: 'Hari dan jam balasan (WIB)',
  },
  privacyNote: {
    en: 'This page stores nothing. Your message is only sent when you press send inside WhatsApp or your mail app, under their privacy terms.',
    id: 'Halaman ini tidak menyimpan apa pun. Pesan baru terkirim saat Anda menekan kirim di WhatsApp atau aplikasi email, di bawah ketentuan privasi masing-masing.',
  },
  greeting: { en: 'Hello EREMOIR,', id: 'Halo EREMOIR,' },
  nameIntro: { en: 'My name is', id: 'Nama saya' },
  subjectPrefix: { en: 'Subject', id: 'Topik' },

  /* page heads */
  faqEyebrow: { en: 'Client care · questions', id: 'Layanan klien · pertanyaan' },
  faqTitle: { en: 'Questions, answered plainly.', id: 'Pertanyaan, dijawab apa adanya.' },
  faqLead: {
    en: 'What you can expect from the house, what is ready and what is not yet decided.',
    id: 'Apa yang bisa Anda harapkan dari kami, apa yang sudah siap, dan apa yang belum diputuskan.',
  },
  shippingEyebrow: { en: 'Client care · delivery', id: 'Layanan klien · pengiriman' },
  shippingTitle: { en: 'Shipping & returns.', id: 'Pengiriman & retur.' },
  shippingLead: {
    en: 'How an order will travel, what it costs, and what happens if something arrives wrong.',
    id: 'Bagaimana pesanan dikirim, berapa biayanya, dan apa yang terjadi jika ada yang tiba tidak sesuai.',
  },
  termsEyebrow: { en: 'Client care · terms', id: 'Layanan klien · ketentuan' },
  termsTitle: { en: 'Terms & privacy.', id: 'Syarat & privasi.' },
  termsLead: {
    en: 'The conditions for using this site and, once the shop opens, for buying from it.',
    id: 'Ketentuan penggunaan situs ini dan, setelah toko dibuka, ketentuan pembelian.',
  },
} satisfies Record<string, Localized>

export type SupportKey = keyof typeof supportUi

/* ---------------------------------------------------------------- contact subjects */

export const contactSubjects: { id: string; label: Localized }[] = [
  { id: 'fragrance', label: { en: 'A fragrance', id: 'Tentang parfum' } },
  { id: 'order', label: { en: 'An order', id: 'Pesanan' } },
  { id: 'gift', label: { en: 'Gifting', id: 'Hadiah' } },
  { id: 'press', label: { en: 'Press & collaboration', id: 'Media & kolaborasi' } },
  { id: 'other', label: { en: 'Something else', id: 'Lainnya' } },
]

/* ---------------------------------------------------------------- FAQ */

const pendingHint = (en: string, id: string): Localized => ({ en, id })

export const faqGroups: FaqGroup[] = [
  {
    id: 'house',
    title: { en: 'The house', id: 'Tentang rumah ini' },
    items: [
      {
        id: 'available',
        q: { en: 'Can I buy an EREMOIR fragrance today?', id: 'Apakah parfum EREMOIR sudah bisa dibeli?' },
        a: {
          en: 'Not yet. EREMOIR is in pre-launch: the archive and its stories are public, but no fragrance is on sale. When the first composition is ready, it will appear in the collection with its notes, volume and price.',
          id: 'Belum. EREMOIR masih dalam tahap pra-peluncuran: arsip dan ceritanya sudah terbuka, tetapi belum ada parfum yang dijual. Saat komposisi pertama siap, ia akan muncul di koleksi lengkap dengan notes, volume, dan harganya.',
        },
        link: { to: '/collection', label: { en: 'See the collection', id: 'Lihat koleksi' } },
      },
      {
        id: 'notify',
        q: { en: 'How will I know when it opens?', id: 'Bagaimana saya tahu saat toko dibuka?' },
        a: {
          en: 'Send the house a message on WhatsApp or by email and ask to be told. No newsletter list exists yet, so nothing is collected automatically.',
          id: 'Kirim pesan lewat WhatsApp atau email dan minta dikabari. Belum ada daftar newsletter, jadi tidak ada data yang dikumpulkan otomatis.',
        },
        link: { to: '/contact', label: { en: 'Contact', id: 'Kontak' } },
      },
      {
        id: 'price',
        q: { en: 'What will a bottle cost?', id: 'Berapa harga satu botol?' },
        a: {
          en: 'Prices are set per fragrance and shown in Indonesian rupiah on each fragrance page. The house will publish them with the composition — not before.',
          id: 'Harga ditetapkan per parfum dan ditampilkan dalam rupiah di halaman masing-masing parfum. Harga diterbitkan bersama komposisinya — tidak sebelumnya.',
        },
        facts: [
          {
            label: { en: 'Price range', id: 'Kisaran harga' },
            value: null,
            hint: pendingHint('Indicative range in IDR, and whether prices include VAT (PPN)', 'Kisaran harga dalam IDR, dan apakah sudah termasuk PPN'),
          },
        ],
      },
      {
        id: 'concentration',
        q: { en: 'What concentration and sizes will there be?', id: 'Konsentrasi dan ukuran apa yang tersedia?' },
        a: {
          en: 'Concentration and volume are part of the formula, so they are published by the perfumer with each fragrance.',
          id: 'Konsentrasi dan volume adalah bagian dari formula, jadi keduanya diterbitkan oleh parfumer bersama setiap parfum.',
        },
        facts: [
          {
            label: { en: 'Concentration', id: 'Konsentrasi' },
            value: null,
            hint: pendingHint('e.g. Eau de Parfum / Extrait', 'mis. Eau de Parfum / Extrait'),
          },
          {
            label: { en: 'Bottle sizes', id: 'Ukuran botol' },
            value: null,
            hint: pendingHint('e.g. 50 ml / 100 ml', 'mis. 50 ml / 100 ml'),
          },
        ],
      },
      {
        id: 'samples',
        q: { en: 'Will there be samples or a discovery set?', id: 'Apakah akan ada sampel atau discovery set?' },
        a: {
          en: 'Choosing a fragrance in this price range without trying it is a lot to ask. Whether samples are offered, and how, is still being decided.',
          id: 'Memilih parfum di kisaran harga ini tanpa mencobanya adalah permintaan besar. Apakah sampel ditawarkan, dan bagaimana caranya, masih diputuskan.',
        },
        facts: [
          {
            label: { en: 'Samples', id: 'Sampel' },
            value: null,
            hint: pendingHint('Sample / discovery set offer and its price', 'Penawaran sampel / discovery set dan harganya'),
          },
        ],
      },
    ],
  },
  {
    id: 'orders',
    title: { en: 'Orders & delivery', id: 'Pesanan & pengiriman' },
    items: [
      {
        id: 'how-order',
        q: { en: 'How will ordering work?', id: 'Bagaimana cara memesan?' },
        a: {
          en: 'Orders will be confirmed personally by the house over WhatsApp before any payment is requested. You will always see the total, including delivery, before you pay.',
          id: 'Pesanan akan dikonfirmasi langsung oleh kami lewat WhatsApp sebelum pembayaran diminta. Anda selalu melihat total, termasuk ongkos kirim, sebelum membayar.',
        },
        facts: [
          {
            label: { en: 'Payment methods', id: 'Metode pembayaran' },
            value: null,
            hint: pendingHint('e.g. bank transfer, QRIS, card', 'mis. transfer bank, QRIS, kartu'),
          },
        ],
      },
      {
        id: 'where-ship',
        q: { en: 'Where do you deliver?', id: 'Ke mana saja pengiriman dilakukan?' },
        a: {
          en: 'Delivery areas, couriers and times are listed on the shipping page.',
          id: 'Area, kurir, dan estimasi waktu pengiriman tercantum di halaman pengiriman.',
        },
        link: { to: '/shipping', label: { en: 'Shipping & returns', id: 'Pengiriman & retur' } },
      },
      {
        id: 'returns',
        q: { en: 'Can I return a fragrance?', id: 'Apakah parfum bisa diretur?' },
        a: {
          en: 'Opened fragrance cannot be resold, so returns usually depend on the seal. The exact conditions are on the shipping & returns page.',
          id: 'Parfum yang sudah dibuka tidak bisa dijual kembali, jadi retur biasanya bergantung pada segel. Ketentuan lengkapnya ada di halaman pengiriman & retur.',
        },
        link: { to: '/shipping#returns', label: { en: 'Return conditions', id: 'Ketentuan retur' } },
      },
      {
        id: 'authentic',
        q: { en: 'Where can I buy it safely?', id: 'Di mana saya bisa membeli dengan aman?' },
        a: {
          en: 'Only through the channels listed on the contact page of this site. The house will publish any official resellers here; anything else is not an EREMOIR sale.',
          id: 'Hanya lewat kanal yang tercantum di halaman kontak situs ini. Penjual resmi lain akan diumumkan di sini; selain itu bukan penjualan EREMOIR.',
        },
        link: { to: '/contact', label: { en: 'Official channels', id: 'Kanal resmi' } },
      },
    ],
  },
  {
    id: 'care',
    title: { en: 'Care & privacy', id: 'Perawatan & privasi' },
    items: [
      {
        id: 'storage',
        q: { en: 'How should a fragrance be stored?', id: 'Bagaimana cara menyimpan parfum?' },
        a: {
          en: 'Keep the bottle closed, upright and away from direct sunlight, heat and humidity — a drawer or cupboard is better than a bathroom shelf or a car. Light and heat change a fragrance faster than time does.',
          id: 'Simpan botol dalam keadaan tertutup, tegak, dan jauh dari sinar matahari langsung, panas, serta kelembapan — laci atau lemari lebih baik daripada rak kamar mandi atau mobil. Cahaya dan panas mengubah parfum lebih cepat daripada waktu.',
        },
      },
      {
        id: 'data',
        q: { en: 'What does this site know about me?', id: 'Data apa yang disimpan situs ini tentang saya?' },
        a: {
          en: 'Almost nothing. There are no accounts, forms or tracking scripts. Your browser remembers your language choice locally. Messages you send on WhatsApp or by email are handled by those services.',
          id: 'Hampir tidak ada. Tidak ada akun, formulir, atau skrip pelacak. Browser Anda menyimpan pilihan bahasa secara lokal. Pesan yang Anda kirim lewat WhatsApp atau email ditangani oleh layanan tersebut.',
        },
        link: { to: '/terms#privacy', label: { en: 'Privacy', id: 'Privasi' } },
      },
    ],
  },
]

/* ---------------------------------------------------------------- shipping & returns */

export const shippingSections: PolicySection[] = [
  {
    id: 'delivery',
    title: { en: 'Delivery', id: 'Pengiriman' },
    paragraphs: [
      {
        en: 'Every order is packed by hand and sealed before it leaves. Delivery details below are confirmed by the house before the shop opens.',
        id: 'Setiap pesanan dikemas dengan tangan dan disegel sebelum dikirim. Detail pengiriman di bawah dikonfirmasi oleh kami sebelum toko dibuka.',
      },
    ],
    facts: [
      {
        label: { en: 'Delivery area', id: 'Area pengiriman' },
        value: null,
        hint: pendingHint('e.g. all of Indonesia / Jabodetabek only / international', 'mis. seluruh Indonesia / Jabodetabek saja / internasional'),
      },
      {
        label: { en: 'Couriers', id: 'Kurir' },
        value: null,
        hint: pendingHint('Courier names and service levels', 'Nama kurir dan jenis layanannya'),
      },
      {
        label: { en: 'Dispatch time', id: 'Waktu proses' },
        value: null,
        hint: pendingHint('Working days from payment to dispatch', 'Hari kerja dari pembayaran sampai dikirim'),
      },
      {
        label: { en: 'Delivery time', id: 'Estimasi tiba' },
        value: null,
        hint: pendingHint('Estimated days per region', 'Estimasi hari per wilayah'),
      },
      {
        label: { en: 'Delivery cost', id: 'Ongkos kirim' },
        value: null,
        hint: pendingHint('How cost is calculated, any free-delivery threshold', 'Cara hitung ongkir, batas gratis ongkir jika ada'),
      },
      {
        label: { en: 'Insurance', id: 'Asuransi' },
        value: null,
        hint: pendingHint('Whether parcels are insured and who pays', 'Apakah paket diasuransikan dan siapa yang menanggung'),
      },
    ],
  },
  {
    id: 'fragrance-transport',
    title: { en: 'Why fragrance travels differently', id: 'Mengapa parfum dikirim secara khusus' },
    paragraphs: [
      {
        en: 'Perfume is alcohol-based and flammable, so carriers treat it as restricted goods, particularly by air. Some couriers or routes may not accept it, and delivery can take longer than for ordinary parcels. The house will only offer routes that legally accept fragrance.',
        id: 'Parfum berbahan dasar alkohol dan mudah terbakar, sehingga kurir memperlakukannya sebagai barang terbatas, terutama untuk pengiriman udara. Sebagian kurir atau rute mungkin tidak menerimanya, dan pengiriman bisa lebih lama dari paket biasa. Kami hanya akan menawarkan rute yang secara resmi menerima parfum.',
      },
    ],
  },
  {
    id: 'returns',
    title: { en: 'Returns & exchanges', id: 'Retur & penukaran' },
    paragraphs: [
      {
        en: 'For hygiene and authenticity, an opened fragrance cannot be resold. The return conditions below are set by the house and confirmed before the first sale.',
        id: 'Demi kebersihan dan keaslian, parfum yang sudah dibuka tidak dapat dijual kembali. Ketentuan retur di bawah ditetapkan oleh kami dan dikonfirmasi sebelum penjualan pertama.',
      },
    ],
    facts: [
      {
        label: { en: 'Return window', id: 'Batas waktu retur' },
        value: null,
        hint: pendingHint('Days after delivery a return can be requested', 'Jumlah hari setelah diterima untuk mengajukan retur'),
      },
      {
        label: { en: 'Condition', id: 'Syarat barang' },
        value: null,
        hint: pendingHint('e.g. seal and cellophane intact, unused', 'mis. segel dan plastik utuh, belum dipakai'),
      },
      {
        label: { en: 'Refund method', id: 'Cara pengembalian dana' },
        value: null,
        hint: pendingHint('Refund vs exchange vs store credit, and timing', 'Refund / tukar / kredit belanja, dan lamanya'),
      },
      {
        label: { en: 'Return shipping', id: 'Ongkos kirim retur' },
        value: null,
        hint: pendingHint('Who pays for return delivery', 'Siapa yang menanggung ongkos retur'),
      },
    ],
  },
  {
    id: 'damaged',
    title: { en: 'If something arrives damaged', id: 'Jika barang tiba rusak' },
    paragraphs: [
      {
        en: 'Contact the house as soon as the parcel arrives, before using the fragrance, with photos of the box, the packaging and the bottle. Keep all packaging until the case is closed.',
        id: 'Hubungi kami segera setelah paket tiba, sebelum parfum dipakai, dengan foto kardus, kemasan, dan botolnya. Simpan seluruh kemasan sampai kasus selesai.',
      },
    ],
    facts: [
      {
        label: { en: 'Report within', id: 'Laporkan dalam' },
        value: null,
        hint: pendingHint('Hours/days after delivery to report damage', 'Jam/hari setelah diterima untuk melapor kerusakan'),
      },
      {
        label: { en: 'Unboxing video', id: 'Video unboxing' },
        value: null,
        hint: pendingHint('Whether an unboxing video is required', 'Apakah video unboxing diwajibkan'),
      },
    ],
  },
]

/* ---------------------------------------------------------------- terms & privacy */

export const termsUpdated: Localized | null = null

export const termsSections: PolicySection[] = [
  {
    id: 'about',
    title: { en: 'About this site', id: 'Tentang situs ini' },
    paragraphs: [
      {
        en: 'This site presents EREMOIR, an independent fragrance house in pre-launch. EREMOIR is a provisional working name. By using the site you accept these terms.',
        id: 'Situs ini menampilkan EREMOIR, rumah parfum independen dalam tahap pra-peluncuran. EREMOIR adalah nama kerja sementara. Dengan menggunakan situs ini Anda menyetujui ketentuan ini.',
      },
    ],
    facts: [
      {
        label: { en: 'Operated by', id: 'Dikelola oleh' },
        value: null,
        hint: pendingHint('Legal business name and form (e.g. PT / CV / sole trader)', 'Nama badan usaha resmi (mis. PT / CV / perorangan)'),
      },
      {
        label: { en: 'Registered address', id: 'Alamat terdaftar' },
        value: null,
        hint: pendingHint('Business address', 'Alamat usaha'),
      },
      {
        label: { en: 'Business registration', id: 'Nomor izin usaha' },
        value: null,
        hint: pendingHint('e.g. NIB, if applicable', 'mis. NIB, jika ada'),
      },
    ],
  },
  {
    id: 'products',
    title: { en: 'Products, prices & orders', id: 'Produk, harga & pesanan' },
    paragraphs: [
      {
        en: 'No product is on sale yet. When the shop opens, prices are shown in Indonesian rupiah, and an order is only binding once the house has confirmed it and payment has been received. Descriptions and imagery aim to be accurate; colours on screen can differ from the real object. Concept imagery currently on the site is atmospheric art, not product photography.',
        id: 'Belum ada produk yang dijual. Saat toko dibuka, harga ditampilkan dalam rupiah, dan pesanan baru mengikat setelah dikonfirmasi oleh kami dan pembayaran diterima. Deskripsi dan gambar dibuat seakurat mungkin; warna di layar bisa berbeda dari aslinya. Citra konsep di situs saat ini adalah seni atmosferik, bukan foto produk.',
      },
    ],
    facts: [
      {
        label: { en: 'Taxes', id: 'Pajak' },
        value: null,
        hint: pendingHint('Whether prices include VAT (PPN)', 'Apakah harga sudah termasuk PPN'),
      },
      {
        label: { en: 'Cancellation', id: 'Pembatalan' },
        value: null,
        hint: pendingHint('Whether and until when an order can be cancelled', 'Apakah dan sampai kapan pesanan bisa dibatalkan'),
      },
    ],
  },
  {
    id: 'delivery-returns',
    title: { en: 'Delivery & returns', id: 'Pengiriman & retur' },
    paragraphs: [
      {
        en: 'Delivery, returns and damaged-item procedures are described on the shipping & returns page, which forms part of these terms.',
        id: 'Prosedur pengiriman, retur, dan barang rusak dijelaskan di halaman pengiriman & retur, yang merupakan bagian dari ketentuan ini.',
      },
    ],
  },
  {
    id: 'privacy',
    title: { en: 'Privacy', id: 'Privasi' },
    paragraphs: [
      {
        en: 'This site has no accounts, no forms and no advertising or analytics trackers. It stores one item in your browser: your language preference. Fonts are loaded from Google Fonts, which receives your IP address as part of the request.',
        id: 'Situs ini tidak memiliki akun, formulir, maupun pelacak iklan atau analitik. Situs ini menyimpan satu hal di browser Anda: pilihan bahasa. Font dimuat dari Google Fonts, yang menerima alamat IP Anda sebagai bagian dari permintaan.',
      },
      {
        en: 'When you contact the house on WhatsApp or by email, we receive what you choose to send — usually your name, number or address and your message — and use it only to answer you and, if you order, to fulfil that order. We do not sell or share it for marketing. You can ask us to see or delete it at any time.',
        id: 'Saat Anda menghubungi kami lewat WhatsApp atau email, kami menerima apa yang Anda kirim — biasanya nama, nomor atau alamat, dan pesan Anda — dan hanya menggunakannya untuk menjawab dan, jika Anda memesan, untuk memproses pesanan tersebut. Kami tidak menjual atau membagikannya untuk pemasaran. Anda dapat meminta untuk melihat atau menghapusnya kapan saja.',
      },
    ],
    facts: [
      {
        label: { en: 'Data retention', id: 'Lama penyimpanan data' },
        value: null,
        hint: pendingHint('How long order and message data is kept', 'Berapa lama data pesanan dan pesan disimpan'),
      },
    ],
  },
  {
    id: 'ip',
    title: { en: 'Intellectual property', id: 'Hak kekayaan intelektual' },
    paragraphs: [
      {
        en: 'The texts, stories, imagery and design of this site belong to the house. Please do not reuse them commercially without written permission.',
        id: 'Teks, cerita, gambar, dan desain situs ini milik kami. Mohon tidak menggunakannya secara komersial tanpa izin tertulis.',
      },
    ],
  },
  {
    id: 'law',
    title: { en: 'Governing law & changes', id: 'Hukum yang berlaku & perubahan' },
    paragraphs: [
      {
        en: 'The house may revise these terms; the date at the top of this page shows the latest revision. Terms in force at the time of an order apply to that order.',
        id: 'Kami dapat merevisi ketentuan ini; tanggal di bagian atas halaman menunjukkan revisi terakhir. Ketentuan yang berlaku saat pemesanan berlaku untuk pesanan tersebut.',
      },
    ],
    facts: [
      {
        label: { en: 'Governing law', id: 'Hukum yang berlaku' },
        value: null,
        hint: pendingHint('Jurisdiction, confirmed with a legal adviser', 'Yurisdiksi, dikonfirmasi dengan penasihat hukum'),
      },
    ],
  },
]
