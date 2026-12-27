// Lapak Squishy (Shopkins Squishy) — 30 Koleksi Squishy, 12 Aroma, 4 Tier Grosir & Pembeli Natural

export const SCENTS = {
    stroberi: {
        id: 'stroberi',
        label: 'Stroberi',
        color: '#E63968',
        softBg: '#FFE4EC',
        textColor: '#9E1C40',
        particleColor: 'rgba(230, 57, 104, 0.72)',
    },
    vanilla: {
        id: 'vanilla',
        label: 'Vanilla Susu',
        color: '#D99126',
        softBg: '#FEF1D6',
        textColor: '#855108',
        particleColor: 'rgba(235, 178, 76, 0.72)',
    },
    matcha: {
        id: 'matcha',
        label: 'Matcha',
        color: '#349E66',
        softBg: '#DCF7E8',
        textColor: '#16633B',
        particleColor: 'rgba(64, 178, 118, 0.72)',
    },
    cokelat: {
        id: 'cokelat',
        label: 'Cokelat',
        color: '#7D462B',
        softBg: '#F2E3DA',
        textColor: '#522915',
        particleColor: 'rgba(143, 88, 58, 0.68)',
    },
    peach: {
        id: 'peach',
        label: 'Persik Peach',
        color: '#F26B4E',
        softBg: '#FFE8E0',
        textColor: '#A6371E',
        particleColor: 'rgba(246, 126, 98, 0.72)',
    },
    melon: {
        id: 'melon',
        label: 'Melon Segar',
        color: '#4EB862',
        softBg: '#E1F9E5',
        textColor: '#1E6B2D',
        particleColor: 'rgba(98, 204, 118, 0.72)',
    },
    pandan: {
        id: 'pandan',
        label: 'Pandan Wangi',
        color: '#2E9E5B',
        softBg: '#DFF7E6',
        textColor: '#145930',
        particleColor: 'rgba(54, 176, 102, 0.74)',
    },
    karamel: {
        id: 'karamel',
        label: 'Gula Aren',
        color: '#B86B28',
        softBg: '#FCECD9',
        textColor: '#784112',
        particleColor: 'rgba(196, 122, 54, 0.72)',
    },
    pisang: {
        id: 'pisang',
        label: 'Pisang Susu',
        color: '#E5B822',
        softBg: '#FFF8D6',
        textColor: '#7D6005',
        particleColor: 'rgba(242, 202, 62, 0.75)',
    },
    mangga: {
        id: 'mangga',
        label: 'Mangga Manis',
        color: '#F59322',
        softBg: '#FFEDD6',
        textColor: '#965206',
        particleColor: 'rgba(247, 158, 56, 0.74)',
    },
    cotton_candy: {
        id: 'cotton_candy',
        label: 'Harum Manis',
        color: '#5C73E8',
        softBg: '#E6EBFF',
        textColor: '#2C3F9E',
        particleColor: 'rgba(118, 142, 245, 0.75)',
    },
    lavender: {
        id: 'lavender',
        label: 'Lavender',
        color: '#8257D6',
        softBg: '#EEE6FF',
        textColor: '#4D2894',
        particleColor: 'rgba(150, 114, 228, 0.75)',
    },
};

export const RISE_TIERS = {
    fast: {
        id: 'fast',
        label: 'Cepat Balik',
        shortLabel: 'Cepat Balik',
        isSlowRising: false,
        badgeBg: '#EAECEF',
        badgeText: '#3E4756',
        riseSeconds: 0.9,
    },
    medium: {
        id: 'medium',
        label: 'Empuk Sedang',
        shortLabel: 'Sedang',
        isSlowRising: false,
        badgeBg: '#FDECC8',
        badgeText: '#8A520A',
        riseSeconds: 1.9,
    },
    slow: {
        id: 'slow',
        label: 'Slow Rising',
        shortLabel: 'Slow Rising',
        isSlowRising: true,
        badgeBg: '#FFE0EB',
        badgeText: '#A61B50',
        riseSeconds: 3.6,
    },
    ultra: {
        id: 'ultra',
        label: 'Ultra Slow Rising',
        shortLabel: 'Ultra Slow',
        isSlowRising: true,
        badgeBg: '#EADBFF',
        badgeText: '#571FA3',
        riseSeconds: 5.6,
    },
};

export const RARITIES = {
    biasa: { id: 'biasa', label: 'Standar', bg: '#EFECE8', text: '#574C46' },
    lucu: { id: 'lucu', label: 'Laris', bg: '#FFE3EE', text: '#AC1F58' },
    premium: { id: 'premium', label: 'Premium', bg: '#E9DEFF', text: '#5C21B5' },
    langka: { id: 'langka', label: 'Kolektor Sultan', bg: '#FDECA6', text: '#875400' },
};

// 5 Interactive Squish Styles in Squish Test Studio
export const SQUISH_MODES = [
    {
        id: 'poke',
        label: 'Tusuk Jari',
        hint: 'Tusuk beberapa titik sekaligus — bekas jari tertinggal & balik pelan!',
    },
    {
        id: 'fist',
        label: 'Genggam',
        hint: 'Kepal erat 5 jari sampai pinggang squishy terjepit meluber!',
    },
    {
        id: 'stretch',
        label: 'Tarik Melar',
        hint: 'Tahan & geser jari ke samping/atas buat narik squishy melar kenyal!',
    },
    {
        id: 'twist',
        label: 'Pelintir',
        hint: 'Geser memutar buat melintir squishy jadi spiral lucu!',
    },
    {
        id: 'smash',
        label: 'Geprek',
        hint: 'Tekan telapak penuh sampai gepeng rata meja lalu lihat membalnya!',
    },
];

// 30 Distinct Squishies across 4 Supplier Tiers
export const SQUISHY_CATALOG = [
    // ==================== TIER 1: AGEN GROSIR PASAR (8 Items) ====================
    {
        id: 'roti_stroberi',
        name: 'Roti Sobek Stroberi',
        shape: 'bun',
        category: 'kue',
        scent: 'stroberi',
        rise: 'slow',
        riseSeconds: 3.5,
        rarity: 'lucu',
        supplierTier: 1,
        buyPrice: 20,
        sellPrice: 45,
        colors: { primary: '#FFA8C2', secondary: '#F25A87', accent: '#FFF6F8', cheek: '#E84878' },
        description: 'Roti bulat glasir stroberi manis. Dipencet penyok dalam, baliknya pelan memuaskan.',
    },
    {
        id: 'donat_vanilla',
        name: 'Donat Meses Kampung',
        shape: 'donut',
        category: 'kue',
        scent: 'vanilla',
        rise: 'fast',
        riseSeconds: 0.9,
        rarity: 'biasa',
        supplierTier: 1,
        buyPrice: 14,
        sellPrice: 32,
        colors: { primary: '#E8A864', secondary: '#FFF7E8', accent: '#F26B94', cheek: '#F0758E' },
        description: 'Donat gula susu meses warna-warni. Busanya ringan & membal cepat saat digeprek.',
    },
    {
        id: 'klepon_pandan',
        name: 'Klepon Pandan Lumer',
        shape: 'klepon',
        category: 'jajanan',
        scent: 'pandan',
        rise: 'slow',
        riseSeconds: 3.4,
        rarity: 'lucu',
        supplierTier: 1,
        buyPrice: 18,
        sellPrice: 42,
        colors: { primary: '#7ED992', secondary: '#38A158', accent: '#9E5422', cheek: '#F27E98' },
        description: 'Jajanan pasar bulat hijau tabur kelapa putih dengan lelehan gula merah di pucuknya!',
    },
    {
        id: 'onde_wijen',
        name: 'Onde-Onde Wijen',
        shape: 'onde',
        category: 'jajanan',
        scent: 'vanilla',
        rise: 'medium',
        riseSeconds: 1.8,
        rarity: 'biasa',
        supplierTier: 1,
        buyPrice: 16,
        sellPrice: 36,
        colors: { primary: '#E5A34B', secondary: '#C47E28', accent: '#FFF6DC', cheek: '#EB6A80' },
        description: 'Bulatan onde-onde kuning keemasan penuh bintik wijen yang pas banget ditusuk-tusuk.',
    },
    {
        id: 'pao_kucing_matcha',
        name: 'Bakpao Kucing Matcha',
        shape: 'cat',
        category: 'hewan',
        scent: 'matcha',
        rise: 'slow',
        riseSeconds: 3.8,
        rarity: 'lucu',
        supplierTier: 1,
        buyPrice: 26,
        sellPrice: 58,
        colors: { primary: '#96DBA8', secondary: '#4EB572', accent: '#FFF9E8', cheek: '#F587A2' },
        description: 'Bakpao karakter kucing gembul wangi teh hijau matcha yang adem dan slow rising.',
    },
    {
        id: 'cupcake_cokelat',
        name: 'Bolu Kukus Cokelat',
        shape: 'cupcake',
        category: 'kue',
        scent: 'cokelat',
        rise: 'medium',
        riseSeconds: 1.9,
        rarity: 'biasa',
        supplierTier: 1,
        buyPrice: 22,
        sellPrice: 48,
        colors: { primary: '#945638', secondary: '#F2CA8F', accent: '#E83F65', cheek: '#F27E94' },
        description: 'Bolu cup krim cokelat pekat dengan buah ceri merah di atasnya.',
    },
    {
        id: 'pisang_susu',
        name: 'Pisang Kepok Susu',
        shape: 'banana',
        category: 'buah',
        scent: 'pisang',
        rise: 'medium',
        riseSeconds: 1.7,
        rarity: 'biasa',
        supplierTier: 1,
        buyPrice: 19,
        sellPrice: 43,
        colors: { primary: '#FFE159', secondary: '#F2BE22', accent: '#FFFBE6', cheek: '#F2798F' },
        description: 'Pisang kuning montok setengah dikupas — paling seru kalau ditarik melar!',
    },
    {
        id: 'peach_mochi',
        name: 'Mochi Persik Peach',
        shape: 'peach',
        category: 'buah',
        scent: 'peach',
        rise: 'slow',
        riseSeconds: 3.9,
        rarity: 'lucu',
        supplierTier: 1,
        buyPrice: 30,
        sellPrice: 66,
        colors: { primary: '#FFB8A1', secondary: '#F56E69', accent: '#59C270', cheek: '#EB596A' },
        description: 'Buah persik kenyal merona dengan tekstur mochi slow rising halus.',
    },

    // ==================== TIER 2: DISTRIBUTOR KOTA (8 Items) ====================
    {
        id: 'martabak_keju',
        name: 'Martabak Cokelat Keju',
        shape: 'martabak',
        category: 'jajanan',
        scent: 'cokelat',
        rise: 'slow',
        riseSeconds: 4.0,
        rarity: 'lucu',
        supplierTier: 2,
        buyPrice: 42,
        sellPrice: 94,
        colors: { primary: '#E8AD54', secondary: '#6E3B22', accent: '#FFF2A6', cheek: '#F0758E' },
        description: 'Potongan martabak manis bersarang tebal dengan parutan keju & meses melimpah!',
    },
    {
        id: 'boba_brown_sugar',
        name: 'Cup Boba Gula Aren',
        shape: 'boba',
        category: 'jajanan',
        scent: 'karamel',
        rise: 'slow',
        riseSeconds: 3.7,
        rarity: 'lucu',
        supplierTier: 2,
        buyPrice: 40,
        sellPrice: 88,
        colors: { primary: '#F5DEC2', secondary: '#7A431D', accent: '#3B2314', cheek: '#F07892' },
        description: 'Gelas milk tea motif loreng gula aren lengkap dengan mutiara boba & sedotan besar.',
    },
    {
        id: 'semangka_segar',
        name: 'Potong Semangka Merah',
        shape: 'watermelon',
        category: 'buah',
        scent: 'melon',
        rise: 'fast',
        riseSeconds: 1.1,
        rarity: 'biasa',
        supplierTier: 2,
        buyPrice: 28,
        sellPrice: 62,
        colors: { primary: '#FF5E6C', secondary: '#43A85E', accent: '#2D2326', cheek: '#FF9BB0' },
        description: 'Irisan semangka segitiga segar dengan kulit hijau dan biji hitam imut.',
    },
    {
        id: 'bebek_kuning',
        name: 'Bebek Mandi Gembul',
        shape: 'duck',
        category: 'hewan',
        scent: 'pisang',
        rise: 'fast',
        riseSeconds: 1.0,
        rarity: 'lucu',
        supplierTier: 2,
        buyPrice: 32,
        sellPrice: 70,
        colors: { primary: '#FFE047', secondary: '#FF8826', accent: '#FFF5B8', cheek: '#FF7A92' },
        description: 'Bebek kuning berjambul lucu yang kenyal membal kalau digeprek atau digenggam.',
    },
    {
        id: 'beruang_madu',
        name: 'Beruang Madu Susu',
        shape: 'bear',
        category: 'hewan',
        scent: 'vanilla',
        rise: 'slow',
        riseSeconds: 3.6,
        rarity: 'lucu',
        supplierTier: 2,
        buyPrice: 38,
        sellPrice: 84,
        colors: { primary: '#DB9B5E', secondary: '#FFF0D1', accent: '#A86432', cheek: '#F2798B' },
        description: 'Boneka beruang karamel wangi susu madu. Favorit pelajar buat kado.',
    },
    {
        id: 'bolu_melon',
        name: 'Kue Lapis Pandan Melon',
        shape: 'cake',
        category: 'kue',
        scent: 'melon',
        rise: 'medium',
        riseSeconds: 2.0,
        rarity: 'biasa',
        supplierTier: 2,
        buyPrice: 34,
        sellPrice: 74,
        colors: { primary: '#A8E8A3', secondary: '#FFFDF5', accent: '#4BBF66', cheek: '#F2809C' },
        description: 'Potongan bolu lapis krim putih dengan wangi melon hijau segar.',
    },
    {
        id: 'es_krim_conello',
        name: 'Es Krim Cone Stroberi',
        shape: 'icecream',
        category: 'jajanan',
        scent: 'stroberi',
        rise: 'slow',
        riseSeconds: 3.5,
        rarity: 'lucu',
        supplierTier: 2,
        buyPrice: 36,
        sellPrice: 80,
        colors: { primary: '#FF9EBB', secondary: '#D99B5E', accent: '#9BF2C4', cheek: '#E84878' },
        description: 'Cone waffle renyah dengan 2 scoop es krim stroberi-mint yang asyik dipelintir.',
    },
    {
        id: 'paw_stroberi',
        name: 'Telapak Kucing Jelly',
        shape: 'paw',
        category: 'hewan',
        scent: 'stroberi',
        rise: 'ultra',
        riseSeconds: 5.5,
        rarity: 'premium',
        supplierTier: 2,
        buyPrice: 54,
        sellPrice: 124,
        colors: { primary: '#FFE3EC', secondary: '#F56998', accent: '#FFA8C5', cheek: '#E84878' },
        description: 'Paw kucing tebal dengan bantalan pink kenyal. Ultra Slow Rising 5.5 detik!',
    },

    // ==================== TIER 3: PABRIK SQUISHY ARTISANAL (7 Items) ====================
    {
        id: 'croissant_butter',
        name: 'Croissant Mentega',
        shape: 'croissant',
        category: 'kue',
        scent: 'vanilla',
        rise: 'slow',
        riseSeconds: 4.1,
        rarity: 'premium',
        supplierTier: 3,
        buyPrice: 58,
        sellPrice: 132,
        colors: { primary: '#E89F48', secondary: '#F7C97E', accent: '#C27424', cheek: '#F0718A' },
        description: 'Roti bulan sabit berlapis-lapis wangi butter hangat. Enak banget ditarik kiri-kanan!',
    },
    {
        id: 'stroberi_jumbo',
        name: 'Stroberi Kebun Jumbo',
        shape: 'strawberry',
        category: 'buah',
        scent: 'stroberi',
        rise: 'slow',
        riseSeconds: 4.2,
        rarity: 'premium',
        supplierTier: 3,
        buyPrice: 56,
        sellPrice: 128,
        colors: { primary: '#F2496B', secondary: '#4AB563', accent: '#FFE680', cheek: '#FF9EB5' },
        description: 'Buah stroberi merah merona seukuran genggaman tangan dengan mahkota daun hijau.',
    },
    {
        id: 'mangga_harum',
        name: 'Mangga Harum Manis',
        shape: 'mango',
        category: 'buah',
        scent: 'mangga',
        rise: 'slow',
        riseSeconds: 3.9,
        rarity: 'lucu',
        supplierTier: 3,
        buyPrice: 52,
        sellPrice: 118,
        colors: { primary: '#FFB838', secondary: '#F26430', accent: '#5EC269', cheek: '#EB5270' },
        description: 'Squishy mangga gradasi kuning-jingga yang padat dan wangi tropis manis.',
    },
    {
        id: 'waffle_madu',
        name: 'Waffle Kotak Gula Aren',
        shape: 'waffle',
        category: 'kue',
        scent: 'karamel',
        rise: 'medium',
        riseSeconds: 2.2,
        rarity: 'lucu',
        supplierTier: 3,
        buyPrice: 48,
        sellPrice: 108,
        colors: { primary: '#E5A249', secondary: '#B86E22', accent: '#FFF099', cheek: '#EB6580' },
        description: 'Waffle kotak bertekstur kisi-kisi dengan lelehan sirup aren & mentega di tengahnya.',
    },
    {
        id: 'kelinci_mochi',
        name: 'Kelinci Mochi Telinga Panjang',
        shape: 'bunny',
        category: 'hewan',
        scent: 'stroberi',
        rise: 'slow',
        riseSeconds: 4.3,
        rarity: 'premium',
        supplierTier: 3,
        buyPrice: 62,
        sellPrice: 142,
        colors: { primary: '#FFF5F8', secondary: '#FFA8C5', accent: '#FF75A0', cheek: '#F25C8A' },
        description: 'Kelinci putih bulat dengan kuping panjang menjuntai yang lucu banget kalau ditarik.',
    },
    {
        id: 'alpukat_mentega',
        name: 'Alpukat Mentega Kocok',
        shape: 'avocado',
        category: 'buah',
        scent: 'matcha',
        rise: 'ultra',
        riseSeconds: 5.3,
        rarity: 'premium',
        supplierTier: 3,
        buyPrice: 64,
        sellPrice: 146,
        colors: { primary: '#B8E878', secondary: '#3B7A40', accent: '#8C5230', cheek: '#F27E98' },
        description: 'Belahan alpukat hijau krem dengan biji bulat menonjol di perutnya. Ultra Slow Rising!',
    },
    {
        id: 'awan_cotton',
        name: 'Awan Harum Manis',
        shape: 'cloud',
        category: 'fantasi',
        scent: 'cotton_candy',
        rise: 'ultra',
        riseSeconds: 5.8,
        rarity: 'premium',
        supplierTier: 3,
        buyPrice: 68,
        sellPrice: 155,
        colors: { primary: '#B3DCFF', secondary: '#FFB8E1', accent: '#FFE985', cheek: '#F277A8' },
        description: 'Awan gulali pasar malam yang super lembut, baliknya pelan banget waktu diremas.',
    },

    // ==================== TIER 4: IMPORTIR KOLEKTOR SULTAN (7 Items) ====================
    {
        id: 'taiyaki_cokelat',
        name: 'Kue Ikan Taiyaki Lumer',
        shape: 'taiyaki',
        category: 'jajanan',
        scent: 'cokelat',
        rise: 'ultra',
        riseSeconds: 5.4,
        rarity: 'premium',
        supplierTier: 4,
        buyPrice: 78,
        sellPrice: 178,
        colors: { primary: '#E09A48', secondary: '#753E22', accent: '#F7C988', cheek: '#F06E88' },
        description: 'Kue ikan Jepang isi krim cokelat dengan detail sisik timbul yang renyah bunyi ASMR-nya.',
    },
    {
        id: 'hamster_keju',
        name: 'Hamster Pipi Gembul',
        shape: 'hamster',
        category: 'hewan',
        scent: 'vanilla',
        rise: 'ultra',
        riseSeconds: 5.5,
        rarity: 'premium',
        supplierTier: 4,
        buyPrice: 82,
        sellPrice: 188,
        colors: { primary: '#F5B971', secondary: '#FFF7EB', accent: '#E08E45', cheek: '#FF7896' },
        description: 'Hamster bulat berpipi super gembul — paling gemas kalau dicubit atau digenggam penuh!',
    },
    {
        id: 'pudding_matcha',
        name: 'Pudding Karamel Matcha',
        shape: 'pudding',
        category: 'kue',
        scent: 'matcha',
        rise: 'ultra',
        riseSeconds: 6.0,
        rarity: 'premium',
        supplierTier: 4,
        buyPrice: 86,
        sellPrice: 196,
        colors: { primary: '#88D692', secondary: '#6E4228', accent: '#FFF7E3', cheek: '#F07D97' },
        description: 'Squishy jumbo bentuk pudding saus karamel. Busa memory foam kualitas tinggi!',
    },
    {
        id: 'panda_bambu',
        name: 'Panda Guling Pandan',
        shape: 'panda',
        category: 'hewan',
        scent: 'pandan',
        rise: 'ultra',
        riseSeconds: 5.9,
        rarity: 'langka',
        supplierTier: 4,
        buyPrice: 94,
        sellPrice: 218,
        colors: { primary: '#FFFDF9', secondary: '#2E2B33', accent: '#7ED992', cheek: '#FF82A0' },
        description: 'Boneka panda gembul beraroma pandan manis dengan busa padat super lambat balik.',
    },
    {
        id: 'makaron_lavender',
        name: 'Makaron Sultan Lavender',
        shape: 'macaron',
        category: 'kue',
        scent: 'lavender',
        rise: 'ultra',
        riseSeconds: 6.2,
        rarity: 'langka',
        supplierTier: 4,
        buyPrice: 102,
        sellPrice: 238,
        colors: { primary: '#C4A8FF', secondary: '#FFF2F9', accent: '#F5C242', cheek: '#F07EB4' },
        description: 'Makaron impor wangi lavender Prancis dengan mutiara emas. Incaran pembeli Sultan!',
    },
    {
        id: 'bintang_galaksi',
        name: 'Bintang Malam Galaksi',
        shape: 'star',
        category: 'fantasi',
        scent: 'lavender',
        rise: 'ultra',
        riseSeconds: 6.5,
        rarity: 'langka',
        supplierTier: 4,
        buyPrice: 115,
        sellPrice: 270,
        colors: { primary: '#9381FF', secondary: '#FF9CE3', accent: '#FFE678', cheek: '#FF7EB6' },
        description: 'Squishy bintang lima sudut warna langit galaksi ungu-pink. Enak banget dipelintir spiral!',
    },
    {
        id: 'unicorn_donat',
        name: 'Donat Unicorn Sultan',
        shape: 'unicorn',
        category: 'fantasi',
        scent: 'stroberi',
        rise: 'ultra',
        riseSeconds: 6.8,
        rarity: 'langka',
        supplierTier: 4,
        buyPrice: 130,
        sellPrice: 310,
        colors: { primary: '#FFC7E5', secondary: '#A8DFFF', accent: '#F5C038', cheek: '#EB5B8F' },
        description: 'Koleksi kasta tertinggi! Ukuran jumbo bertanduk emas, wangi stroberi pekat & Ultra Slow 6.8 detik.',
    },
];

export function getSquishyById(id) {
    return SQUISHY_CATALOG.find((item) => item.id === id) || SQUISHY_CATALOG[0];
}

export const SHOP_LEVELS = [
    {
        level: 1,
        name: 'Lapak Pinggir Jalan',
        shortType: 'Lapak Kaki Lima',
        subtitle: 'Terpal tenda pinggir jalan, meja lipat kayu 4 slot',
        slots: 4,
        maxCustomers: 2,
        priceBonus: 0,
        cost: 0,
    },
    {
        level: 2,
        name: 'Kios Kayu Pasar Sore',
        shortType: 'Kios Kayu',
        subtitle: 'Kios papan kayu lampu gantung, 8 slot pajangan (+10% harga)',
        slots: 8,
        maxCustomers: 2,
        priceBonus: 0.1,
        cost: 180,
    },
    {
        level: 3,
        name: 'Ruko Squishy Komplek',
        shortType: 'Ruko Ber-AC',
        subtitle: 'Ruko tembok berjendela kaca & AC, 12 slot rak (+20% harga)',
        slots: 12,
        maxCustomers: 3,
        priceBonus: 0.2,
        cost: 520,
    },
    {
        level: 4,
        name: 'Toko Pusat Squishy',
        shortType: 'Toko Flagship',
        subtitle: 'Toko besar berlampu sorot, 16 slot rak & harga jual +35%',
        slots: 16,
        maxCustomers: 3,
        priceBonus: 0.35,
        cost: 1250,
    },
];

export const GLASS_CASE_LEVELS = [
    {
        level: 0,
        name: 'Belum Punya Etalase',
        slots: 0,
        priceBonus: 0,
        vipChanceBonus: 0,
        cost: 0,
    },
    {
        level: 1,
        name: 'Etalase Kaca Aluminium',
        subtitle: 'Lemari kaca 4 slot bebas debu (+35% harga jual & pancing Kolektor)',
        slots: 4,
        priceBonus: 0.35,
        vipChanceBonus: 0.18,
        cost: 240,
    },
    {
        level: 2,
        name: 'Etalase Kaca Lampu Sorot',
        subtitle: 'Etalase 6 slot berlampu LED hangat (+60% harga jual & ramai Sultan)',
        slots: 6,
        priceBonus: 0.6,
        vipChanceBonus: 0.32,
        cost: 720,
    },
];

export const AUTO_CASHIER_LEVELS = [
    {
        level: 0,
        name: 'Jaga Sendiri',
        intervalSec: 0,
        tipBonus: 0,
        cost: 0,
    },
    {
        level: 1,
        name: 'Mbak Sari (Kasir Bantu)',
        subtitle: 'Otomatis layani pembeli yang cocok tiap 7.5 detik',
        intervalSec: 7.5,
        tipBonus: 0.05,
        cost: 350,
    },
    {
        level: 2,
        name: 'Kasir Pintar + Mesin POS',
        subtitle: 'Layani otomatis super cepat tiap 3.8 detik + tip 15%',
        intervalSec: 3.8,
        tipBonus: 0.15,
        cost: 900,
    },
];

export const SUPPLIER_TIER_LEVELS = [
    { level: 1, name: 'Agen Grosir Pasar', subtitle: '8 squishy harian & jajanan pasar', cost: 0 },
    { level: 2, name: 'Distributor Kota', subtitle: 'Buka Martabak, Boba Aren, Bebek, Semangka & Paw Jelly (16 item)', cost: 200 },
    { level: 3, name: 'Pabrik Squishy Artisanal', subtitle: 'Buka Croissant, Stroberi Jumbo, Mangga, Kelinci & Alpukat (23 item)', cost: 480 },
    { level: 4, name: 'Importir Kolektor Sultan', subtitle: 'Buka semua 30 squishy termasuk Taiyaki, Hamster, Panda & Bintang Galaksi!', cost: 950 },
];

export const AMBIENCE_LEVELS = [
    { level: 0, name: 'Biasa Aja', patienceBonus: 0, spawnSpeedup: 0, cost: 0 },
    { level: 1, name: 'Spanduk & Kipas Angin', subtitle: 'Pembeli betah nunggu (+25% sabar) & lapak makin dilirik', patienceBonus: 0.25, spawnSpeedup: 0.2, cost: 160 },
    { level: 2, name: 'Pengharum & Musik Toko', subtitle: 'Kesabaran pembeli +55% & bintang warung cepat naik', patienceBonus: 0.55, spawnSpeedup: 0.35, cost: 480 },
];

const CUSTOMER_PROFILES = [
    { name: 'Nadia', role: 'Anak SMA', hair: '#2B1E28', shirt: '#E86F92', skin: '#FAD3B8', style: 'bob' },
    { name: 'Raka', role: 'Mahasiswa', hair: '#211F29', shirt: '#4B83D8', skin: '#EDBC98', style: 'short' },
    { name: 'Ayu', role: 'Adik Kecil', hair: '#543025', shirt: '#4EB883', skin: '#FFE0C9', style: 'pigtails' },
    { name: 'Bang Dimas', role: 'Kurir Istirahat', hair: '#1F1D24', shirt: '#EE6C2D', skin: '#E3AD86', style: 'cap' },
    { name: 'Citra', role: 'Karyawan', hair: '#45283C', shirt: '#8C6BE8', skin: '#FADAC3', style: 'bun' },
    { name: 'Sinta', role: 'Tetangga', hair: '#33201E', shirt: '#E05A5A', skin: '#F2C6A2', style: 'long' },
    { name: 'Fajar', role: 'Pelajar', hair: '#3D2B20', shirt: '#3DAEC2', skin: '#FAD1B4', style: 'curly' },
    { name: 'Ci Clara', role: 'Kolektor Sultan', hair: '#5E314E', shirt: '#E5A93B', skin: '#FFE2CE', style: 'vip', isVip: true },
    { name: 'Ko Hendra', role: 'Pemburu Langka', hair: '#222F54', shirt: '#7A58D6', skin: '#F2C3A0', style: 'vip', isVip: true },
];

const CATEGORY_LABELS = {
    jajanan: 'model jajanan lokal',
    kue: 'bentuk roti/kue',
    hewan: 'karakter hewan lucu',
    buah: 'bentuk buah segar',
    fantasi: 'model unik/fantasi',
};

const REQUEST_TEMPLATES = [
    {
        type: 'scent_and_slow',
        build: (target) => ({
            text: `Kak, cari yang wangi ${SCENTS[target.scent].label.toLowerCase()} sama slow rising dong!`,
            criteria: { scent: target.scent, slowRising: true },
            chips: [
                { kind: 'scent', value: target.scent, label: `Wangi ${SCENTS[target.scent].label}` },
                { kind: 'slow', value: true, label: 'Slow Rising' },
            ],
        }),
    },
    {
        type: 'scent_only',
        build: (target) => ({
            text: `Ada squishy yang wangi ${SCENTS[target.scent].label.toLowerCase()} nggak kak? Pengen cium wanginya.`,
            criteria: { scent: target.scent },
            chips: [
                { kind: 'scent', value: target.scent, label: `Wangi ${SCENTS[target.scent].label}` },
            ],
        }),
    },
    {
        type: 'category_only',
        build: (target) => ({
            text: `Lagi pengen koleksi squishy ${CATEGORY_LABELS[target.category]} nih kak, ada stoknya?`,
            criteria: { category: target.category },
            chips: [
                { kind: 'category', value: target.category, label: CATEGORY_LABELS[target.category] },
            ],
        }),
    },
    {
        type: 'slow_and_category',
        build: (target) => ({
            text: `Beli squishy ${CATEGORY_LABELS[target.category]} dong kak, tapi wajib slow rising ya!`,
            criteria: { category: target.category, slowRising: true },
            chips: [
                { kind: 'category', value: target.category, label: CATEGORY_LABELS[target.category] },
                { kind: 'slow', value: true, label: 'Slow Rising' },
            ],
        }),
    },
    {
        type: 'ultra_slow',
        build: (target) => ({
            text: `Cari yang Ultra Slow Rising wangi ${SCENTS[target.scent].label.toLowerCase()} kak, berani bayar lebih!`,
            criteria: { ultraSlow: true, scent: target.scent },
            chips: [
                { kind: 'ultra', value: true, label: 'Ultra Slow Rising' },
                { kind: 'scent', value: target.scent, label: `Wangi ${SCENTS[target.scent].label}` },
            ],
        }),
    },
    {
        type: 'specific_item',
        build: (target) => ({
            text: `Kak, stok ${target.name} ada? Boleh dites remas/tarik dulu nggak?`,
            criteria: { itemId: target.id },
            chips: [
                { kind: 'item', value: target.id, label: target.name },
            ],
        }),
    },
    {
        type: 'any_slow',
        build: () => ({
            text: `Lagi penat nih kak, cari squishy apa aja yang penting empuk slow rising buat diremas-remas!`,
            criteria: { slowRising: true },
            chips: [
                { kind: 'slow', value: true, label: 'Wajib Slow Rising' },
            ],
        }),
    },
];

let customerSeq = 1;

export function generateCustomer({ supplierTier, glassLevel, ambienceLevel, stockedIds = [] }) {
    const unlockedItems = SQUISHY_CATALOG.filter((item) => item.supplierTier <= supplierTier);
    const vipChance = 0.06 + (GLASS_CASE_LEVELS[glassLevel]?.vipChanceBonus || 0);
    const isVip = Math.random() < vipChance && (supplierTier >= 2 || glassLevel >= 1);

    const regularProfiles = CUSTOMER_PROFILES.filter((p) => !p.isVip);
    const vipProfiles = CUSTOMER_PROFILES.filter((p) => p.isVip);
    const profile = isVip
        ? vipProfiles[Math.floor(Math.random() * vipProfiles.length)]
        : regularProfiles[Math.floor(Math.random() * regularProfiles.length)];

    let targetPool = unlockedItems;
    if (stockedIds.length > 0 && Math.random() < 0.7) {
        const stockedCatalog = stockedIds.map((id) => getSquishyById(id));
        if (isVip) {
            const premiumStocked = stockedCatalog.filter((s) => s.rise === 'ultra' || s.rise === 'slow');
            targetPool = premiumStocked.length > 0 ? premiumStocked : stockedCatalog;
        } else {
            targetPool = stockedCatalog;
        }
    } else if (isVip) {
        const highTier = unlockedItems.filter((s) => s.rise === 'ultra' || s.rarity === 'premium' || s.rarity === 'langka');
        if (highTier.length > 0) targetPool = highTier;
    }

    const target = targetPool[Math.floor(Math.random() * targetPool.length)] || unlockedItems[0];

    let template;
    if (isVip) {
        template = target.rise === 'ultra'
            ? REQUEST_TEMPLATES.find((t) => t.type === 'ultra_slow')
            : REQUEST_TEMPLATES.find((t) => t.type === 'scent_and_slow');
    } else {
        const candidates = ['scent_only', 'category_only', 'specific_item'];
        if (RISE_TIERS[target.rise].isSlowRising) {
            candidates.push('scent_and_slow', 'scent_and_slow', 'slow_and_category', 'any_slow');
        }
        if (target.rise === 'ultra') candidates.push('ultra_slow');
        const chosenType = candidates[Math.floor(Math.random() * candidates.length)];
        template = REQUEST_TEMPLATES.find((t) => t.type === chosenType) || REQUEST_TEMPLATES[1];
    }

    const req = template.build(target);
    const basePatience = isVip ? 58 : 48;
    const patienceMultiplier = 1 + (AMBIENCE_LEVELS[ambienceLevel]?.patienceBonus || 0);
    const maxPatience = Math.round(basePatience * patienceMultiplier);

    return {
        uid: `cust_${Date.now()}_${customerSeq++}`,
        name: profile.name,
        role: profile.role,
        avatar: profile,
        isVip,
        requestText: req.text,
        criteria: req.criteria,
        chips: req.chips,
        patience: maxPatience,
        maxPatience,
    };
}

export function evaluateMatch(customer, squishy) {
    const c = customer.criteria;
    const riseMeta = RISE_TIERS[squishy.rise];
    let checks = 0;
    let passed = 0;
    const reasons = [];

    if (c.itemId) {
        checks++;
        if (squishy.id === c.itemId) {
            passed++;
            reasons.push('Barang persis yang dicari!');
        } else {
            reasons.push('Bukan model yang ditanya');
        }
    }
    if (c.scent) {
        checks++;
        if (squishy.scent === c.scent) {
            passed++;
            reasons.push(`Wangi ${SCENTS[c.scent].label} cocok!`);
        } else {
            reasons.push(`Ini wangi ${SCENTS[squishy.scent].label}, bukan ${SCENTS[c.scent].label}`);
        }
    }
    if (c.category) {
        checks++;
        if (squishy.category === c.category) {
            passed++;
            reasons.push('Bentuknya sesuai!');
        } else {
            reasons.push('Kategori bentuknya beda');
        }
    }
    if (c.slowRising) {
        checks++;
        if (riseMeta.isSlowRising) {
            passed++;
            reasons.push('Empuk & Slow Rising!');
        } else {
            reasons.push('Terlalu cepat balik, kurang slow rising');
        }
    }
    if (c.ultraSlow) {
        checks++;
        if (squishy.rise === 'ultra') {
            passed++;
            reasons.push('Ultra Slow Rising mantap!');
        } else if (riseMeta.isSlowRising) {
            passed += 0.5;
            reasons.push('Lumayan slow rising, walau belum Ultra');
        } else {
            reasons.push('Bukan Ultra Slow Rising');
        }
    }

    const ratio = checks > 0 ? passed / checks : 1;
    if (ratio >= 0.99) {
        return { grade: 'perfect', label: 'Pas Banget!', multiplier: 1.0, tipRatio: customer.isVip ? 0.35 : 0.2, reasons };
    }
    if (ratio >= 0.5) {
        return { grade: 'partial', label: 'Lumayan Cocok', multiplier: 0.8, tipRatio: 0, reasons };
    }
    return { grade: 'mismatch', label: 'Nggak Cocok', multiplier: 0, tipRatio: 0, reasons };
}
