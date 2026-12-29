// Blue Squishy Boutique — 50 Classy Squishies (incl. Marvel Avengers & Spider-Man), Famous Brands, Mini/Medium/Jumbo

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
        label: 'Vanilla Cream',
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
        label: 'White Peach',
        color: '#F26B4E',
        softBg: '#FFE8E0',
        textColor: '#A6371E',
        particleColor: 'rgba(246, 126, 98, 0.72)',
    },
    melon: {
        id: 'melon',
        label: 'Honeydew Melon',
        color: '#4EB862',
        softBg: '#E1F9E5',
        textColor: '#1E6B2D',
        particleColor: 'rgba(98, 204, 118, 0.72)',
    },
    blueberry: {
        id: 'blueberry',
        label: 'Blueberry',
        color: '#2563EB',
        softBg: '#DBEAFE',
        textColor: '#1E40AF',
        particleColor: 'rgba(59, 130, 246, 0.75)',
    },
    karamel: {
        id: 'karamel',
        label: 'Caramel',
        color: '#B86B28',
        softBg: '#FCECD9',
        textColor: '#784112',
        particleColor: 'rgba(196, 122, 54, 0.72)',
    },
    lemon: {
        id: 'lemon',
        label: 'Lemon Tart',
        color: '#E5B822',
        softBg: '#FFF8D6',
        textColor: '#7D6005',
        particleColor: 'rgba(242, 202, 62, 0.75)',
    },
    mangga: {
        id: 'mangga',
        label: 'Mango Sorbet',
        color: '#F59322',
        softBg: '#FFEDD6',
        textColor: '#965206',
        particleColor: 'rgba(247, 158, 56, 0.74)',
    },
    jeruk: {
        id: 'jeruk',
        label: 'Sweet Orange',
        color: '#F97316',
        softBg: '#FFEDD5',
        textColor: '#9A3412',
        particleColor: 'rgba(249, 115, 22, 0.74)',
    },
    kopi: {
        id: 'kopi',
        label: 'Cafe Latte',
        color: '#6F4E37',
        softBg: '#EFE5DC',
        textColor: '#4A3222',
        particleColor: 'rgba(122, 86, 60, 0.72)',
    },
    taro: {
        id: 'taro',
        label: 'Velvet Taro',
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
    apple: {
        id: 'apple',
        label: 'Green Apple',
        color: '#16A34A',
        softBg: '#DCFCE7',
        textColor: '#166534',
        particleColor: 'rgba(34, 197, 94, 0.75)',
    },
    cotton_candy: {
        id: 'cotton_candy',
        label: 'Cotton Candy',
        color: '#3B82F6',
        softBg: '#E0F2FE',
        textColor: '#1D4ED8',
        particleColor: 'rgba(96, 165, 250, 0.76)',
    },
    lavender: {
        id: 'lavender',
        label: 'French Lavender',
        color: '#8257D6',
        softBg: '#EEE6FF',
        textColor: '#4D2894',
        particleColor: 'rgba(150, 114, 228, 0.75)',
    },
};

export const BRANDS = {
    common: { id: 'common', label: 'Common', licenseType: 'common', bg: '#E2E8F0', text: '#334155' },
    ibloom: { id: 'ibloom', label: 'iBloom', licenseType: 'licensed', bg: '#FFE0EC', text: '#A61B50' },
    punimaru: { id: 'punimaru', label: 'Puni Maru', licenseType: 'licensed', bg: '#DBEAFE', text: '#1E40AF' },
    sanrio: { id: 'sanrio', label: 'Sanrio', licenseType: 'licensed', bg: '#FCE7F3', text: '#9D174D' },
    marvel: { id: 'marvel', label: 'Marvel', licenseType: 'licensed', bg: '#FEE2E2', text: '#991B1B' },
    kiibru: { id: 'kiibru', label: 'Kiibru', licenseType: 'licensed', bg: '#FEF3C7', text: '#92400E' },
    eric: { id: 'eric', label: 'Eric', licenseType: 'licensed', bg: '#E0E7FF', text: '#3730A3' },
    chawa: { id: 'chawa', label: 'Chawa', licenseType: 'licensed', bg: '#EDE9FE', text: '#5B21B6' },
};

export const SIZES = {
    mini: { id: 'mini', label: 'Mini', scale: 0.84, bg: '#E0F2FE', text: '#0369A1' },
    medium: { id: 'medium', label: 'Medium', scale: 0.96, bg: '#EFF6FF', text: '#1D4ED8' },
    jumbo: { id: 'jumbo', label: 'Jumbo', scale: 1.12, bg: '#DBEAFE', text: '#1E3A8A' },
};

export const RISE_TIERS = {
    fast: {
        id: 'fast',
        label: 'Fast Rise',
        shortLabel: 'Fast Rise',
        isSlowRising: false,
        badgeBg: '#E2E8F0',
        badgeText: '#334155',
        riseSeconds: 0.9,
    },
    medium: {
        id: 'medium',
        label: 'Soft Medium',
        shortLabel: 'Medium',
        isSlowRising: false,
        badgeBg: '#FEF3C7',
        badgeText: '#92400E',
        riseSeconds: 1.9,
    },
    slow: {
        id: 'slow',
        label: 'Slow Rising',
        shortLabel: 'Slow Rising',
        isSlowRising: true,
        badgeBg: '#DBEAFE',
        badgeText: '#1E40AF',
        riseSeconds: 3.6,
    },
    ultra: {
        id: 'ultra',
        label: 'Ultra Slow Rising',
        shortLabel: 'Ultra Slow',
        isSlowRising: true,
        badgeBg: '#EDE9FE',
        badgeText: '#5B21B6',
        riseSeconds: 5.6,
    },
};

export const RARITIES = {
    biasa: { id: 'biasa', label: 'Common', bg: '#E2E8F0', text: '#334155' },
    lucu: { id: 'lucu', label: 'Popular', bg: '#DBEAFE', text: '#1D4ED8' },
    premium: { id: 'premium', label: 'Licensed', bg: '#EDE9FE', text: '#5B21B6' },
    langka: { id: 'langka', label: 'Collector Grail', bg: '#FEF3C7', text: '#92400E' },
};

export const PLAYER_LEVELS = [
    { level: 1, xpRequired: 0, rewardCoins: 0, title: 'Starter Boutique', unlockSummary: '4 Starter Squishies (incl. Spider-Man!)' },
    { level: 2, xpRequired: 120, rewardCoins: 45, title: 'Sweet Apprentice', unlockSummary: '+2 Squishies (Puni Maru Donut & Duckling)' },
    { level: 3, xpRequired: 280, rewardCoins: 60, title: 'Hero Rookie', unlockSummary: '+3 Squishies (Iron Man Arc, Matcha Cat, Mini Macaron)' },
    { level: 4, xpRequired: 480, rewardCoins: 75, title: 'Pastel Keeper', unlockSummary: '+2 Squishies (iBloom White Peach & Shortcake)' },
    { level: 5, xpRequired: 740, rewardCoins: 95, title: 'Boutique Stylist', unlockSummary: '+3 Squishies (Sanrio Cinnamoroll, Kiibru Citrus, Roll Cake)' },
    { level: 6, xpRequired: 1060, rewardCoins: 115, title: 'Shield Curator', unlockSummary: '+2 Squishies (Captain Shield & Caramel Frappe)' },
    { level: 7, xpRequired: 1440, rewardCoins: 135, title: 'Foam Enthusiast', unlockSummary: '+3 Squishies (Kiibru Melon, Tabby Cat, Chawa Boba)' },
    { level: 8, xpRequired: 1880, rewardCoins: 160, title: 'Gamma Collector', unlockSummary: '+3 Squishies (Hulk Smash, iBloom Teddy, Banana Charm)' },
    { level: 9, xpRequired: 2380, rewardCoins: 185, title: 'Patisserie Star', unlockSummary: '+2 Squishies (Eric Brioche Toast & iBloom Gelato)' },
    { level: 10, xpRequired: 2950, rewardCoins: 215, title: 'Asgard VIP Host', unlockSummary: '+3 Squishies (Thor Mjolnir, Chawa Taro, Sanrio Paw)' },
    { level: 11, xpRequired: 3600, rewardCoins: 240, title: 'Cozy Lounge Pro', unlockSummary: '+2 Squishies (Puni Maru Capybara & Butter Croissant)' },
    { level: 12, xpRequired: 4350, rewardCoins: 270, title: 'Wakanda Specialist', unlockSummary: '+3 Squishies (Black Panther, Belgian Waffle, Pineapple)' },
    { level: 13, xpRequired: 5200, rewardCoins: 300, title: 'Jumbo Trendsetter', unlockSummary: '+2 Squishies (Giant iBloom Strawberry & Sunset Mango)' },
    { level: 14, xpRequired: 6150, rewardCoins: 335, title: 'Oceanic Curator', unlockSummary: '+2 Squishies (Sapphire Whale & California Avocado)' },
    { level: 15, xpRequired: 7200, rewardCoins: 380, title: 'Sanrio & iBloom Elite', unlockSummary: '+3 Squishies (Sanrio Axolotl, iBloom Bunny, Cream Hamster)' },
    { level: 16, xpRequired: 8400, rewardCoins: 420, title: 'Slow-Rise Maestro', unlockSummary: '+2 Squishies (Jelly Octopus & Pastel Rex Dino)' },
    { level: 17, xpRequired: 9750, rewardCoins: 470, title: 'Dreamland Dealer', unlockSummary: '+2 Squishies (Wonderland Toadstool & Sky Cloud)' },
    { level: 18, xpRequired: 11250, rewardCoins: 540, title: 'Avengers Vault Master', unlockSummary: '+3 Grails (Infinity Glove, Kyoto Matcha, Bamboo Panda)' },
    { level: 19, xpRequired: 12950, rewardCoins: 620, title: 'Celestial Collector', unlockSummary: '+2 Ultra Grails (Royal Macaron & Galaxy Star)' },
    { level: 20, xpRequired: 14900, rewardCoins: 800, title: 'Shopkins Grand Emperor', unlockSummary: 'Ultimate Lv.20 Grails (Crystal Unicorn & Royal Crown)!' },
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
        label: 'Finger Poke',
        shortLabel: 'Poke',
        hint: 'Tap or hold multiple spots — up to 8 finger dents stay & slowly rise!',
    },
    {
        id: 'pinch',
        label: 'Cheek Pinch',
        shortLabel: 'Pinch',
        hint: 'Pinch with two fingers for cute cheek creases & floating hearts!',
    },
    {
        id: 'fist',
        label: 'Full Squeeze',
        shortLabel: 'Squeeze',
        hint: 'Grip tightly with all 5 fingers to squeeze the waist!',
    },
    {
        id: 'stretch',
        label: 'Elastic Stretch',
        shortLabel: 'Stretch',
        hint: 'Hold & drag sideways or up to stretch it like soft mochi!',
    },
    {
        id: 'roll',
        label: 'Rolling Pin',
        shortLabel: 'Roll',
        hint: 'Drag up and down to roll & flatten the foam smoothly!',
    },
    {
        id: 'twist',
        label: 'Spiral Twist',
        shortLabel: 'Twist',
        hint: 'Drag in a circle to swirl the entire squishy into a spiral!',
    },
    {
        id: 'smash',
        label: 'Palm Smash',
        shortLabel: 'Smash',
        hint: 'Press flat onto the table mat and watch the slow rebound!',
    },
    {
        id: 'shake',
        label: 'Jelly Jiggle',
        shortLabel: 'Jiggle',
        hint: 'Wiggle back & forth to make it bounce like pudding!',
    },
];

// ==================== 50 CLASSY BOUTIQUE & MARVEL AVENGERS SQUISHIES ====================
export const SQUISHY_CATALOG = [
    // --- LEVEL 1 (8 Starter Squishies — includes Spider-Man & Iron Man!) ---
    {
        id: 'roti_stroberi',
        name: 'Strawberry Cream Donut',
        brand: 'punimaru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'donut',
        category: 'bakery',
        scent: 'stroberi',
        rise: 'slow',
        riseSeconds: 3.6,
        rarity: 'lucu',
        unlockLevel: 2,
        buyPrice: 24,
        sellPrice: 54,
        colors: { primary: '#F5B878', secondary: '#FF75A0', accent: '#FFF6F8', cheek: '#E84878' },
        description: 'Puni Maru licensed glazed donut with sweet strawberry frosting and sprinkles.',
    },
    {
        id: 'donat_vanilla',
        name: 'Mini Vanilla Donut',
        brand: 'common',
        licenseType: 'common',
        size: 'mini',
        shape: 'donut',
        category: 'bakery',
        scent: 'vanilla',
        rise: 'fast',
        riseSeconds: 0.9,
        rarity: 'biasa',
        unlockLevel: 1,
        buyPrice: 12,
        sellPrice: 28,
        colors: { primary: '#E8A864', secondary: '#FFF7E8', accent: '#60A5FA', cheek: '#F0758E' },
        description: 'Cute mini vanilla-glazed donut charm with snappy fast-rising foam.',
    },
    {
        id: 'spiderman_mask',
        name: 'Spider-Man Hero Puff',
        brand: 'marvel',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'spiderman',
        category: 'hero',
        scent: 'stroberi',
        rise: 'slow',
        riseSeconds: 3.9,
        rarity: 'premium',
        unlockLevel: 1,
        buyPrice: 34,
        sellPrice: 78,
        colors: { primary: '#E11D48', secondary: '#1E293B', accent: '#FFFFFF', cheek: '#FB7185' },
        description: 'Marvel licensed Spider-Man mask squishy with crisp web pattern and slow-rise foam!',
    },
    {
        id: 'ironman_helmet',
        name: 'Iron Man Arc Puff',
        brand: 'marvel',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'ironman',
        category: 'hero',
        scent: 'jeruk',
        rise: 'slow',
        riseSeconds: 3.8,
        rarity: 'premium',
        unlockLevel: 3,
        buyPrice: 34,
        sellPrice: 78,
        colors: { primary: '#DC2626', secondary: '#FBBF24', accent: '#38BDF8', cheek: '#F87171' },
        description: 'Marvel licensed chibi Iron Man helmet squishy with glowing arc-blue eyes!',
    },
    {
        id: 'pao_kucing_matcha',
        name: 'Matcha Neko Bun',
        brand: 'punimaru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'cat',
        category: 'animal',
        scent: 'matcha',
        rise: 'slow',
        riseSeconds: 3.8,
        rarity: 'lucu',
        unlockLevel: 3,
        buyPrice: 28,
        sellPrice: 64,
        colors: { primary: '#96DBA8', secondary: '#4EB572', accent: '#FFF9E8', cheek: '#F587A2' },
        description: 'Puni Maru licensed pastel matcha kitten bun with soothing green tea scent.',
    },
    {
        id: 'cupcake_cokelat',
        name: 'Velvet Choco Cupcake',
        brand: 'common',
        licenseType: 'common',
        size: 'medium',
        shape: 'cupcake',
        category: 'bakery',
        scent: 'cokelat',
        rise: 'medium',
        riseSeconds: 1.9,
        rarity: 'biasa',
        unlockLevel: 1,
        buyPrice: 18,
        sellPrice: 40,
        colors: { primary: '#945638', secondary: '#F2CA8F', accent: '#E83F65', cheek: '#F27E94' },
        description: 'Soft chocolate swirl cupcake topped with a glossy cherry.',
    },
    {
        id: 'blueberry_bun',
        name: 'Blueberry Milk Bun',
        brand: 'common',
        licenseType: 'common',
        size: 'mini',
        shape: 'bun',
        category: 'bakery',
        scent: 'blueberry',
        rise: 'slow',
        riseSeconds: 3.4,
        rarity: 'lucu',
        unlockLevel: 1,
        buyPrice: 16,
        sellPrice: 38,
        colors: { primary: '#93C5FD', secondary: '#3B82F6', accent: '#EFF6FF', cheek: '#F472B6' },
        description: 'Mini pastel blue bakery bun infused with sweet blueberry milk fragrance.',
    },
    {
        id: 'peach_mochi',
        name: 'Millennial White Peach',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'peach',
        category: 'fruit',
        scent: 'peach',
        rise: 'slow',
        riseSeconds: 4.2,
        rarity: 'premium',
        unlockLevel: 4,
        buyPrice: 38,
        sellPrice: 86,
        colors: { primary: '#FFB8A1', secondary: '#F56E69', accent: '#59C270', cheek: '#EB596A' },
        description: 'Signature iBloom Jumbo Peach! Ultra-plush licensed foam with white peach aroma.',
    },

    // --- LEVEL 2 (+6 = 14 Squishies) ---
    {
        id: 'cap_shield',
        name: 'Captain Shield Puff',
        brand: 'marvel',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'capshield',
        category: 'hero',
        scent: 'blueberry',
        rise: 'slow',
        riseSeconds: 4.1,
        rarity: 'premium',
        unlockLevel: 6,
        buyPrice: 44,
        sellPrice: 102,
        colors: { primary: '#DC2626', secondary: '#2563EB', accent: '#F8FAFC', cheek: '#60A5FA' },
        description: 'Marvel Jumbo Captain America round shield cushion with iconic star emblem!',
    },
    {
        id: 'cinnamoroll_bun',
        name: 'Cinnamon Sky Puppy',
        brand: 'sanrio',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'bunny',
        category: 'animal',
        scent: 'vanilla',
        rise: 'slow',
        riseSeconds: 3.9,
        rarity: 'premium',
        unlockLevel: 5,
        buyPrice: 36,
        sellPrice: 84,
        colors: { primary: '#FFFFFF', secondary: '#BAE6FD', accent: '#38BDF8', cheek: '#F472B6' },
        description: 'Sanrio licensed white & baby-blue floppy-ear puppy squishy with vanilla cream scent.',
    },
    {
        id: 'jeruk_mandarin',
        name: 'Sweet Tangerine Puff',
        brand: 'kiibru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'orange',
        category: 'fruit',
        scent: 'jeruk',
        rise: 'medium',
        riseSeconds: 2.0,
        rarity: 'lucu',
        unlockLevel: 5,
        buyPrice: 28,
        sellPrice: 64,
        colors: { primary: '#FF922B', secondary: '#E8590C', accent: '#51CF66', cheek: '#FF6B8B' },
        description: 'Kiibru licensed glossy tangerine squishy with refreshing citrus scent.',
    },
    {
        id: 'bebek_kuning',
        name: 'Lemon Duckling Charm',
        brand: 'common',
        licenseType: 'common',
        size: 'mini',
        shape: 'duck',
        category: 'animal',
        scent: 'lemon',
        rise: 'fast',
        riseSeconds: 1.0,
        rarity: 'biasa',
        unlockLevel: 2,
        buyPrice: 18,
        sellPrice: 42,
        colors: { primary: '#FFE047', secondary: '#FF8826', accent: '#FFF5B8', cheek: '#FF7A92' },
        description: 'Mini pastel yellow duckling charm that rebounds quickly.',
    },
    {
        id: 'kopi_kenangan',
        name: 'Caramel Frappe Cup',
        brand: 'chawa',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'kopocup',
        category: 'bakery',
        scent: 'kopi',
        rise: 'slow',
        riseSeconds: 3.6,
        rarity: 'lucu',
        unlockLevel: 6,
        buyPrice: 34,
        sellPrice: 78,
        colors: { primary: '#D9B38C', secondary: '#633B20', accent: '#FFF9F0', cheek: '#EB758E' },
        description: 'Chawa licensed iced cafe frappe cup with rich coffee aroma.',
    },
    {
        id: 'semangka_segar',
        name: 'Summer Melon Wedge',
        brand: 'kiibru',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'watermelon',
        category: 'fruit',
        scent: 'melon',
        rise: 'slow',
        riseSeconds: 3.5,
        rarity: 'lucu',
        unlockLevel: 7,
        buyPrice: 36,
        sellPrice: 82,
        colors: { primary: '#FF5E6C', secondary: '#43A85E', accent: '#2D2326', cheek: '#FF9BB0' },
        description: 'Kiibru Jumbo watermelon slice with crisp summer fruit fragrance.',
    },

    // --- LEVEL 3 (+6 = 20 Squishies) ---
    {
        id: 'hulk_smash',
        name: 'Hulk Gamma Puff',
        brand: 'marvel',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'hulk',
        category: 'hero',
        scent: 'apple',
        rise: 'ultra',
        riseSeconds: 5.2,
        rarity: 'premium',
        unlockLevel: 8,
        buyPrice: 52,
        sellPrice: 120,
        colors: { primary: '#4ADE80', secondary: '#1E293B', accent: '#7E22CE', cheek: '#22C55E' },
        description: 'Marvel Jumbo Hulk chibi squishy! Super dense foam built for full-palm smashing!',
    },
    {
        id: 'boba_brown_sugar',
        name: 'Pearl Milk Tea Cup',
        brand: 'chawa',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'boba',
        category: 'bakery',
        scent: 'karamel',
        rise: 'slow',
        riseSeconds: 3.7,
        rarity: 'lucu',
        unlockLevel: 7,
        buyPrice: 40,
        sellPrice: 92,
        colors: { primary: '#F5DEC2', secondary: '#7A431D', accent: '#3B2314', cheek: '#F07892' },
        description: 'Chawa licensed brown-sugar boba tea cup with cute straw top.',
    },
    {
        id: 'kucing_oren',
        name: 'Marmalade Tabby Cat',
        brand: 'punimaru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'orangecat',
        category: 'animal',
        scent: 'jeruk',
        rise: 'slow',
        riseSeconds: 3.9,
        rarity: 'lucu',
        unlockLevel: 7,
        buyPrice: 44,
        sellPrice: 100,
        colors: { primary: '#FFA94D', secondary: '#E8590C', accent: '#FFF4E6', cheek: '#FF6B8B' },
        description: 'Puni Maru licensed chubby marmalade kitten with super pinchable cheeks.',
    },
    {
        id: 'mini_berry_macaron',
        name: 'Mini Sky Macaron',
        brand: 'common',
        licenseType: 'common',
        size: 'mini',
        shape: 'macaron',
        category: 'bakery',
        scent: 'cotton_candy',
        rise: 'medium',
        riseSeconds: 2.1,
        rarity: 'biasa',
        unlockLevel: 3,
        buyPrice: 22,
        sellPrice: 50,
        colors: { primary: '#93C5FD', secondary: '#FFF8FA', accent: '#60A5FA', cheek: '#F472B6' },
        description: 'Mini pastel sky-blue macaron filled with vanilla buttercream.',
    },
    {
        id: 'beruang_madu',
        name: 'Marshmallow Teddy Bear',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'bear',
        category: 'animal',
        scent: 'vanilla',
        rise: 'slow',
        riseSeconds: 3.8,
        rarity: 'premium',
        unlockLevel: 8,
        buyPrice: 42,
        sellPrice: 96,
        colors: { primary: '#DB9B5E', secondary: '#FFF0D1', accent: '#A86432', cheek: '#F2798B' },
        description: 'iBloom licensed honey teddy bear with warm marshmallow vanilla fragrance.',
    },
    {
        id: 'bolu_melon',
        name: 'Pastel Layer Shortcake',
        brand: 'common',
        licenseType: 'common',
        size: 'medium',
        shape: 'cake',
        category: 'bakery',
        scent: 'melon',
        rise: 'medium',
        riseSeconds: 2.0,
        rarity: 'biasa',
        unlockLevel: 4,
        buyPrice: 28,
        sellPrice: 64,
        colors: { primary: '#A8E8A3', secondary: '#FFFDF5', accent: '#4BBF66', cheek: '#F2809C' },
        description: 'Soft layered cream shortcake slice with sweet honeydew aroma.',
    },

    // --- LEVEL 4 (+6 = 26 Squishies) ---
    {
        id: 'thor_mjolnir',
        name: 'Thor Mjolnir Hammer',
        brand: 'marvel',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'thor',
        category: 'hero',
        scent: 'cotton_candy',
        rise: 'slow',
        riseSeconds: 4.2,
        rarity: 'premium',
        unlockLevel: 10,
        buyPrice: 54,
        sellPrice: 124,
        colors: { primary: '#94A3B8', secondary: '#78350F', accent: '#38BDF8', cheek: '#60A5FA' },
        description: 'Marvel licensed plush Mjolnir hammer squishy with electric blue lightning trim!',
    },
    {
        id: 'roti_bakar_bandung',
        name: 'Brioche French Toast',
        brand: 'eric',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'toast',
        category: 'bakery',
        scent: 'cokelat',
        rise: 'slow',
        riseSeconds: 4.2,
        rarity: 'premium',
        unlockLevel: 9,
        buyPrice: 52,
        sellPrice: 120,
        colors: { primary: '#F5D6A8', secondary: '#A86834', accent: '#633418', cheek: '#F06E88' },
        description: 'Eric Jumbo thick-cut brioche toast topped with melted chocolate square.',
    },
    {
        id: 'es_krim_conello',
        name: 'Gelato Double Cone',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'icecream',
        category: 'bakery',
        scent: 'stroberi',
        rise: 'slow',
        riseSeconds: 3.8,
        rarity: 'premium',
        unlockLevel: 9,
        buyPrice: 46,
        sellPrice: 108,
        colors: { primary: '#FF9EBB', secondary: '#D99B5E', accent: '#93C5FD', cheek: '#E84878' },
        description: 'iBloom licensed strawberry & sky-blue vanilla double scoop gelato cone.',
    },
    {
        id: 'mini_banana_charm',
        name: 'Banana Cream Charm',
        brand: 'kiibru',
        licenseType: 'licensed',
        size: 'mini',
        shape: 'banana',
        category: 'fruit',
        scent: 'lemon',
        rise: 'slow',
        riseSeconds: 3.5,
        rarity: 'lucu',
        unlockLevel: 8,
        buyPrice: 34,
        sellPrice: 78,
        colors: { primary: '#FFE159', secondary: '#F2BE22', accent: '#FFFBE6', cheek: '#F2798F' },
        description: 'Kiibru Mini stretchy banana charm with creamy custard scent.',
    },
    {
        id: 'boba_taro',
        name: 'Velvet Taro Flan',
        brand: 'chawa',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'taropudding',
        category: 'bakery',
        scent: 'taro',
        rise: 'slow',
        riseSeconds: 4.2,
        rarity: 'premium',
        unlockLevel: 10,
        buyPrice: 50,
        sellPrice: 116,
        colors: { primary: '#C096F2', secondary: '#8E54D1', accent: '#FFF7FA', cheek: '#FF7EB0' },
        description: 'Chawa licensed pastel purple taro custard flan with whipped cream rosette.',
    },
    {
        id: 'paw_stroberi',
        name: 'Pink Jelly Cat Paw',
        brand: 'sanrio',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'paw',
        category: 'animal',
        scent: 'stroberi',
        rise: 'ultra',
        riseSeconds: 5.5,
        rarity: 'premium',
        unlockLevel: 10,
        buyPrice: 58,
        sellPrice: 136,
        colors: { primary: '#FFE3EC', secondary: '#F56998', accent: '#FFA8C5', cheek: '#E84878' },
        description: 'Sanrio licensed chubby kitty paw with glossy pink toe beans. Ultra Slow 5.5s!',
    },

    // --- LEVEL 5 (+6 = 32 Squishies) ---
    {
        id: 'black_panther',
        name: 'Black Panther Wakanda',
        brand: 'marvel',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'panther',
        category: 'hero',
        scent: 'taro',
        rise: 'ultra',
        riseSeconds: 5.5,
        rarity: 'premium',
        unlockLevel: 12,
        buyPrice: 68,
        sellPrice: 158,
        colors: { primary: '#1E293B', secondary: '#94A3B8', accent: '#A855F7', cheek: '#C084FC' },
        description: 'Marvel licensed sleek Black Panther mask squishy with purple kinetic glow!',
    },
    {
        id: 'capybara_santai',
        name: 'Yuzu Onsen Capybara',
        brand: 'punimaru',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'capybara',
        category: 'animal',
        scent: 'kopi',
        rise: 'ultra',
        riseSeconds: 5.6,
        rarity: 'premium',
        unlockLevel: 11,
        buyPrice: 70,
        sellPrice: 164,
        colors: { primary: '#A87048', secondary: '#7D4E2D', accent: '#FF922B', cheek: '#F2798F' },
        description: 'Puni Maru Jumbo Onsen Capybara balancing a tiny yuzu orange on its head!',
    },
    {
        id: 'croissant_butter',
        name: 'Parisian Butter Croissant',
        brand: 'eric',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'croissant',
        category: 'bakery',
        scent: 'vanilla',
        rise: 'slow',
        riseSeconds: 4.3,
        rarity: 'premium',
        unlockLevel: 11,
        buyPrice: 64,
        sellPrice: 148,
        colors: { primary: '#E89F48', secondary: '#F7C97E', accent: '#C27424', cheek: '#F0718A' },
        description: 'Eric Jumbo golden flaky French croissant. Amazing to stretch & roll!',
    },
    {
        id: 'stroberi_jumbo',
        name: 'Luxury Giant Strawberry',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'strawberry',
        category: 'fruit',
        scent: 'stroberi',
        rise: 'ultra',
        riseSeconds: 5.4,
        rarity: 'premium',
        unlockLevel: 13,
        buyPrice: 68,
        sellPrice: 158,
        colors: { primary: '#F2496B', secondary: '#4AB563', accent: '#FFE680', cheek: '#FF9EB5' },
        description: 'iBloom Jumbo Strawberry! Iconic collector fruit squishy with 5.4s slow rise.',
    },
    {
        id: 'waffle_madu',
        name: 'Belgian Maple Waffle',
        brand: 'chawa',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'waffle',
        category: 'bakery',
        scent: 'karamel',
        rise: 'slow',
        riseSeconds: 3.8,
        rarity: 'lucu',
        unlockLevel: 12,
        buyPrice: 52,
        sellPrice: 120,
        colors: { primary: '#E5A249', secondary: '#B86E22', accent: '#FFF099', cheek: '#EB6580' },
        description: 'Chawa licensed Belgian waffle square topped with melting honey butter.',
    },
    {
        id: 'sapphire_roll_cake',
        name: 'Sapphire Cream Roll',
        brand: 'common',
        licenseType: 'common',
        size: 'medium',
        shape: 'dadargulung',
        category: 'bakery',
        scent: 'blueberry',
        rise: 'slow',
        riseSeconds: 3.7,
        rarity: 'lucu',
        unlockLevel: 5,
        buyPrice: 44,
        sellPrice: 102,
        colors: { primary: '#60A5FA', secondary: '#2563EB', accent: '#FFFDF9', cheek: '#F472B6' },
        description: 'Pastel blue Swiss roll cake filled with snowy vanilla cream swirl.',
    },

    // --- LEVEL 6 (+6 = 38 Squishies) ---
    {
        id: 'axolotl_pink',
        name: 'Sakura Pink Axolotl',
        brand: 'sanrio',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'axolotl',
        category: 'animal',
        scent: 'bubblegum',
        rise: 'ultra',
        riseSeconds: 5.5,
        rarity: 'premium',
        unlockLevel: 15,
        buyPrice: 74,
        sellPrice: 172,
        colors: { primary: '#FFB8D5', secondary: '#F25C98', accent: '#FFE6F0', cheek: '#E63976' },
        description: 'Sanrio licensed pastel sakura axolotl with sweet bubblegum scent.',
    },
    {
        id: 'paus_biru',
        name: 'Sapphire Baby Whale',
        brand: 'punimaru',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'whale',
        category: 'animal',
        scent: 'cotton_candy',
        rise: 'ultra',
        riseSeconds: 5.3,
        rarity: 'premium',
        unlockLevel: 14,
        buyPrice: 76,
        sellPrice: 176,
        colors: { primary: '#60A5FA', secondary: '#FFFDF9', accent: '#2563EB', cheek: '#FF82A6' },
        description: 'Puni Maru Jumbo Ocean Whale! Signature blue boutique mascot.',
    },
    {
        id: 'nanas_madu',
        name: 'Aloha Golden Pineapple',
        brand: 'kiibru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'pineapple',
        category: 'fruit',
        scent: 'mangga',
        rise: 'slow',
        riseSeconds: 4.1,
        rarity: 'lucu',
        unlockLevel: 12,
        buyPrice: 60,
        sellPrice: 138,
        colors: { primary: '#FFD43B', secondary: '#F08C00', accent: '#40C057', cheek: '#F06585' },
        description: 'Kiibru licensed diamond-textured golden pineapple squishy.',
    },
    {
        id: 'mangga_harum',
        name: 'Alphonso Sunset Mango',
        brand: 'kiibru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'mango',
        category: 'fruit',
        scent: 'mangga',
        rise: 'slow',
        riseSeconds: 4.0,
        rarity: 'lucu',
        unlockLevel: 13,
        buyPrice: 56,
        sellPrice: 130,
        colors: { primary: '#FFB838', secondary: '#F26430', accent: '#5EC269', cheek: '#EB5270' },
        description: 'Kiibru smooth gradient mango squishy with lush mango sorbet aroma.',
    },
    {
        id: 'kelinci_mochi',
        name: 'Snowy Mochi Bunny',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'mini',
        shape: 'bunny',
        category: 'animal',
        scent: 'stroberi',
        rise: 'ultra',
        riseSeconds: 5.2,
        rarity: 'premium',
        unlockLevel: 15,
        buyPrice: 58,
        sellPrice: 136,
        colors: { primary: '#FFF5F8', secondary: '#FFA8C5', accent: '#FF75A0', cheek: '#F25C8A' },
        description: 'iBloom Mini Mochi Bunny! Pocket-sized licensed bunny with ultra-slow foam.',
    },
    {
        id: 'alpukat_mentega',
        name: 'California Avocado Half',
        brand: 'kiibru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'avocado',
        category: 'fruit',
        scent: 'matcha',
        rise: 'ultra',
        riseSeconds: 5.3,
        rarity: 'premium',
        unlockLevel: 14,
        buyPrice: 66,
        sellPrice: 152,
        colors: { primary: '#B8E878', secondary: '#3B7A40', accent: '#8C5230', cheek: '#F27E98' },
        description: 'Kiibru licensed creamy avocado half with a cute plump pit belly.',
    },

    // --- LEVEL 7 (+6 = 44 Squishies) ---
    {
        id: 'infinity_gauntlet',
        name: 'Avengers Infinity Glove',
        brand: 'marvel',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'gauntlet',
        category: 'hero',
        scent: 'lavender',
        rise: 'ultra',
        riseSeconds: 6.4,
        rarity: 'langka',
        unlockLevel: 18,
        buyPrice: 96,
        sellPrice: 228,
        colors: { primary: '#F59E0B', secondary: '#B45309', accent: '#38BDF8', cheek: '#FDE047' },
        description: 'Marvel Jumbo Golden Infinity Gauntlet studded with 6 colorful Infinity Stones!',
    },
    {
        id: 'gurita_balik',
        name: 'Bubblegum Jelly Octopus',
        brand: 'punimaru',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'octopus',
        category: 'animal',
        scent: 'bubblegum',
        rise: 'ultra',
        riseSeconds: 5.6,
        rarity: 'premium',
        unlockLevel: 16,
        buyPrice: 80,
        sellPrice: 186,
        colors: { primary: '#FF85B3', secondary: '#F04E8C', accent: '#FFD6E7', cheek: '#D6296A' },
        description: 'Puni Maru licensed pastel octopus with 5 squishy tentacle pods.',
    },
    {
        id: 'dinosaurus_hijau',
        name: 'Pastel Rex Dino',
        brand: 'chawa',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'dino',
        category: 'animal',
        scent: 'apple',
        rise: 'ultra',
        riseSeconds: 5.8,
        rarity: 'premium',
        unlockLevel: 16,
        buyPrice: 86,
        sellPrice: 202,
        colors: { primary: '#8CE99A', secondary: '#37B24D', accent: '#FFF3BF', cheek: '#FF6B8B' },
        description: 'Chawa Jumbo Pastel Dino! Dense memory foam with crisp green apple scent.',
    },
    {
        id: 'jamur_fantasi',
        name: 'Wonderland Toadstool',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'mushroom',
        category: 'fantasy',
        scent: 'stroberi',
        rise: 'ultra',
        riseSeconds: 5.7,
        rarity: 'premium',
        unlockLevel: 17,
        buyPrice: 78,
        sellPrice: 182,
        colors: { primary: '#FF5C77', secondary: '#FFF8EB', accent: '#FFFFFF', cheek: '#FF758F' },
        description: 'iBloom licensed fairytale mushroom with bouncy red polka-dot cap.',
    },
    {
        id: 'awan_cotton',
        name: 'Dreamy Sky Cloud',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'cloud',
        category: 'fantasy',
        scent: 'cotton_candy',
        rise: 'ultra',
        riseSeconds: 5.9,
        rarity: 'premium',
        unlockLevel: 17,
        buyPrice: 84,
        sellPrice: 196,
        colors: { primary: '#93C5FD', secondary: '#C4B5FD', accent: '#FEF08A', cheek: '#F472B6' },
        description: 'iBloom Jumbo Sky Cloud! Extra pillowy cotton candy memory foam.',
    },
    {
        id: 'hamster_keju',
        name: 'Cream Puff Hamster',
        brand: 'sanrio',
        licenseType: 'licensed',
        size: 'mini',
        shape: 'hamster',
        category: 'animal',
        scent: 'vanilla',
        rise: 'ultra',
        riseSeconds: 5.6,
        rarity: 'premium',
        unlockLevel: 15,
        buyPrice: 72,
        sellPrice: 168,
        colors: { primary: '#F5B971', secondary: '#FFF7EB', accent: '#E08E45', cheek: '#FF7896' },
        description: 'Sanrio Mini Hamster with giant pinchable cheeks and vanilla cream scent.',
    },

    // --- LEVEL 8 (+6 = 50 Ultimate Luxury Grails!) ---
    {
        id: 'pudding_matcha',
        name: 'Kyoto Matcha Custard',
        brand: 'chawa',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'pudding',
        category: 'bakery',
        scent: 'matcha',
        rise: 'ultra',
        riseSeconds: 6.0,
        rarity: 'langka',
        unlockLevel: 18,
        buyPrice: 92,
        sellPrice: 218,
        colors: { primary: '#88D692', secondary: '#6E4228', accent: '#FFF7E3', cheek: '#F07D97' },
        description: 'Chawa Jumbo Kyoto Matcha Pudding! Collector-grade slow-rising foam.',
    },
    {
        id: 'panda_bambu',
        name: 'Velvet Bamboo Panda',
        brand: 'punimaru',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'panda',
        category: 'animal',
        scent: 'vanilla',
        rise: 'ultra',
        riseSeconds: 6.1,
        rarity: 'langka',
        unlockLevel: 18,
        buyPrice: 98,
        sellPrice: 232,
        colors: { primary: '#FFFDF9', secondary: '#2E2B33', accent: '#7ED992', cheek: '#FF82A0' },
        description: 'Puni Maru Jumbo Panda! Ultra-dense plush memory foam.',
    },
    {
        id: 'makaron_lavender',
        name: 'Royal Parisian Macaron',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'macaron',
        category: 'bakery',
        scent: 'lavender',
        rise: 'ultra',
        riseSeconds: 6.3,
        rarity: 'langka',
        unlockLevel: 19,
        buyPrice: 105,
        sellPrice: 250,
        colors: { primary: '#C4A8FF', secondary: '#FFF2F9', accent: '#F5C242', cheek: '#F07EB4' },
        description: 'iBloom Royal Macaron with golden pearls & relaxing French lavender scent.',
    },
    {
        id: 'bintang_galaksi',
        name: 'Celestial Galaxy Star',
        brand: 'sanrio',
        licenseType: 'licensed',
        size: 'medium',
        shape: 'star',
        category: 'fantasy',
        scent: 'blueberry',
        rise: 'ultra',
        riseSeconds: 6.5,
        rarity: 'langka',
        unlockLevel: 19,
        buyPrice: 115,
        sellPrice: 275,
        colors: { primary: '#60A5FA', secondary: '#C084FC', accent: '#FFE678', cheek: '#F472B6' },
        description: 'Sanrio Rare Celestial Star! Sapphire-violet galaxy gradient with 6.5s slow rise.',
    },
    {
        id: 'unicorn_donat',
        name: 'Crystal Unicorn Ring',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'unicorn',
        category: 'fantasy',
        scent: 'cotton_candy',
        rise: 'ultra',
        riseSeconds: 6.8,
        rarity: 'langka',
        unlockLevel: 20,
        buyPrice: 132,
        sellPrice: 320,
        colors: { primary: '#BAE6FD', secondary: '#FBCFE8', accent: '#F5C038', cheek: '#EB5B8F' },
        description: 'iBloom Jumbo Unicorn Ring! Golden horn luxury grail with 6.8s rise.',
    },
    {
        id: 'mahkota_sultan',
        name: 'Sapphire Royal Crown',
        brand: 'ibloom',
        licenseType: 'licensed',
        size: 'jumbo',
        shape: 'crownpillow',
        category: 'fantasy',
        scent: 'lavender',
        rise: 'ultra',
        riseSeconds: 7.2,
        rarity: 'langka',
        unlockLevel: 20,
        buyPrice: 155,
        sellPrice: 380,
        colors: { primary: '#FFD447', secondary: '#E89B1E', accent: '#2563EB', cheek: '#F05687' },
        description: 'iBloom Ultimate Sapphire Crown! Level 20 jewel cushion with 7.2s Ultra Slow Rise.',
    },
];

export function getSquishyById(id) {
    return SQUISHY_CATALOG.find((item) => item.id === id) || SQUISHY_CATALOG[0];
}

export const SHOP_LEVELS = [
    {
        level: 1,
        name: 'Blue Pop-Up Booth',
        shortType: 'Pop-Up Booth',
        subtitle: 'Royal blue canopy & pastel display table (6 slots)',
        slots: 6,
        maxCustomers: 2,
        priceBonus: 0,
        cost: 0,
    },
    {
        level: 2,
        name: 'Sky Blue Kiosk',
        shortType: 'Sky Kiosk',
        subtitle: 'Cozy blue wooden kiosk with fairy lights & 10 slots (+10% price)',
        slots: 10,
        maxCustomers: 2,
        priceBonus: 0.1,
        cost: 160,
    },
    {
        level: 3,
        name: 'Azure Squishy Boutique',
        shortType: 'Azure Boutique',
        subtitle: 'Air-conditioned pastel blue boutique with 14 slots (+20% price)',
        slots: 14,
        maxCustomers: 3,
        priceBonus: 0.2,
        cost: 450,
    },
    {
        level: 4,
        name: 'Sapphire Flagship Store',
        shortType: 'Flagship Store',
        subtitle: 'Luxury sapphire gallery, spotlights & 18 slots (+35% price)',
        slots: 18,
        maxCustomers: 3,
        priceBonus: 0.35,
        cost: 1050,
    },
];

export const GLASS_CASE_LEVELS = [
    {
        level: 0,
        name: 'Locked',
        slots: 0,
        priceBonus: 0,
        vipChanceBonus: 0,
        cost: 0,
    },
    {
        level: 1,
        name: 'Crystal Glass Showcase',
        subtitle: '6 dust-free glass slots (+35% sell price & attracts VIPs)',
        slots: 6,
        priceBonus: 0.35,
        vipChanceBonus: 0.18,
        cost: 0,
    },
    {
        level: 2,
        name: 'Sapphire LED Showcase',
        subtitle: '10 illuminated LED glass slots (+50% sell price & frequent VIPs)',
        slots: 10,
        priceBonus: 0.5,
        vipChanceBonus: 0.28,
        cost: 280,
    },
    {
        level: 3,
        name: 'Royal Diamond Showcase',
        subtitle: '14 luxury velvet glass slots (+75% sell price & top VIP rush)',
        slots: 14,
        priceBonus: 0.75,
        vipChanceBonus: 0.4,
        cost: 650,
    },
];

export const AUTO_CASHIER_LEVELS = [
    {
        level: 0,
        name: 'Manual Only',
        intervalSec: 0,
        tipBonus: 0,
        cost: 0,
    },
    {
        level: 1,
        name: 'Cashier Assistant',
        subtitle: 'Auto-serves matching items every 7s (+earns full Level XP!)',
        intervalSec: 7.0,
        tipBonus: 0.05,
        cost: 300,
    },
    {
        level: 2,
        name: 'Smart POS Pro',
        subtitle: 'Ultra-fast auto-serve every 3.6s + 15% bonus tip',
        intervalSec: 3.6,
        tipBonus: 0.15,
        cost: 780,
    },
    {
        level: 3,
        name: 'AI Master Cashier',
        subtitle: 'Lightning auto-serve every 2.2s + 25% bonus tip',
        intervalSec: 2.2,
        tipBonus: 0.25,
        cost: 1450,
    },
];

export const AMBIENCE_LEVELS = [
    { level: 0, name: 'Basic', patienceBonus: 0, spawnSpeedup: 0, cost: 0 },
    { level: 1, name: 'Blue Neon Sign & AC', subtitle: 'Buyers wait +25% longer & arrive more often', patienceBonus: 0.25, spawnSpeedup: 0.2, cost: 140 },
    { level: 2, name: 'Scent Diffuser & Music', subtitle: 'Buyer patience +55% & faster star rating growth', patienceBonus: 0.55, spawnSpeedup: 0.35, cost: 420 },
    { level: 3, name: 'Sapphire Lounge & Mist', subtitle: 'Buyer patience +85% & +50% faster buyer flow', patienceBonus: 0.85, spawnSpeedup: 0.5, cost: 860 },
];

export const VIP_LOUNGE_LEVELS = [
    { level: 0, name: 'Standard Counter', vipChanceBonus: 0, vipPriceBonus: 0, cost: 0 },
    { level: 1, name: 'VIP Ribbon Counter', subtitle: '+12% VIP buyer chance & VIPs pay +20% more', vipChanceBonus: 0.12, vipPriceBonus: 0.2, cost: 190 },
    { level: 2, name: 'Blue Velvet VIP Lounge', subtitle: '+22% VIP buyer chance & VIPs pay +40% more', vipChanceBonus: 0.22, vipPriceBonus: 0.4, cost: 460 },
    { level: 3, name: 'Diamond Celebrity Suite', subtitle: '+35% VIP buyer chance & VIPs pay +65% more', vipChanceBonus: 0.35, vipPriceBonus: 0.65, cost: 920 },
];

export const SQUISH_BENCH_LEVELS = [
    { level: 0, name: 'Starter Tray', squishTipBonus: 0, squishXpBonus: 0, cost: 0 },
    { level: 1, name: 'Crystal Squish Mat', subtitle: 'Squish Test ASMR tips boosted +12%', squishTipBonus: 0.12, squishXpBonus: 0, cost: 150 },
    { level: 2, name: 'Studio Condenser Mic', subtitle: 'Squish Test ASMR tips +25% & +4 XP per test sale', squishTipBonus: 0.25, squishXpBonus: 4, cost: 390 },
    { level: 3, name: 'Viral ASMR Studio Booth', subtitle: 'Squish Test ASMR tips +42% & +8 XP per test sale', squishTipBonus: 0.42, squishXpBonus: 8, cost: 840 },
];

export const SUPPLIER_VIP_LEVELS = [
    { level: 0, name: 'Regular Buyer', discount: 0, cost: 0 },
    { level: 1, name: 'Bronze Reseller Card', subtitle: 'Permanent 10% OFF all Catalog squishies', discount: 0.1, cost: 220 },
    { level: 2, name: 'Silver Wholesaler Pass', subtitle: 'Permanent 18% OFF all Catalog squishies', discount: 0.18, cost: 520 },
    { level: 3, name: 'Gold Factory Direct', subtitle: 'Permanent 25% OFF all Catalog squishies', discount: 0.25, cost: 980 },
];

export const SCENT_BAR_LEVELS = [
    { level: 0, name: 'Simple Bag', saleBonus: 0, xpBonus: 0, cost: 0 },
    { level: 1, name: 'Pastel Ribbon Bar', subtitle: '+8% sell price & +3 Bonus XP on every sale', saleBonus: 0.08, xpBonus: 3, cost: 170 },
    { level: 2, name: 'Vanilla Scent Mist', subtitle: '+16% sell price & +6 Bonus XP on every sale', saleBonus: 0.16, xpBonus: 6, cost: 430 },
    { level: 3, name: 'Luxury Gift Box Bar', subtitle: '+28% sell price & +10 Bonus XP on every sale', saleBonus: 0.28, xpBonus: 10, cost: 880 },
];

// EXACT 20 BUYER NAMES REQUESTED — NO "Kak/Mbak/Bang/Ci/Ko" PREFIXES!
const CUSTOMER_PROFILES = [
    { name: 'Aura', hair: '#2B1E28', shirt: '#3B82F6', skin: '#FAD3B8', style: 'long' },
    { name: 'Ansa', hair: '#3B2838', shirt: '#60A5FA', skin: '#FFE0C9', style: 'bob' },
    { name: 'Mira', hair: '#543025', shirt: '#EC4899', skin: '#FADAC3', style: 'pigtails' },
    { name: 'Erika', hair: '#45283C', shirt: '#8B5CF6', skin: '#FFE2D1', style: 'bun', isVip: true },
    { name: 'Yuen', hair: '#1F2430', shirt: '#38BDF8', skin: '#FFF0E5', style: 'bob' },
    { name: 'Adit', hair: '#211F29', shirt: '#2563EB', skin: '#EDBC98', style: 'short' },
    { name: 'Bayu', hair: '#1F1D24', shirt: '#0EA5E9', skin: '#E3AD86', style: 'cap' },
    { name: 'Fadhil', hair: '#1E293B', shirt: '#1D4ED8', skin: '#F2C6A2', style: 'short', isVip: true },
    { name: 'Gabriel', hair: '#3D2B20', shirt: '#4F46E5', skin: '#FAD1B4', style: 'curly' },
    { name: 'Afgan', hair: '#27272A', shirt: '#0284C7', skin: '#EBC09C', style: 'short' },
    { name: 'Aluna', hair: '#5A2D4A', shirt: '#F472B6', skin: '#FFE2CE', style: 'long', isVip: true },
    { name: 'Angle', hair: '#6D4C3D', shirt: '#6366F1', skin: '#FFE4D1', style: 'bun' },
    { name: 'Tya', hair: '#33201E', shirt: '#FB7185', skin: '#F6CCA8', style: 'bob' },
    { name: 'Keisya', hair: '#4A2C2A', shirt: '#2DD4BF', skin: '#FAD4BA', style: 'long' },
    { name: 'Dian', hair: '#2E1F27', shirt: '#818CF8', skin: '#F5C7A5', style: 'bob' },
    { name: 'Dafina', hair: '#5C374C', shirt: '#A855F7', skin: '#FFE0CC', style: 'pigtails' },
    { name: 'Suci', hair: '#2B2129', shirt: '#38BDF8', skin: '#FAD8C0', style: 'bun' },
    { name: 'Onel', hair: '#26232E', shirt: '#0369A1', skin: '#E9B48F', style: 'curly' },
    { name: 'Jira', hair: '#4E2A3E', shirt: '#F43F5E', skin: '#FFE2CE', style: 'long' },
    { name: 'Aay', hair: '#27232F', shirt: '#0EA5E9', skin: '#FAD6BA', style: 'short' },
];

const CATEGORY_NAMES_ID = {
    hero: 'Avengers / Superhero',
    bakery: 'bakery',
    animal: 'animal',
    fruit: 'fruit',
    fantasy: 'fantasy',
};

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Clean, classy, natural Indonesian buyer requests (matching exact voice note style: "Kak, mau Puni Maru Donut-nya satu ya.")
const REQUEST_TEMPLATES = [
    {
        type: 'specific_item',
        build: (target) => {
            const brandLabel = BRANDS[target.brand].label;
            const prefix = target.licenseType === 'licensed' ? `${brandLabel} ` : '';
            const lines = [
                `Mau ${prefix}${target.name}-nya satu ya.`,
                `Beli ${prefix}${target.name} satu ya.`,
                `Ambil ${prefix}${target.name}-nya satu dong.`,
                `Pesan ${prefix}${target.name} satu ya.`,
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
        type: 'brand_request',
        build: (target) => {
            const brandLabel = BRANDS[target.brand].label;
            const lines = [
                `Mau squishy ${brandLabel}-nya satu ya.`,
                `Beli yang merk ${brandLabel} satu ya.`,
                `Ambil koleksi ${brandLabel}-nya satu dong.`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { brand: target.brand },
                chips: [
                    { kind: 'licensed', value: target.brand, label: brandLabel },
                ],
            };
        },
    },
    {
        type: 'hero_request',
        build: (target) => {
            const lines = [
                `Mau squishy ${target.name}-nya satu ya.`,
                `Beli Avengers ${target.name} satu dong.`,
                `Mau squishy Marvel Superhero-nya satu ya.`,
            ];
            const isSpecific = Math.random() < 0.68;
            return isSpecific
                ? {
                    text: lines[Math.floor(Math.random() * 2)],
                    criteria: { itemId: target.id },
                    chips: [{ kind: 'item', value: target.id, label: target.name }],
                }
                : {
                    text: lines[2],
                    criteria: { category: 'hero' },
                    chips: [{ kind: 'licensed', value: 'marvel', label: 'Marvel Hero' }],
                };
        },
    },
    {
        type: 'size_and_slow',
        build: (target) => {
            const sz = SIZES[target.size].label;
            const isSlow = RISE_TIERS[target.rise].isSlowRising;
            const lines = isSlow
                ? [
                    `Mau squishy ${sz} yang slow rising satu ya.`,
                    `Ambil yang size ${sz} slow rising satu dong.`,
                ]
                : [
                    `Mau squishy yang size ${sz} satu ya.`,
                    `Beli yang ukuran ${sz}-nya satu ya.`,
                ];
            return {
                text: pickRandom(lines),
                criteria: isSlow ? { size: target.size, slowRising: true } : { size: target.size },
                chips: isSlow
                    ? [
                        { kind: 'size', value: target.size, label: sz },
                        { kind: 'slow', value: true, label: 'Slow Rising' },
                    ]
                    : [{ kind: 'size', value: target.size, label: sz }],
            };
        },
    },
    {
        type: 'scent_and_slow',
        build: (target) => {
            const wangi = SCENTS[target.scent].label;
            const lines = [
                `Mau yang wangi ${wangi} slow rising satu ya.`,
                `Beli yang aroma ${wangi} dan slow rising satu ya.`,
                `Ambil yang wangi ${wangi} slow rising satu dong.`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { scent: target.scent, slowRising: true },
                chips: [
                    { kind: 'scent', value: target.scent, label: wangi },
                    { kind: 'slow', value: true, label: 'Slow Rising' },
                ],
            };
        },
    },
    {
        type: 'scent_only',
        build: (target) => {
            const wangi = SCENTS[target.scent].label;
            const lines = [
                `Mau yang wangi ${wangi}-nya satu ya.`,
                `Ambil squishy aroma ${wangi} satu ya.`,
                `Beli yang wangi ${wangi} satu dong.`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { scent: target.scent },
                chips: [
                    { kind: 'scent', value: target.scent, label: wangi },
                ],
            };
        },
    },
    {
        type: 'ultra_slow',
        build: (target) => {
            const wangi = SCENTS[target.scent].label;
            const lines = [
                `Mau yang Ultra Slow Rising wangi ${wangi} satu ya.`,
                `Ambil koleksi Ultra Slow Rising aroma ${wangi} satu dong.`,
            ];
            return {
                text: pickRandom(lines),
                criteria: { ultraSlow: true, scent: target.scent },
                chips: [
                    { kind: 'ultra', value: true, label: 'Ultra Slow' },
                    { kind: 'scent', value: target.scent, label: wangi },
                ],
            };
        },
    },
];

let customerSeq = 1;
const recentTypes = [];
const recentNames = [];

export function generateCustomer({ playerLevel = 1, glassLevel = 0, ambienceLevel = 0, vipLoungeLevel = 0, stockedIds = [], dailyEventId = 'sunny_boutique' }) {
    const unlockedItems = SQUISHY_CATALOG.filter((item) => item.unlockLevel <= playerLevel);
    const eventSpec = getDailyEventById(dailyEventId);
    const vipChance = 0.08
        + (GLASS_CASE_LEVELS[glassLevel]?.vipChanceBonus || 0)
        + (VIP_LOUNGE_LEVELS[vipLoungeLevel]?.vipChanceBonus || 0)
        + (eventSpec.vipChanceExtra || 0);
    const wantVip = Math.random() < vipChance && (playerLevel >= 2 || glassLevel >= 1 || vipLoungeLevel >= 1);

    const availableProfiles = CUSTOMER_PROFILES.filter((p) => !recentNames.includes(p.name));
    const poolProfiles = availableProfiles.length > 0 ? availableProfiles : CUSTOMER_PROFILES;
    const vipPool = poolProfiles.filter((p) => p.isVip);
    const profile = wantVip && vipPool.length > 0 ? pickRandom(vipPool) : pickRandom(poolProfiles);
    const isVip = Boolean(wantVip && profile.isVip);

    recentNames.push(profile.name);
    if (recentNames.length > 5) recentNames.shift();

    let targetPool = unlockedItems;
    if (stockedIds.length > 0 && Math.random() < 0.72) {
        const stockedCatalog = stockedIds.map((id) => getSquishyById(id));
        if (isVip) {
            const premiumStocked = stockedCatalog.filter((s) => s.rise === 'ultra' || s.licenseType === 'licensed');
            targetPool = premiumStocked.length > 0 ? premiumStocked : stockedCatalog;
        } else if (dailyEventId === 'marvel_day') {
            const heroStocked = stockedCatalog.filter((s) => s.category === 'hero');
            targetPool = heroStocked.length > 0 && Math.random() < 0.65 ? heroStocked : stockedCatalog;
        } else {
            targetPool = stockedCatalog;
        }
    } else if (isVip) {
        const highTier = unlockedItems.filter((s) => s.rise === 'ultra' || s.licenseType === 'licensed');
        if (highTier.length > 0) targetPool = highTier;
    } else if (dailyEventId === 'marvel_day') {
        const heroUnlocked = unlockedItems.filter((s) => s.category === 'hero');
        if (heroUnlocked.length > 0 && Math.random() < 0.6) targetPool = heroUnlocked;
    }

    const target = pickRandom(targetPool) || unlockedItems[0];

    let candidates = ['specific_item', 'scent_only', 'size_and_slow'];
    if (target.category === 'hero') candidates.push('hero_request', 'hero_request');
    if (target.licenseType === 'licensed') candidates.push('brand_request', 'specific_item');
    if (RISE_TIERS[target.rise].isSlowRising) candidates.push('scent_and_slow');
    if (target.rise === 'ultra') candidates.push('ultra_slow');
    if (dailyEventId === 'rainy_asmr' && RISE_TIERS[target.rise].isSlowRising) {
        candidates.push('scent_and_slow', 'ultra_slow');
    }

    const freshCandidates = candidates.filter((t) => !recentTypes.includes(t));
    const chosenType = pickRandom(freshCandidates.length > 0 ? freshCandidates : candidates);

    recentTypes.push(chosenType);
    if (recentTypes.length > 3) recentTypes.shift();

    const template = REQUEST_TEMPLATES.find((t) => t.type === chosenType) || REQUEST_TEMPLATES[0];
    const req = template.build(target, profile);

    const basePatience = isVip ? 60 : 50;
    const patienceMultiplier = 1 + (AMBIENCE_LEVELS[ambienceLevel]?.patienceBonus || 0) + (eventSpec.patienceExtra || 0);
    const maxPatience = Math.round(basePatience * patienceMultiplier);

    return {
        uid: `cust_${Date.now()}_${customerSeq++}`,
        name: profile.name,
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
            reasons.push('Exact item match!');
        } else {
            reasons.push('Different item requested');
        }
    }
    if (c.brand) {
        checks++;
        if (squishy.brand === c.brand) {
            passed++;
            reasons.push(`${BRANDS[c.brand].label} brand match!`);
        } else {
            reasons.push(`Buyer wanted ${BRANDS[c.brand].label}`);
        }
    }
    if (c.licenseType) {
        checks++;
        if (squishy.licenseType === c.licenseType) {
            passed++;
            reasons.push('License type matches!');
        } else {
            reasons.push('Different license tier');
        }
    }
    if (c.size) {
        checks++;
        if (squishy.size === c.size) {
            passed++;
            reasons.push(`${SIZES[c.size].label} size match!`);
        } else {
            reasons.push(`This is ${SIZES[squishy.size].label}, not ${SIZES[c.size].label}`);
        }
    }
    if (c.scent) {
        checks++;
        if (squishy.scent === c.scent) {
            passed++;
            reasons.push(`${SCENTS[c.scent].label} scent match!`);
        } else {
            reasons.push(`Scent is ${SCENTS[squishy.scent].label}, not ${SCENTS[c.scent].label}`);
        }
    }
    if (c.category) {
        checks++;
        if (squishy.category === c.category) {
            passed++;
            reasons.push(`${CATEGORY_NAMES_ID[c.category]} match!`);
        } else {
            reasons.push('Different category');
        }
    }
    if (c.slowRising) {
        checks++;
        if (riseMeta.isSlowRising) {
            passed++;
            reasons.push('Soft & Slow Rising!');
        } else {
            reasons.push('Too fast-rising');
        }
    }
    if (c.ultraSlow) {
        checks++;
        if (squishy.rise === 'ultra') {
            passed++;
            reasons.push('Ultra Slow Rising!');
        } else if (riseMeta.isSlowRising) {
            passed += 0.5;
            reasons.push('Slow rising, not Ultra');
        } else {
            reasons.push('Not Ultra Slow Rising');
        }
    }

    const ratio = checks > 0 ? passed / checks : 1;
    if (ratio >= 0.99) {
        return { grade: 'perfect', label: 'Perfect Match!', multiplier: 1.0, tipRatio: customer.isVip ? 0.35 : 0.2, reasons };
    }
    if (ratio >= 0.5) {
        return { grade: 'partial', label: 'Close Match', multiplier: 0.8, tipRatio: 0, reasons };
    }
    return { grade: 'mismatch', label: 'Wrong Item', multiplier: 0, tipRatio: 0, reasons };
}

// ==================== DAILY SHOP EVENTS & ATMOSPHERE VARIATIONS ====================
export const DAILY_EVENTS = [
    {
        id: 'sunny_boutique',
        name: 'Sunny Morning',
        atmosphereLabel: 'Bright Sky & Sunbeams',
        shortBadge: 'Sunny Sky',
        badgeBg: '#DBEAFE',
        badgeText: '#1D4ED8',
        bonusSummary: '+15% Glass Showcase sell price all day!',
        heroPriceBonus: 0,
        glassBonusExtra: 0.15,
        licensedPriceBonus: 0,
        vipChanceExtra: 0,
        patienceExtra: 0,
        squishTipExtra: 0,
        supplierDiscount: 0,
        spawnSpeedMult: 1,
        xpBonusPerSale: 0,
    },
    {
        id: 'marvel_day',
        name: 'Marvel Fan Fest',
        atmosphereLabel: 'Hero Bunting & Star Banner',
        shortBadge: 'Marvel Fest +25%',
        badgeBg: '#FEE2E2',
        badgeText: '#B91C1C',
        bonusSummary: 'Marvel Hero squishies sell for +25% Coins & fans visit more often!',
        heroPriceBonus: 0.25,
        glassBonusExtra: 0,
        licensedPriceBonus: 0,
        vipChanceExtra: 0.08,
        patienceExtra: 0,
        squishTipExtra: 0,
        supplierDiscount: 0,
        spawnSpeedMult: 0.95,
        xpBonusPerSale: 2,
    },
    {
        id: 'rainy_asmr',
        name: 'Cozy Rainy ASMR',
        atmosphereLabel: 'Gentle Drizzle & Cool Window',
        shortBadge: 'Rainy ASMR',
        badgeBg: '#E0F2FE',
        badgeText: '#0369A1',
        bonusSummary: '+25% buyer patience & +15% extra Squish Test ASMR tip!',
        heroPriceBonus: 0,
        glassBonusExtra: 0,
        licensedPriceBonus: 0,
        vipChanceExtra: 0,
        patienceExtra: 0.25,
        squishTipExtra: 0.15,
        supplierDiscount: 0,
        spawnSpeedMult: 1.05,
        xpBonusPerSale: 2,
    },
    {
        id: 'vip_gala',
        name: 'Sapphire VIP Gala',
        atmosphereLabel: 'Golden Spotlights & Velvet Glow',
        shortBadge: 'VIP Gala',
        badgeBg: '#FEF3C7',
        badgeText: '#92400E',
        bonusSummary: '+25% VIP collector chance & +15% Licensed squishy price!',
        heroPriceBonus: 0,
        glassBonusExtra: 0.1,
        licensedPriceBonus: 0.15,
        vipChanceExtra: 0.25,
        patienceExtra: 0,
        squishTipExtra: 0,
        supplierDiscount: 0,
        spawnSpeedMult: 1,
        xpBonusPerSale: 3,
    },
    {
        id: 'weekend_rush',
        name: 'Weekend Crowd Rush',
        atmosphereLabel: 'Party Balloons & Festive Blue Sky',
        shortBadge: 'Busy Rush +XP',
        badgeBg: '#EDE9FE',
        badgeText: '#5B21B6',
        bonusSummary: 'Buyers arrive 25% faster & every sale gives +5 Bonus XP!',
        heroPriceBonus: 0,
        glassBonusExtra: 0,
        licensedPriceBonus: 0,
        vipChanceExtra: 0.05,
        patienceExtra: 0,
        squishTipExtra: 0,
        supplierDiscount: 0,
        spawnSpeedMult: 0.75,
        xpBonusPerSale: 5,
    },
    {
        id: 'flash_sale',
        name: 'Supplier Flash Sale',
        atmosphereLabel: 'Cyan Promo Streamers',
        shortBadge: 'Catalog -20%',
        badgeBg: '#CFFAFE',
        badgeText: '#0E7490',
        bonusSummary: 'All 50 squishies in Catalog are 20% OFF today! Stock up now!',
        heroPriceBonus: 0,
        glassBonusExtra: 0,
        licensedPriceBonus: 0,
        vipChanceExtra: 0,
        patienceExtra: 0,
        squishTipExtra: 0,
        supplierDiscount: 0.2,
        spawnSpeedMult: 1,
        xpBonusPerSale: 0,
    },
];

export function getDailyEventById(id) {
    return DAILY_EVENTS.find((e) => e.id === id) || DAILY_EVENTS[0];
}

export function pickDailyEvent(day = 1, prevEventId = null) {
    if (day === 1) return DAILY_EVENTS[0];
    const pool = DAILY_EVENTS.filter((e) => e.id !== prevEventId);
    return pool[(day * 3 + Math.floor(Math.random() * pool.length)) % pool.length] || DAILY_EVENTS[0];
}

// ==================== DAILY MISSIONS (QUESTS) ====================
export const DAILY_MISSION_POOL = [
    {
        id: 'serve_buyers',
        title: 'Friendly Boutique Host',
        descTemplate: 'Serve {target} buyers today',
        metric: 'sold',
        baseTarget: 3,
        maxTarget: 7,
        rewardCoins: 65,
        rewardXp: 20,
    },
    {
        id: 'perfect_matches',
        title: 'Spot-On Recommender',
        descTemplate: 'Score {target} Perfect Matches today',
        metric: 'perfect',
        baseTarget: 2,
        maxTarget: 5,
        rewardCoins: 85,
        rewardXp: 25,
    },
    {
        id: 'squish_tests',
        title: 'ASMR Squish Tester',
        descTemplate: 'Do {target} ASMR Squish Tests today',
        metric: 'squishTests',
        baseTarget: 2,
        maxTarget: 5,
        rewardCoins: 55,
        rewardXp: 18,
    },
    {
        id: 'sell_heroes',
        title: 'Marvel Avengers Fan Club',
        descTemplate: 'Sell {target} Marvel Hero squishies today',
        metric: 'heroSold',
        baseTarget: 1,
        maxTarget: 3,
        rewardCoins: 95,
        rewardXp: 28,
    },
    {
        id: 'sell_licensed',
        title: 'Licensed Collector Pick',
        descTemplate: 'Sell {target} Licensed brand squishies today',
        metric: 'licensedSold',
        baseTarget: 2,
        maxTarget: 4,
        rewardCoins: 90,
        rewardXp: 25,
    },
    {
        id: 'sell_glass',
        title: 'Crystal Glass Curator',
        descTemplate: 'Sell {target} items from Glass Showcase',
        metric: 'glassSold',
        baseTarget: 1,
        maxTarget: 4,
        rewardCoins: 85,
        rewardXp: 22,
    },
    {
        id: 'combo_streak',
        title: 'Combo Streak Master',
        descTemplate: 'Reach a {target}x combo streak today',
        metric: 'bestCombo',
        baseTarget: 2,
        maxTarget: 4,
        rewardCoins: 100,
        rewardXp: 30,
    },
    {
        id: 'sell_slow',
        title: 'Slow-Rising Specialist',
        descTemplate: 'Sell {target} Slow-Rising or Ultra squishies',
        metric: 'slowSold',
        baseTarget: 2,
        maxTarget: 5,
        rewardCoins: 75,
        rewardXp: 22,
    },
];

export function generateDailyMissions(day = 1, eventId = 'sunny_boutique') {
    const scaleBoost = Math.min(2, Math.floor((day - 1) / 3));
    const pool = [...DAILY_MISSION_POOL];

    const preferredIds = [];
    if (eventId === 'marvel_day') preferredIds.push('sell_heroes');
    if (eventId === 'rainy_asmr') preferredIds.push('squish_tests', 'sell_slow');
    if (eventId === 'vip_gala') preferredIds.push('sell_licensed', 'sell_glass');
    if (eventId === 'weekend_rush') preferredIds.push('serve_buyers', 'combo_streak');

    const picked = [];
    preferredIds.forEach((pid) => {
        if (picked.length < 3) {
            const tpl = pool.find((p) => p.id === pid);
            if (tpl) picked.push(tpl);
        }
    });

    const remaining = pool.filter((p) => !picked.some((x) => x.id === p.id));
    while (picked.length < 3 && remaining.length > 0) {
        const idx = Math.floor(Math.random() * remaining.length);
        picked.push(remaining.splice(idx, 1)[0]);
    }

    return picked.map((tpl) => {
        const target = Math.min(tpl.maxTarget, tpl.baseTarget + scaleBoost);
        return {
            id: tpl.id,
            title: tpl.title,
            description: tpl.descTemplate.replace('{target}', String(target)),
            metric: tpl.metric,
            target,
            progress: 0,
            rewardCoins: tpl.rewardCoins + scaleBoost * 15,
            rewardXp: tpl.rewardXp + scaleBoost * 5,
            claimed: false,
        };
    });
}
