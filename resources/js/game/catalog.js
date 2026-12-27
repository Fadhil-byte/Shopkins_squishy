// Lapak Squishy — 50 English-Named Squishies, Famous Brands, Common vs Licensed, Mini/Medium/Jumbo & Gen-Z Requests

export const SCENTS = {
    stroberi: {
        id: 'stroberi',
        label: 'Strawberry',
        color: '#E63968',
        softBg: '#FFE4EC',
        textColor: '#9E1C40',
        particleColor: 'rgba(230, 57, 104, 0.72)',
    },
    vanilla: {
        id: 'vanilla',
        label: 'Vanilla Milk',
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
        label: 'Chocolate',
        color: '#7D462B',
        softBg: '#F2E3DA',
        textColor: '#522915',
        particleColor: 'rgba(143, 88, 58, 0.68)',
    },
    peach: {
        id: 'peach',
        label: 'Sweet Peach',
        color: '#F26B4E',
        softBg: '#FFE8E0',
        textColor: '#A6371E',
        particleColor: 'rgba(246, 126, 98, 0.72)',
    },
    melon: {
        id: 'melon',
        label: 'Fresh Melon',
        color: '#4EB862',
        softBg: '#E1F9E5',
        textColor: '#1E6B2D',
        particleColor: 'rgba(98, 204, 118, 0.72)',
    },
    pandan: {
        id: 'pandan',
        label: 'Pandan',
        color: '#2E9E5B',
        softBg: '#DFF7E6',
        textColor: '#145930',
        particleColor: 'rgba(54, 176, 102, 0.74)',
    },
    karamel: {
        id: 'karamel',
        label: 'Brown Sugar',
        color: '#B86B28',
        softBg: '#FCECD9',
        textColor: '#784112',
        particleColor: 'rgba(196, 122, 54, 0.72)',
    },
    pisang: {
        id: 'pisang',
        label: 'Banana Milk',
        color: '#E5B822',
        softBg: '#FFF8D6',
        textColor: '#7D6005',
        particleColor: 'rgba(242, 202, 62, 0.75)',
    },
    mangga: {
        id: 'mangga',
        label: 'Sweet Mango',
        color: '#F59322',
        softBg: '#FFEDD6',
        textColor: '#965206',
        particleColor: 'rgba(247, 158, 56, 0.74)',
    },
    jeruk: {
        id: 'jeruk',
        label: 'Citrus Orange',
        color: '#F97316',
        softBg: '#FFEDD5',
        textColor: '#9A3412',
        particleColor: 'rgba(249, 115, 22, 0.74)',
    },
    kopi: {
        id: 'kopi',
        label: 'Latte Coffee',
        color: '#6F4E37',
        softBg: '#EFE5DC',
        textColor: '#4A3222',
        particleColor: 'rgba(122, 86, 60, 0.72)',
    },
    taro: {
        id: 'taro',
        label: 'Taro Milk',
        color: '#9353D3',
        softBg: '#F3E8FF',
        textColor: '#581C87',
        particleColor: 'rgba(156, 98, 218, 0.74)',
    },
    bubblegum: {
        id: 'bubblegum',
        label: 'Bubblegum',
        color: '#EC4899',
        softBg: '#FCE7F3',
        textColor: '#9D174D',
        particleColor: 'rgba(244, 114, 182, 0.76)',
    },
    durian: {
        id: 'durian',
        label: 'Creamy Durian',
        color: '#CA8A04',
        softBg: '#FEF9C3',
        textColor: '#713F12',
        particleColor: 'rgba(234, 179, 8, 0.76)',
    },
    cotton_candy: {
        id: 'cotton_candy',
        label: 'Cotton Candy',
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

export const BRANDS = {
    common: { id: 'common', label: 'Common', licenseType: 'common', bg: '#EFECE8', text: '#574C46' },
    ibloom: { id: 'ibloom', label: 'iBloom', licenseType: 'licensed', bg: '#FFE0EC', text: '#A61B50' },
    punimaru: { id: 'punimaru', label: 'Puni Maru', licenseType: 'licensed', bg: '#E0F2FE', text: '#0369A1' },
    kiibru: { id: 'kiibru', label: 'Kiibru', licenseType: 'licensed', bg: '#FEF3C7', text: '#92400E' },
    sanrio: { id: 'sanrio', label: 'Sanrio', licenseType: 'licensed', bg: '#FCE7F3', text: '#9D174D' },
    eric: { id: 'eric', label: 'Eric Squishy', licenseType: 'licensed', bg: '#FFEDD5', text: '#9A3412' },
    chawa: { id: 'chawa', label: 'Chawa', licenseType: 'licensed', bg: '#EDE9FE', text: '#5B21B6' },
};

export const SIZES = {
    mini: { id: 'mini', label: 'Mini', scale: 0.84, bg: '#E0F2FE', text: '#075985' },
    medium: { id: 'medium', label: 'Medium', scale: 0.96, bg: '#F3F4F6', text: '#374151' },
    jumbo: { id: 'jumbo', label: 'Jumbo', scale: 1.12, bg: '#FEF3C7', text: '#92400E' },
};

export const RISE_TIERS = {
    fast: {
        id: 'fast',
        label: 'Fast Rise',
        shortLabel: 'Fast Rise',
        isSlowRising: false,
        badgeBg: '#EAECEF',
        badgeText: '#3E4756',
        riseSeconds: 0.9,
    },
    medium: {
        id: 'medium',
        label: 'Soft Medium',
        shortLabel: 'Medium',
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
    biasa: { id: 'biasa', label: 'Common', bg: '#EFECE8', text: '#574C46' },
    lucu: { id: 'lucu', label: 'Popular', bg: '#FFE3EE', text: '#AC1F58' },
    premium: { id: 'premium', label: 'Licensed', bg: '#E9DEFF', text: '#5C21B5' },
    langka: { id: 'langka', label: 'Rare Grail', bg: '#FDECA6', text: '#875400' },
};

export const PLAYER_LEVELS = [
    { level: 1, xpRequired: 0, rewardCoins: 0, title: 'Starter Booth', unlockSummary: '8 Starter Squishies' },
    { level: 2, xpRequired: 45, rewardCoins: 45, title: 'Trending Seller', unlockSummary: '+6 Squishies (Kiibru, Mini & Medium drops)' },
    { level: 3, xpRequired: 115, rewardCoins: 65, title: 'FYP Favorite', unlockSummary: '+6 Squishies (Eric Bakery & Puni Maru)' },
    { level: 4, xpRequired: 210, rewardCoins: 90, title: 'Licensed Dealer', unlockSummary: '+6 Squishies (iBloom & Chawa)' },
    { level: 5, xpRequired: 340, rewardCoins: 120, title: 'Squishy Curator', unlockSummary: '+6 Squishies (Jumbo Capybara, Durian, Croissant)' },
    { level: 6, xpRequired: 500, rewardCoins: 160, title: 'Slow-Rise Expert', unlockSummary: '+6 Squishies (Axolotl, Whale, Bunny)' },
    { level: 7, xpRequired: 700, rewardCoins: 210, title: 'ASMR Master', unlockSummary: '+6 Squishies (Octopus, Dino, Taiyaki Jumbo)' },
    { level: 8, xpRequired: 940, rewardCoins: 300, title: 'Grail Collector', unlockSummary: 'All 50 Squishies Unlocked (iBloom & Sanrio Grails!)' },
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
        hint: 'Geser naik-turun buat menggilas squishy pakai rolling pin kayu!',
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

// ==================== 50 ENGLISH SQUISHIES (COMMON vs LICENSED + MINI/MEDIUM/JUMBO) ====================
export const SQUISHY_CATALOG = [
    // --- LEVEL 1 (8 Starter Squishies) ---
    {
        id: 'roti_stroberi',
        name: 'Strawberry Soft Bun',
        brand: 'eric',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'bun',
        category: 'kue',
        scent: 'stroberi',
        rise: 'slow',
        riseSeconds: 3.5,
        rarity: 'lucu',
        unlockLevel: 1,
        buyPrice: 22,
        sellPrice: 50,
        colors: { primary: '#FFA8C2', secondary: '#F25A87', accent: '#FFF6F8', cheek: '#E84878' },
        description: 'Eric Squishy licensed bakery bun with sweet strawberry glaze and smooth slow-rise foam.',
    },
    {
        id: 'donat_vanilla',
        name: 'Classic Glazed Donut',
        brand: 'common',
        licenseType: 'common',
        size: 'mini',
        shape: 'donut',
        category: 'kue',
        scent: 'vanilla',
        rise: 'fast',
        riseSeconds: 0.9,
        rarity: 'biasa',
        unlockLevel: 1,
        buyPrice: 12,
        sellPrice: 28,
        colors: { primary: '#E8A864', secondary: '#FFF7E8', accent: '#F26B94', cheek: '#F0758E' },
        description: 'Common mini rainbow-sprinkle donut. Super cute bag charm size with bouncy fast rise.',
    },
    {
        id: 'klepon_pandan',
        name: 'Pandan Mochi Ball',
        brand: 'common',
        licenseType: 'common',
        size: 'mini',
        shape: 'klepon',
        category: 'jajanan',
        scent: 'pandan',
        rise: 'slow',
        riseSeconds: 3.4,
        rarity: 'lucu',
        unlockLevel: 1,
        buyPrice: 15,
        sellPrice: 36,
        colors: { primary: '#7ED992', secondary: '#38A158', accent: '#9E5422', cheek: '#F27E98' },
        description: 'Common mini green pandan mochi ball topped with sweet palm sugar drizzle.',
    },
    {
        id: 'onde_wijen',
        name: 'Golden Sesame Puff',
        brand: 'common',
        licenseType: 'common',
        size: 'mini',
        shape: 'onde',
        category: 'jajanan',
        scent: 'vanilla',
        rise: 'medium',
        riseSeconds: 1.8,
        rarity: 'biasa',
        unlockLevel: 1,
        buyPrice: 13,
        sellPrice: 30,
        colors: { primary: '#E5A34B', secondary: '#C47E28', accent: '#FFF6DC', cheek: '#EB6A80' },
        description: 'Common mini sesame pastry ball with soft foam that is super fun to poke.',
    },
    {
        id: 'pao_kucing_matcha',
        name: 'Matcha Kitty Bao',
        brand: 'punimaru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'cat',
        category: 'hewan',
        scent: 'matcha',
        rise: 'slow',
        riseSeconds: 3.8,
        rarity: 'lucu',
        unlockLevel: 1,
        buyPrice: 28,
        sellPrice: 64,
        colors: { primary: '#96DBA8', secondary: '#4EB572', accent: '#FFF9E8', cheek: '#F587A2' },
        description: 'Puni Maru licensed chubby matcha kitty bun with calming green tea scent.',
    },
    {
        id: 'cupcake_cokelat',
        name: 'Choco Cherry Cupcake',
        brand: 'common',
        licenseType: 'common',
        size: 'medium',
        shape: 'cupcake',
        category: 'kue',
        scent: 'cokelat',
        rise: 'medium',
        riseSeconds: 1.9,
        rarity: 'biasa',
        unlockLevel: 1,
        buyPrice: 18,
        sellPrice: 40,
        colors: { primary: '#945638', secondary: '#F2CA8F', accent: '#E83F65', cheek: '#F27E94' },
        description: 'Common medium chocolate frosting cupcake with a glossy red cherry on top.',
    },
    {
        id: 'pisang_susu',
        name: 'Sweet Milk Banana',
        brand: 'common',
        licenseType: 'common',
        size: 'medium',
        shape: 'banana',
        category: 'buah',
        scent: 'pisang',
        rise: 'medium',
        riseSeconds: 1.7,
        rarity: 'biasa',
        unlockLevel: 1,
        buyPrice: 17,
        sellPrice: 38,
        colors: { primary: '#FFE159', secondary: '#F2BE22', accent: '#FFFBE6', cheek: '#F2798F' },
        description: 'Common medium banana squishy — super stretchy when pulled side to side!',
    },
    {
        id: 'peach_mochi',
        name: 'Blushing Peach',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'peach',
        category: 'buah',
        scent: 'peach',
        rise: 'slow',
        riseSeconds: 4.1,
        rarity: 'premium',
        unlockLevel: 1,
        buyPrice: 36,
        sellPrice: 82,
        colors: { primary: '#FFB8A1', secondary: '#F56E69', accent: '#59C270', cheek: '#EB596A' },
        description: 'Iconic iBloom Jumbo Peach! Ultra-plush licensed foam with juicy sweet peach scent.',
    },

    // --- LEVEL 2 (+6 = 14 Squishies) ---
    {
        id: 'kue_cubit',
        name: 'Choco Drizzle Pancake',
        brand: 'common',
        licenseType: 'common',
        size: 'mini',
        shape: 'kuecubit',
        category: 'jajanan',
        scent: 'vanilla',
        rise: 'slow',
        riseSeconds: 3.4,
        rarity: 'lucu',
        unlockLevel: 2,
        buyPrice: 20,
        sellPrice: 46,
        colors: { primary: '#F5CE78', secondary: '#7D4427', accent: '#FF7096', cheek: '#F06A86' },
        description: 'Common mini fluffy street pancake topped with melted choco & rainbow sprinkles.',
    },
    {
        id: 'dadar_gulung',
        name: 'Pandan Crepe Roll',
        brand: 'common',
        licenseType: 'common',
        size: 'medium',
        shape: 'dadargulung',
        category: 'jajanan',
        scent: 'pandan',
        rise: 'slow',
        riseSeconds: 3.5,
        rarity: 'lucu',
        unlockLevel: 2,
        buyPrice: 22,
        sellPrice: 50,
        colors: { primary: '#6BD482', secondary: '#34944C', accent: '#8C4A1E', cheek: '#F5849E' },
        description: 'Common medium soft pandan crepe roll with sweet palm coconut swirl.',
    },
    {
        id: 'jeruk_mandarin',
        name: 'Juicy Mandarin Orange',
        brand: 'kiibru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'orange',
        category: 'buah',
        scent: 'jeruk',
        rise: 'medium',
        riseSeconds: 2.0,
        rarity: 'lucu',
        unlockLevel: 2,
        buyPrice: 28,
        sellPrice: 64,
        colors: { primary: '#FF922B', secondary: '#E8590C', accent: '#51CF66', cheek: '#FF6B8B' },
        description: 'Kiibru licensed glossy mandarin orange with fresh citrus scent.',
    },
    {
        id: 'bebek_kuning',
        name: 'Sunny Bath Duck',
        brand: 'common',
        licenseType: 'common',
        size: 'mini',
        shape: 'duck',
        category: 'hewan',
        scent: 'pisang',
        rise: 'fast',
        riseSeconds: 1.0,
        rarity: 'biasa',
        unlockLevel: 2,
        buyPrice: 18,
        sellPrice: 42,
        colors: { primary: '#FFE047', secondary: '#FF8826', accent: '#FFF5B8', cheek: '#FF7A92' },
        description: 'Common mini yellow ducky that bounces right back when smashed.',
    },
    {
        id: 'kopi_kenangan',
        name: 'Iced Caramel Latte',
        brand: 'chawa',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'kopocup',
        category: 'jajanan',
        scent: 'kopi',
        rise: 'slow',
        riseSeconds: 3.6,
        rarity: 'lucu',
        unlockLevel: 2,
        buyPrice: 34,
        sellPrice: 78,
        colors: { primary: '#D9B38C', secondary: '#633B20', accent: '#FFF9F0', cheek: '#EB758E' },
        description: 'Chawa licensed cafe latte cup with realistic coffee aroma and slow-rise foam.',
    },
    {
        id: 'semangka_segar',
        name: 'Fresh Watermelon Slice',
        brand: 'kiibru',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'watermelon',
        category: 'buah',
        scent: 'melon',
        rise: 'slow',
        riseSeconds: 3.4,
        rarity: 'lucu',
        unlockLevel: 2,
        buyPrice: 36,
        sellPrice: 82,
        colors: { primary: '#FF5E6C', secondary: '#43A85E', accent: '#2D2326', cheek: '#FF9BB0' },
        description: 'Kiibru Jumbo Watermelon wedge! Huge size with crisp summer melon fragrance.',
    },

    // --- LEVEL 3 (+6 = 20 Squishies) ---
    {
        id: 'martabak_keju',
        name: 'Choco Cheese Fold Cake',
        brand: 'common',
        licenseType: 'common',
        size: 'jumbo',
        shape: 'martabak',
        category: 'jajanan',
        scent: 'cokelat',
        rise: 'slow',
        riseSeconds: 4.0,
        rarity: 'lucu',
        unlockLevel: 3,
        buyPrice: 36,
        sellPrice: 82,
        colors: { primary: '#E8AD54', secondary: '#6E3B22', accent: '#FFF2A6', cheek: '#F0758E' },
        description: 'Common jumbo folded street cake packed with chocolate & cheese filling.',
    },
    {
        id: 'boba_brown_sugar',
        name: 'Brown Sugar Boba Cup',
        brand: 'chawa',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'boba',
        category: 'jajanan',
        scent: 'karamel',
        rise: 'slow',
        riseSeconds: 3.7,
        rarity: 'lucu',
        unlockLevel: 3,
        buyPrice: 40,
        sellPrice: 92,
        colors: { primary: '#F5DEC2', secondary: '#7A431D', accent: '#3B2314', cheek: '#F07892' },
        description: 'Chawa licensed tiger-stripe milk tea cup with glossy boba pearls.',
    },
    {
        id: 'kucing_oren',
        name: 'Ginger Tabby Kitty',
        brand: 'punimaru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'orangecat',
        category: 'hewan',
        scent: 'jeruk',
        rise: 'slow',
        riseSeconds: 3.9,
        rarity: 'lucu',
        unlockLevel: 3,
        buyPrice: 44,
        sellPrice: 100,
        colors: { primary: '#FFA94D', secondary: '#E8590C', accent: '#FFF4E6', cheek: '#FF6B8B' },
        description: 'Puni Maru licensed cheeky orange tabby cat — super squishy cheeks!',
    },
    {
        id: 'pukis_keju',
        name: 'Golden Cheese Boat',
        brand: 'common',
        licenseType: 'common',
        size: 'mini',
        shape: 'pukis',
        category: 'jajanan',
        scent: 'vanilla',
        rise: 'medium',
        riseSeconds: 2.1,
        rarity: 'biasa',
        unlockLevel: 3,
        buyPrice: 22,
        sellPrice: 50,
        colors: { primary: '#F7C663', secondary: '#B56B24', accent: '#FFF394', cheek: '#EB6C86' },
        description: 'Common mini golden sponge boat topped with sweet cheddar shreds.',
    },
    {
        id: 'beruang_madu',
        name: 'Honey Bear Loaf',
        brand: 'eric',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'bear',
        category: 'hewan',
        scent: 'vanilla',
        rise: 'slow',
        riseSeconds: 3.6,
        rarity: 'lucu',
        unlockLevel: 3,
        buyPrice: 40,
        sellPrice: 90,
        colors: { primary: '#DB9B5E', secondary: '#FFF0D1', accent: '#A86432', cheek: '#F2798B' },
        description: 'Eric Squishy licensed caramel honey bear with creamy milk vanilla scent.',
    },
    {
        id: 'bolu_melon',
        name: 'Melon Cream Sponge',
        brand: 'common',
        licenseType: 'common',
        size: 'medium',
        shape: 'cake',
        category: 'kue',
        scent: 'melon',
        rise: 'medium',
        riseSeconds: 2.0,
        rarity: 'biasa',
        unlockLevel: 3,
        buyPrice: 28,
        sellPrice: 62,
        colors: { primary: '#A8E8A3', secondary: '#FFFDF5', accent: '#4BBF66', cheek: '#F2809C' },
        description: 'Common medium layered melon sponge cake with whipped cream.',
    },

    // --- LEVEL 4 (+6 = 26 Squishies) ---
    {
        id: 'es_kepal_milo',
        name: 'Choco Lava Snowball',
        brand: 'chawa',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'eskepal',
        category: 'jajanan',
        scent: 'cokelat',
        rise: 'slow',
        riseSeconds: 4.1,
        rarity: 'premium',
        unlockLevel: 4,
        buyPrice: 48,
        sellPrice: 112,
        colors: { primary: '#FFF5EB', secondary: '#6B3A20', accent: '#FFD43B', cheek: '#F0758E' },
        description: 'Chawa licensed shaved-ice mountain drenched in rich chocolate fudge!',
    },
    {
        id: 'roti_bakar_bandung',
        name: 'Choco Toast Slice',
        brand: 'eric',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'toast',
        category: 'kue',
        scent: 'cokelat',
        rise: 'slow',
        riseSeconds: 4.2,
        rarity: 'premium',
        unlockLevel: 4,
        buyPrice: 52,
        sellPrice: 120,
        colors: { primary: '#F5D6A8', secondary: '#A86834', accent: '#633418', cheek: '#F06E88' },
        description: 'Eric Squishy Jumbo thick-cut bakery toast with melted hazelnut chocolate.',
    },
    {
        id: 'es_krim_conello',
        name: 'Berry Mint Waffle Cone',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'icecream',
        category: 'jajanan',
        scent: 'stroberi',
        rise: 'slow',
        riseSeconds: 3.8,
        rarity: 'premium',
        unlockLevel: 4,
        buyPrice: 46,
        sellPrice: 108,
        colors: { primary: '#FF9EBB', secondary: '#D99B5E', accent: '#9BF2C4', cheek: '#E84878' },
        description: 'iBloom licensed double-scoop strawberry mint cone. Super fun to twist!',
    },
    {
        id: 'manggis_ratu',
        name: 'Purple Mangosteen',
        brand: 'common',
        licenseType: 'common',
        size: 'mini',
        shape: 'mangosteen',
        category: 'buah',
        scent: 'melon',
        rise: 'slow',
        riseSeconds: 4.0,
        rarity: 'lucu',
        unlockLevel: 4,
        buyPrice: 32,
        sellPrice: 74,
        colors: { primary: '#67295F', secondary: '#FFFDFB', accent: '#58B868', cheek: '#FF85A2' },
        description: 'Common mini tropical mangosteen with pillowy white fruit segments.',
    },
    {
        id: 'boba_taro',
        name: 'Taro Milk Pudding',
        brand: 'chawa',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'taropudding',
        category: 'kue',
        scent: 'taro',
        rise: 'slow',
        riseSeconds: 4.2,
        rarity: 'premium',
        unlockLevel: 4,
        buyPrice: 50,
        sellPrice: 116,
        colors: { primary: '#C096F2', secondary: '#8E54D1', accent: '#FFF7FA', cheek: '#FF7EB0' },
        description: 'Chawa licensed pastel taro pudding with jiggly whipped cream top.',
    },
    {
        id: 'paw_stroberi',
        name: 'Jelly Kitty Paw',
        brand: 'sanrio',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'paw',
        category: 'hewan',
        scent: 'stroberi',
        rise: 'ultra',
        riseSeconds: 5.5,
        rarity: 'premium',
        unlockLevel: 4,
        buyPrice: 58,
        sellPrice: 136,
        colors: { primary: '#FFE3EC', secondary: '#F56998', accent: '#FFA8C5', cheek: '#E84878' },
        description: 'Sanrio licensed chubby cat paw with bouncy pink toe beans. Ultra Slow 5.5s!',
    },

    // --- LEVEL 5 (+6 = 32 Squishies) ---
    {
        id: 'capybara_santai',
        name: 'Chill Orange Capybara',
        brand: 'punimaru',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'capybara',
        category: 'hewan',
        scent: 'kopi',
        rise: 'ultra',
        riseSeconds: 5.6,
        rarity: 'premium',
        unlockLevel: 5,
        buyPrice: 70,
        sellPrice: 164,
        colors: { primary: '#A87048', secondary: '#7D4E2D', accent: '#FF922B', cheek: '#F2798F' },
        description: 'Puni Maru Jumbo Capybara balancing a tiny mandarin on its head! Viral FYP favorite.',
    },
    {
        id: 'durian_montong',
        name: 'King Durian Pod',
        brand: 'common',
        licenseType: 'common',
        size: 'jumbo',
        shape: 'durian',
        category: 'buah',
        scent: 'durian',
        rise: 'ultra',
        riseSeconds: 5.2,
        rarity: 'lucu',
        unlockLevel: 5,
        buyPrice: 52,
        sellPrice: 120,
        colors: { primary: '#FFE052', secondary: '#6E9E38', accent: '#FFF6B3', cheek: '#F0718A' },
        description: 'Common jumbo golden durian pod — ultra soft memory foam with rich durian scent.',
    },
    {
        id: 'croissant_butter',
        name: 'French Butter Croissant',
        brand: 'eric',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'croissant',
        category: 'kue',
        scent: 'vanilla',
        rise: 'slow',
        riseSeconds: 4.3,
        rarity: 'premium',
        unlockLevel: 5,
        buyPrice: 64,
        sellPrice: 148,
        colors: { primary: '#E89F48', secondary: '#F7C97E', accent: '#C27424', cheek: '#F0718A' },
        description: 'Eric Squishy Jumbo flaky croissant. Super satisfying to roll and stretch!',
    },
    {
        id: 'stroberi_jumbo',
        name: 'Royal Giant Strawberry',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'strawberry',
        category: 'buah',
        scent: 'stroberi',
        rise: 'ultra',
        riseSeconds: 5.4,
        rarity: 'premium',
        unlockLevel: 5,
        buyPrice: 68,
        sellPrice: 158,
        colors: { primary: '#F2496B', secondary: '#4AB563', accent: '#FFE680', cheek: '#FF9EB5' },
        description: 'iBloom Jumbo Strawberry! Collector classic with rich berry scent & 5.4s slow rise.',
    },
    {
        id: 'waffle_madu',
        name: 'Honeycomb Butter Waffle',
        brand: 'common',
        licenseType: 'common',
        size: 'medium',
        shape: 'waffle',
        category: 'kue',
        scent: 'karamel',
        rise: 'medium',
        riseSeconds: 2.2,
        rarity: 'biasa',
        unlockLevel: 5,
        buyPrice: 40,
        sellPrice: 90,
        colors: { primary: '#E5A249', secondary: '#B86E22', accent: '#FFF099', cheek: '#EB6580' },
        description: 'Common medium grid waffle with melting butter pat and caramel syrup.',
    },
    {
        id: 'bakso_mangkok',
        name: 'Rooster Meatball Bowl',
        brand: 'common',
        licenseType: 'common',
        size: 'medium',
        shape: 'bakso',
        category: 'jajanan',
        scent: 'karamel',
        rise: 'slow',
        riseSeconds: 3.9,
        rarity: 'lucu',
        unlockLevel: 5,
        buyPrice: 44,
        sellPrice: 102,
        colors: { primary: '#FFFFFF', secondary: '#B59E8C', accent: '#E03E2D', cheek: '#F0758E' },
        description: 'Common medium iconic rooster bowl packed with 3 bouncy meatballs.',
    },

    // --- LEVEL 6 (+6 = 38 Squishies) ---
    {
        id: 'axolotl_pink',
        name: 'Bubblegum Axolotl',
        brand: 'sanrio',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'axolotl',
        category: 'hewan',
        scent: 'bubblegum',
        rise: 'ultra',
        riseSeconds: 5.5,
        rarity: 'premium',
        unlockLevel: 6,
        buyPrice: 74,
        sellPrice: 172,
        colors: { primary: '#FFB8D5', secondary: '#F25C98', accent: '#FFE6F0', cheek: '#E63976' },
        description: 'Sanrio licensed pastel pink axolotl with sweet bubblegum aroma.',
    },
    {
        id: 'paus_biru',
        name: 'Ocean Baby Whale',
        brand: 'punimaru',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'whale',
        category: 'hewan',
        scent: 'bubblegum',
        rise: 'slow',
        riseSeconds: 4.5,
        rarity: 'premium',
        unlockLevel: 6,
        buyPrice: 72,
        sellPrice: 168,
        colors: { primary: '#74C0FC', secondary: '#FFFDF9', accent: '#339AF0', cheek: '#FF82A6' },
        description: 'Puni Maru Jumbo Whale! Huge rounded ocean buddy with cute water spout.',
    },
    {
        id: 'nanas_madu',
        name: 'Golden Crown Pineapple',
        brand: 'kiibru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'pineapple',
        category: 'buah',
        scent: 'mangga',
        rise: 'slow',
        riseSeconds: 4.1,
        rarity: 'lucu',
        unlockLevel: 6,
        buyPrice: 60,
        sellPrice: 138,
        colors: { primary: '#FFD43B', secondary: '#F08C00', accent: '#40C057', cheek: '#F06585' },
        description: 'Kiibru licensed textured golden pineapple with leafy crown.',
    },
    {
        id: 'mangga_harum',
        name: 'Tropical Sweet Mango',
        brand: 'common',
        licenseType: 'common',
        size: 'medium',
        shape: 'mango',
        category: 'buah',
        scent: 'mangga',
        rise: 'slow',
        riseSeconds: 3.9,
        rarity: 'lucu',
        unlockLevel: 6,
        buyPrice: 48,
        sellPrice: 110,
        colors: { primary: '#FFB838', secondary: '#F26430', accent: '#5EC269', cheek: '#EB5270' },
        description: 'Common medium gradient sunset mango with sweet tropical fragrance.',
    },
    {
        id: 'kelinci_mochi',
        name: 'Floppy Ear Mochi Bunny',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'mini',
        shape: 'bunny',
        category: 'hewan',
        scent: 'stroberi',
        rise: 'ultra',
        riseSeconds: 5.2,
        rarity: 'premium',
        unlockLevel: 6,
        buyPrice: 58,
        sellPrice: 136,
        colors: { primary: '#FFF5F8', secondary: '#FFA8C5', accent: '#FF75A0', cheek: '#F25C8A' },
        description: 'iBloom Mini Mochi Bunny! Pocket-sized licensed bunny with ultra-slow foam.',
    },
    {
        id: 'alpukat_mentega',
        name: 'Creamy Avocado Half',
        brand: 'kiibru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'avocado',
        category: 'buah',
        scent: 'matcha',
        rise: 'ultra',
        riseSeconds: 5.3,
        rarity: 'premium',
        unlockLevel: 6,
        buyPrice: 66,
        sellPrice: 152,
        colors: { primary: '#B8E878', secondary: '#3B7A40', accent: '#8C5230', cheek: '#F27E98' },
        description: 'Kiibru licensed creamy avocado half with squishy round seed.',
    },

    // --- LEVEL 7 (+6 = 44 Squishies) ---
    {
        id: 'gurita_balik',
        name: 'Moody Pink Octopus',
        brand: 'punimaru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'octopus',
        category: 'hewan',
        scent: 'bubblegum',
        rise: 'ultra',
        riseSeconds: 5.6,
        rarity: 'premium',
        unlockLevel: 7,
        buyPrice: 80,
        sellPrice: 186,
        colors: { primary: '#FF85B3', secondary: '#F04E8C', accent: '#FFD6E7', cheek: '#D6296A' },
        description: 'Puni Maru licensed chubby octopus with 5 squishy tentacle pods.',
    },
    {
        id: 'dinosaurus_hijau',
        name: 'Baby Dino Puff',
        brand: 'chawa',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'dino',
        category: 'hewan',
        scent: 'melon',
        rise: 'ultra',
        riseSeconds: 5.8,
        rarity: 'premium',
        unlockLevel: 7,
        buyPrice: 86,
        sellPrice: 202,
        colors: { primary: '#8CE99A', secondary: '#37B24D', accent: '#FFF3BF', cheek: '#FF6B8B' },
        description: 'Chawa Jumbo Baby Dino! Dense memory foam with sweet melon scent.',
    },
    {
        id: 'jamur_fantasi',
        name: 'Fairy Polka Mushroom',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'mushroom',
        category: 'fantasi',
        scent: 'stroberi',
        rise: 'ultra',
        riseSeconds: 5.7,
        rarity: 'premium',
        unlockLevel: 7,
        buyPrice: 78,
        sellPrice: 182,
        colors: { primary: '#FF5C77', secondary: '#FFF8EB', accent: '#FFFFFF', cheek: '#FF758F' },
        description: 'iBloom licensed fairytale mushroom with bouncy red polka-dot cap.',
    },
    {
        id: 'awan_cotton',
        name: 'Cotton Candy Cloud',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'cloud',
        category: 'fantasi',
        scent: 'cotton_candy',
        rise: 'ultra',
        riseSeconds: 5.9,
        rarity: 'premium',
        unlockLevel: 7,
        buyPrice: 84,
        sellPrice: 196,
        colors: { primary: '#B3DCFF', secondary: '#FFB8E1', accent: '#FFE985', cheek: '#F277A8' },
        description: 'iBloom Jumbo Pastel Cloud! Extra pillowy cotton candy foam.',
    },
    {
        id: 'taiyaki_cokelat',
        name: 'Choco Cream Taiyaki',
        brand: 'eric',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'taiyaki',
        category: 'jajanan',
        scent: 'cokelat',
        rise: 'ultra',
        riseSeconds: 5.4,
        rarity: 'premium',
        unlockLevel: 7,
        buyPrice: 78,
        sellPrice: 180,
        colors: { primary: '#E09A48', secondary: '#753E22', accent: '#F7C988', cheek: '#F06E88' },
        description: 'Eric Squishy licensed Japanese fish pastry with crisp ASMR foam scales.',
    },
    {
        id: 'hamster_keju',
        name: 'Chubby Cheek Hamster',
        brand: 'sanrio',
        licenseType: 'licensed',
        size: 'mini',
        shape: 'hamster',
        category: 'hewan',
        scent: 'vanilla',
        rise: 'ultra',
        riseSeconds: 5.6,
        rarity: 'premium',
        unlockLevel: 7,
        buyPrice: 72,
        sellPrice: 168,
        colors: { primary: '#F5B971', secondary: '#FFF7EB', accent: '#E08E45', cheek: '#FF7896' },
        description: 'Sanrio Mini Hamster with giant pinchable cheeks and vanilla milk scent.',
    },

    // --- LEVEL 8 (+6 = 50 Ultimate Grails!) ---
    {
        id: 'pudding_matcha',
        name: 'Matcha Caramel Pudding',
        brand: 'chawa',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'pudding',
        category: 'kue',
        scent: 'matcha',
        rise: 'ultra',
        riseSeconds: 6.0,
        rarity: 'langka',
        unlockLevel: 8,
        buyPrice: 92,
        sellPrice: 218,
        colors: { primary: '#88D692', secondary: '#6E4228', accent: '#FFF7E3', cheek: '#F07D97' },
        description: 'Chawa Jumbo Matcha Pudding! Signature slow-rising ASMR grail.',
    },
    {
        id: 'panda_bambu',
        name: 'Bamboo Pandan Panda',
        brand: 'punimaru',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'panda',
        category: 'hewan',
        scent: 'pandan',
        rise: 'ultra',
        riseSeconds: 6.1,
        rarity: 'langka',
        unlockLevel: 8,
        buyPrice: 98,
        sellPrice: 232,
        colors: { primary: '#FFFDF9', secondary: '#2E2B33', accent: '#7ED992', cheek: '#FF82A0' },
        description: 'Puni Maru Jumbo Panda! Dense memory foam with sweet pandan fragrance.',
    },
    {
        id: 'makaron_lavender',
        name: 'Royal Lavender Macaron',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'macaron',
        category: 'kue',
        scent: 'lavender',
        rise: 'ultra',
        riseSeconds: 6.3,
        rarity: 'langka',
        unlockLevel: 8,
        buyPrice: 105,
        sellPrice: 250,
        colors: { primary: '#C4A8FF', secondary: '#FFF2F9', accent: '#F5C242', cheek: '#F07EB4' },
        description: 'iBloom Royal Macaron with golden pearls & relaxing French lavender scent.',
    },
    {
        id: 'bintang_galaksi',
        name: 'Galaxy Dream Star',
        brand: 'sanrio',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'star',
        category: 'fantasi',
        scent: 'taro',
        rise: 'ultra',
        riseSeconds: 6.5,
        rarity: 'langka',
        unlockLevel: 8,
        buyPrice: 115,
        sellPrice: 275,
        colors: { primary: '#9381FF', secondary: '#FF9CE3', accent: '#FFE678', cheek: '#FF7EB6' },
        description: 'Sanrio Rare Galaxy Star! Iridescent pastel star with 6.5s ultra-slow rise.',
    },
    {
        id: 'unicorn_donat',
        name: 'Magic Unicorn Ring',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'unicorn',
        category: 'fantasi',
        scent: 'stroberi',
        rise: 'ultra',
        riseSeconds: 6.8,
        rarity: 'langka',
        unlockLevel: 8,
        buyPrice: 132,
        sellPrice: 320,
        colors: { primary: '#FFC7E5', secondary: '#A8DFFF', accent: '#F5C038', cheek: '#EB5B8F' },
        description: 'iBloom Jumbo Unicorn Donut! Golden horn collector grail with 6.8s rise.',
    },
    {
        id: 'mahkota_sultan',
        name: 'Golden Crown Cushion',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'crownpillow',
        category: 'fantasi',
        scent: 'lavender',
        rise: 'ultra',
        riseSeconds: 7.2,
        rarity: 'langka',
        unlockLevel: 8,
        buyPrice: 155,
        sellPrice: 380,
        colors: { primary: '#FFD447', secondary: '#E89B1E', accent: '#FF5C93', cheek: '#F05687' },
        description: 'iBloom Ultimate Crown Grail! Level 8 VIP jewel cushion with 7.2s Ultra Slow Rise.',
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
    { name: 'Zizi', role: 'Squishy Hunter', hair: '#2B1E28', shirt: '#E86F92', skin: '#FAD3B8', style: 'bob' },
    { name: 'Raka', role: 'Anak Skena', hair: '#211F29', shirt: '#4B83D8', skin: '#EDBC98', style: 'short' },
    { name: 'Nayla', role: 'TikTok ASMR', hair: '#543025', shirt: '#EC4899', skin: '#FFE0C9', style: 'pigtails' },
    { name: 'Bang Dimas', role: 'Driver Ojol', hair: '#1F1D24', shirt: '#16A34A', skin: '#E3AD86', style: 'cap' },
    { name: 'Chika', role: 'FYP Addict', hair: '#45283C', shirt: '#8C6BE8', skin: '#FADAC3', style: 'bun' },
    { name: 'Vina', role: 'Anak Magang', hair: '#33201E', shirt: '#E05A5A', skin: '#F2C6A2', style: 'long' },
    { name: 'Fajar', role: 'Budak Tugas', hair: '#3D2B20', shirt: '#3DAEC2', skin: '#FAD1B4', style: 'curly' },
    { name: 'Mbak Ririn', role: 'Kolektor iBloom', hair: '#5A2D4A', shirt: '#F472B6', skin: '#FFE2D1', style: 'long' },
    { name: 'Dito', role: 'Abis Ujian', hair: '#27272A', shirt: '#F59E0B', skin: '#EBC09C', style: 'short' },
    { name: 'Ci Clara', role: 'Kolektor Sultan', hair: '#5E314E', shirt: '#E5A93B', skin: '#FFE2CE', style: 'vip', isVip: true },
    { name: 'Ko Hendra', role: 'Grail Hunter', hair: '#222F54', shirt: '#7A58D6', skin: '#F2C3A0', style: 'vip', isVip: true },
];

const CATEGORY_SLANG = {
    jajanan: 'jajanan gemoy',
    kue: 'roti / bakery',
    hewan: 'hewan gemoy',
    buah: 'buah-buahan',
    fantasi: 'model aesthetic',
};

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Trendy Gen-Z Indonesian Slang Request Templates!
const REQUEST_TEMPLATES = [
    {
        type: 'scent_and_slow',
        build: (target) => {
            const wangi = SCENTS[target.scent].label;
            const lines = [
                `Spill yg wangi ${wangi} trus super slow-mo dong kak, no debat!`,
                `Kak ada yg scent ${wangi} & slow rising ga? Butuh yg empuk parah sih.`,
                `Fomo bgt pengen yg wangi ${wangi} tp baliknya lama, ada ga kak?`,
                `Plis cariin yg bau ${wangi} yg slow rising, mau buat healing abis tugas 😭`,
                `Lagi nyari yg ${wangi} + slow rising nih, kalo empuk auto bungkus!`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { scent: target.scent, slowRising: true },
                chips: [
                    { kind: 'scent', value: target.scent, label: `${wangi}` },
                    { kind: 'slow', value: true, label: 'Slow Rising' },
                ],
            };
        },
    },
    {
        type: 'licensed_hunt',
        build: (target) => {
            const brand = BRANDS[target.brand];
            const lines = [
                `Ada yg Licensed ori ga kak? Kalo merk ${brand.label} auto check out sih!`,
                `Nyari yg bermerk dong kak, no KW-KW. Ada ${brand.label} atau yg Licensed?`,
                `Lagi berburu yg Licensed ori nih kak, budget aman asal empuk pol!`,
                `Spill squishy Licensed dong kak, pengen ngerasain bedanya sama yg common!`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { licenseType: 'licensed' },
                chips: [
                    { kind: 'licensed', value: 'licensed', label: 'Licensed Ori' },
                ],
            };
        },
    },
    {
        type: 'common_budget',
        build: () => {
            const lines = [
                `Kak ada yg Common aja ga? Lagi akhir bulan nih, pengen yg murmer tp lucu!`,
                `Cari yg Common biasa aja kak buat ngisi tas, ga perlu yg mahal-mahal hehe.`,
                `Spill yg Common dong kak, mau beli buat adekku biar ga nangis.`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { licenseType: 'common' },
                chips: [
                    { kind: 'common', value: 'common', label: 'Common (Murmer)' },
                ],
            };
        },
    },
    {
        type: 'size_request',
        build: (target) => {
            const sz = SIZES[target.size];
            const lines = target.size === 'jumbo'
                ? [
                    `Pengen yg size JUMBO dong kak! Biar puas dipencet pake dua tangan!`,
                    `Ada yg Jumbo ga kak? Yg gede parah gitu loh, lg viral di FYP!`,
                    `Cari squishy Jumbo sih kak, kurang puas kalo yg kecil.`,
                ]
                : target.size === 'mini'
                    ? [
                        `Kak ada yg size Mini gemoy ga? Mau aku gantungin di tas sekolah!`,
                        `Cari yg Mini aja deh kak, lucu banget soalnya mungil-mungil gitu.`,
                        `Spill yg Mini dong kak, biar muat dibawa kemana-mana!`,
                    ]
                    : [
                        `Cari yg ukuran Medium pas di genggaman aja kak, ga kekecilan ga kegedean.`,
                        `Ada yg size Medium ga kak? Enak banget soalnya buat diremes satu tangan.`,
                    ];
            return {
                text: pickRandom(lines),
                criteria: { size: target.size },
                chips: [
                    { kind: 'size', value: target.size, label: `Size ${sz.label}` },
                ],
            };
        },
    },
    {
        type: 'scent_only',
        build: (target) => {
            const wangi = SCENTS[target.scent].label;
            const lines = [
                `Ada yg wanginya ${wangi} ga kak? Suka bgt sih sama bau ${wangi} ✨`,
                `Bebas bentuknya apa aja, yg penting scent-nya ${wangi} ya kak!`,
                `Lg pengen banget nyium yg ${wangi} nih kak, spill yg ada di rak dong!`,
                `Kalo ada yg wangi ${wangi} langsung kasih ke aku aja kak, auto angkut!`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { scent: target.scent },
                chips: [
                    { kind: 'scent', value: target.scent, label: `${wangi}` },
                ],
            };
        },
    },
    {
        type: 'slow_and_category',
        build: (target) => {
            const cat = CATEGORY_SLANG[target.category];
            const lines = [
                `Nyari ${cat} yg slow rising dong kak, mau buat konten ASMR TikTok!`,
                `Kak ada ${cat} tp yg slow-mo banget ga pas dilepas?`,
                `Pengen ${cat} sih kak, syaratnya wajib slow rising biar ga zonk.`,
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
            const wangi = SCENTS[target.scent].label;
            const lines = [
                `Cari yg Ultra Slow Rising wangi ${wangi} dong kak, yg paling lama baliknya!`,
                `Butuh yg Ultra Slow Rising + scent ${wangi}, berani bayar mahal buat konten!`,
                `Ada yg Ultra Slow-Mo wangi ${wangi} ga? Koleksiku kurang itu nih!`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { ultraSlow: true, scent: target.scent },
                chips: [
                    { kind: 'ultra', value: true, label: 'Ultra Slow' },
                    { kind: 'scent', value: target.scent, label: `${wangi}` },
                ],
            };
        },
    },
    {
        type: 'specific_item',
        build: (target) => {
            const brandLabel = BRANDS[target.brand].label;
            const lines = [
                `Kak, ${target.name} (${brandLabel}) masih ready ga? Udah ngincer dari kemaren!`,
                `Spill ${target.name} dong kak, katanya slow risingnya juara bgt ya?`,
                `Eh ada ${target.name}! Boleh tes pencet bentar ga sebelum aku bayar?`,
                `FYP ku penuh ${target.name} mulu nih, masih ada stok ga kak?`,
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
                `Spill squishy paling slow rising di lapak ini dong kak, lagi butuh healing!`,
                `Terserah merk & bentuknya kak, asal beneran slow rising parah!`,
                `Pilihin satu yg paling empuk & slow-mo dong kak, mau langsung aku remes!`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { slowRising: true },
                chips: [
                    { kind: 'slow', value: true, label: 'Slow Rising' },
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
            const premiumStocked = stockedCatalog.filter((s) => s.rise === 'ultra' || s.licenseType === 'licensed');
            targetPool = premiumStocked.length > 0 ? premiumStocked : stockedCatalog;
        } else {
            targetPool = stockedCatalog;
        }
    } else if (isVip) {
        const highTier = unlockedItems.filter((s) => s.rise === 'ultra' || s.licenseType === 'licensed');
        if (highTier.length > 0) targetPool = highTier;
    }

    const target = pickRandom(targetPool) || unlockedItems[0];

    let template;
    if (isVip) {
        template = target.rise === 'ultra'
            ? REQUEST_TEMPLATES.find((t) => t.type === 'ultra_slow')
            : REQUEST_TEMPLATES.find((t) => t.type === 'licensed_hunt');
    } else {
        let candidates = ['scent_only', 'size_request', 'specific_item'];
        if (target.licenseType === 'licensed') candidates.push('licensed_hunt');
        else candidates.push('common_budget');
        if (RISE_TIERS[target.rise].isSlowRising) {
            candidates.push('scent_and_slow', 'slow_and_category', 'any_slow');
        }
        if (target.rise === 'ultra') candidates.push('ultra_slow');

        const freshCandidates = candidates.filter((t) => !recentTypes.includes(t));
        const pool = freshCandidates.length > 0 ? freshCandidates : candidates;
        const chosenType = pickRandom(pool);

        recentTypes.push(chosenType);
        if (recentTypes.length > 3) recentTypes.shift();

        template = REQUEST_TEMPLATES.find((t) => t.type === chosenType) || REQUEST_TEMPLATES[0];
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
            reasons.push('Barang persis yg diincer!');
        } else {
            reasons.push('Bukan model yg ditanya');
        }
    }
    if (c.licenseType) {
        checks++;
        if (squishy.licenseType === c.licenseType) {
            passed++;
            reasons.push(c.licenseType === 'licensed' ? `Licensed ${BRANDS[squishy.brand].label} ori!` : 'Common pas di budget!');
        } else {
            reasons.push(c.licenseType === 'licensed' ? 'Maunya yg Licensed bermerk kak' : 'Kemahalan kak, maunya yg Common');
        }
    }
    if (c.size) {
        checks++;
        if (squishy.size === c.size) {
            passed++;
            reasons.push(`Size ${SIZES[c.size].label} pas!`);
        } else {
            reasons.push(`Ini size ${SIZES[squishy.size].label}, bukan ${SIZES[c.size].label}`);
        }
    }
    if (c.scent) {
        checks++;
        if (squishy.scent === c.scent) {
            passed++;
            reasons.push(`Scent ${SCENTS[c.scent].label} cocok!`);
        } else {
            reasons.push(`Ini wangi ${SCENTS[squishy.scent].label}, bukan ${SCENTS[c.scent].label}`);
        }
    }
    if (c.category) {
        checks++;
        if (squishy.category === c.category) {
            passed++;
            reasons.push('Modelnya sesuai!');
        } else {
            reasons.push('Kategorinya beda nih');
        }
    }
    if (c.slowRising) {
        checks++;
        if (riseMeta.isSlowRising) {
            passed++;
            reasons.push('Empuk & Slow Rising!');
        } else {
            reasons.push('Cepet banget baliknya, kurang slow-mo');
        }
    }
    if (c.ultraSlow) {
        checks++;
        if (squishy.rise === 'ultra') {
            passed++;
            reasons.push('Ultra Slow Rising gila empuknya!');
        } else if (riseMeta.isSlowRising) {
            passed += 0.5;
            reasons.push('Lumayan slow rising sih, tp blm Ultra');
        } else {
            reasons.push('Bukan Ultra Slow Rising nih');
        }
    }

    const ratio = checks > 0 ? passed / checks : 1;
    if (ratio >= 0.99) {
        return { grade: 'perfect', label: 'Cocok Parah!', multiplier: 1.0, tipRatio: customer.isVip ? 0.35 : 0.2, reasons };
    }
    if (ratio >= 0.5) {
        return { grade: 'partial', label: 'Lumayan Masuk', multiplier: 0.8, tipRatio: 0, reasons };
    }
    return { grade: 'mismatch', label: 'Zonk / Salah', multiplier: 0, tipRatio: 0, reasons };
}
