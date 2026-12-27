// Lapak Squishy — 50 Koleksi Squishy, 16 Aroma, Sistem Level XP Pembeli, & 8 Gaya Remas ASMR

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
    jeruk: {
        id: 'jeruk',
        label: 'Jeruk Segar',
        color: '#F97316',
        softBg: '#FFEDD5',
        textColor: '#9A3412',
        particleColor: 'rgba(249, 115, 22, 0.74)',
    },
    kopi: {
        id: 'kopi',
        label: 'Kopi Susu',
        color: '#6F4E37',
        softBg: '#EFE5DC',
        textColor: '#4A3222',
        particleColor: 'rgba(122, 86, 60, 0.72)',
    },
    taro: {
        id: 'taro',
        label: 'Taro Ungu',
        color: '#9353D3',
        softBg: '#F3E8FF',
        textColor: '#581C87',
        particleColor: 'rgba(156, 98, 218, 0.74)',
    },
    bubblegum: {
        id: 'bubblegum',
        label: 'Permen Karet',
        color: '#EC4899',
        softBg: '#FCE7F3',
        textColor: '#9D174D',
        particleColor: 'rgba(244, 114, 182, 0.76)',
    },
    durian: {
        id: 'durian',
        label: 'Durian Manis',
        color: '#CA8A04',
        softBg: '#FEF9C3',
        textColor: '#713F12',
        particleColor: 'rgba(234, 179, 8, 0.76)',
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

// Player Level Curve (Unlocks Supplier Catalog automatically via Customer XP!)
export const PLAYER_LEVELS = [
    { level: 1, xpRequired: 0, rewardCoins: 0, title: 'Pedagang Pemula', unlockSummary: '8 Squishy Awal' },
    { level: 2, xpRequired: 45, rewardCoins: 45, title: 'Penjual Ramah', unlockSummary: '+6 Squishy Baru (Kue Cubit, Kopi Susu, Bebek, dll)' },
    { level: 3, xpRequired: 115, rewardCoins: 65, title: 'Langganan Warga', unlockSummary: '+6 Squishy Baru (Martabak, Boba, Kucing Oren, dll)' },
    { level: 4, xpRequired: 210, rewardCoins: 90, title: 'Juragan Pasar', unlockSummary: '+6 Squishy Baru (Es Kepal, Roti Bakar, Paw Jelly, dll)' },
    { level: 5, xpRequired: 340, rewardCoins: 120, title: 'Bintang Kuliner & Lucu', unlockSummary: '+6 Squishy Baru (Croissant, Durian Montong, Capybara Masbro!)' },
    { level: 6, xpRequired: 500, rewardCoins: 160, title: 'Spesialis Slow Rising', unlockSummary: '+6 Squishy Baru (Alpukat, Axolotl, Paus Biru, Nanas, dll)' },
    { level: 7, xpRequired: 700, rewardCoins: 210, title: 'Master ASMR Squishy', unlockSummary: '+6 Squishy Baru (Taiyaki, Hamster, Gurita Mood, Dino, dll)' },
    { level: 8, xpRequired: 940, rewardCoins: 300, title: 'Sultan Squishy Nasional', unlockSummary: 'Semua 50 Squishy Terbuka (Panda, Unicorn, Mahkota Sultan!)' },
];

export function getLevelInfoByXp(xp = 0) {
    let current = PLAYER_LEVELS[0];
    for (const lvl of PLAYER_LEVELS) {
        if (xp >= lvl.xpRequired) current = lvl;
    }
    const next = PLAYER_LEVELS.find((l) => l.level === current.level + 1) || null;
    if (!next) {
        return {
            level: current.level,
            title: current.title,
            xp,
            nextXp: current.xpRequired,
            xpInLevel: xp - current.xpRequired,
            xpNeededForNext: 0,
            progressPct: 100,
            isMax: true,
        };
    }
    const span = Math.max(1, next.xpRequired - current.xpRequired);
    const into = Math.max(0, xp - current.xpRequired);
    return {
        level: current.level,
        title: current.title,
        xp,
        nextXp: next.xpRequired,
        xpInLevel: into,
        xpNeededForNext: span,
        progressPct: Math.min(100, Math.round((into / span) * 100)),
        nextUnlockSummary: next.unlockSummary,
        nextRewardCoins: next.rewardCoins,
        isMax: false,
    };
}

// 8 Interactive Squish Styles in Squish Test Studio!
export const SQUISH_MODES = [
    {
        id: 'poke',
        label: 'Tusuk Jari',
        shortLabel: 'Tusuk',
        hint: 'Tusuk banyak titik sekaligus — sampai 8 lubang jari tertinggal & balik pelan!',
    },
    {
        id: 'pinch',
        label: 'Cubit Gemas',
        shortLabel: 'Cubit',
        hint: 'Cubit pipi squishy pakai 2 jari sampai berkerut gemas & keluar hati!',
    },
    {
        id: 'fist',
        label: 'Genggam 5 Jari',
        shortLabel: 'Genggam',
        hint: 'Kepal erat 5 jari sampai pinggang squishy terjepit & meluber!',
    },
    {
        id: 'stretch',
        label: 'Tarik Melar',
        shortLabel: 'Tarik',
        hint: 'Tahan & geser ke samping/atas buat narik squishy melar kayak mochi!',
    },
    {
        id: 'roll',
        label: 'Giling Kayu',
        shortLabel: 'Giling',
        hint: 'Geser naik-turun / kiri-kanan buat menggilas squishy pakai rolling pin kayu!',
    },
    {
        id: 'twist',
        label: 'Pelintir Spiral',
        shortLabel: 'Pelintir',
        hint: 'Geser memutar buat melintir seluruh badan squishy jadi pusaran spiral!',
    },
    {
        id: 'smash',
        label: 'Geprek Rata',
        shortLabel: 'Geprek',
        hint: 'Tepuk telapak penuh sampai gepeng rata meja lalu lihat membalnya!',
    },
    {
        id: 'shake',
        label: 'Kocok Jelly',
        shortLabel: 'Kocok',
        hint: 'Goyang-goyangkan squishy biar membal bergelombang kayak puding kenyal!',
    },
];

// ==================== 50 DISTINCT SQUISHIES (UNLOCKED PER LEVEL 1..8) ====================
export const SQUISHY_CATALOG = [
    // --- LEVEL 1 (8 Starter Squishies) ---
    {
        id: 'roti_stroberi',
        name: 'Roti Sobek Stroberi',
        shape: 'bun',
        category: 'kue',
        scent: 'stroberi',
        rise: 'slow',
        riseSeconds: 3.5,
        rarity: 'lucu',
        unlockLevel: 1,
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
        unlockLevel: 1,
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
        unlockLevel: 1,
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
        unlockLevel: 1,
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
        unlockLevel: 1,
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
        unlockLevel: 1,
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
        unlockLevel: 1,
        buyPrice: 19,
        sellPrice: 43,
        colors: { primary: '#FFE159', secondary: '#F2BE22', accent: '#FFFBE6', cheek: '#F2798F' },
        description: 'Pisang kuning montok — paling seru kalau ditarik melar kiri-kanan!',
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
        unlockLevel: 1,
        buyPrice: 28,
        sellPrice: 64,
        colors: { primary: '#FFB8A1', secondary: '#F56E69', accent: '#59C270', cheek: '#EB596A' },
        description: 'Buah persik kenyal merona dengan tekstur mochi slow rising halus.',
    },

    // --- LEVEL 2 (+6 = 14 Squishies) ---
    {
        id: 'kue_cubit',
        name: 'Kue Cubit Lumer',
        shape: 'kuecubit',
        category: 'jajanan',
        scent: 'vanilla',
        rise: 'slow',
        riseSeconds: 3.4,
        rarity: 'lucu',
        unlockLevel: 2,
        buyPrice: 24,
        sellPrice: 55,
        colors: { primary: '#F5CE78', secondary: '#7D4427', accent: '#FF7096', cheek: '#F06A86' },
        description: 'Kue cubit setengah matang dengan lelehan cokelat meses di atasnya — wajib dicubit gemas!',
    },
    {
        id: 'dadar_gulung',
        name: 'Dadar Gulung Pandan',
        shape: 'dadargulung',
        category: 'jajanan',
        scent: 'pandan',
        rise: 'slow',
        riseSeconds: 3.5,
        rarity: 'lucu',
        unlockLevel: 2,
        buyPrice: 25,
        sellPrice: 56,
        colors: { primary: '#6BD482', secondary: '#34944C', accent: '#8C4A1E', cheek: '#F5849E' },
        description: 'Gulungan dadar hijau berpori lembut isi unti kelapa gula merah.',
    },
    {
        id: 'jeruk_mandarin',
        name: 'Jeruk Ponkan Segar',
        shape: 'orange',
        category: 'buah',
        scent: 'jeruk',
        rise: 'medium',
        riseSeconds: 2.0,
        rarity: 'biasa',
        unlockLevel: 2,
        buyPrice: 24,
        sellPrice: 54,
        colors: { primary: '#FF922B', secondary: '#E8590C', accent: '#51CF66', cheek: '#FF6B8B' },
        description: 'Jeruk oranye bulat mengilap dengan tangkai daun hijau segar.',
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
        unlockLevel: 2,
        buyPrice: 30,
        sellPrice: 68,
        colors: { primary: '#FFE047', secondary: '#FF8826', accent: '#FFF5B8', cheek: '#FF7A92' },
        description: 'Bebek kuning berjambul lucu yang kenyal membal kalau dikocok atau digeprek.',
    },
    {
        id: 'kopi_kenangan',
        name: 'Es Kopi Susu Aren',
        shape: 'kopocup',
        category: 'jajanan',
        scent: 'kopi',
        rise: 'slow',
        riseSeconds: 3.6,
        rarity: 'lucu',
        unlockLevel: 2,
        buyPrice: 32,
        sellPrice: 72,
        colors: { primary: '#D9B38C', secondary: '#633B20', accent: '#FFF9F0', cheek: '#EB758E' },
        description: 'Cup es kopi susu kekinian favorit pekerja kantoran dengan foam krim tebal.',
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
        unlockLevel: 2,
        buyPrice: 27,
        sellPrice: 60,
        colors: { primary: '#FF5E6C', secondary: '#43A85E', accent: '#2D2326', cheek: '#FF9BB0' },
        description: 'Irisan semangka segitiga segar dengan kulit hijau dan biji hitam imut.',
    },

    // --- LEVEL 3 (+6 = 20 Squishies) ---
    {
        id: 'martabak_keju',
        name: 'Martabak Cokelat Keju',
        shape: 'martabak',
        category: 'jajanan',
        scent: 'cokelat',
        rise: 'slow',
        riseSeconds: 4.0,
        rarity: 'lucu',
        unlockLevel: 3,
        buyPrice: 40,
        sellPrice: 92,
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
        unlockLevel: 3,
        buyPrice: 38,
        sellPrice: 86,
        colors: { primary: '#F5DEC2', secondary: '#7A431D', accent: '#3B2314', cheek: '#F07892' },
        description: 'Gelas milk tea motif loreng gula aren lengkap dengan mutiara boba & sedotan besar.',
    },
    {
        id: 'kucing_oren',
        name: 'Kucing Oren Bar-Bar',
        shape: 'orangecat',
        category: 'hewan',
        scent: 'jeruk',
        rise: 'slow',
        riseSeconds: 3.9,
        rarity: 'lucu',
        unlockLevel: 3,
        buyPrice: 42,
        sellPrice: 96,
        colors: { primary: '#FFA94D', secondary: '#E8590C', accent: '#FFF4E6', cheek: '#FF6B8B' },
        description: 'Si Kucing Oren legendaris belang tiga di dahi! Bandel tapi super empuk kalau dicubit.',
    },
    {
        id: 'pukis_keju',
        name: 'Kue Pukis Keju Susu',
        shape: 'pukis',
        category: 'jajanan',
        scent: 'vanilla',
        rise: 'medium',
        riseSeconds: 2.1,
        rarity: 'biasa',
        unlockLevel: 3,
        buyPrice: 34,
        sellPrice: 76,
        colors: { primary: '#F7C663', secondary: '#B56B24', accent: '#FFF394', cheek: '#EB6C86' },
        description: 'Kue pukis setengah lingkaran hangat dengan taburan keju parut di punggungnya.',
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
        unlockLevel: 3,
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
        unlockLevel: 3,
        buyPrice: 34,
        sellPrice: 74,
        colors: { primary: '#A8E8A3', secondary: '#FFFDF5', accent: '#4BBF66', cheek: '#F2809C' },
        description: 'Potongan bolu lapis krim putih dengan wangi melon hijau segar.',
    },

    // --- LEVEL 4 (+6 = 26 Squishies) ---
    {
        id: 'es_kepal_milo',
        name: 'Es Kepal Cokelat Lumer',
        shape: 'eskepal',
        category: 'jajanan',
        scent: 'cokelat',
        rise: 'slow',
        riseSeconds: 4.1,
        rarity: 'premium',
        unlockLevel: 4,
        buyPrice: 48,
        sellPrice: 110,
        colors: { primary: '#FFF5EB', secondary: '#6B3A20', accent: '#FFD43B', cheek: '#F0758E' },
        description: 'Gunungan es serut kepal disiram saus cokelat kental & taburan kacang renyah!',
    },
    {
        id: 'roti_bakar_bandung',
        name: 'Roti Bakar Cokelat',
        shape: 'toast',
        category: 'kue',
        scent: 'cokelat',
        rise: 'slow',
        riseSeconds: 3.8,
        rarity: 'lucu',
        unlockLevel: 4,
        buyPrice: 44,
        sellPrice: 100,
        colors: { primary: '#F5D6A8', secondary: '#A86834', accent: '#633418', cheek: '#F06E88' },
        description: 'Roti tawar tebal panggang bergaris panggangan dengan selai cokelat meleleh.',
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
        unlockLevel: 4,
        buyPrice: 38,
        sellPrice: 86,
        colors: { primary: '#FF9EBB', secondary: '#D99B5E', accent: '#9BF2C4', cheek: '#E84878' },
        description: 'Cone waffle renyah dengan 2 scoop es krim stroberi-mint yang asyik dipelintir.',
    },
    {
        id: 'manggis_ratu',
        name: 'Manggis Ungu Manis',
        shape: 'mangosteen',
        category: 'buah',
        scent: 'melon',
        rise: 'slow',
        riseSeconds: 4.0,
        rarity: 'lucu',
        unlockLevel: 4,
        buyPrice: 46,
        sellPrice: 105,
        colors: { primary: '#67295F', secondary: '#FFFDFB', accent: '#58B868', cheek: '#FF85A2' },
        description: 'Buah manggis ungu dengan isi daging putih empuk seperti bantal salju!',
    },
    {
        id: 'boba_taro',
        name: 'Pudding Susu Taro',
        shape: 'taropudding',
        category: 'kue',
        scent: 'taro',
        rise: 'slow',
        riseSeconds: 4.2,
        rarity: 'premium',
        unlockLevel: 4,
        buyPrice: 50,
        sellPrice: 115,
        colors: { primary: '#C096F2', secondary: '#8E54D1', accent: '#FFF7FA', cheek: '#FF7EB0' },
        description: 'Pudding ungu taro berlapis krim susu yang bergoyang kenyal saat dikocok!',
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
        unlockLevel: 4,
        buyPrice: 54,
        sellPrice: 125,
        colors: { primary: '#FFE3EC', secondary: '#F56998', accent: '#FFA8C5', cheek: '#E84878' },
        description: 'Paw kucing tebal dengan bantalan pink kenyal. Ultra Slow Rising 5.5 detik!',
    },

    // --- LEVEL 5 (+6 = 32 Squishies) ---
    {
        id: 'capybara_santai',
        name: 'Masbro Capybara Jeruk',
        shape: 'capybara',
        category: 'hewan',
        scent: 'kopi',
        rise: 'ultra',
        riseSeconds: 5.4,
        rarity: 'premium',
        unlockLevel: 5,
        buyPrice: 64,
        sellPrice: 148,
        colors: { primary: '#A87048', secondary: '#7D4E2D', accent: '#FF922B', cheek: '#F2798F' },
        description: 'Masbro Capybara super santai dengan buah jeruk kecil nangkring di atas kepalanya!',
    },
    {
        id: 'durian_montong',
        name: 'Durian Montong Kupas',
        shape: 'durian',
        category: 'buah',
        scent: 'durian',
        rise: 'ultra',
        riseSeconds: 5.2,
        rarity: 'premium',
        unlockLevel: 5,
        buyPrice: 66,
        sellPrice: 152,
        colors: { primary: '#FFE052', secondary: '#6E9E38', accent: '#FFF6B3', cheek: '#F0718A' },
        description: 'Daging durian montong kuning tebal di atas kulit berduri — wangi duriannya khas banget!',
    },
    {
        id: 'croissant_butter',
        name: 'Croissant Mentega',
        shape: 'croissant',
        category: 'kue',
        scent: 'vanilla',
        rise: 'slow',
        riseSeconds: 4.1,
        rarity: 'premium',
        unlockLevel: 5,
        buyPrice: 58,
        sellPrice: 132,
        colors: { primary: '#E89F48', secondary: '#F7C97E', accent: '#C27424', cheek: '#F0718A' },
        description: 'Roti bulan sabit berlapis-lapis wangi butter hangat. Enak banget ditarik & digiling!',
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
        unlockLevel: 5,
        buyPrice: 56,
        sellPrice: 128,
        colors: { primary: '#F2496B', secondary: '#4AB563', accent: '#FFE680', cheek: '#FF9EB5' },
        description: 'Buah stroberi merah merona seukuran genggaman tangan dengan mahkota daun hijau.',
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
        unlockLevel: 5,
        buyPrice: 48,
        sellPrice: 108,
        colors: { primary: '#E5A249', secondary: '#B86E22', accent: '#FFF099', cheek: '#EB6580' },
        description: 'Waffle kotak bertekstur kisi-kisi dengan lelehan sirup aren & mentega di tengahnya.',
    },
    {
        id: 'bakso_mangkok',
        name: 'Mangkok Bakso Ayam Jago',
        shape: 'bakso',
        category: 'jajanan',
        scent: 'karamel',
        rise: 'slow',
        riseSeconds: 3.9,
        rarity: 'lucu',
        unlockLevel: 5,
        buyPrice: 52,
        sellPrice: 120,
        colors: { primary: '#FFFFFF', secondary: '#B59E8C', accent: '#E03E2D', cheek: '#F0758E' },
        description: 'Squishy unik mangkok cap ayam jago berisi 3 pentol bakso gembul yang membal!',
    },

    // --- LEVEL 6 (+6 = 38 Squishies) ---
    {
        id: 'axolotl_pink',
        name: 'Axolotl Pink Permen',
        shape: 'axolotl',
        category: 'hewan',
        scent: 'bubblegum',
        rise: 'ultra',
        riseSeconds: 5.5,
        rarity: 'premium',
        unlockLevel: 6,
        buyPrice: 72,
        sellPrice: 165,
        colors: { primary: '#FFB8D5', secondary: '#F25C98', accent: '#FFE6F0', cheek: '#E63976' },
        description: 'Axolotl air berinsang rumbai pink manis dengan aroma permen karet bubblegum!',
    },
    {
        id: 'paus_biru',
        name: 'Paus Gembul Samudra',
        shape: 'whale',
        category: 'hewan',
        scent: 'bubblegum',
        rise: 'slow',
        riseSeconds: 4.4,
        rarity: 'premium',
        unlockLevel: 6,
        buyPrice: 68,
        sellPrice: 156,
        colors: { primary: '#74C0FC', secondary: '#FFFDF9', accent: '#339AF0', cheek: '#FF82A6' },
        description: 'Paus biru bulat berpipi gembul lengkap dengan pancuran air mungil di kepalanya.',
    },
    {
        id: 'nanas_madu',
        name: 'Nanas Madu Mahkota',
        shape: 'pineapple',
        category: 'buah',
        scent: 'mangga',
        rise: 'slow',
        riseSeconds: 4.1,
        rarity: 'lucu',
        unlockLevel: 6,
        buyPrice: 58,
        sellPrice: 132,
        colors: { primary: '#FFD43B', secondary: '#F08C00', accent: '#40C057', cheek: '#F06585' },
        description: 'Nanas madu bermotif ketupat timbul dengan daun mahkota hijau di puncaknya.',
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
        unlockLevel: 6,
        buyPrice: 54,
        sellPrice: 122,
        colors: { primary: '#FFB838', secondary: '#F26430', accent: '#5EC269', cheek: '#EB5270' },
        description: 'Squishy mangga gradasi kuning-jingga yang padat dan wangi tropis manis.',
    },
    {
        id: 'kelinci_mochi',
        name: 'Kelinci Telinga Panjang',
        shape: 'bunny',
        category: 'hewan',
        scent: 'stroberi',
        rise: 'slow',
        riseSeconds: 4.3,
        rarity: 'premium',
        unlockLevel: 6,
        buyPrice: 62,
        sellPrice: 142,
        colors: { primary: '#FFF5F8', secondary: '#FFA8C5', accent: '#FF75A0', cheek: '#F25C8A' },
        description: 'Kelinci putih bulat dengan kuping panjang yang gemas banget kalau ditarik atau dicubit.',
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
        unlockLevel: 6,
        buyPrice: 64,
        sellPrice: 146,
        colors: { primary: '#B8E878', secondary: '#3B7A40', accent: '#8C5230', cheek: '#F27E98' },
        description: 'Belahan alpukat hijau krem dengan biji bulat menonjol di perutnya. Ultra Slow Rising!',
    },

    // --- LEVEL 7 (+6 = 44 Squishies) ---
    {
        id: 'gurita_balik',
        name: 'Gurita Mood Gembul',
        shape: 'octopus',
        category: 'hewan',
        scent: 'bubblegum',
        rise: 'ultra',
        riseSeconds: 5.6,
        rarity: 'premium',
        unlockLevel: 7,
        buyPrice: 78,
        sellPrice: 180,
        colors: { primary: '#FF85B3', secondary: '#F04E8C', accent: '#FFD6E7', cheek: '#D6296A' },
        description: 'Boneka gurita berkepala bulat besar dengan tentakel mungil melingkar yang empuk!',
    },
    {
        id: 'dinosaurus_hijau',
        name: 'Dino Kecil Pipi Merah',
        shape: 'dino',
        category: 'hewan',
        scent: 'melon',
        rise: 'ultra',
        riseSeconds: 5.5,
        rarity: 'premium',
        unlockLevel: 7,
        buyPrice: 80,
        sellPrice: 185,
        colors: { primary: '#8CE99A', secondary: '#37B24D', accent: '#FFF3BF', cheek: '#FF6B8B' },
        description: 'Bayi dinosaurus hijau pastel bersirip punggung bulat yang super padat busanya.',
    },
    {
        id: 'jamur_fantasi',
        name: 'Jamur Polkadot Hutan',
        shape: 'mushroom',
        category: 'fantasi',
        scent: 'stroberi',
        rise: 'ultra',
        riseSeconds: 5.7,
        rarity: 'premium',
        unlockLevel: 7,
        buyPrice: 76,
        sellPrice: 175,
        colors: { primary: '#FF5C77', secondary: '#FFF8EB', accent: '#FFFFFF', cheek: '#FF758F' },
        description: 'Jamur negeri dongeng bertopi merah polkadot putih yang membal waktu digeprek!',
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
        unlockLevel: 7,
        buyPrice: 74,
        sellPrice: 170,
        colors: { primary: '#B3DCFF', secondary: '#FFB8E1', accent: '#FFE985', cheek: '#F277A8' },
        description: 'Awan gulali pasar malam yang super lembut, baliknya pelan banget waktu diremas.',
    },
    {
        id: 'taiyaki_cokelat',
        name: 'Kue Ikan Taiyaki Lumer',
        shape: 'taiyaki',
        category: 'jajanan',
        scent: 'cokelat',
        rise: 'ultra',
        riseSeconds: 5.4,
        rarity: 'premium',
        unlockLevel: 7,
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
        riseSeconds: 5.6,
        rarity: 'premium',
        unlockLevel: 7,
        buyPrice: 82,
        sellPrice: 190,
        colors: { primary: '#F5B971', secondary: '#FFF7EB', accent: '#E08E45', cheek: '#FF7896' },
        description: 'Hamster bulat berpipi super gembul — paling gemas kalau dicubit 2 jari!',
    },

    // --- LEVEL 8 (+6 = 50 Ultimate Sultan Squishies!) ---
    {
        id: 'pudding_matcha',
        name: 'Pudding Karamel Matcha',
        shape: 'pudding',
        category: 'kue',
        scent: 'matcha',
        rise: 'ultra',
        riseSeconds: 6.0,
        rarity: 'langka',
        unlockLevel: 8,
        buyPrice: 88,
        sellPrice: 205,
        colors: { primary: '#88D692', secondary: '#6E4228', accent: '#FFF7E3', cheek: '#F07D97' },
        description: 'Squishy jumbo bentuk pudding saus karamel. Busa memory foam kualitas sultan!',
    },
    {
        id: 'panda_bambu',
        name: 'Panda Guling Pandan',
        shape: 'panda',
        category: 'hewan',
        scent: 'pandan',
        rise: 'ultra',
        riseSeconds: 6.1,
        rarity: 'langka',
        unlockLevel: 8,
        buyPrice: 96,
        sellPrice: 224,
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
        riseSeconds: 6.3,
        rarity: 'langka',
        unlockLevel: 8,
        buyPrice: 104,
        sellPrice: 245,
        colors: { primary: '#C4A8FF', secondary: '#FFF2F9', accent: '#F5C242', cheek: '#F07EB4' },
        description: 'Makaron impor wangi lavender Prancis dengan mutiara emas. Incaran pembeli Sultan!',
    },
    {
        id: 'bintang_galaksi',
        name: 'Bintang Malam Galaksi',
        shape: 'star',
        category: 'fantasi',
        scent: 'taro',
        rise: 'ultra',
        riseSeconds: 6.5,
        rarity: 'langka',
        unlockLevel: 8,
        buyPrice: 115,
        sellPrice: 272,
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
        unlockLevel: 8,
        buyPrice: 130,
        sellPrice: 315,
        colors: { primary: '#FFC7E5', secondary: '#A8DFFF', accent: '#F5C038', cheek: '#EB5B8F' },
        description: 'Ukuran jumbo bertanduk emas, wangi stroberi pekat & Ultra Slow 6.8 detik.',
    },
    {
        id: 'mahkota_sultan',
        name: 'Bantal Mahkota Emas',
        shape: 'crownpillow',
        category: 'fantasi',
        scent: 'lavender',
        rise: 'ultra',
        riseSeconds: 7.2,
        rarity: 'langka',
        unlockLevel: 8,
        buyPrice: 150,
        sellPrice: 365,
        colors: { primary: '#FFD447', secondary: '#E89B1E', accent: '#FF5C93', cheek: '#F05687' },
        description: 'Mahakarya kasta tertinggi Level 8! Bantal mahkota raja berhias permata empuk dengan Slow Rising 7.2 detik!',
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
        cost: 160,
    },
    {
        level: 3,
        name: 'Ruko Squishy Komplek',
        shortType: 'Ruko Ber-AC',
        subtitle: 'Ruko tembok berjendela kaca & AC, 12 slot rak (+20% harga)',
        slots: 12,
        maxCustomers: 3,
        priceBonus: 0.2,
        cost: 450,
    },
    {
        level: 4,
        name: 'Toko Pusat Squishy',
        shortType: 'Toko Flagship',
        subtitle: 'Toko besar berlampu sorot, 16 slot rak & harga jual +35%',
        slots: 16,
        maxCustomers: 3,
        priceBonus: 0.35,
        cost: 1050,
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
        cost: 210,
    },
    {
        level: 2,
        name: 'Etalase Kaca Lampu Sorot',
        subtitle: 'Etalase 6 slot berlampu LED hangat (+60% harga jual & ramai Sultan)',
        slots: 6,
        priceBonus: 0.6,
        vipChanceBonus: 0.32,
        cost: 620,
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
        subtitle: 'Otomatis layani pembeli yang cocok tiap 7 detik (+tetap dapat XP Level!)',
        intervalSec: 7.0,
        tipBonus: 0.05,
        cost: 300,
    },
    {
        level: 2,
        name: 'Kasir Pintar + Mesin POS',
        subtitle: 'Layani otomatis super cepat tiap 3.6 detik + tip 15%',
        intervalSec: 3.6,
        tipBonus: 0.15,
        cost: 780,
    },
];

export const AMBIENCE_LEVELS = [
    { level: 0, name: 'Biasa Aja', patienceBonus: 0, spawnSpeedup: 0, cost: 0 },
    { level: 1, name: 'Spanduk & Kipas Angin', subtitle: 'Pembeli betah nunggu (+25% sabar) & lapak makin dilirik', patienceBonus: 0.25, spawnSpeedup: 0.2, cost: 140 },
    { level: 2, name: 'Pengharum & Musik Toko', subtitle: 'Kesabaran pembeli +55% & bintang warung cepat naik', patienceBonus: 0.55, spawnSpeedup: 0.35, cost: 420 },
];

const CUSTOMER_PROFILES = [
    { name: 'Nadia', role: 'Anak SMA', hair: '#2B1E28', shirt: '#E86F92', skin: '#FAD3B8', style: 'bob' },
    { name: 'Raka', role: 'Mahasiswa', hair: '#211F29', shirt: '#4B83D8', skin: '#EDBC98', style: 'short' },
    { name: 'Ayu', role: 'Adik Kecil', hair: '#543025', shirt: '#4EB883', skin: '#FFE0C9', style: 'pigtails' },
    { name: 'Bang Dimas', role: 'Driver Ojol', hair: '#1F1D24', shirt: '#16A34A', skin: '#E3AD86', style: 'cap' },
    { name: 'Citra', role: 'Anak Magang', hair: '#45283C', shirt: '#8C6BE8', skin: '#FADAC3', style: 'bun' },
    { name: 'Bu Sinta', role: 'Ibu Komplek', hair: '#33201E', shirt: '#E05A5A', skin: '#F2C6A2', style: 'long' },
    { name: 'Fajar', role: 'Anak SMP', hair: '#3D2B20', shirt: '#3DAEC2', skin: '#FAD1B4', style: 'curly' },
    { name: 'Mbak Ririn', role: 'Konten ASMR', hair: '#5A2D4A', shirt: '#F472B6', skin: '#FFE2D1', style: 'long' },
    { name: 'Dito', role: 'Abis Ujian', hair: '#27272A', shirt: '#F59E0B', skin: '#EBC09C', style: 'short' },
    { name: 'Tante Maya', role: 'Cari Kado', hair: '#4A2C2A', shirt: '#14B8A6', skin: '#FAD4BA', style: 'bob' },
    { name: 'Pak Budi', role: 'Beliin Anak', hair: '#3B3B40', shirt: '#64748B', skin: '#E5B48E', style: 'short' },
    { name: 'Ci Clara', role: 'Kolektor Sultan', hair: '#5E314E', shirt: '#E5A93B', skin: '#FFE2CE', style: 'vip', isVip: true },
    { name: 'Ko Hendra', role: 'Pemburu Langka', hair: '#222F54', shirt: '#7A58D6', skin: '#F2C3A0', style: 'vip', isVip: true },
];

const CATEGORY_LABELS = {
    jajanan: 'model jajanan pasar/minuman',
    kue: 'bentuk roti atau kue',
    hewan: 'karakter hewan gemas',
    buah: 'bentuk buah segar',
    fantasi: 'model unik/fantasi',
};

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

const REQUEST_TEMPLATES = [
    {
        type: 'scent_and_slow',
        build: (target, profile) => {
            const wangi = SCENTS[target.scent].label.toLowerCase();
            const lines = [
                `Kak, punya yang bau ${wangi} tapi baliknya pelan (slow rising) nggak?`,
                `Lagi nyari squishy wangi ${wangi} yang pas dipencet nyokot lama gitu deh!`,
                `Ada rekomendasi yang wangi ${wangi} dan empuk slow rising? Buat temen belajar nih.`,
                `Pengen yang aromanya ${wangi} dong, asal jangan yang cepet banget baliknya ya!`,
                `${profile.role === 'Driver Ojol' ? 'Abis narik seharian nih, ' : ''}cari yang wangi ${wangi} + slow rising dong biar rileks.`,
                `Beli satu dong kak, syaratnya wangi ${wangi} sama harus slow rising ya!`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { scent: target.scent, slowRising: true },
                chips: [
                    { kind: 'scent', value: target.scent, label: `Wangi ${SCENTS[target.scent].label}` },
                    { kind: 'slow', value: true, label: 'Slow Rising' },
                ],
            };
        },
    },
    {
        type: 'scent_only',
        build: (target) => {
            const wangi = SCENTS[target.scent].label.toLowerCase();
            const lines = [
                `Ada yang wangi ${wangi} nggak kak? Lagi ngidam cium bau ${wangi} soalnya.`,
                `Kak, stok squishy aroma ${wangi} sebelah mana ya? Terserah bentuknya apa aja.`,
                `Mau beli kado buat temen, dia suka banget sama wangi ${wangi}!`,
                `Bebas model apa aja kak, yang penting pas dicium keluar wangi ${wangi}.`,
                `Punya squishy rasa-rasa ${wangi} nggak? Pengen koleksi yang harum itu.`,
                `Cari yang wanginya ${wangi} dong, mau dicium-cium sambil nonton drakor.`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { scent: target.scent },
                chips: [
                    { kind: 'scent', value: target.scent, label: `Wangi ${SCENTS[target.scent].label}` },
                ],
            };
        },
    },
    {
        type: 'category_only',
        build: (target) => {
            const cat = CATEGORY_LABELS[target.category];
            const lines = [
                `Lagi pengen ngumpulin squishy ${cat} nih, ada yang lucu nggak?`,
                `Kak, di rak ada ${cat}? Lagi bosen sama bentuk yang biasa.`,
                `Adikku nitip dibeliin squishy ${cat}, bebas deh wangi apa aja.`,
                `Mau liat yang ${cat} dong kak, kayaknya seru buat pajangan meja.`,
                `Ada stok ${cat} nggak? Tadi lewat sini kayaknya ada yang gemes.`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { category: target.category },
                chips: [
                    { kind: 'category', value: target.category, label: cat },
                ],
            };
        },
    },
    {
        type: 'slow_and_category',
        build: (target) => {
            const cat = CATEGORY_LABELS[target.category];
            const lines = [
                `Nyari ${cat} yang beneran slow rising nih, buat diremes pas macet!`,
                `Kak, ada ${cat} tapi busanya yang empuk slow rising nggak?`,
                `Pengen ${cat} buat konten ASMR, wajib yang baliknya pelan ya kak!`,
                `Lagi pengen banget ${cat}, tapi syaratnya harus slow rising biar puas pencetnya.`,
                `Tolong ambilin ${cat} yang slow rising dong kak, mau langsung aku tes!`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { category: target.category, slowRising: true },
                chips: [
                    { kind: 'category', value: target.category, label: cat },
                    { kind: 'slow', value: true, label: 'Slow Rising' },
                ],
            };
        },
    },
    {
        type: 'ultra_slow',
        build: (target) => {
            const wangi = SCENTS[target.scent].label.toLowerCase();
            const lines = [
                `Kak, ada yang kelas Ultra Slow Rising wangi ${wangi}? Berani bayar mahal nih!`,
                `Butuh yang Ultra Slow Rising aroma ${wangi} buat direcord video ASMR!`,
                `Cari yang baliknya paling lama (Ultra Slow) + wangi ${wangi} ya kak.`,
                `Koleksiku kurang yang Ultra Slow Rising wangi ${wangi} nih, di sini jual?`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { ultraSlow: true, scent: target.scent },
                chips: [
                    { kind: 'ultra', value: true, label: 'Ultra Slow Rising' },
                    { kind: 'scent', value: target.scent, label: `Wangi ${SCENTS[target.scent].label}` },
                ],
            };
        },
    },
    {
        type: 'specific_item',
        build: (target) => {
            const lines = [
                `Kak, ${target.name} masih ada stok? Tadi temenku pamer beli di sini!`,
                `Dari rumah udah ngincer ${target.name} nih, boleh tes remas bentar nggak?`,
                `Spill ${target.name} dong kak! Katanya empuk banget ya?`,
                `Nitip beli ${target.name} satu ya kak, jangan sampai kehabisan!`,
                `Eh ada ${target.name}! Boleh aku coba cubit atau giling dulu sebelum bayar?`,
                `Katanya di lapak ini ${target.name}-nya bagus ya? Coba lihat dong!`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { itemId: target.id },
                chips: [
                    { kind: 'item', value: target.id, label: target.name },
                ],
            };
        },
    },
    {
        type: 'any_slow',
        build: () => {
            const lines = [
                `Abis pusing nugas nih kak, bebas squishy apa aja asal beneran slow rising!`,
                `Lagi butuh pelampiasan buat diremes-remas, yang penting slow rising ya.`,
                `Terserah wangi & bentuknya kak, pokoknya harus empuk slow rising!`,
                `Ada squishy yang baliknya pelan? Mau buat anti-stres di meja kerja.`,
                `Pilihin satu dong kak yang paling slow rising di lapak ini!`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { slowRising: true },
                chips: [
                    { kind: 'slow', value: true, label: 'Wajib Slow Rising' },
                ],
            };
        },
    },
];

let customerSeq = 1;
const recentTypes = [];

export function generateCustomer({ playerLevel = 1, glassLevel = 0, ambienceLevel = 0, stockedIds = [] }) {
    const unlockedItems = SQUISHY_CATALOG.filter((item) => item.unlockLevel <= playerLevel);
    const vipChance = 0.06 + (GLASS_CASE_LEVELS[glassLevel]?.vipChanceBonus || 0);
    const isVip = Math.random() < vipChance && (playerLevel >= 2 || glassLevel >= 1);

    const regularProfiles = CUSTOMER_PROFILES.filter((p) => !p.isVip);
    const vipProfiles = CUSTOMER_PROFILES.filter((p) => p.isVip);
    const profile = isVip ? pickRandom(vipProfiles) : pickRandom(regularProfiles);

    let targetPool = unlockedItems;
    if (stockedIds.length > 0 && Math.random() < 0.72) {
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

    const target = pickRandom(targetPool) || unlockedItems[0];

    let template;
    if (isVip) {
        template = target.rise === 'ultra'
            ? REQUEST_TEMPLATES.find((t) => t.type === 'ultra_slow')
            : REQUEST_TEMPLATES.find((t) => t.type === 'scent_and_slow');
    } else {
        let candidates = ['scent_only', 'category_only', 'specific_item'];
        if (RISE_TIERS[target.rise].isSlowRising) {
            candidates.push('scent_and_slow', 'slow_and_category', 'any_slow');
        }
        if (target.rise === 'ultra') candidates.push('ultra_slow');

        // Filter out the last 2 request types so every customer feels fresh!
        const freshCandidates = candidates.filter((t) => !recentTypes.includes(t));
        const pool = freshCandidates.length > 0 ? freshCandidates : candidates;
        const chosenType = pickRandom(pool);

        recentTypes.push(chosenType);
        if (recentTypes.length > 2) recentTypes.shift();

        template = REQUEST_TEMPLATES.find((t) => t.type === chosenType) || REQUEST_TEMPLATES[1];
    }

    const req = template.build(target, profile);
    const basePatience = isVip ? 60 : 50;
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
