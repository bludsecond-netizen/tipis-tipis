/**
 * Single editable source of truth for the brand: name, tagline, palette,
 * language labels and story data. Change the brand here, not in components.
 */

export type Lang = 'en' | 'id'
export type Localized = Record<Lang, string>

export const brand = {
  name: 'EREMOIR',
  provisional: true,
  tagline: {
    en: 'An Archive of What Remains',
    id: 'Arsip dari Yang Tersisa',
  } satisfies Localized,
  heroLine: {
    en: 'Some places disappear. Their traces do not.',
    id: 'Sebagian tempat lenyap. Jejaknya tidak.',
  } satisfies Localized,
  collection: {
    en: 'The Places We Left',
    id: 'Tempat yang Kita Tinggalkan',
  } satisfies Localized,
  location: 'JAKARTA',
  year: 'MMXXVI',
}

export const palette = [
  { token: 'cathedral-black', hex: '#0B090D' },
  { token: 'obsidian', hex: '#111014' },
  { token: 'charcoal-plum', hex: '#241D24' },
  { token: 'deep-burgundy', hex: '#542833' },
  { token: 'blood-wine', hex: '#35151F' },
  { token: 'aged-brass', hex: '#9A805D' },
  { token: 'antique-gold', hex: '#B49A72' },
  { token: 'ash-vellum', hex: '#D8D0C2' },
  { token: 'stone-grey', hex: '#938A80' },
]

export type Story = {
  slug: string
  numeral: string
  title: Localized
  theme: Localized
  place: Localized
  excerpt: Localized
  memory: Localized
  image: string
  alt: Localized
  focal: string
}

export const stories: Story[] = [
  {
    slug: 'the-last-window',
    numeral: 'I',
    title: { en: 'The Last Window', id: 'Jendela Terakhir' },
    theme: {
      en: 'Departure, and the last familiar light',
      id: 'Kepergian, dan cahaya terakhir yang akrab',
    },
    place: {
      en: 'A second-floor room in a house that has already been sold.',
      id: 'Kamar di lantai dua sebuah rumah yang sudah terjual.',
    },
    excerpt: {
      en: 'The lamp is still on, and tomorrow the keys change hands.',
      id: 'Lampunya masih menyala, dan besok kuncinya berpindah tangan.',
    },
    memory: {
      en:
        'Tomorrow the keys change hands. Tonight the room keeps its ordinary sounds — the chair, the loose floorboard, the rain arriving late. The light stays where it has always been, and you stand in it a little longer than necessary, as though light could be packed.\n\nYou will remember the shape of the window, not the view. That is how places leave: one familiar thing at a time, until only the outline remains.',
      id:
        'Besok kuncinya berpindah tangan. Malam ini kamar itu tetap mempertahankan bunyi-bunyinya yang biasa — kursi, papan lantai yang longgar, hujan yang datang terlambat. Cahaya tetap di tempatnya seperti selalu, dan kau berdiri di dalamnya sedikit lebih lama dari yang perlu, seolah cahaya bisa dikemas.\n\nYang akan kau ingat adalah bentuk jendelanya, bukan pemandangannya. Begitulah tempat pergi: satu hal akrab demi satu hal akrab, sampai hanya garis luarnya yang tersisa.',
    },
    image: '/img/window.jpg',
    alt: {
      en: 'Concept imagery: a tall gothic window glowing above a dying lamp in an empty room.',
      id: 'Citra konsep: jendela gotik tinggi bercahaya di atas lampu yang hampir padam di ruangan kosong.',
    },
    focal: '50% 42%',
  },
  {
    slug: 'the-house-after-rain',
    numeral: 'II',
    title: { en: 'The House After Rain', id: 'Rumah Selepas Hujan' },
    theme: {
      en: 'Return, distance, and the strangeness of familiarity',
      id: 'Kembali, jarak, dan keanehan yang akrab',
    },
    place: {
      en: 'A house you lived in years ago, approached again from the gate.',
      id: 'Rumah yang kau tinggali bertahun-tahun lalu, didekati lagi dari gerbang.',
    },
    excerpt: {
      en: 'Nothing has moved, and the gate still catches on the same stone.',
      id: 'Tidak ada yang bergeser, dan gerbang masih tersangkut di batu yang sama.',
    },
    memory: {
      en:
        'Nothing has moved. The gate still catches on the same stone. Water runs in the channel it cut when you were small, and the house looks at you with the patience of something that never needed you to stay.\n\nReturning to the familiar feels almost like an accusation. You recognise the door and cannot remember which key opened it. For a moment the garden holds its breath, and the whole place is yours and entirely someone else’s.',
      id:
        'Tidak ada yang bergeser. Gerbang masih tersangkut di batu yang sama. Air mengalir di alur yang dulu ia potong saat kau masih kecil, dan rumah itu menatapmu dengan sabar, seperti sesuatu yang tak pernah butuh kau tetap tinggal.\n\nKembali ke yang akrab terasa hampir seperti tuduhan. Kau mengenali pintunya dan tak ingat kunci mana yang membukanya. Sesaat taman itu menahan napas, dan seluruh tempat itu milikmu sekaligus sepenuhnya milik orang lain.',
    },
    image: '/img/house.jpg',
    alt: {
      en: 'Concept imagery: a rain-wet colonial house at dusk with one lamp lit inside.',
      id: 'Citra konsep: rumah kolonial basah hujan saat senja dengan satu lampu menyala di dalam.',
    },
    focal: '50% 55%',
  },
  {
    slug: 'after-the-bell',
    numeral: 'III',
    title: { en: 'After the Bell', id: 'Selepas Lonceng' },
    theme: {
      en: 'Time, routine, and endings that keep sounding',
      id: 'Waktu, kebiasaan, dan akhir yang terus berbunyi',
    },
    place: {
      en: 'A courtyard closed at dusk, after the last bell of the day.',
      id: 'Halaman yang ditutup saat senja, setelah lonceng terakhir hari itu.',
    },
    excerpt: {
      en: 'The silence it leaves is not empty; it is arranged in the shape of the sound.',
      id: 'Keheningan yang ditinggalkannya tidak kosong; ia tersusun dalam bentuk bunyi itu.',
    },
    memory: {
      en:
        'The bell used to divide the day into usable pieces. Now it has stopped, and the silence it leaves is not empty — it is thick, exact, arranged in the shape of the sound.\n\nYou wait for the next one out of habit. It does not arrive. Somewhere above the courtyard the air is still trembling, and you understand that endings are not events but afterimages.',
      id:
        'Dulu lonceng membagi hari menjadi bagian-bagian yang bisa dipakai. Kini ia berhenti, dan keheningan yang ditinggalkannya tidak kosong — ia pekat, tepat, tersusun dalam bentuk bunyi itu.\n\nKau menunggu bunyi berikutnya karena kebiasaan. Ia tidak datang. Di suatu tempat di atas halaman, udara masih bergetar, dan kau mengerti bahwa akhir bukan peristiwa, melainkan bayangan yang tinggal.',
    },
    image: '/img/bell.jpg',
    alt: {
      en: 'Concept imagery: a bronze bell in a dark stone tower, lit by a single shaft of light.',
      id: 'Citra konsep: lonceng perunggu di menara batu gelap, disinari satu berkas cahaya.',
    },
    focal: '50% 40%',
  },
]

export const thesisLines: Localized[] = [
  { en: 'Some places disappear.', id: 'Sebagian tempat lenyap.' },
  { en: 'Their traces do not.', id: 'Jejaknya tidak.' },
]

export const nav = [
  { to: '/fragrances', key: 'navFragrances' },
  { to: '/collection', key: 'navCollection' },
  { to: '/archive', key: 'navArchive' },
  { to: '/house', key: 'navHouse' },
  { to: '/contact', key: 'navContact' },
] as const

export const ui = {
  skip: { en: 'Skip to content', id: 'Lompat ke isi' },
  navFragrances: { en: 'Fragrances', id: 'Parfum' },
  navCollection: { en: 'The Collection', id: 'Koleksi' },
  navArchive: { en: 'The Archive', id: 'Arsip' },
  navHouse: { en: 'The House', id: 'Rumah' },
  navContact: { en: 'Contact', id: 'Kontak' },
  menu: { en: 'Menu', id: 'Menu' },
  close: { en: 'Close', id: 'Tutup' },
  language: { en: 'Language', id: 'Bahasa' },
  prelaunch: { en: 'Pre-launch concept', id: 'Konsep pra-peluncuran' },
  heroEyebrow: {
    en: 'Independent fragrance house · working concept',
    id: 'Rumah parfum independen · konsep sementara',
  },
  enterArchive: { en: 'Enter the Archive', id: 'Masuk ke Arsip' },
  scroll: { en: 'Descend', id: 'Turun' },
  thesisEyebrow: { en: 'The premise', id: 'Premis' },
  premiseLabel: { en: 'What this is', id: 'Apa ini' },
  methodLabel: { en: 'How it is made', id: 'Cara kerjanya' },
  premise: {
    en: 'The project begins with an observation: we keep places by their atmosphere, not their facts. A stairwell, a particular hour of light, the way a room sounded when it stood empty.',
    id: 'Proyek ini dimulai dari satu pengamatan: kita menyimpan tempat lewat suasananya, bukan fakta-faktanya. Tangga, satu jam cahaya tertentu, bunyi sebuah ruangan saat kosong.',
  },
  method: {
    en: 'Each future fragrance is built around one place and one memory. The scent is written last, and only when it is real. Until then the archive holds the story, and says plainly that this is all it holds.',
    id: 'Setiap parfum dibangun dari satu tempat dan satu ingatan. Wangi ditulis terakhir, dan hanya ketika ia nyata. Sampai saat itu arsip memuat cerita, dan menyatakan dengan jelas bahwa hanya itu yang dimuatnya.',
  },
  houseLead: {
    en: 'EREMOIR is an independent fragrance house in the making, built around a single idea: that a scent is a way of keeping a place you can no longer enter.',
    id: 'EREMOIR adalah rumah parfum independen yang sedang dibangun, berangkat dari satu gagasan: wangi adalah cara menyimpan tempat yang tak bisa lagi kau masuki.',
  },
  houseBody: {
    en: 'There is no formula yet, no bottle in production, no price and no list of notes. What exists is an archive, an atmosphere, and a standard we intend to keep: atmosphere is not a substitute for product truth.',
    id: 'Belum ada formula, belum ada botol yang diproduksi, belum ada harga dan daftar notes. Yang ada adalah arsip, suasana, dan satu standar yang ingin kami jaga: suasana bukan pengganti kebenaran produk.',
  },
  collectionEyebrow: { en: 'First collection · working title', id: 'Koleksi pertama · judul sementara' },
  viewCollection: { en: 'View the collection', id: 'Lihat koleksi' },
  storyConcept: { en: 'Story concept — not a product', id: 'Konsep cerita — bukan produk' },
  placeLabel: { en: 'The place', id: 'Tempat' },
  memoryLabel: { en: 'The memory', id: 'Ingatan' },
  scentLabel: { en: 'The scent', id: 'Wangi' },
  readChapter: { en: 'Read the chapter', id: 'Baca bab' },
  vesselEyebrow: { en: 'Object study · 001', id: 'Studi objek · 001' },
  vesselTitle: { en: 'A vessel with nothing in it yet.', id: 'Sebuah wadah yang belum berisi apa pun.' },
  vesselBody: {
    en: 'This bottle is a form study in smoked glass and aged brass — an attempt to find the house silhouette before there is anything to put inside it. It turns under the pointer, takes light from a window that is not there, and is not for sale.',
    id: 'Botol ini adalah studi bentuk dalam kaca gelap dan kuningan tua — upaya menemukan siluet rumah sebelum ada apa pun untuk diisikan. Ia berputar mengikuti penunjuk, menerima cahaya dari jendela yang tidak ada, dan tidak untuk dijual.',
  },
  vesselCap: { en: 'Visual prototype · not a real product', id: 'Prototipe visual · bukan produk nyata' },
  vesselAlt: {
    en: 'Concept still life: a smoked glass flacon with an engraved brass cap on stone and burgundy velvet.',
    id: 'Still life konsep: flakon kaca gelap dengan tutup kuningan terukir di atas batu dan beludru burgundy.',
  },
  vesselDrag: { en: 'Turn the object', id: 'Putar objek' },
  dragHint: { en: 'Drag to turn · arrow keys when focused', id: 'Seret untuk memutar · tombol panah saat fokus' },
  houseEyebrow: { en: 'The house', id: 'Rumah ini' },
  houseTitle: { en: 'Built slowly, on purpose.', id: 'Dibangun perlahan, dengan sengaja.' },
  houseCta: { en: 'Read the house note', id: 'Baca catatan rumah' },
  stageTitle: { en: 'Where this stands', id: 'Posisi saat ini' },
  specMaterial: { en: 'Material', id: 'Material' },
  specMaterialValue: { en: 'Smoked glass, aged brass', id: 'Kaca gelap, kuningan tua' },
  specStatus: { en: 'Status', id: 'Status' },
  specStatusValue: { en: 'Form study — no contents', id: 'Studi bentuk — tanpa isi' },
  houseClosing: {
    en: 'What must be true before the archive opens a shop: a cleared name, a real formula, produced packaging, a tested checkout and honest terms. None of those are true yet, and the site says so rather than pretending otherwise.',
    id: 'Yang harus nyata sebelum arsip ini membuka toko: nama yang sudah bersih, formula sungguhan, kemasan yang diproduksi, pembayaran yang teruji, dan ketentuan yang jujur. Belum satu pun terpenuhi, dan situs ini mengatakannya alih-alih berpura-pura.',
  },
  placeholderTitle: { en: 'Nothing to receive it yet', id: 'Belum ada yang menerimanya' },
  houseBody2: {
    en: 'The work is deliberately slow. A name has to be cleared, a formula has to exist, a bottle has to be produced and a checkout has to be tested before a single price appears. Until then this remains what it is: a room, lit, waiting.',
    id: 'Pekerjaan ini sengaja dibuat lambat. Nama harus bersih, formula harus ada, botol harus diproduksi, dan pembayaran harus diuji sebelum satu harga pun muncul. Sampai saat itu, ini tetap seperti apa adanya: sebuah ruangan, menyala, menunggu.',
  },
  threeRules: { en: 'Three rules', id: 'Tiga aturan' },
  collectionLead: {
    en: 'Three stories about places that cannot be re-entered. None of them is a product yet, and the site says so on every chapter.',
    id: 'Tiga cerita tentang tempat yang tak bisa dimasuki lagi. Belum satu pun menjadi produk, dan situs ini menyatakannya di setiap bab.',
  },
  collectionNote: {
    en: 'The collection will open with a real composition: verified notes, concentration, volume and performance supplied by the perfumer. Until then these pages hold the story only — no invented fragrance pyramid, no price, no availability.',
    id: 'Koleksi akan dibuka dengan komposisi nyata: notes terverifikasi, konsentrasi, volume, dan performa dari parfumer. Sampai saat itu halaman ini hanya memuat cerita — tanpa piramida wangi karangan, tanpa harga, tanpa ketersediaan.',
  },
  archiveEyebrow: { en: 'The archive · index', id: 'Arsip · indeks' },
  archiveLead: {
    en: 'An index of what has been written down so far. Each entry is a story concept held in place until a real scent exists to accompany it.',
    id: 'Indeks dari apa yang sudah dicatat sejauh ini. Setiap entri adalah konsep cerita yang ditahan sampai ada wangi nyata yang menyertainya.',
  },
  colNo: { en: '№', id: '№' },
  colChapter: { en: 'Chapter', id: 'Bab' },
  colPlace: { en: 'Place', id: 'Tempat' },
  colTheme: { en: 'Theme', id: 'Tema' },
  colStatus: { en: 'Status', id: 'Status' },
  backArchive: { en: 'Back to the archive', id: 'Kembali ke arsip' },
  prevChapter: { en: 'Previous chapter', id: 'Bab sebelumnya' },
  nextChapter: { en: 'Next chapter', id: 'Bab berikutnya' },
  scentEmpty: { en: 'Not yet composed', id: 'Belum dikomposisikan' },
  scentNote: {
    en: 'No fragrance exists for this story. Notes, concentration and performance will be published here only when a verified formula is supplied by the perfumer — and never before.',
    id: 'Belum ada parfum untuk cerita ini. Notes, konsentrasi, dan performa akan diterbitkan di sini hanya ketika formula terverifikasi diberikan oleh parfumer — tidak sebelum itu.',
  },
  contactEyebrow: { en: 'Correspondence', id: 'Korespondensi' },
  contactTitle: {
    en: 'The archive is not yet open to letters.',
    id: 'Arsip ini belum dibuka untuk surat.',
  },
  contactBody: {
    en: 'No contact address has been configured for this concept. No form appears here because there is nothing to receive it, and a placeholder that pretends to submit is worse than no form at all.',
    id: 'Belum ada alamat kontak yang dikonfigurasi untuk konsep ini. Tidak ada formulir di sini karena belum ada yang menerimanya, dan formulir palsu lebih buruk daripada tidak ada formulir.',
  },
  contactState: { en: 'Contact not configured — stage 01', id: 'Kontak belum dikonfigurasi — tahap 01' },
  cartTitle: { en: 'Opening soon', id: 'Segera dibuka' },
  cartBody: {
    en: 'There is nothing to sell yet: no formula, no stock, no price, no payment provider. The cart stays closed until all of those exist and can be tested.',
    id: 'Belum ada yang bisa dijual: belum ada formula, stok, harga, atau penyedia pembayaran. Keranjang tetap tertutup sampai semuanya ada dan bisa diuji.',
  },
  cartState: { en: 'Commerce disabled · pre-launch', id: 'Perdagangan nonaktif · pra-peluncuran' },
  notFound: { en: 'This page is not in the archive.', id: 'Halaman ini tidak ada di arsip.' },
  notFoundBody: {
    en: 'The address may have changed, or the chapter was never written.',
    id: 'Alamatnya mungkin berubah, atau bab itu memang belum ditulis.',
  },
  notFoundCta: { en: 'Return to the entrance', id: 'Kembali ke pintu masuk' },
  footerNav: { en: 'Navigation', id: 'Navigasi' },
  footerStatus: { en: 'Status', id: 'Status' },
  footerNote: {
    en: 'EREMOIR is a provisional working title, not legally cleared. No fragrance, bottle, price, stock, review or shipping claim exists. All imagery is atmospheric concept art.',
    id: 'EREMOIR adalah nama kerja sementara, belum diklarifikasi secara hukum. Belum ada parfum, botol, harga, stok, ulasan, atau klaim pengiriman. Seluruh citra adalah seni konsep atmosferik.',
  },
  footerRights: { en: 'Concept prototype · no sales', id: 'Prototipe konsep · tanpa penjualan' },
} satisfies Record<string, Localized>

export const principles: { title: Localized; body: Localized }[] = [
  {
    title: { en: 'One place, one memory', id: 'Satu tempat, satu ingatan' },
    body: {
      en: 'Every future fragrance begins as a single place and the memory attached to it — never a mood board wearing a name.',
      id: 'Setiap parfum dimulai dari satu tempat dan ingatan yang melekat padanya — bukan papan suasana yang diberi nama.',
    },
  },
  {
    title: { en: 'The scent comes last', id: 'Wangi datang terakhir' },
    body: {
      en: 'Notes, concentration and performance are published only when the perfumer supplies them. Nothing is guessed, and no pyramid is drawn before it exists.',
      id: 'Notes, konsentrasi, dan performa hanya diterbitkan ketika parfumer memberikannya. Tidak ada yang diduga, dan tidak ada piramida yang digambar sebelum ada.',
    },
  },
  {
    title: { en: 'No theatre in the shop', id: 'Tanpa sandiwara di toko' },
    body: {
      en: 'No false scarcity, invented reviews, or speculative shipping promises. If it is not real, it is not on the page.',
      id: 'Tanpa kelangkaan palsu, ulasan karangan, atau janji pengiriman. Jika belum nyata, ia tidak ada di halaman.',
    },
  },
]

export const stageFacts: { label: Localized; value: Localized }[] = [
  {
    label: { en: 'Brand name', id: 'Nama merek' },
    value: { en: 'Provisional working title', id: 'Nama kerja sementara' },
  },
  {
    label: { en: 'Fragrance formulas', id: 'Formula parfum' },
    value: { en: 'None exist', id: 'Belum ada' },
  },
  {
    label: { en: 'Bottle & packaging', id: 'Botol & kemasan' },
    value: { en: 'Not produced', id: 'Belum diproduksi' },
  },
  {
    label: { en: 'Price, stock, shipping', id: 'Harga, stok, pengiriman' },
    value: { en: 'Not configured', id: 'Belum dikonfigurasi' },
  },
  {
    label: { en: 'Cart & checkout', id: 'Keranjang & pembayaran' },
    value: { en: 'Disabled', id: 'Nonaktif' },
  },
  {
    label: { en: 'Customer data', id: 'Data pelanggan' },
    value: { en: 'Not collected', id: 'Tidak dikumpulkan' },
  },
]

export type UiKey = keyof typeof ui
export const loc = (value: Localized, lang: Lang) => value[lang]
