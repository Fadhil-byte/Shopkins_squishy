<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Shopkins Squishy — Lapak Squishy &amp; Squish Test Studio</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">

    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="antialiased">
    <div id="shopkins-squishy-app" class="w-full h-full max-w-[1440px] mx-auto flex flex-col lg:flex-row overflow-hidden bg-[#1D1613] lg:shadow-2xl relative">

        <!-- ================= START / TITLE SCREEN OVERLAY ================= -->
        <div id="start-screen" class="fixed inset-0 z-50 bg-[#161110]/90 backdrop-blur-xs flex items-center justify-center p-4">
            <div class="w-full max-w-sm bg-[#FFFBF4] border-[3px] border-[#2C1E16] rounded-2xl overflow-hidden shadow-[0_14px_0_#140D09]">
                <div class="h-4 flex">
                    <div class="flex-1 bg-[#E05338]"></div>
                    <div class="flex-1 bg-[#FFF3E0]"></div>
                    <div class="flex-1 bg-[#E05338]"></div>
                    <div class="flex-1 bg-[#FFF3E0]"></div>
                    <div class="flex-1 bg-[#E05338]"></div>
                    <div class="flex-1 bg-[#FFF3E0]"></div>
                    <div class="flex-1 bg-[#E05338]"></div>
                    <div class="flex-1 bg-[#FFF3E0]"></div>
                </div>
                <div class="p-6 text-center">
                    <span class="inline-block px-3 py-1 rounded-full bg-[#FDE8D7] text-[#A8381B] text-[11px] font-extrabold tracking-wider uppercase">
                        50 Koleksi Squishy • 8 Gaya Remas ASMR
                    </span>
                    <h1 class="font-display text-3xl font-bold text-[#261811] mt-2 tracking-tight">LAPAK SQUISHY</h1>
                    <p class="text-xs sm:text-sm text-[#634E42] mt-1.5 leading-relaxed">
                        Layani pembeli buat kumpulin <strong>Poin Level</strong> &amp; buka 50 squishy unik. Setiap hari tutup jam <strong>21:00</strong> biar kamu bisa belanja stok &amp; upgrade lapak dengan santai!
                    </p>

                    <div id="start-save-summary" class="mt-4 px-3.5 py-2.5 rounded-xl bg-[#F5ECE0] border border-[#DFCDB8] text-xs font-bold text-[#594335]">
                        Memuat data warung...
                    </div>

                    <button id="btn-start-play" type="button"
                        class="btn-tactile btn-primary-orange w-full mt-5 py-3.5 px-6 rounded-xl font-extrabold text-base tracking-wide cursor-pointer">
                        MULAI JUALAN
                    </button>
                </div>
            </div>
        </div>

        <!-- ================= END OF DAY RECAP PAUSE MODAL ================= -->
        <div id="day-end-modal" class="hidden fixed inset-0 z-50 bg-[#120D0B]/85 backdrop-blur-xs flex items-center justify-center p-4">
            <div class="w-full max-w-md bg-[#FFFBF4] border-[3px] border-[#2C1E16] rounded-2xl overflow-hidden shadow-[0_14px_0_#140D09]">
                <div class="px-5 py-3.5 bg-[#261913] text-white flex items-center justify-between">
                    <div>
                        <span class="text-[10px] font-extrabold uppercase tracking-widest text-[#FBBF24]">21:00 • Lapak Tutup</span>
                        <h2 id="day-end-title" class="font-display text-xl font-bold">Laporan Hari ke-1</h2>
                    </div>
                    <span class="px-2.5 py-1 rounded-lg bg-[#3A2820] text-[#FDE073] text-xs font-extrabold">Istirahat</span>
                </div>

                <div class="p-5 space-y-4">
                    <div class="grid grid-cols-3 gap-2.5 text-center">
                        <div class="bg-[#F5ECE0] border border-[#DFCEB8] rounded-xl p-2.5">
                            <div class="text-[10px] font-extrabold uppercase text-[#785E4B]">Pembeli</div>
                            <div id="day-end-sold" class="font-display text-xl font-bold text-[#241811] mt-0.5">0</div>
                        </div>
                        <div class="bg-[#FEF7E0] border border-[#F3D788] rounded-xl p-2.5">
                            <div class="text-[10px] font-extrabold uppercase text-[#8A5A00]">Koin Masuk</div>
                            <div id="day-end-coins" class="font-display text-xl font-bold text-[#B45309] mt-0.5">+0</div>
                        </div>
                        <div class="bg-[#E8F8EE] border border-[#A7E3BE] rounded-xl p-2.5">
                            <div class="text-[10px] font-extrabold uppercase text-[#166534]">Poin Level</div>
                            <div id="day-end-xp" class="font-display text-xl font-bold text-[#15803D] mt-0.5">+0 XP</div>
                        </div>
                    </div>

                    <div class="bg-white border border-[#E5D7C6] rounded-xl p-3">
                        <div class="flex items-center justify-between text-xs font-extrabold text-[#241811]">
                            <span id="day-end-level-label">Level 1 — Pedagang Pemula</span>
                            <span id="day-end-xp-label" class="text-[#EE4D2D]">0/45 XP</span>
                        </div>
                        <div class="mt-1.5 h-2.5 bg-[#EFE5D8] rounded-full overflow-hidden">
                            <div id="day-end-xp-bar" class="h-full bg-[#16A34A] rounded-full transition-[width] duration-300" style="width: 0%"></div>
                        </div>
                        <p id="day-end-next-unlock" class="text-[11px] font-semibold text-[#6E594B] mt-1.5"></p>
                    </div>

                    <p class="text-xs text-[#6B5647] leading-relaxed text-center">
                        Permainan dijeda. Kamu bisa cek <strong>HP Grosir</strong> dulu buat belanja stok baru atau upgrade lapak sebelum buka besok!
                    </p>

                    <div class="flex flex-col sm:flex-row gap-2">
                        <button id="btn-day-end-shop" type="button"
                            class="px-4 py-3 rounded-xl text-xs font-extrabold bg-[#F3E9DC] text-[#4A3425] hover:bg-[#E7D8C5] cursor-pointer">
                            Buka HP Grosir
                        </button>
                        <button id="btn-day-end-next" type="button"
                            class="btn-tactile btn-sell-green flex-1 px-4 py-3 rounded-xl text-sm font-extrabold cursor-pointer">
                            Buka Lapak Hari ke-2 →
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= LEFT / MAIN STAGE: LIVE STALL & COUNTER ================= -->
        <section id="shop-stage" data-tier="1" class="flex-1 min-w-0 h-full flex flex-col overflow-hidden bg-[#2A1D17]">

            <!-- 1. COMPACT TOP GAME BAR WITH PLAYER LEVEL XP -->
            <header class="flex-none pt-safe bg-[#211713] border-b border-[#3B2A22] text-[#F7EFE6] px-3 sm:px-4 py-2 flex items-center justify-between gap-2 z-20">
                <div class="min-w-0 flex items-center gap-2">
                    <div class="flex flex-col items-center justify-center px-2 py-0.5 rounded-lg bg-[#E05338] text-white shrink-0">
                        <span id="hud-player-level" class="text-[11px] font-extrabold leading-tight">Lv.1</span>
                    </div>
                    <div class="min-w-0">
                        <div class="flex items-center gap-1.5">
                            <h2 id="hud-shop-name" class="font-extrabold text-xs sm:text-sm text-[#FFF7ED] truncate">Lapak Pinggir Jalan</h2>
                            <span class="hidden sm:inline-flex items-center gap-0.5 text-xs font-bold text-[#FBBF24]">
                                ★ <span id="hud-reputation">1.0</span>
                            </span>
                        </div>
                        <div class="flex items-center gap-1.5 text-[10.5px] sm:text-[11px] text-[#C8B5A6] font-semibold">
                            <span id="hud-day">Hari 1</span>
                            <span>•</span>
                            <span id="hud-clock">09:00</span>
                            <span class="hidden sm:inline">•</span>
                            <div class="hidden sm:flex items-center gap-1" title="Poin Level untuk buka squishy baru">
                                <span class="text-[#4ADE80] font-bold">XP</span>
                                <div class="w-14 h-1.5 bg-[#3D2C24] rounded-full overflow-hidden">
                                    <div id="hud-xp-bar" class="h-full bg-[#4ADE80] rounded-full transition-[width] duration-200" style="width: 0%"></div>
                                </div>
                                <span id="hud-xp-text" class="text-[10px]">0/45</span>
                            </div>
                            <span id="hud-combo-wrap" class="hidden text-[#FDE047] font-extrabold">• Combo <span id="hud-combo">0×</span></span>
                        </div>
                    </div>
                </div>

                <!-- Right HUD Controls -->
                <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <!-- Quick Close/Pause Day Button -->
                    <button id="btn-end-day-now" type="button" title="Tutup Lapak Sekarang (Istirahat)"
                        class="hidden sm:inline-flex px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border border-[#543D30] bg-[#2D201A] text-[#E6D3C1] hover:bg-[#3B2B23] cursor-pointer">
                        Tutup
                    </button>

                    <div class="flex items-center gap-1.5 bg-[#36261E] border border-[#6E4D38] px-2.5 py-1 rounded-xl">
                        <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
                            <circle cx="12" cy="12" r="9.5" fill="#F5B82E" stroke="#9C6500" stroke-width="1.8"/>
                            <circle cx="12" cy="12" r="6.3" fill="#FFE07D" stroke="#C98708" stroke-width="1.2"/>
                            <path d="M12 8v8" stroke="#8C5800" stroke-width="1.8" stroke-linecap="round"/>
                        </svg>
                        <span id="hud-coins" class="font-display font-bold text-sm sm:text-base text-[#FDE073]">125</span>
                    </div>

                    <button id="btn-toggle-sound" type="button"
                        class="px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border border-[#543D30] bg-[#33241D] text-[#FFE5D4] hover:bg-[#422F26] cursor-pointer flex items-center gap-1">
                        <span>ASMR</span>
                    </button>

                    <button id="btn-reset-game" type="button" title="Ulang dari Awal"
                        class="p-1.5 rounded-xl border border-[#4A352A] bg-[#2C1F19] text-[#BFA898] hover:text-white cursor-pointer">
                        <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4" aria-hidden="true">
                            <path d="M4.5 12a7.5 7.5 0 1 1 2.2 5.3M4.5 12V7.5M4.5 12H9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
            </header>

            <!-- 2. ILLUSTRATED WORLD SCENE & STANDING CUSTOMER -->
            <div class="relative flex-none h-[36%] sm:h-[40%] lg:h-[43%] min-h-[190px] max-h-[330px] w-full overflow-hidden bg-[#3B2D38]">
                <div id="scene-backdrop" class="absolute inset-0"></div>

                <div class="absolute top-2.5 left-2.5 right-2.5 z-10 flex items-start justify-between gap-2 pointer-events-none">
                    <div id="customer-queue-pills" class="flex items-center gap-1.5 pointer-events-auto"></div>
                    <div id="auto-cashier-widget" class="pointer-events-auto"></div>
                </div>

                <div id="active-customer-stage" class="absolute inset-x-0 bottom-0 z-10 px-3 sm:px-6 flex items-end justify-center gap-2 sm:gap-4"></div>
            </div>

            <!-- 3. PHYSICAL WOODEN COUNTER LIP & FILTER BAR -->
            <div class="wood-counter-lip flex-none px-3 sm:px-5 py-2 flex items-center justify-between gap-2 z-10">
                <div class="flex items-center gap-1.5">
                    <button type="button" data-rack-view="all"
                        class="rack-view-btn px-2.5 py-1 rounded-lg text-xs font-extrabold bg-[#FFF8EE] text-[#4A2B13] shadow-2xs cursor-pointer">
                        Meja Pajangan <span id="main-shelf-count" class="ml-0.5 opacity-80">(2/4)</span>
                    </button>
                    <button type="button" data-rack-view="glass" id="btn-rack-glass"
                        class="rack-view-btn px-2.5 py-1 rounded-lg text-xs font-bold bg-[#543219]/70 text-[#EAD5C0] hover:bg-[#543219] cursor-pointer flex items-center gap-1">
                        <span>Etalase Kaca</span>
                    </button>
                </div>
                <span id="hud-save-status" class="text-[11px] font-bold text-[#EAD4BC]/85">Siap Jualan</span>
            </div>

            <!-- 4. WOODEN COUNTER DISPLAY RACK & GLASS SHOWCASE -->
            <div class="wood-counter-surface flex-1 min-h-0 overflow-y-auto thin-scroll p-3 sm:p-4 space-y-3.5">
                <div id="glass-case-section"></div>
                <div id="main-shelves-wrap">
                    <div id="main-shelves-grid" class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3"></div>
                </div>
            </div>

            <!-- 5. MOBILE THUMB NAVIGATION BAR -->
            <nav class="lg:hidden flex-none bg-[#1F1713] border-t-2 border-[#3B2B23] px-2 pt-1.5 pb-safe grid grid-cols-3 gap-2 z-20">
                <button type="button" data-mobile-open="stock"
                    class="relative flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#2E221C] text-[#F7ECE1] active:bg-[#3D2E26] font-extrabold text-xs cursor-pointer">
                    <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4 text-[#F59E0B]" aria-hidden="true">
                        <path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5v-9z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                    </svg>
                    <span>Gudang</span>
                    <span id="mobile-stock-badge" class="px-1.5 py-0.2 rounded-full bg-[#EE4D2D] text-white text-[10px] font-extrabold">0</span>
                </button>

                <button type="button" data-mobile-open="supplier"
                    class="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#EE4D2D] text-white active:bg-[#D73E1F] font-extrabold text-xs shadow-[0_2px_0_#9E2912] cursor-pointer">
                    <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4" aria-hidden="true">
                        <rect x="6" y="2.5" width="12" height="19" rx="2.5" stroke="currentColor" stroke-width="2"/>
                        <circle cx="12" cy="18.5" r="1" fill="currentColor"/>
                    </svg>
                    <span>HP Grosir</span>
                </button>

                <button type="button" data-mobile-open="upgrades"
                    class="relative flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#2E221C] text-[#F7ECE1] active:bg-[#3D2E26] font-extrabold text-xs cursor-pointer">
                    <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4 text-[#34D399]" aria-hidden="true">
                        <path d="M12 4l6.5 6.5h-4v8.5h-5v-8.5h-4L12 4z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                    </svg>
                    <span>Upgrade</span>
                    <span id="mobile-upgrade-dot" class="hidden w-2.5 h-2.5 rounded-full bg-[#FBBF24] ring-2 ring-[#1F1713]"></span>
                </button>
            </nav>
        </section>

        <!-- ================= RIGHT STAGE / MOBILE SLIDE-UP: "HP MITRA GROSIR" ================= -->
        <div id="phone-backdrop" class="hidden lg:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-[2px]"></div>

        <aside id="phone-drawer"
            class="fixed inset-x-0 bottom-0 h-[85dvh] rounded-t-3xl z-40 translate-y-full transition-transform duration-250 ease-out
                   lg:static lg:translate-y-0 lg:h-full lg:w-[410px] xl:w-[430px] lg:rounded-none lg:border-l-2 lg:border-[#362821]
                   phone-frame flex flex-col overflow-hidden shadow-2xl">

            <div class="flex-none h-7 px-4 bg-white flex items-center justify-between text-[11px] font-bold text-[#1F2329] border-b border-[#F1F2F4]">
                <div class="flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-[#16A34A]"></span>
                    <span id="phone-clock">09.00</span>
                    <span class="text-[#717680] font-semibold">• SquishCell</span>
                </div>
                <div class="flex items-center gap-2">
                    <span class="text-[10px] font-extrabold text-[#4B5563]">4G</span>
                    <span class="batt-pill">94</span>
                </div>
            </div>

            <div class="flex-none bg-white px-4 py-2.5 flex items-center justify-between gap-2 border-b border-[#ECEEF1]">
                <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-9 h-9 rounded-xl bg-[#FFF1EE] border border-[#FFD5CC] text-[#EE4D2D] flex items-center justify-center font-display font-bold text-base shrink-0">
                        GS
                    </div>
                    <div class="min-w-0">
                        <div class="font-extrabold text-sm text-[#1F2329] truncate leading-tight">GrosirSquish Mitra</div>
                        <div class="text-[11px] text-[#16A34A] font-semibold flex items-center gap-1">
                            <span id="phone-level-badge">Lv.1 • 8/50 Terbuka</span>
                            <span class="text-[#9CA3AF]">•</span>
                            <span class="text-[#6B7280]">Saldo <strong id="phone-coins" class="text-[#B45309]">125</strong></span>
                        </div>
                    </div>
                </div>

                <button id="btn-close-phone" type="button"
                    class="lg:hidden px-3 py-1.5 rounded-lg bg-[#F3F4F6] text-[#374151] hover:bg-[#E5E7EB] text-xs font-extrabold cursor-pointer">
                    Tutup ✕
                </button>
            </div>

            <div class="flex-none grid grid-cols-3 bg-white border-b border-[#E5E7EB]">
                <button type="button" data-dock-tab="stock" class="phone-tab-btn active py-2.5 px-2 text-xs sm:text-[13px] flex items-center justify-center gap-1.5 cursor-pointer">
                    <span>Gudang</span>
                    <span id="tab-stock-count" class="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-[#EE4D2D] text-white">0</span>
                </button>
                <button type="button" data-dock-tab="supplier" class="phone-tab-btn py-2.5 px-2 text-xs sm:text-[13px] flex items-center justify-center gap-1 cursor-pointer">
                    <span>Belanja (50)</span>
                </button>
                <button type="button" data-dock-tab="upgrades" class="phone-tab-btn relative py-2.5 px-2 text-xs sm:text-[13px] flex items-center justify-center gap-1 cursor-pointer">
                    <span>Upgrade</span>
                    <span id="tab-upgrade-dot" class="hidden w-2 h-2 rounded-full bg-[#F59E0B]"></span>
                </button>
            </div>

            <div id="dock-content" class="flex-1 min-h-0 overflow-y-auto thin-scroll p-3 pb-safe space-y-2.5 bg-[#F4F5F7]"></div>
        </aside>

        <!-- ================= FLOATING COIN & TOAST FEEDBACK ================= -->
        <div id="floating-coins-layer" class="fixed top-16 left-1/2 -translate-x-1/2 z-50 pointer-events-none flex flex-col items-center gap-1"></div>
        <div id="toast-layer" class="fixed top-14 left-3 right-3 sm:left-auto sm:right-5 sm:w-80 z-50 flex flex-col items-center sm:items-end gap-1.5 pointer-events-none"></div>

        <!-- ================= INTERACTIVE 8-STYLE SQUISH TEST STUDIO MODAL ================= -->
        <div id="squish-modal" class="hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div class="bg-[#FFFDF9] border-t-[3px] sm:border-[3px] border-[#2C1E16] rounded-t-3xl sm:rounded-2xl max-w-md w-full shadow-2xl overflow-hidden max-h-[96dvh] flex flex-col">
                <div class="flex-none px-4 py-2.5 bg-[#F7EFE4] border-b border-[#E3D2BE] flex items-center justify-between gap-2">
                    <div class="min-w-0">
                        <div class="flex items-center gap-2">
                            <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#EE4D2D] text-white">Squish Test Studio</span>
                            <div id="squish-asmr-waves" class="asmr-waves" title="Suara ASMR Busa">
                                <span></span><span></span><span></span><span></span><span></span>
                            </div>
                        </div>
                        <h3 id="squish-modal-title" class="font-display font-bold text-base sm:text-lg text-[#241811] truncate mt-0.5">Squishy</h3>
                    </div>
                    <button id="squish-close-btn" type="button" aria-label="Tutup"
                        class="px-3 py-1.5 rounded-xl bg-white text-[#4A382D] hover:bg-[#EFE5D8] border border-[#D8C4AE] text-xs font-extrabold cursor-pointer">
                        Tutup ✕
                    </button>
                </div>

                <div class="flex-1 min-h-0 overflow-y-auto thin-scroll p-3 sm:p-4 space-y-2.5 pb-safe">

                    <!-- 8 GAYA REMAS SELECTOR GRID (4 x 2) -->
                    <div class="bg-[#F3E9DC] p-1.5 rounded-xl border border-[#DFCEB9]">
                        <div class="flex items-center justify-between px-1 mb-1">
                            <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#6E523D]">8 Gaya Remas ASMR:</span>
                            <span id="squish-combo-tag" class="text-[10px] font-extrabold text-[#15803D]">0/8 Gaya Dicoba</span>
                        </div>
                        <div id="squish-mode-bar" class="grid grid-cols-4 gap-1">
                            <button type="button" data-squish-mode="poke" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-extrabold bg-[#EE4D2D] text-white cursor-pointer">Tusuk</button>
                            <button type="button" data-squish-mode="pinch" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#4A372B] cursor-pointer">Cubit</button>
                            <button type="button" data-squish-mode="fist" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#4A372B] cursor-pointer">Genggam</button>
                            <button type="button" data-squish-mode="stretch" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#4A372B] cursor-pointer">Tarik</button>
                            <button type="button" data-squish-mode="roll" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#4A372B] cursor-pointer">Giling</button>
                            <button type="button" data-squish-mode="twist" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#4A372B] cursor-pointer">Pelintir</button>
                            <button type="button" data-squish-mode="smash" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#4A372B] cursor-pointer">Geprek</button>
                            <button type="button" data-squish-mode="shake" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#4A372B] cursor-pointer">Kocok</button>
                        </div>
                    </div>

                    <!-- Tactile Wooden Testing Pad Canvas -->
                    <div class="relative rounded-xl overflow-hidden border-2 border-[#A87E53] bg-[#F5E6D0] select-none touch-none shadow-inner">
                        <canvas id="squish-canvas" width="420" height="270" class="w-full h-[195px] sm:h-[220px] block cursor-grab active:cursor-grabbing touch-none"></canvas>
                        <div id="squish-mode-hint" class="pointer-events-none absolute top-2 left-2 right-20 bg-[#261811]/80 text-white text-[10.5px] font-bold px-2.5 py-1 rounded-lg leading-snug">
                            Tusuk banyak titik sekaligus!
                        </div>
                        <button id="btn-squish-reset-shape" type="button"
                            class="absolute top-2 right-2 bg-white/90 hover:bg-white text-[#4A3425] border border-[#D4BEA6] text-[10.5px] font-extrabold px-2 py-1 rounded-lg shadow-2xs cursor-pointer">
                            Pulihkan
                        </button>
                    </div>

                    <div id="squish-modal-badges" class="flex flex-wrap gap-1.5"></div>
                    <p id="squish-modal-subtitle" class="text-xs text-[#5C493E] leading-relaxed"></p>

                    <div class="grid grid-cols-2 gap-2.5 bg-[#F7F1E8] border border-[#E2D3C1] rounded-xl p-2.5">
                        <div>
                            <div class="flex items-center justify-between text-[11px] font-bold text-[#634F43]">
                                <span>Intensitas Remas</span>
                                <span id="squish-depth-val" class="text-[#EE4D2D] font-extrabold">0%</span>
                            </div>
                            <div class="mt-1.5 h-2 bg-[#E3D4C3] rounded-full overflow-hidden">
                                <div id="squish-depth-fill" class="h-full bg-[#EE4D2D] rounded-full transition-[width] duration-75" style="width: 0%"></div>
                            </div>
                        </div>
                        <div class="border-l border-[#DFCDBA] pl-3">
                            <div class="text-[11px] font-bold text-[#634F43]">Waktu Balik (Slow Rise)</div>
                            <div id="squish-rise-timer" class="font-display font-bold text-base text-[#1F2329] leading-tight mt-0.5">0.00 dtk</div>
                        </div>
                        <div id="squish-rise-status" class="col-span-2 text-[11px] font-bold text-[#7A4B2A] pt-1.5 border-t border-[#E6D7C6]">
                            Pilih salah satu dari 8 gaya remas di atas lalu coba di squishy!
                        </div>
                    </div>

                    <div id="squish-context-info"></div>

                    <div class="flex items-center gap-2 pt-0.5">
                        <button type="button" id="squish-secondary-close"
                            class="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-[#EDE4D8] text-[#4F3D31] hover:bg-[#E2D5C5] cursor-pointer">
                            Kembali
                        </button>
                        <button id="squish-primary-cta" type="button"
                            class="btn-tactile btn-sell-green flex-1 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold disabled:opacity-45 cursor-pointer">
                            Konfirmasi
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
