<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
    <meta http-equiv="Pragma" content="no-cache">
    <title>Shopkins Squishy — Blue Squishy Boutique &amp; Squish Test Studio</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">

    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="antialiased">
    <div id="shopkins-squishy-app" class="w-full h-full max-w-[1440px] mx-auto flex flex-col lg:flex-row overflow-hidden bg-[#0F172A] lg:shadow-2xl relative">

        <!-- ================= START / TITLE SCREEN OVERLAY ================= -->
        <div id="start-screen" class="fixed inset-0 z-50 bg-[#0B132B]/90 backdrop-blur-xs flex items-center justify-center p-4">
            <div class="w-full max-w-sm bg-[#F8FBFF] border-[3px] border-[#1E3A8A] rounded-2xl overflow-hidden shadow-[0_14px_0_#0F172A]">
                <div class="h-4 flex">
                    <div class="flex-1 bg-[#2563EB]"></div>
                    <div class="flex-1 bg-[#EFF6FF]"></div>
                    <div class="flex-1 bg-[#2563EB]"></div>
                    <div class="flex-1 bg-[#EFF6FF]"></div>
                    <div class="flex-1 bg-[#2563EB]"></div>
                    <div class="flex-1 bg-[#EFF6FF]"></div>
                    <div class="flex-1 bg-[#2563EB]"></div>
                    <div class="flex-1 bg-[#EFF6FF]"></div>
                </div>
                <div class="p-6 text-center">
                    <span class="inline-block px-3 py-1 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[11px] font-extrabold tracking-wider uppercase">
                        50 Boutique &amp; Marvel Squishies • ASMR
                    </span>
                    <h1 class="font-display text-3xl font-bold text-[#0F172A] mt-2 tracking-tight">SHOPKINS SQUISHY</h1>
                    <p class="text-xs sm:text-sm text-[#475569] mt-1.5 leading-relaxed">
                        Collect <strong>iBloom, Puni Maru, Sanrio &amp; Marvel Avengers</strong> squishies! Test 8 ASMR squish styles, level up from customers, and upgrade your blue boutique!
                    </p>

                    <div id="start-save-summary" class="mt-4 px-3.5 py-2.5 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#1E3A8A]">
                        Loading shop data...
                    </div>

                    <button id="btn-start-play" type="button"
                        class="btn-tactile btn-primary-blue w-full mt-5 py-3.5 px-6 rounded-xl font-extrabold text-base tracking-wide cursor-pointer">
                        OPEN SHOP
                    </button>
                </div>
            </div>
        </div>

        <!-- ================= END OF DAY RECAP PAUSE MODAL ================= -->
        <div id="day-end-modal" class="hidden fixed inset-0 z-50 bg-[#0B132B]/85 backdrop-blur-xs flex items-center justify-center p-4">
            <div class="w-full max-w-md bg-[#F8FBFF] border-[3px] border-[#1E3A8A] rounded-2xl overflow-hidden shadow-[0_14px_0_#0F172A]">
                <div class="px-5 py-3.5 bg-[#1E3A8A] text-white flex items-center justify-between">
                    <div>
                        <span class="text-[10px] font-extrabold uppercase tracking-widest text-[#93C5FD]">21:00 • Shop Closed</span>
                        <h2 id="day-end-title" class="font-display text-xl font-bold">Day 1 Summary</h2>
                    </div>
                    <span class="px-2.5 py-1 rounded-lg bg-[#2563EB] text-white text-xs font-extrabold">Paused</span>
                </div>

                <div class="p-5 space-y-4">
                    <div id="day-end-event-banner" class="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-2 flex items-center justify-between gap-2 text-xs">
                        <span class="font-extrabold text-[#1E3A8A]">Today's Event: <span id="day-end-event-name">Sunny Morning</span></span>
                        <span id="day-end-missions-summary" class="font-extrabold text-[#2563EB]">0/3 Quests</span>
                    </div>

                    <div class="grid grid-cols-3 gap-2.5 text-center">
                        <div class="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-2.5">
                            <div class="text-[10px] font-extrabold uppercase text-[#1E40AF]">Buyers</div>
                            <div id="day-end-sold" class="font-display text-xl font-bold text-[#0F172A] mt-0.5">0</div>
                        </div>
                        <div class="bg-[#FEF9C3] border border-[#FDE047] rounded-xl p-2.5">
                            <div class="text-[10px] font-extrabold uppercase text-[#854D0E]">Coins Earned</div>
                            <div id="day-end-coins" class="font-display text-xl font-bold text-[#B45309] mt-0.5">+0</div>
                        </div>
                        <div class="bg-[#E0F2FE] border border-[#7DD3FC] rounded-xl p-2.5">
                            <div class="text-[10px] font-extrabold uppercase text-[#0369A1]">Level XP</div>
                            <div id="day-end-xp" class="font-display text-xl font-bold text-[#0284C7] mt-0.5">+0 XP</div>
                        </div>
                    </div>

                    <div class="bg-white border border-[#BFDBFE] rounded-xl p-3">
                        <div class="flex items-center justify-between text-xs font-extrabold text-[#0F172A]">
                            <span id="day-end-level-label">Level 1 — Starter Boutique</span>
                            <span id="day-end-xp-label" class="text-[#2563EB]">0/120 XP</span>
                        </div>
                        <div class="mt-1.5 h-2.5 bg-[#DBEAFE] rounded-full overflow-hidden">
                            <div id="day-end-xp-bar" class="h-full bg-[#2563EB] rounded-full transition-[width] duration-300" style="width: 0%"></div>
                        </div>
                        <p id="day-end-next-unlock" class="text-[11px] font-semibold text-[#475569] mt-1.5"></p>
                    </div>

                    <p class="text-xs text-[#475569] leading-relaxed text-center">
                        Day paused! Restock squishies or upgrade your boutique in <strong>Supplier App</strong> before starting tomorrow.
                    </p>

                    <div class="flex flex-col sm:flex-row gap-2">
                        <button id="btn-day-end-shop" type="button"
                            class="px-4 py-3 rounded-xl text-xs font-extrabold bg-[#DBEAFE] text-[#1E40AF] hover:bg-[#BFDBFE] cursor-pointer">
                            Open Supplier App
                        </button>
                        <button id="btn-day-end-next" type="button"
                            class="btn-tactile btn-primary-blue flex-1 px-4 py-3 rounded-xl text-sm font-extrabold cursor-pointer">
                            Start Day 2 →
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= LEFT / MAIN STAGE: BLUE SQUISHY SHOP & COUNTER ================= -->
        <section id="shop-stage" data-tier="1" class="flex-1 min-w-0 h-full flex flex-col overflow-hidden bg-[#0F172A]">

            <!-- 1. COMPACT BLUE TOP GAME BAR -->
            <header class="flex-none pt-safe bg-[#0F172A] border-b border-[#1E3A8A] text-[#F8FAFC] px-3 sm:px-4 py-2 flex items-center justify-between gap-2 z-20">
                <div class="min-w-0 flex items-center gap-2">
                    <div class="flex flex-col items-center justify-center px-2 py-0.5 rounded-lg bg-[#2563EB] text-white shrink-0">
                        <span id="hud-player-level" class="text-[11px] font-extrabold leading-tight">Lv.1</span>
                    </div>
                    <div class="min-w-0">
                        <div class="flex items-center gap-1.5">
                            <h2 id="hud-shop-name" class="font-extrabold text-xs sm:text-sm text-white truncate">Shopkins Squishy</h2>
                            <span class="hidden sm:inline-flex items-center gap-0.5 text-xs font-bold text-[#FBBF24]">
                                ★ <span id="hud-reputation">1.0</span>
                            </span>
                        </div>
                        <div class="flex items-center gap-1.5 text-[10.5px] sm:text-[11px] text-[#93C5FD] font-semibold">
                            <span id="hud-day">Day 1</span>
                            <span>•</span>
                            <span id="hud-clock">09:00</span>
                            <span class="hidden sm:inline">•</span>
                            <div class="hidden sm:flex items-center gap-1" title="Serve buyers to level up &amp; unlock new squishies">
                                <span class="text-[#38BDF8] font-bold">XP</span>
                                <div class="w-14 h-1.5 bg-[#1E293B] rounded-full overflow-hidden">
                                    <div id="hud-xp-bar" class="h-full bg-[#38BDF8] rounded-full transition-[width] duration-200" style="width: 0%"></div>
                                </div>
                                <span id="hud-xp-text" class="text-[10px]">0/120</span>
                            </div>
                            <span id="hud-combo-wrap" class="hidden text-[#FDE047] font-extrabold">• Combo <span id="hud-combo">0×</span></span>
                        </div>
                    </div>
                </div>

                <!-- Right HUD Controls -->
                <div class="flex items-center gap-1 sm:gap-1.5 shrink-0">
                    <button id="btn-toggle-pause" type="button" title="Pause / Resume Game"
                        class="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl text-[10.5px] sm:text-[11px] font-extrabold border border-[#3B82F6] bg-[#1E3A8A] text-white hover:bg-[#2563EB] cursor-pointer">
                        <span>Pause</span>
                    </button>

                    <button id="btn-end-day-now" type="button" title="Close Shop Early"
                        class="inline-flex px-2 sm:px-2.5 py-1.5 rounded-xl text-[10.5px] sm:text-[11px] font-extrabold border border-[#1E3A8A] bg-[#1E293B] text-[#BFDBFE] hover:bg-[#1E3A8A] cursor-pointer">
                        End Day
                    </button>

                    <div class="flex items-center gap-1.5 bg-[#1E293B] border border-[#3B82F6] px-2.5 py-1 rounded-xl">
                        <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true">
                            <circle cx="12" cy="12" r="9.5" fill="#F5B82E" stroke="#9C6500" stroke-width="1.8"/>
                            <circle cx="12" cy="12" r="6.3" fill="#FFE07D" stroke="#C98708" stroke-width="1.2"/>
                            <path d="M12 8v8" stroke="#8C5800" stroke-width="1.8" stroke-linecap="round"/>
                        </svg>
                        <span id="hud-coins" class="font-display font-bold text-sm sm:text-base text-[#FDE073]">125</span>
                    </div>

                    <button id="btn-toggle-sound" type="button"
                        class="px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border border-[#2563EB] bg-[#1E3A8A] text-white hover:bg-[#2563EB] cursor-pointer flex items-center gap-1">
                        <span>ASMR</span>
                    </button>

                    <button id="btn-reset-game" type="button" title="Reset Progress"
                        class="p-1.5 rounded-xl border border-[#1E3A8A] bg-[#1E293B] text-[#93C5FD] hover:text-white cursor-pointer">
                        <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4" aria-hidden="true">
                            <path d="M4.5 12a7.5 7.5 0 1 1 2.2 5.3M4.5 12V7.5M4.5 12H9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
            </header>

            <!-- 2. ILLUSTRATED BLUE SHOP SCENE & STANDING CUSTOMER -->
            <div class="relative flex-none h-[36%] sm:h-[40%] lg:h-[43%] min-h-[190px] max-h-[330px] w-full overflow-hidden bg-[#1E3A8A]">
                <div id="scene-backdrop" class="absolute inset-0"></div>

                <div class="absolute top-2.5 left-2.5 right-2.5 z-10 flex items-start justify-between gap-2 pointer-events-none">
                    <div id="customer-queue-pills" class="flex items-center gap-1.5 pointer-events-auto"></div>
                    <div class="flex items-center gap-1.5 pointer-events-auto">
                        <button id="btn-scene-event-pill" type="button"
                            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-[#0F172A]/85 text-white border border-[#60A5FA]/50 shadow-sm hover:bg-[#1E3A8A] cursor-pointer">
                            <span id="scene-event-dot" class="w-2 h-2 rounded-full bg-[#38BDF8]"></span>
                            <span id="scene-event-label">Sunny Sky</span>
                        </button>
                        <div id="auto-cashier-widget"></div>
                    </div>
                </div>

                <div id="active-customer-stage" class="absolute inset-x-0 bottom-0 z-10 px-3 sm:px-6 flex items-end justify-center gap-2 sm:gap-4"></div>

                <!-- PAUSE OVERLAY OVER SHOP SCENE -->
                <div id="shop-paused-overlay" class="hidden absolute inset-0 z-20 bg-[#0B132B]/75 backdrop-blur-xs flex items-center justify-center p-4">
                    <div class="bg-[#F8FBFF] border-2 border-[#2563EB] rounded-2xl px-5 py-4 text-center max-w-xs w-full shadow-xl">
                        <div class="text-[10px] font-extrabold uppercase tracking-widest text-[#2563EB]">Shop Paused</div>
                        <h3 class="font-display font-bold text-lg text-[#0F172A] mt-0.5">Time &amp; Buyers Frozen</h3>
                        <p class="text-[11px] font-semibold text-[#475569] mt-1">You can still browse Catalog, Upgrades, or test Squishies while paused.</p>
                        <button id="btn-resume-shop" type="button"
                            class="btn-tactile btn-primary-blue w-full mt-3 py-2.5 px-4 rounded-xl text-xs font-extrabold cursor-pointer">
                            Resume Shop
                        </button>
                    </div>
                </div>
            </div>

            <!-- 3. BLUE BOUTIQUE COUNTER LIP & RACK FILTER BAR -->
            <div class="blue-counter-lip flex-none px-3 sm:px-5 py-2 flex items-center justify-between gap-2 z-10">
                <div class="flex items-center gap-1.5 overflow-x-auto">
                    <button type="button" data-rack-view="all"
                        class="rack-view-btn px-2.5 sm:px-3 py-1 rounded-lg text-xs font-extrabold bg-white text-[#1E3A8A] shadow-2xs cursor-pointer shrink-0">
                        Display Table <span id="main-shelf-count" class="ml-0.5 opacity-80">(3/6)</span>
                    </button>
                    <button type="button" data-rack-view="glass" id="btn-rack-glass"
                        class="rack-view-btn px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold bg-[#1E3A8A]/75 text-[#DBEAFE] hover:bg-[#1E3A8A] cursor-pointer flex items-center gap-1 shrink-0">
                        <span>Glass Case</span>
                    </button>
                    <button type="button" id="btn-daily-missions"
                        class="px-2.5 sm:px-3 py-1 rounded-lg text-xs font-extrabold bg-[#0F172A]/85 text-[#93C5FD] border border-[#60A5FA]/45 hover:bg-[#0F172A] cursor-pointer flex items-center gap-1 shrink-0">
                        <span>Quests</span>
                        <span id="missions-pill-count" class="px-1.5 py-0.2 rounded-full bg-[#2563EB] text-white text-[10px]">0/3</span>
                    </button>
                </div>
                <span id="hud-save-status" class="hidden sm:inline text-[11px] font-bold text-[#DBEAFE] shrink-0">Saved</span>
            </div>

            <!-- 4. PASTEL BLUE COUNTER DISPLAY RACK & GLASS SHOWCASE -->
            <div class="blue-counter-surface flex-1 min-h-0 overflow-y-auto thin-scroll p-3 sm:p-4 space-y-3.5">
                <div id="glass-case-section"></div>
                <div id="main-shelves-wrap">
                    <div id="main-shelves-grid" class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3"></div>
                </div>
            </div>

            <!-- 5. MOBILE THUMB NAVIGATION BAR (ENGLISH) -->
            <nav class="lg:hidden flex-none bg-[#0F172A] border-t-2 border-[#1E3A8A] px-2 pt-1.5 pb-safe grid grid-cols-3 gap-2 z-20">
                <button type="button" data-mobile-open="stock"
                    class="relative flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#1E293B] text-white active:bg-[#334155] font-extrabold text-xs cursor-pointer">
                    <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4 text-[#60A5FA]" aria-hidden="true">
                        <path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5v-9z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                    </svg>
                    <span>Stock</span>
                    <span id="mobile-stock-badge" class="px-1.5 py-0.2 rounded-full bg-[#2563EB] text-white text-[10px] font-extrabold">0</span>
                </button>

                <button type="button" data-mobile-open="supplier"
                    class="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#2563EB] text-white active:bg-[#1D4ED8] font-extrabold text-xs shadow-[0_2px_0_#1E3A8A] cursor-pointer">
                    <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4" aria-hidden="true">
                        <rect x="6" y="2.5" width="12" height="19" rx="2.5" stroke="currentColor" stroke-width="2"/>
                        <circle cx="12" cy="18.5" r="1" fill="currentColor"/>
                    </svg>
                    <span>Shop (50)</span>
                </button>

                <button type="button" data-mobile-open="upgrades"
                    class="relative flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#1E293B] text-white active:bg-[#334155] font-extrabold text-xs cursor-pointer">
                    <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4 text-[#38BDF8]" aria-hidden="true">
                        <path d="M12 4l6.5 6.5h-4v8.5h-5v-8.5h-4L12 4z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
                    </svg>
                    <span>Upgrade</span>
                    <span id="mobile-upgrade-dot" class="hidden w-2.5 h-2.5 rounded-full bg-[#FBBF24] ring-2 ring-[#0F172A]"></span>
                </button>
            </nav>
        </section>

        <!-- ================= RIGHT STAGE / MOBILE SLIDE-UP: "BLUESQUISH SUPPLIER APP" ================= -->
        <div id="phone-backdrop" class="hidden lg:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-[2px]"></div>

        <aside id="phone-drawer"
            class="fixed inset-x-0 bottom-0 h-[85dvh] rounded-t-3xl z-40 translate-y-full transition-transform duration-250 ease-out
                   lg:static lg:translate-y-0 lg:h-full lg:w-[410px] xl:w-[430px] lg:rounded-none lg:border-l-2 lg:border-[#1E3A8A]
                   phone-frame flex flex-col overflow-hidden shadow-2xl">

            <div class="flex-none h-7 px-4 bg-white flex items-center justify-between text-[11px] font-bold text-[#0F172A] border-b border-[#E2E8F0]">
                <div class="flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-[#2563EB]"></span>
                    <span id="phone-clock">09.00</span>
                    <span class="text-[#64748B] font-semibold">• BlueNet 5G</span>
                </div>
                <div class="flex items-center gap-2">
                    <span class="text-[10px] font-extrabold text-[#334155]">5G</span>
                    <span class="batt-pill">96</span>
                </div>
            </div>

            <div class="flex-none bg-white px-4 py-2.5 flex items-center justify-between gap-2 border-b border-[#E2E8F0]">
                <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-9 h-9 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center font-display font-bold text-base shrink-0">
                        BS
                    </div>
                    <div class="min-w-0">
                        <div class="font-extrabold text-sm text-[#0F172A] truncate leading-tight">BlueSquish Supplier</div>
                        <div class="text-[11px] text-[#2563EB] font-semibold flex items-center gap-1">
                            <span id="phone-level-badge">Lv.1 • 4/50 Unlocked</span>
                            <span class="text-[#94A3B8]">•</span>
                            <span class="text-[#64748B]">Coins: <strong id="phone-coins" class="text-[#B45309]">125</strong></span>
                        </div>
                    </div>
                </div>

                <button id="btn-close-phone" type="button"
                    class="lg:hidden px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-[#1E40AF] hover:bg-[#DBEAFE] text-xs font-extrabold cursor-pointer">
                    Close ✕
                </button>
            </div>

            <div class="flex-none grid grid-cols-3 bg-white border-b border-[#E2E8F0]">
                <button type="button" data-dock-tab="stock" class="phone-tab-btn active py-2.5 px-2 text-xs sm:text-[13px] flex items-center justify-center gap-1.5 cursor-pointer">
                    <span>Stock</span>
                    <span id="tab-stock-count" class="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-[#2563EB] text-white">0</span>
                </button>
                <button type="button" data-dock-tab="supplier" class="phone-tab-btn py-2.5 px-2 text-xs sm:text-[13px] flex items-center justify-center gap-1 cursor-pointer">
                    <span>Catalog (50)</span>
                </button>
                <button type="button" data-dock-tab="upgrades" class="phone-tab-btn relative py-2.5 px-2 text-xs sm:text-[13px] flex items-center justify-center gap-1 cursor-pointer">
                    <span>Upgrade</span>
                    <span id="tab-upgrade-dot" class="hidden w-2 h-2 rounded-full bg-[#F59E0B]"></span>
                </button>
            </div>

            <div id="dock-content" class="flex-1 min-h-0 overflow-y-auto thin-scroll p-3 pb-safe space-y-2.5 bg-[#F1F5F9]"></div>
        </aside>

        <!-- ================= FLOATING COIN & TOAST FEEDBACK ================= -->
        <div id="floating-coins-layer" class="fixed top-16 left-1/2 -translate-x-1/2 z-50 pointer-events-none flex flex-col items-center gap-1"></div>
        <div id="toast-layer" class="fixed top-14 left-3 right-3 sm:left-auto sm:right-5 sm:w-80 z-50 flex flex-col items-center sm:items-end gap-1.5 pointer-events-none"></div>

        <!-- ================= DAILY EVENT & MISSIONS MODAL ================= -->
        <div id="daily-missions-modal" class="hidden fixed inset-0 z-50 bg-[#0B132B]/75 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div class="bg-[#F8FBFF] border-t-[3px] sm:border-[3px] border-[#1E3A8A] rounded-t-3xl sm:rounded-2xl max-w-md w-full shadow-2xl overflow-hidden max-h-[90dvh] flex flex-col">
                <div class="flex-none px-4 py-3 bg-[#1E3A8A] text-white flex items-center justify-between gap-2">
                    <div>
                        <span id="missions-modal-day-label" class="text-[10px] font-extrabold uppercase tracking-wider text-[#93C5FD]">Day 1 • Shop Bulletin</span>
                        <h3 class="font-display font-bold text-lg leading-tight">Daily Event &amp; Missions</h3>
                    </div>
                    <button id="missions-close-btn" type="button"
                        class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white font-bold cursor-pointer">
                        ✕
                    </button>
                </div>

                <div class="flex-1 overflow-y-auto thin-scroll p-4 space-y-4">
                    <!-- Today's Shop Event & Visual Atmosphere Card -->
                    <div id="daily-event-card" class="rounded-2xl border-2 border-[#3B82F6] bg-white p-3.5 shadow-2xs"></div>

                    <!-- 3 Daily Quests -->
                    <div>
                        <div class="flex items-center justify-between mb-2">
                            <h4 class="text-xs font-extrabold uppercase tracking-wider text-[#1E3A8A]">Today's Missions</h4>
                            <span id="missions-modal-progress" class="text-xs font-extrabold text-[#2563EB]">0/3 Done</span>
                        </div>
                        <div id="daily-missions-list" class="space-y-2.5"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= INTERACTIVE 8-STYLE SQUISH TEST STUDIO MODAL (BLUE & ENGLISH) ================= -->
        <div id="squish-modal" class="hidden fixed inset-0 z-50 bg-[#0B132B]/75 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div class="bg-[#F8FBFF] border-t-[3px] sm:border-[3px] border-[#1E3A8A] rounded-t-3xl sm:rounded-2xl max-w-md w-full shadow-2xl overflow-hidden max-h-[96dvh] flex flex-col">
                <div class="flex-none px-4 py-2.5 bg-[#EFF6FF] border-b border-[#BFDBFE] flex items-center justify-between gap-2">
                    <div class="min-w-0">
                        <div class="flex items-center gap-2">
                            <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#2563EB] text-white">Squish Test Studio</span>
                            <div id="squish-asmr-waves" class="asmr-waves" title="ASMR Foam Audio">
                                <span></span><span></span><span></span><span></span><span></span>
                            </div>
                        </div>
                        <h3 id="squish-modal-title" class="font-display font-bold text-base sm:text-lg text-[#0F172A] truncate mt-0.5">Squishy</h3>
                    </div>
                    <button id="squish-close-btn" type="button" aria-label="Close"
                        class="px-3 py-1.5 rounded-xl bg-white text-[#1E3A8A] hover:bg-[#DBEAFE] border border-[#93C5FD] text-xs font-extrabold cursor-pointer">
                        Close ✕
                    </button>
                </div>

                <div class="flex-1 min-h-0 overflow-y-auto thin-scroll p-3 sm:p-4 space-y-2.5 pb-safe">

                    <!-- 8 SQUISH STYLES SELECTOR GRID -->
                    <div class="bg-[#EFF6FF] p-1.5 rounded-xl border border-[#BFDBFE]">
                        <div class="flex items-center justify-between px-1 mb-1">
                            <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#1E40AF]">8 Squish Styles:</span>
                            <span id="squish-combo-tag" class="text-[10px] font-extrabold text-[#0284C7]">0/8 Styles Tried</span>
                        </div>
                        <div id="squish-mode-bar" class="grid grid-cols-4 gap-1">
                            <button type="button" data-squish-mode="poke" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-extrabold bg-[#2563EB] text-white cursor-pointer">Poke</button>
                            <button type="button" data-squish-mode="pinch" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#1E3A8A] cursor-pointer">Pinch</button>
                            <button type="button" data-squish-mode="fist" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#1E3A8A] cursor-pointer">Squeeze</button>
                            <button type="button" data-squish-mode="stretch" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#1E3A8A] cursor-pointer">Stretch</button>
                            <button type="button" data-squish-mode="roll" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#1E3A8A] cursor-pointer">Roll</button>
                            <button type="button" data-squish-mode="twist" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#1E3A8A] cursor-pointer">Twist</button>
                            <button type="button" data-squish-mode="smash" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#1E3A8A] cursor-pointer">Smash</button>
                            <button type="button" data-squish-mode="shake" class="squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#1E3A8A] cursor-pointer">Jiggle</button>
                        </div>
                    </div>

                    <!-- Tactile Blue Studio Testing Pad Canvas -->
                    <div class="relative rounded-xl overflow-hidden border-2 border-[#60A5FA] bg-[#DBEAFE] select-none touch-none shadow-inner">
                        <canvas id="squish-canvas" width="420" height="270" class="w-full h-[195px] sm:h-[220px] block cursor-grab active:cursor-grabbing touch-none"></canvas>
                        <div id="squish-mode-hint" class="pointer-events-none absolute top-2 left-2 right-20 bg-[#0F172A]/80 text-white text-[10.5px] font-bold px-2.5 py-1 rounded-lg leading-snug">
                            Tap or hold multiple spots to poke!
                        </div>
                        <button id="btn-squish-reset-shape" type="button"
                            class="absolute top-2 right-2 bg-white/95 hover:bg-white text-[#1E3A8A] border border-[#93C5FD] text-[10.5px] font-extrabold px-2 py-1 rounded-lg shadow-2xs cursor-pointer">
                            Reset
                        </button>
                    </div>

                    <div id="squish-modal-badges" class="flex flex-wrap gap-1.5"></div>
                    <p id="squish-modal-subtitle" class="text-xs text-[#475569] leading-relaxed"></p>

                    <div class="grid grid-cols-2 gap-2.5 bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-2.5">
                        <div>
                            <div class="flex items-center justify-between text-[11px] font-bold text-[#1E3A8A]">
                                <span>Squish Depth</span>
                                <span id="squish-depth-val" class="text-[#2563EB] font-extrabold">0%</span>
                            </div>
                            <div class="mt-1.5 h-2 bg-[#DBEAFE] rounded-full overflow-hidden">
                                <div id="squish-depth-fill" class="h-full bg-[#2563EB] rounded-full transition-[width] duration-75" style="width: 0%"></div>
                            </div>
                        </div>
                        <div class="border-l border-[#BFDBFE] pl-3">
                            <div class="text-[11px] font-bold text-[#1E3A8A]">Slow-Rise Time</div>
                            <div id="squish-rise-timer" class="font-display font-bold text-base text-[#0F172A] leading-tight mt-0.5">0.00s</div>
                        </div>
                        <div id="squish-rise-status" class="col-span-2 text-[11px] font-bold text-[#1D4ED8] pt-1.5 border-t border-[#DBEAFE]">
                            Pick any of the 8 squish styles above and press the squishy!
                        </div>
                    </div>

                    <div id="squish-context-info"></div>

                    <div class="flex items-center gap-2 pt-0.5">
                        <button type="button" id="squish-secondary-close"
                            class="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-[#E2E8F0] text-[#334155] hover:bg-[#CBD5E1] cursor-pointer">
                            Back
                        </button>
                        <button id="squish-primary-cta" type="button"
                            class="btn-tactile btn-primary-blue flex-1 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold disabled:opacity-45 cursor-pointer">
                            Confirm
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
