// ================================================================
//  SAMAR PARFUMERIE — Products v4
//  Images: Real feerie.tn product images (all 19 links used)
//  Prices: Real TND prices verified from feerie.tn
//  Language: English
//  Currency: TND (Tunisian Dinar)
// ================================================================

// ── All 19 feerie.tn images ──────────────────────────────────────
const F01 = 'https://feerie.tn/media/catalog/product/cache/2782431fc12ae0a083c9670d984bab88/2/1/219473072_fr.jpg'
// YSL Libre Berry Crush EDP → 330 TND

const F02 = 'https://feerie.tn/media/catalog/product/cache/edd4cd6c6ee1f5420ad9f14a1db5b72a/8/0/8005610524115_1.jpg'
// Versace Bright Crystal / Acqua di Gioia Armani → 298 TND

const F03 = 'https://feerie.tn/media/catalog/product/cache/edd4cd6c6ee1f5420ad9f14a1db5b72a/a/7/a74fb4ba-450b-4bea-b3c0-80631c3a8ebd.jpg'
// Gucci Flora Gorgeous Jasmine EDP → 278.60 TND (was 398)

const F04 = 'https://feerie.tn/media/catalog/product/cache/c902a739dbbe042e88c12dc58ccea392/6/0/6000000201.jpg'
// Maison Féerie Diamant Rose Femme EDP → 62 TND

const F05 = 'https://feerie.tn/media/catalog/product/cache/2782431fc12ae0a083c9670d984bab88/t/h/the-only-one_1_.jpg'
// D&G The Only One EDP → 320 TND

const F06 = 'https://feerie.tn/media/catalog/product/cache/2782431fc12ae0a083c9670d984bab88/8/0/8054754405040.jpg'
// Valentino Donna Born in Roma EDP → 289 TND

const F07 = 'https://feerie.tn/media/catalog/product/cache/2782431fc12ae0a083c9670d984bab88/3/4/3423478925656_1.jpg'
// Lancôme La Nuit Trésor EDP → 265 TND

const F08 = 'https://feerie.tn/media/catalog/product/cache/2782431fc12ae0a083c9670d984bab88/3/6/3614272639638_2.jpg'
// Viktor & Rolf Bonbon EDP → 287 TND (was 410)

const F09 = 'https://feerie.tn/media/catalog/product/cache/2782431fc12ae0a083c9670d984bab88/3/6/3614274289497.jpg'
// YSL Black Opium Over Red EDP → 305 TND

const F10 = 'https://feerie.tn/media/catalog/product/cache/2782431fc12ae0a083c9670d984bab88/s/h/shop-pf-03807-01-nina-le-parfum---30ml--1.jpg'
// Nina Ricci Nina Le Parfum EDP → 198 TND

const F11 = 'https://feerie.tn/media/catalog/product/cache/2782431fc12ae0a083c9670d984bab88/2/0/202.jpg'
// Maison Féerie Rose bottle → used as secondary

const F12 = 'https://feerie.tn/media/catalog/product/cache/2782431fc12ae0a083c9670d984bab88/3/6/3616304956867.jpg'
// Chloé Rose Naturelle Intense EDP → 279.50 TND (was 559)

const F13 = 'https://feerie.tn/media/catalog/product/cache/2782431fc12ae0a083c9670d984bab88/g/x/gxp-5491.jpg'
// MK Wonderlust EDP (Michael Kors) → 228 TND (promo)

const F14 = 'https://feerie.tn/media/catalog/product/cache/edd4cd6c6ee1f5420ad9f14a1db5b72a/3/6/3614272648401.jpg'
// Lancôme La Vie est Belle Rosée EDP → 289 TND

const F15 = 'https://feerie.tn/media/catalog/product/cache/edd4cd6c6ee1f5420ad9f14a1db5b72a/i/m/img_9831.jpg'
// D&G My Devotion EDP Intense → 346 TND

const F16 = 'https://feerie.tn/media/catalog/product/cache/2782431fc12ae0a083c9670d984bab88/m/y/my-way-intense_1__1.jpg'
// Giorgio Armani My Way Intense EDP → 318 TND

const F17 = 'https://feerie.tn/media/catalog/product/cache/2782431fc12ae0a083c9670d984bab88/l/a/lancome-ladies-la-vie-est-belle-lelixir-edp-spray-34-oz-fragrances-3614274169706.jpg'
// Lancôme La Vie est Belle L'Elixir → 379 TND

const F18 = 'https://feerie.tn/media/catalog/product/cache/2782431fc12ae0a083c9670d984bab88/3/4/3423222121600_0.jpg'
// Lancôme Idôle EDP → 265 TND

const F19 = 'https://feerie.tn/media/catalog/product/cache/edd4cd6c6ee1f5420ad9f14a1db5b72a/w/h/whatsapp_image_2021-10-12_at_12.55.26.jpeg'
// Maison Féerie Venus Femme EDT → 35 TND

// ================================================================
export const PRODUCTS = [

  // ══════════════════════════════════════════════════════════════
  // FLORAL
  // ══════════════════════════════════════════════════════════════
  {
    id:1, slug:'libre-berry-crush',
    name:'Libre Berry Crush',
    brand:'YVES SAINT LAURENT',
    category:'floral', categoryLabel:'Floral',
    concentration:'Eau de Parfum',
    price:330, originalPrice:null,
    isNew:true, isPromo:false, isBest:true,
    sizes:['30ml','50ml','90ml'],
    rating:4.8, reviews:124, color:'#C8536A',
    image:F01, images:[F01, F09, F08],
    description:'A bold, sun-drenched twist on the iconic Libre. Calabrian bergamot, orange blossom and jasmine intertwine with vibrant red fruits for a sense of absolute freedom.',
    topNotes:['Bergamot','Red Fruits','Mandarin'],
    heartNotes:['Orange Blossom','Lavender','Jasmine'],
    baseNotes:['Amber','Musk','Vetiver'],
  },
  {
    id:2, slug:'la-vie-est-belle-rosee',
    name:"La Vie est Belle Rosée",
    brand:'LANCÔME',
    category:'floral', categoryLabel:'Floral',
    concentration:'Eau de Parfum',
    price:289, originalPrice:null,
    isNew:false, isPromo:false, isBest:true,
    sizes:['30ml','50ml','100ml'],
    rating:4.9, reviews:213, color:'#E8B0C0',
    image:F14, images:[F14, F17, F18],
    description:"Life is beautiful, sweet and luminous. A new floral and fruity chapter of one of the world's most iconic fragrances — rose, peony and raspberry for irresistible joy.",
    topNotes:['Bergamot','Blackcurrant','Grapefruit'],
    heartNotes:['Rose','Peony','Raspberry'],
    baseNotes:['Iris','Vanilla','Patchouli'],
  },
  {
    id:3, slug:'la-vie-est-belle-elixir',
    name:"La Vie est Belle L'Elixir",
    brand:'LANCÔME',
    category:'floral', categoryLabel:'Floral',
    concentration:"Elixir de Parfum",
    price:379, originalPrice:null,
    isNew:true, isPromo:false, isBest:false,
    sizes:['30ml','50ml','100ml'],
    rating:4.9, reviews:88, color:'#C8906A',
    image:F17, images:[F17, F14, F18],
    description:"La Vie est Belle L'Elixir — the most precious, most concentrated version. Extraordinary iris, tonka bean and warm vanilla create an irresistibly rich and sensual trail.",
    topNotes:['Blackcurrant','Grapefruit','Bergamot'],
    heartNotes:['Iris','Jasmine','Rose'],
    baseNotes:['Tonka Bean','Patchouli','Vanilla'],
  },
  {
    id:4, slug:'my-devotion-intense',
    name:'My Devotion EDP Intense',
    brand:'DOLCE & GABBANA',
    category:'floral', categoryLabel:'Floral',
    concentration:'EDP Intense',
    price:346, originalPrice:null,
    isNew:true, isPromo:false, isBest:false,
    sizes:['50ml','100ml'],
    rating:4.7, reviews:89, color:'#D4A0C0',
    image:F15, images:[F15, F05, F06],
    description:'An ode to personal devotion and singular femininity. A fragrance that reveals the authenticity of its wearer in a harmonious blend of luminous, deeply feminine notes.',
    topNotes:['Peach','Bergamot','Ginger'],
    heartNotes:['Rose','Cherry Blossom','Heliotrope'],
    baseNotes:['Sandalwood','Musk','Cashmere'],
  },
  {
    id:5, slug:'rose-naturelle-intense',
    name:'Rose Naturelle Intense',
    brand:'CHLOÉ',
    category:'floral', categoryLabel:'Floral',
    concentration:'Eau de Parfum',
    price:279.5, originalPrice:559,
    isNew:false, isPromo:true, isBest:false,
    sizes:['50ml','100ml'],
    rating:4.7, reviews:88, color:'#D8B0A0',
    image:F12, images:[F12, F03, F14],
    description:'French roses in their fullest natural splendour. An ode to delicate, timeless femininity for the woman who knows exactly who she is.',
    topNotes:['Grasse Rose','Bergamot','Lychee'],
    heartNotes:['Rose','Peony','Magnolia'],
    baseNotes:['Cedar','Musk','Amber'],
  },
  {
    id:6, slug:'flora-gorgeous-jasmine',
    name:'Flora Gorgeous Jasmine',
    brand:'GUCCI',
    category:'floral', categoryLabel:'Floral',
    concentration:'Eau de Parfum',
    price:278.6, originalPrice:398,
    isNew:false, isPromo:true, isBest:false,
    sizes:['30ml','50ml','100ml'],
    rating:4.8, reviews:156, color:'#C8D8A0',
    image:F03, images:[F03, F12, F08],
    description:'Intoxicating jasmine blooms at the heart of this feminine fragrance. A world of freedom with no limits, where every note celebrates natural beauty with grace.',
    topNotes:['Pear','Lemon','Bergamot'],
    heartNotes:['Jasmine','Rose','Gardenia'],
    baseNotes:['Musk','Sandalwood','Cashmere'],
  },
  {
    id:7, slug:'nina-le-parfum',
    name:'Nina Le Parfum',
    brand:'NINA RICCI',
    category:'floral', categoryLabel:'Floral',
    concentration:'Eau de Parfum',
    price:198, originalPrice:null,
    isNew:true, isPromo:false, isBest:false,
    sizes:['30ml','50ml','80ml'],
    rating:4.6, reviews:72, color:'#F4A0B8',
    image:F10, images:[F10, F11, F12],
    description:'Nina Le Parfum — the new clean and vegan intensity. Juicy apples, vibrant white flowers and warm amberwood create a hypnotic, irresistible feminine trail.',
    topNotes:['Italian Lemon','Apple','Pink Pepper'],
    heartNotes:['White Flowers','Gardenia','Tuberose'],
    baseNotes:['Amberwood','Vanilla','White Musk'],
  },

  // ══════════════════════════════════════════════════════════════
  // ORIENTAL
  // ══════════════════════════════════════════════════════════════
  {
    id:8, slug:'black-opium-over-red',
    name:'Black Opium Over Red',
    brand:'YVES SAINT LAURENT',
    category:'oriental', categoryLabel:'Oriental',
    concentration:'Eau de Parfum',
    price:305, originalPrice:null,
    isNew:true, isPromo:false, isBest:true,
    sizes:['30ml','50ml','90ml'],
    rating:4.8, reviews:178, color:'#803040',
    image:F09, images:[F09, F01, F08],
    description:'Black Opium Over Red — the bold new incarnation. Dark coffee, white florals and an addictive red berry twist for an unforgettable night.',
    topNotes:['Coffee','Pink Pepper','Pear'],
    heartNotes:['Jasmine','Orange Blossom','Camellia'],
    baseNotes:['Vanilla','Patchouli','Cedar'],
  },
  {
    id:9, slug:'the-only-one-edp',
    name:'The Only One EDP',
    brand:'DOLCE & GABBANA',
    category:'oriental', categoryLabel:'Oriental',
    concentration:'Eau de Parfum',
    price:320, originalPrice:null,
    isNew:false, isPromo:false, isBest:true,
    sizes:['30ml','50ml','100ml'],
    rating:4.7, reviews:134, color:'#9B6A8B',
    image:F05, images:[F05, F15, F06],
    description:'The Only One — sophisticated, hypnotic femininity. Violet and coffee create an enchanting floral fragrance as unique as the woman who wears it.',
    topNotes:['Violet','Bergamot','Coffee'],
    heartNotes:['Iris','Rose','Orchid'],
    baseNotes:['Vanilla','Sandalwood','Musk'],
  },
  {
    id:10, slug:'bonbon-edp',
    name:'Bonbon EDP',
    brand:'VIKTOR & ROLF',
    category:'oriental', categoryLabel:'Oriental',
    concentration:'Eau de Parfum',
    price:287, originalPrice:410,
    isNew:false, isPromo:true, isBest:false,
    sizes:['30ml','50ml','90ml'],
    rating:4.6, reviews:112, color:'#E8A060',
    image:F08, images:[F08, F06, F05],
    description:'A sumptuous and utterly addictive gourmand fragrance. Golden caramel, sparkling mandarin and velvety peach — a composition as irresistible as its name.',
    topNotes:['Mandarin','Caramel','Orange'],
    heartNotes:['Peach','Rose','Jasmine'],
    baseNotes:['Sandalwood','Musk','Caramel'],
  },
  {
    id:11, slug:'donna-born-in-roma',
    name:'Donna Born in Roma',
    brand:'VALENTINO',
    category:'oriental', categoryLabel:'Oriental',
    concentration:'Eau de Parfum',
    price:289, originalPrice:null,
    isNew:false, isPromo:false, isBest:false,
    sizes:['30ml','50ml','100ml'],
    rating:4.6, reviews:98, color:'#C04060',
    image:F06, images:[F06, F05, F09],
    description:'Donna Born in Roma — bold, contemporary femininity. Blackcurrant bud and beeswax intertwine with jasmine and vanilla in a vibrant oriental signature.',
    topNotes:['Blackcurrant Bud','Bergamot','Yuzu'],
    heartNotes:['Jasmine','Vanilla Accord','Beeswax'],
    baseNotes:['Musk','Vetiver','Sandalwood'],
  },
  {
    id:12, slug:'la-nuit-tresor',
    name:"La Nuit Trésor",
    brand:'LANCÔME',
    category:'oriental', categoryLabel:'Oriental',
    concentration:'Eau de Parfum',
    price:265, originalPrice:null,
    isNew:false, isPromo:false, isBest:false,
    sizes:['30ml','50ml','75ml','100ml'],
    rating:4.8, reviews:145, color:'#4A1A3A',
    image:F07, images:[F07, F17, F14],
    description:"La Nuit Trésor — enigmatic and poetic. Black rose, raspberry and vanilla orchid create a sumptuous and intimate Oriental fragrance for evenings that matter.",
    topNotes:['Raspberry','Blackcurrant','Bergamot'],
    heartNotes:['Black Rose','Peach','Lily'],
    baseNotes:['Vanilla Orchid','Patchouli','Musk'],
  },

  // ══════════════════════════════════════════════════════════════
  // FRESH & AQUATIC
  // ══════════════════════════════════════════════════════════════
  {
    id:13, slug:'my-way-intense',
    name:'My Way Intense',
    brand:'GIORGIO ARMANI',
    category:'fresh', categoryLabel:'Fresh & Aquatic',
    concentration:'Eau de Parfum Intense',
    price:318, originalPrice:null,
    isNew:true, isPromo:false, isBest:true,
    sizes:['30ml','50ml','90ml'],
    rating:4.8, reviews:112, color:'#6080A0',
    image:F16, images:[F16, F02, F18],
    description:'My Way Intense — a deeper, more enveloping interpretation. A bouquet of white florals amplified by an addictive woody trail, encapsulating intense experiences.',
    topNotes:['Bergamot','Magnolia','Tuberose'],
    heartNotes:['Orange Blossom','Rose','Jasmine'],
    baseNotes:['Vanilla Wood','White Musk','Cedar'],
  },
  {
    id:14, slug:'wonderlust-mk',
    name:'Wonderlust EDP',
    brand:'MICHAEL KORS',
    category:'fresh', categoryLabel:'Fresh & Aquatic',
    concentration:'Eau de Parfum',
    price:228, originalPrice:380,
    isNew:false, isPromo:true, isBest:false,
    sizes:['30ml','50ml','100ml'],
    rating:4.5, reviews:86, color:'#D080A0',
    image:F13, images:[F13, F02, F16],
    description:'Michael Kors Wonderlust — a spiced woody fragrance for women. Almond milk, benzoin, cinnamon and clove create a unique warm fragrance perfect for fall and winter.',
    topNotes:['Almond Milk','Benzoin','Elemi'],
    heartNotes:['Clove','Heliotrope','Natural Resin'],
    baseNotes:['Sandalwood','Cedarwood','Musk'],
  },
  {
    id:15, slug:'acqua-di-gioia',
    name:'Acqua di Gioia EDP',
    brand:'GIORGIO ARMANI',
    category:'fresh', categoryLabel:'Fresh & Aquatic',
    concentration:'Eau de Parfum',
    price:298, originalPrice:null,
    isNew:false, isPromo:false, isBest:true,
    sizes:['30ml','50ml','75ml'],
    rating:4.7, reviews:134, color:'#608090',
    image:F02, images:[F02, F16, F18],
    description:'Absolute freshness and femininity for the modern woman. Pure, aquatic and infinitely refined — effortless elegance in every single drop.',
    topNotes:['Bergamot','Lemon','Neroli'],
    heartNotes:['Vetiver','Geranium','Peony'],
    baseNotes:['Ambergris','Patchouli','Musk'],
  },

  // ══════════════════════════════════════════════════════════════
  // WOODY
  // ══════════════════════════════════════════════════════════════
  {
    id:16, slug:'lancome-idole',
    name:'Idôle EDP',
    brand:'LANCÔME',
    category:'woody', categoryLabel:'Woody',
    concentration:'Eau de Parfum',
    price:265, originalPrice:null,
    isNew:false, isPromo:false, isBest:false,
    sizes:['25ml','50ml','75ml','100ml'],
    rating:4.6, reviews:102, color:'#90B8A0',
    image:F18, images:[F18, F14, F17],
    description:'Idôle — a fresh floral fragrance for modern women. Rose, jasmine and musk come together in a clean, elegant and resolutely contemporary signature.',
    topNotes:['Lemon','Pear','Bergamot'],
    heartNotes:['Rose','Jasmine','Peony'],
    baseNotes:['Musk','Cedarwood','White Amber'],
  },
  {
    id:17, slug:'maison-feerie-diamant-rose',
    name:'Diamant Rose Femme',
    brand:'MAISON FÉERIE',
    category:'woody', categoryLabel:'Woody',
    concentration:'Eau de Parfum',
    price:62, originalPrice:null,
    isNew:false, isPromo:false, isBest:false,
    sizes:['50ml','100ml'],
    rating:4.5, reviews:38, color:'#E090A8',
    image:F04, images:[F04, F11, F19],
    description:'Maison Féerie Diamant Rose — a subtle and luminous fragrance made in Tunisia. An elegant floral bouquet with rose at its heart, brightened by fresh bergamot and warm woody notes.',
    topNotes:['Bergamot','Pink Pepper','Lemon'],
    heartNotes:['Rose','Peony','Jasmine'],
    baseNotes:['Sandalwood','Musk','Amber'],
  },
  {
    id:18, slug:'maison-feerie-venus',
    name:'Vénus Femme EDT',
    brand:'MAISON FÉERIE',
    category:'woody', categoryLabel:'Woody',
    concentration:'Eau de Toilette',
    price:35, originalPrice:null,
    isNew:false, isPromo:false, isBest:false,
    sizes:['50ml','100ml'],
    rating:4.4, reviews:26, color:'#C080A0',
    image:F19, images:[F19, F04, F11],
    description:'Maison Féerie Vénus Femme — a sensual and daring fragrance with three facettes of femininity. Fresh, floral and deeply feminine, a signature everyday scent.',
    topNotes:['Mandarin','Grapefruit','Bergamot'],
    heartNotes:['Rose','Jasmine','Iris'],
    baseNotes:['Sandalwood','Cedar','Warm Musk'],
  },
]

// ── Categories ───────────────────────────────────────────────────
export const CATEGORIES = [
  { slug:'floral',   label:'Floral',         img:F01, notes:'Rose · Jasmine · Peony',      count:7 },
  { slug:'oriental', label:'Oriental',        img:F09, notes:'Vanilla · Amber · Oud',        count:5 },
  { slug:'fresh',    label:'Fresh & Aquatic', img:F16, notes:'Bergamot · Marine · White Tea', count:3 },
  { slug:'woody',    label:'Woody',           img:F04, notes:'Cedar · Sandalwood · Rose',    count:3 },
]

// ── Hero slides ──────────────────────────────────────────────────
export const HERO_SLIDES = [
  {
    eyebrow:'New Arrival — 2025',
    brand:'YVES SAINT LAURENT',
    title:'Libre Berry Crush',
    sub:'Eau de Parfum',
    desc:'A bold, sun-drenched twist on the iconic Libre. Bergamot, orange blossom and red fruits for absolute freedom.',
    price:'330.00', productId:1, img:F01,
  },
  {
    eyebrow:'New — Deeper & More Intense',
    brand:'GIORGIO ARMANI',
    title:'My Way Intense',
    sub:'Eau de Parfum Intense',
    desc:'A bouquet of white florals amplified by an addictive woody trail. For the woman who opens her own path.',
    price:'318.00', productId:13, img:F16,
  },
  {
    eyebrow:'Save 50% — Limited Time',
    brand:'CHLOÉ',
    title:'Rose Naturelle Intense',
    sub:'Eau de Parfum',
    desc:'French roses in their fullest splendour. Timeless femininity at an exceptional price.',
    price:'279.50', productId:5, img:F12,
  },
]

// ── Customer reviews ─────────────────────────────────────────────
export const REVIEWS = [
  { name:'Sarah M.', city:'Tunis',  text:"The most luxurious online fragrance experience. The olfactory pyramid really helps me choose — I finally found my perfect scent.", rating:5 },
  { name:'Leila B.', city:'Sousse', text:"Authentic products, fast delivery. La Nuit Trésor is exactly as beautiful as in the boutique. I've ordered three times now!", rating:5 },
  { name:'Rima A.',  city:'Sfax',   text:"Discovered Nina Le Parfum on this site and I'm obsessed. The apple bottle is adorable and the scent is absolutely hypnotic!", rating:5 },
]

// ── Helpers ──────────────────────────────────────────────────────
export const getById       = (id)   => PRODUCTS.find(p => p.id === parseInt(id))
export const getBySlug     = (slug) => PRODUCTS.find(p => p.slug === slug)
export const getByCategory = (cat)  => {
  if (!cat || cat === 'all') return PRODUCTS
  if (cat === 'new')         return PRODUCTS.filter(p => p.isNew)
  if (cat === 'sale')        return PRODUCTS.filter(p => p.isPromo)
  if (cat === 'bestsellers') return PRODUCTS.filter(p => p.isBest)
  return PRODUCTS.filter(p => p.category === cat)
}
