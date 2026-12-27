import {
    AMBIENCE_LEVELS,
    AUTO_CASHIER_LEVELS,
    BRANDS,
    GLASS_CASE_LEVELS,
    PLAYER_LEVELS,
    RARITIES,
    RISE_TIERS,
    SCENTS,
    SHOP_LEVELS,
    SIZES,
    SQUISHY_CATALOG,
    SQUISH_MODES,
    evaluateMatch,
    generateCustomer,
    getLevelInfoByXp,
    getSquishyById,
} from './catalog';
import { audioEngine } from './audio';
import {
    ICONS,
    renderCustomerHoldingSquishy,
    renderCustomerMiniAvatar,
    renderShopBackdropSvg,
    renderStandingCustomerSvg,
} from './icons';
import { SquishTestController, getSquishyThumbnail } from './squishRenderer';

const STORAGE_KEY = 'shopkins_squishy_state_v2';
const PLAYER_KEY_STORAGE = 'shopkins_squishy_player_key';

function getOrCreatePlayerKey() {
    let key = localStorage.getItem(PLAYER_KEY_STORAGE);
    if (!key || key.length < 8) {
        key = `sq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem(PLAYER_KEY_STORAGE, key);
    }
    return key;
}

function createInitialState() {
    return {
        shopName: 'Lapak Pinggir Jalan',
        coins: 125,
        xp: 0,
        day: 1,
        dayProgress: 0, // Starts at 09:00 -> closes & pauses at 100 (21:00)
        dayClosed: false,
        reputation: 1.0,
        combo: 0,
        todayStats: {
            sold: 0,
            earned: 0,
            xp: 0,
        },
        upgrades: {
            shopLevel: 1,
            glassLevel: 0,
            autoCashierLevel: 0,
            ambienceLevel: 0,
        },
        inventory: {
            klepon_pandan: 1,
            pisang_susu: 1,
            pao_kucing_matcha: 1,
        },
        shelves: [
            { itemId: 'roti_stroberi', squishedDemo: false, multiStyleDemo: false },
            { itemId: 'donat_vanilla', squishedDemo: false, multiStyleDemo: false },
            null,
            null,
        ],
        glassShelves: [],
        stats: {
            totalSold: 0,
            totalEarned: 0,
            perfectSales: 0,
            squishTests: 0,
        },
        soundEnabled: true,
    };
}

export class ShopkinsSquishyGame {
    constructor() {
        this.playerKey = getOrCreatePlayerKey();
        this.state = createInitialState();
        this.hasExistingSave = false;
        this.isStarted = false;

        this.customers = [];
        this.selectedCustomerUid = null;
        this.activeTab = 'stock';
        this.supplierFilter = 'all';
        this.rackView = 'all';
        this.mobilePhoneOpen = false;
        this.activeSquishMode = 'poke';

        this.spawnTimer = 1.4;
        this.autoCashierProgress = 0;
        this.saveTimeout = null;
        this.saveStatus = 'Tersimpan';
        this.lastBackdropBucket = -1;

        this.squishModalContext = null;
        this.squishController = null;
        this.customerInspecting = null;

        this.isStaticHost = Boolean(window.__STATIC_PAGES__) || window.location.hostname.endsWith('github.io');
        this.csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';
    }

    async init() {
        this._cacheElements();
        this._bindGlobalEvents();
        this._initSquishStudio();

        await this._loadGame();
        this._syncShelfCapacities();
        audioEngine.setEnabled(this.state.soundEnabled);

        if (this.customers.length === 0 && !this.state.dayClosed) {
            this._spawnCustomer(true);
        }

        this._renderStartScreenInfo();
        this.renderAll();
        this._startGameLoop();
    }

    _cacheElements() {
        this.el = {
            startScreen: document.getElementById('start-screen'),
            startSaveSummary: document.getElementById('start-save-summary'),
            btnStartPlay: document.getElementById('btn-start-play'),

            dayEndModal: document.getElementById('day-end-modal'),
            dayEndTitle: document.getElementById('day-end-title'),
            dayEndSold: document.getElementById('day-end-sold'),
            dayEndCoins: document.getElementById('day-end-coins'),
            dayEndXp: document.getElementById('day-end-xp'),
            dayEndLevelLabel: document.getElementById('day-end-level-label'),
            dayEndXpLabel: document.getElementById('day-end-xp-label'),
            dayEndXpBar: document.getElementById('day-end-xp-bar'),
            dayEndNextUnlock: document.getElementById('day-end-next-unlock'),
            btnDayEndShop: document.getElementById('btn-day-end-shop'),
            btnDayEndNext: document.getElementById('btn-day-end-next'),
            btnEndDayNow: document.getElementById('btn-end-day-now'),

            shopStage: document.getElementById('shop-stage'),
            playerLevelBadge: document.getElementById('hud-player-level'),
            xpBar: document.getElementById('hud-xp-bar'),
            xpText: document.getElementById('hud-xp-text'),
            shopNameBadge: document.getElementById('hud-shop-name'),
            coins: document.getElementById('hud-coins'),
            phoneCoins: document.getElementById('phone-coins'),
            phoneLevelBadge: document.getElementById('phone-level-badge'),
            reputation: document.getElementById('hud-reputation'),
            comboWrap: document.getElementById('hud-combo-wrap'),
            combo: document.getElementById('hud-combo'),
            day: document.getElementById('hud-day'),
            clock: document.getElementById('hud-clock'),
            phoneClock: document.getElementById('phone-clock'),
            soundBtn: document.getElementById('btn-toggle-sound'),
            saveStatus: document.getElementById('hud-save-status'),
            resetBtn: document.getElementById('btn-reset-game'),

            sceneBackdrop: document.getElementById('scene-backdrop'),
            customerQueuePills: document.getElementById('customer-queue-pills'),
            activeCustomerStage: document.getElementById('active-customer-stage'),
            autoCashierWidget: document.getElementById('auto-cashier-widget'),

            rackViewBtns: document.querySelectorAll('[data-rack-view]'),
            btnRackGlass: document.getElementById('btn-rack-glass'),
            mainShelvesWrap: document.getElementById('main-shelves-wrap'),
            mainShelvesGrid: document.getElementById('main-shelves-grid'),
            mainShelfCount: document.getElementById('main-shelf-count'),
            glassCaseSection: document.getElementById('glass-case-section'),

            mobileNavBtns: document.querySelectorAll('[data-mobile-open]'),
            mobileStockBadge: document.getElementById('mobile-stock-badge'),
            mobileUpgradeDot: document.getElementById('mobile-upgrade-dot'),
            phoneBackdrop: document.getElementById('phone-backdrop'),
            phoneDrawer: document.getElementById('phone-drawer'),
            btnClosePhone: document.getElementById('btn-close-phone'),

            tabButtons: document.querySelectorAll('[data-dock-tab]'),
            dockContent: document.getElementById('dock-content'),
            stockBadgeCount: document.getElementById('tab-stock-count'),
            upgradeDot: document.getElementById('tab-upgrade-dot'),

            toastLayer: document.getElementById('toast-layer'),
            floatingCoinsLayer: document.getElementById('floating-coins-layer'),

            squishModal: document.getElementById('squish-modal'),
            squishCanvas: document.getElementById('squish-canvas'),
            squishModeBtns: document.querySelectorAll('[data-squish-mode]'),
            squishModeHint: document.getElementById('squish-mode-hint'),
            squishComboTag: document.getElementById('squish-combo-tag'),
            btnSquishResetShape: document.getElementById('btn-squish-reset-shape'),
            squishTitle: document.getElementById('squish-modal-title'),
            squishSubtitle: document.getElementById('squish-modal-subtitle'),
            squishBadges: document.getElementById('squish-modal-badges'),
            squishDepthFill: document.getElementById('squish-depth-fill'),
            squishDepthVal: document.getElementById('squish-depth-val'),
            squishRiseTimer: document.getElementById('squish-rise-timer'),
            squishRiseStatus: document.getElementById('squish-rise-status'),
            squishWaveBars: document.getElementById('squish-asmr-waves'),
            squishContextInfo: document.getElementById('squish-context-info'),
            squishPrimaryCta: document.getElementById('squish-primary-cta'),
            squishCloseBtn: document.getElementById('squish-close-btn'),
            squishSecondaryClose: document.getElementById('squish-secondary-close'),
        };
    }

    _getPlayerLevelInfo() {
        return getLevelInfoByXp(this.state.xp || 0);
    }

    _renderStartScreenInfo() {
        const shopSpec = SHOP_LEVELS[this.state.upgrades.shopLevel - 1];
        const lvl = this._getPlayerLevelInfo();
        if (this.hasExistingSave && (this.state.stats.totalSold > 0 || this.state.day > 1)) {
            this.el.startSaveSummary.innerHTML = `Data Tersimpan: <strong>${shopSpec.name}</strong> • Lv.${lvl.level} • Hari ${this.state.day} • <strong>${this.state.coins.toLocaleString('id-ID')} Koin</strong>`;
            this.el.btnStartPlay.textContent = `LANJUTKAN HARI KE-${this.state.day}`;
        } else {
            this.el.startSaveSummary.innerHTML = `Modal awal <strong>125 Koin</strong> &amp; 5 squishy siap jual. Layani pembeli buat naik level!`;
            this.el.btnStartPlay.textContent = 'MULAI JUALAN SEKARANG';
        }
    }

    _openMobilePhone(tabName) {
        this.activeTab = tabName;
        this.mobilePhoneOpen = true;
        this.el.phoneBackdrop.classList.remove('hidden');
        this.el.phoneDrawer.classList.remove('translate-y-full');
        this._renderDockTabs();
        this._renderDockContent();
    }

    _closeMobilePhone() {
        this.mobilePhoneOpen = false;
        this.el.phoneBackdrop.classList.add('hidden');
        this.el.phoneDrawer.classList.add('translate-y-full');
    }

    _setSquishMode(modeId) {
        this.activeSquishMode = modeId;
        this.squishController?.setMode(modeId);
        const meta = SQUISH_MODES.find((m) => m.id === modeId) || SQUISH_MODES[0];
        if (this.el.squishModeHint) this.el.squishModeHint.textContent = meta.hint;
        this.el.squishModeBtns.forEach((btn) => {
            const active = btn.dataset.squishMode === modeId;
            btn.className = active
                ? 'squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-extrabold bg-[#EE4D2D] text-white shadow-2xs cursor-pointer'
                : 'squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#4A372B] hover:bg-[#FFF5EB] cursor-pointer';
        });
    }

    _triggerEndOfDay() {
        this.state.dayClosed = true;
        this.state.dayProgress = 100;
        this.customers = [];
        this.selectedCustomerUid = null;
        audioEngine.playDayEndBell();

        const lvl = this._getPlayerLevelInfo();
        this.el.dayEndTitle.textContent = `Laporan Hari ke-${this.state.day}`;
        this.el.dayEndSold.textContent = String(this.state.todayStats.sold);
        this.el.dayEndCoins.textContent = `+${this.state.todayStats.earned.toLocaleString('id-ID')}`;
        this.el.dayEndXp.textContent = `+${this.state.todayStats.xp} XP`;
        this.el.dayEndLevelLabel.textContent = `Level ${lvl.level} — ${lvl.title}`;
        this.el.dayEndXpLabel.textContent = lvl.isMax ? 'Level Maksimal!' : `${lvl.xpInLevel}/${lvl.xpNeededForNext} XP`;
        this.el.dayEndXpBar.style.width = `${lvl.progressPct}%`;
        this.el.dayEndNextUnlock.textContent = lvl.isMax
            ? 'Semua 50 squishy sudah terbuka!'
            : `Target Lv.${lvl.level + 1}: ${lvl.nextUnlockSummary} (+${lvl.nextRewardCoins} Koin bonus)`;
        this.el.btnDayEndNext.textContent = `Buka Lapak Hari ke-${this.state.day + 1} →`;

        this.el.dayEndModal.classList.remove('hidden');
        this.renderAll();
        this._scheduleSave();
    }

    _startNextDay() {
        this.state.day += 1;
        this.state.dayProgress = 0;
        this.state.dayClosed = false;
        this.state.todayStats = { sold: 0, earned: 0, xp: 0 };
        this.spawnTimer = 1.0;

        this.el.dayEndModal.classList.add('hidden');
        audioEngine.playShopBell();
        this._spawnCustomer(false);
        this._showToast(`Selamat pagi! Lapak Hari ke-${this.state.day} resmi dibuka.`, 'success');
        this.renderAll();
        this._scheduleSave();
    }

    _bindGlobalEvents() {
        this.el.btnStartPlay?.addEventListener('click', () => {
            this.isStarted = true;
            audioEngine.init();
            this.el.startScreen.classList.add('hidden');
            if (this.state.dayClosed) {
                this._triggerEndOfDay();
            } else {
                audioEngine.playShopBell();
            }
        });

        this.el.btnEndDayNow?.addEventListener('click', () => {
            if (!this.state.dayClosed) this._triggerEndOfDay();
        });

        this.el.btnDayEndNext?.addEventListener('click', () => this._startNextDay());

        this.el.btnDayEndShop?.addEventListener('click', () => {
            this.el.dayEndModal.classList.add('hidden');
            this._openMobilePhone('supplier');
        });

        this.el.soundBtn?.addEventListener('click', () => {
            this.state.soundEnabled = !this.state.soundEnabled;
            audioEngine.setEnabled(this.state.soundEnabled);
            if (this.state.soundEnabled) audioEngine.playPop(1.2);
            this._renderHud();
            this._scheduleSave();
        });

        this.el.resetBtn?.addEventListener('click', async () => {
            if (!window.confirm('Ulang dari Lapak Pinggir Jalan (Hari 1, Level 1)? Progres saat ini akan dihapus.')) {
                return;
            }
            this.state = createInitialState();
            this.customers = [];
            this.selectedCustomerUid = null;
            this.autoCashierProgress = 0;
            this.rackView = 'all';
            this.el.dayEndModal.classList.add('hidden');
            localStorage.removeItem(STORAGE_KEY);
            if (!this.isStaticHost) {
                try {
                    await fetch('/api/game/reset', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-CSRF-TOKEN': this.csrfToken,
                            'Accept': 'application/json',
                        },
                        body: JSON.stringify({ player_key: this.playerKey }),
                    });
                } catch (_) {}
            }
            this._spawnCustomer(true);
            this.renderAll();
            this._showToast('Warung dimulai ulang dari Lapak Pinggir Jalan!', 'info');
        });

        this.el.squishModeBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                audioEngine.playPop(1.15);
                this._setSquishMode(btn.dataset.squishMode);
            });
        });

        this.el.btnSquishResetShape?.addEventListener('click', () => {
            audioEngine.playPop(1.25);
            this.squishController?.resetDeformation();
        });

        this.el.mobileNavBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                audioEngine.playPop(1.08);
                this._openMobilePhone(btn.dataset.mobileOpen);
            });
        });

        this.el.btnClosePhone?.addEventListener('click', () => {
            this._closeMobilePhone();
            if (this.state.dayClosed) {
                this.el.dayEndModal.classList.remove('hidden');
            }
        });
        this.el.phoneBackdrop?.addEventListener('click', () => {
            this._closeMobilePhone();
            if (this.state.dayClosed) {
                this.el.dayEndModal.classList.remove('hidden');
            }
        });

        this.el.tabButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                this.activeTab = btn.dataset.dockTab;
                audioEngine.playPop(1.05);
                this._renderDockTabs();
                this._renderDockContent();
            });
        });

        this.el.rackViewBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                this.rackView = btn.dataset.rackView;
                audioEngine.playPop(1.05);
                this._renderRackViewTabs();
                this._renderShelves();
                this._renderGlassCase();
            });
        });

        this.el.squishCloseBtn?.addEventListener('click', () => this.closeSquishModal());
        this.el.squishSecondaryClose?.addEventListener('click', () => this.closeSquishModal());
        this.el.squishModal?.addEventListener('click', (e) => {
            if (e.target === this.el.squishModal) this.closeSquishModal();
        });

        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (!this.el.squishModal.classList.contains('hidden')) {
                    this.closeSquishModal();
                } else if (this.mobilePhoneOpen) {
                    this._closeMobilePhone();
                }
            }
        });

        this.el.customerQueuePills.addEventListener('click', (e) => {
            const pill = e.target.closest('[data-customer-uid]');
            if (pill) {
                this.selectedCustomerUid = pill.dataset.customerUid;
                audioEngine.playPop(1.12);
                this._renderCustomers();
                this._renderShelves();
                this._renderGlassCase();
            }
        });

        const handleShelfZoneClick = (e, zone) => {
            const actionBtn = e.target.closest('[data-slot-action]');
            if (actionBtn) {
                e.stopPropagation();
                this._handleSlotAction(zone, Number(actionBtn.dataset.slotIndex), actionBtn.dataset.slotAction);
                return;
            }
            const slotEl = e.target.closest('[data-slot-index]');
            if (slotEl) {
                this._handleEmptyOrOccupiedSlotTap(zone, Number(slotEl.dataset.slotIndex));
            }
        };

        this.el.mainShelvesGrid.addEventListener('click', (e) => handleShelfZoneClick(e, 'main'));
        this.el.glassCaseSection.addEventListener('click', (e) => {
            if (e.target.closest('[data-jump-upgrades]')) {
                this._openMobilePhone('upgrades');
                return;
            }
            handleShelfZoneClick(e, 'glass');
        });

        this.el.dockContent.addEventListener('click', (e) => {
            const filterBtn = e.target.closest('[data-supplier-filter]');
            if (filterBtn) {
                this.supplierFilter = filterBtn.dataset.supplierFilter;
                this._renderDockContent();
                return;
            }

            const buyBtn = e.target.closest('[data-buy-id]');
            if (buyBtn) {
                this._buyFromSupplier(buyBtn.dataset.buyId, Number(buyBtn.dataset.buyQty || 1));
                return;
            }

            const testBtn = e.target.closest('[data-squish-test-id]');
            if (testBtn) {
                this.openSquishModal({
                    mode: testBtn.dataset.testMode || 'supplier',
                    itemId: testBtn.dataset.squishTestId,
                });
                return;
            }

            const placeBtn = e.target.closest('[data-place-item]');
            if (placeBtn) {
                const zone = placeBtn.dataset.placeZone || 'main';
                const ok = this._placeInventoryItem(placeBtn.dataset.placeItem, zone);
                if (ok && this.mobilePhoneOpen && Object.keys(this.state.inventory).length === 0) {
                    this._closeMobilePhone();
                }
                return;
            }

            if (e.target.closest('[data-auto-arrange]')) {
                this._autoArrangeAll();
                if (this.mobilePhoneOpen) this._closeMobilePhone();
                return;
            }

            if (e.target.closest('[data-jump-supplier]')) {
                this.activeTab = 'supplier';
                this._renderDockTabs();
                this._renderDockContent();
                return;
            }

            const upgBtn = e.target.closest('[data-upgrade-key]');
            if (upgBtn) {
                this._purchaseUpgrade(upgBtn.dataset.upgradeKey);
            }
        });
    }

    _initSquishStudio() {
        this.squishController = new SquishTestController(this.el.squishCanvas, {
            audioEngine,
            onTelemetry: (t) => this._updateSquishTelemetry(t),
        });
    }

    async _loadGame() {
        let loaded = null;
        if (!this.isStaticHost) {
            try {
                const res = await fetch(`/api/game/load?player_key=${encodeURIComponent(this.playerKey)}`, {
                    headers: { 'Accept': 'application/json' },
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data.found && data.state) loaded = data.state;
                }
            } catch (_) {}
        }

        if (!loaded) {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (raw) loaded = JSON.parse(raw);
            } catch (_) {}
        }

        if (loaded && typeof loaded === 'object') {
            this.hasExistingSave = true;
            const fresh = createInitialState();
            this.state = {
                ...fresh,
                ...loaded,
                todayStats: { ...fresh.todayStats, ...(loaded.todayStats || {}) },
                upgrades: { ...fresh.upgrades, ...(loaded.upgrades || {}) },
                stats: { ...fresh.stats, ...(loaded.stats || {}) },
                inventory: loaded.inventory || fresh.inventory,
                shelves: Array.isArray(loaded.shelves) ? loaded.shelves : fresh.shelves,
                glassShelves: Array.isArray(loaded.glassShelves) ? loaded.glassShelves : [],
            };
        }
    }

    _scheduleSave() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        if (this.isStaticHost) {
            this.saveStatus = 'Tersimpan di Browser';
            if (this.el.saveStatus) this.el.saveStatus.textContent = this.saveStatus;
            return;
        }
        this.saveStatus = 'Menyimpan...';
        if (this.el.saveStatus) this.el.saveStatus.textContent = this.saveStatus;

        if (this.saveTimeout) clearTimeout(this.saveTimeout);
        this.saveTimeout = setTimeout(async () => {
            try {
                const res = await fetch('/api/game/save', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': this.csrfToken,
                        'Accept': 'application/json',
                    },
                    body: JSON.stringify({
                        player_key: this.playerKey,
                        state: this.state,
                    }),
                });
                this.saveStatus = res.ok ? 'Tersimpan' : 'Tersimpan Lokal';
            } catch (_) {
                this.saveStatus = 'Tersimpan Lokal';
            }
            if (this.el.saveStatus) this.el.saveStatus.textContent = this.saveStatus;
        }, 700);
    }

    _syncShelfCapacities() {
        const shopSpec = SHOP_LEVELS[this.state.upgrades.shopLevel - 1] || SHOP_LEVELS[0];
        while (this.state.shelves.length < shopSpec.slots) this.state.shelves.push(null);
        if (this.state.shelves.length > shopSpec.slots) this.state.shelves.length = shopSpec.slots;

        const glassSpec = GLASS_CASE_LEVELS[this.state.upgrades.glassLevel] || GLASS_CASE_LEVELS[0];
        while (this.state.glassShelves.length < glassSpec.slots) this.state.glassShelves.push(null);
        if (this.state.glassShelves.length > glassSpec.slots) this.state.glassShelves.length = glassSpec.slots;
    }

    _formatGameClock(sep = ':') {
        const totalMinutes = Math.floor(9 * 60 + (Math.min(100, this.state.dayProgress) / 100) * (12 * 60));
        const hh = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
        const mm = String(totalMinutes % 60).padStart(2, '0');
        return `${hh}${sep}${mm}`;
    }

    _startGameLoop() {
        window.setInterval(() => this._tick(0.25), 250);
    }

    _tick(dt) {
        if (!this.isStarted || this.state.dayClosed) return;
        const inSquishModal = !this.el.squishModal.classList.contains('hidden');
        if (inSquishModal) return;

        // 1 game day = ~110 seconds of active shop time, then PAUSES at 21:00!
        this.state.dayProgress += dt * 0.9;
        if (this.state.dayProgress >= 100) {
            this._triggerEndOfDay();
            return;
        }

        if (this.el.clock) this.el.clock.textContent = this._formatGameClock(':');
        if (this.el.phoneClock) this.el.phoneClock.textContent = this._formatGameClock('.');

        const bucket = this.state.dayProgress >= 78 ? 2 : this.state.dayProgress >= 52 ? 1 : 0;
        if (bucket !== this.lastBackdropBucket) {
            this._renderBackdrop();
        }

        const shopSpec = SHOP_LEVELS[this.state.upgrades.shopLevel - 1];
        const ambience = AMBIENCE_LEVELS[this.state.upgrades.ambienceLevel];
        if (this.customers.length < shopSpec.maxCustomers) {
            this.spawnTimer -= dt;
            if (this.spawnTimer <= 0) {
                this._spawnCustomer(false);
                const baseInterval = 5.5 * (1 - (ambience?.spawnSpeedup || 0));
                this.spawnTimer = Math.max(2.3, baseInterval + Math.random() * 2.0);
            }
        }

        let customerLeft = false;
        for (let i = this.customers.length - 1; i >= 0; i--) {
            const c = this.customers[i];
            c.patience -= dt;
            const bar = document.querySelector(`[data-patience-bar="${c.uid}"]`);
            if (bar) {
                const pct = Math.max(0, (c.patience / c.maxPatience) * 100);
                bar.style.width = `${pct}%`;
                bar.style.backgroundColor = pct < 28 ? '#DC2626' : pct < 55 ? '#D97706' : '#16A34A';
            }
            if (c.patience <= 0) {
                this.customers.splice(i, 1);
                customerLeft = true;
                this.state.combo = 0;
                this.state.reputation = Math.max(1.0, Number((this.state.reputation - 0.1).toFixed(2)));
                audioEngine.playSoftReject();
                this._showToast(`${c.name} nggak jadi beli karena kelamaan nunggu.`, 'warn');
            }
        }

        if (customerLeft) {
            if (!this.customers.some((c) => c.uid === this.selectedCustomerUid)) {
                this.selectedCustomerUid = this.customers[0]?.uid || null;
            }
            this._renderCustomers();
            this._renderHud();
            this._renderShelves();
            this._renderGlassCase();
        }

        const cashierSpec = AUTO_CASHIER_LEVELS[this.state.upgrades.autoCashierLevel];
        if (cashierSpec && cashierSpec.level > 0) {
            const matchPair = this._findAutoCashierMatch();
            if (matchPair) {
                this.autoCashierProgress += dt;
                if (this.autoCashierProgress >= cashierSpec.intervalSec) {
                    this.autoCashierProgress = 0;
                    this._completeSale(matchPair.customer, matchPair.zone, matchPair.index, true);
                }
            } else {
                this.autoCashierProgress = Math.max(0, this.autoCashierProgress - dt * 1.5);
            }
            this._updateAutoCashierRing(cashierSpec, Boolean(matchPair));
        }
    }

    _getDisplayedStockIds() {
        const ids = [];
        this.state.shelves.forEach((s) => s && ids.push(s.itemId));
        this.state.glassShelves.forEach((s) => s && ids.push(s.itemId));
        return ids;
    }

    _spawnCustomer(isInitial = false) {
        if (this.state.dayClosed) return;
        const stockedIds = this._getDisplayedStockIds();
        const lvl = this._getPlayerLevelInfo().level;
        const customer = generateCustomer({
            playerLevel: lvl,
            glassLevel: this.state.upgrades.glassLevel,
            ambienceLevel: this.state.upgrades.ambienceLevel,
            stockedIds,
        });

        if (isInitial && this.state.stats.totalSold === 0) {
            customer.name = 'Zizi';
            customer.role = 'Squishy Hunter';
            customer.isVip = false;
            customer.requestText = 'Spill yg wangi Strawberry & slow-mo dong kak! Kalo ada yg Licensed auto bungkus!';
            customer.criteria = { scent: 'stroberi', slowRising: true };
            customer.chips = [
                { kind: 'scent', value: 'stroberi', label: 'Strawberry' },
                { kind: 'slow', value: true, label: 'Slow Rising' },
            ];
        }

        this.customers.push(customer);
        if (!this.selectedCustomerUid) {
            this.selectedCustomerUid = customer.uid;
        }
        if (!isInitial && this.isStarted) {
            audioEngine.playShopBell();
        }
        this._renderCustomers();
        this._renderShelves();
        this._renderGlassCase();
    }

    _findAutoCashierMatch() {
        for (const customer of this.customers) {
            for (const [zone, arr] of [['glass', this.state.glassShelves], ['main', this.state.shelves]]) {
                for (let i = 0; i < arr.length; i++) {
                    const slot = arr[i];
                    if (!slot) continue;
                    const squishy = getSquishyById(slot.itemId);
                    if (evaluateMatch(customer, squishy).grade === 'perfect') {
                        return { customer, zone, index: i };
                    }
                }
            }
        }
        return null;
    }

    _getSelectedCustomer() {
        return this.customers.find((c) => c.uid === this.selectedCustomerUid) || this.customers[0] || null;
    }

    _handleEmptyOrOccupiedSlotTap(zone, index) {
        const arr = zone === 'glass' ? this.state.glassShelves : this.state.shelves;
        const slot = arr[index];

        if (!slot) {
            const firstStockId = Object.keys(this.state.inventory).find((id) => this.state.inventory[id] > 0);
            if (firstStockId) {
                this.state.inventory[firstStockId] -= 1;
                if (this.state.inventory[firstStockId] <= 0) delete this.state.inventory[firstStockId];
                arr[index] = { itemId: firstStockId, squishedDemo: false, multiStyleDemo: false };
                audioEngine.playPop(zone === 'glass' ? 1.25 : 1.05);
                this.renderAll();
                this._scheduleSave();
            } else {
                this._openMobilePhone('supplier');
                this._showToast('Kardus gudang kosong! Belanja stok dulu di HP Grosir ya.', 'info');
            }
            return;
        }

        this.openSquishModal({
            mode: 'shelf',
            itemId: slot.itemId,
            zone,
            index,
        });
    }

    _handleSlotAction(zone, index, action) {
        const arr = zone === 'glass' ? this.state.glassShelves : this.state.shelves;
        const slot = arr[index];
        if (!slot) return;

        if (action === 'test') {
            this.openSquishModal({ mode: 'shelf', itemId: slot.itemId, zone, index });
            return;
        }

        if (action === 'sell') {
            const customer = this._getSelectedCustomer();
            if (!customer) {
                this._showToast('Belum ada pembeli di depan meja.', 'info');
                return;
            }
            this._completeSale(customer, zone, index, false);
            return;
        }

        if (action === 'return') {
            this.state.inventory[slot.itemId] = (this.state.inventory[slot.itemId] || 0) + 1;
            arr[index] = null;
            audioEngine.playPop(0.85);
            this.renderAll();
            this._scheduleSave();
            return;
        }

        if (action === 'move-glass' && zone === 'main') {
            const freeGlassIdx = this.state.glassShelves.findIndex((s) => s === null);
            if (freeGlassIdx === -1) {
                this._showToast('Etalase Kaca sudah penuh!', 'warn');
                return;
            }
            this.state.glassShelves[freeGlassIdx] = { ...slot };
            arr[index] = null;
            audioEngine.playPop(1.3);
            this.renderAll();
            this._scheduleSave();
        }
    }

    _completeSale(customer, zone, index, byAutoCashier = false) {
        const arr = zone === 'glass' ? this.state.glassShelves : this.state.shelves;
        const slot = arr[index];
        if (!slot) return;

        const squishy = getSquishyById(slot.itemId);
        const evalResult = evaluateMatch(customer, squishy);

        if (evalResult.grade === 'mismatch') {
            customer.patience = Math.max(4, customer.patience - 10);
            this.state.combo = 0;
            audioEngine.playSoftReject();
            this._showToast(`${customer.name}: "Bukan yang ini kak, ${evalResult.reasons[0].toLowerCase()}."`, 'warn');
            this._renderHud();
            return;
        }

        const oldLevel = this._getPlayerLevelInfo().level;

        const shopSpec = SHOP_LEVELS[this.state.upgrades.shopLevel - 1];
        const glassSpec = GLASS_CASE_LEVELS[this.state.upgrades.glassLevel];
        const cashierSpec = AUTO_CASHIER_LEVELS[this.state.upgrades.autoCashierLevel];

        let price = squishy.sellPrice * evalResult.multiplier;
        price *= 1 + (shopSpec?.priceBonus || 0);
        if (zone === 'glass') price *= 1 + (glassSpec?.priceBonus || 0.35);
        if (customer.isVip) price *= 1.35;

        let tip = Math.round(price * evalResult.tipRatio);
        if (!byAutoCashier) {
            if (slot.multiStyleDemo) {
                tip += Math.round(price * 0.28);
            } else if (slot.squishedDemo) {
                tip += Math.round(price * 0.15);
            }
        }
        if (byAutoCashier && cashierSpec?.tipBonus) tip += Math.round(price * cashierSpec.tipBonus);

        // Award Level XP per customer served!
        let earnedXp = evalResult.grade === 'perfect' ? 14 : 8;
        if (customer.isVip) earnedXp += 8;
        if (slot.multiStyleDemo && !byAutoCashier) earnedXp += 4;

        if (evalResult.grade === 'perfect') {
            this.state.combo += 1;
            tip += Math.min(25, this.state.combo * 3);
            this.state.stats.perfectSales += 1;
            const repGain = this.state.upgrades.ambienceLevel >= 2 ? 0.14 : 0.08;
            this.state.reputation = Math.min(5.0, Number((this.state.reputation + repGain).toFixed(2)));
        } else {
            this.state.combo = 0;
        }

        const totalCoins = Math.round(price + tip);
        this.state.coins += totalCoins;
        this.state.xp = (this.state.xp || 0) + earnedXp;
        this.state.stats.totalSold += 1;
        this.state.stats.totalEarned += totalCoins;
        this.state.todayStats.sold += 1;
        this.state.todayStats.earned += totalCoins;
        this.state.todayStats.xp += earnedXp;

        arr[index] = null;
        this.customers = this.customers.filter((c) => c.uid !== customer.uid);
        this.selectedCustomerUid = this.customers[0]?.uid || null;

        // Show customer physically holding and squeezing the squishy in both hands!
        if (!byAutoCashier) {
            const reactions = evalResult.grade === 'perfect'
                ? [
                    `OMG empuk bgtt!! ${squishy.name} ini worth it parah, bungkus kak!`,
                    `Gila slow rising-nya juara! Makasih banyak kak! ✨`,
                    `Gemoy polll!! Langsung masuk tas nih! ♥`,
                ]
                : [
                    `Lumayan empuk sih kak, yaudah aku ambil yg ini ya!`,
                    `Lucu juga teksturnya, oke deh check out kak!`,
                ];
            this.customerInspecting = {
                customer,
                squishy,
                reactionText: reactions[Math.floor(Math.random() * reactions.length)],
            };
            audioEngine.startSquish('pinch', 1.0);
            window.setTimeout(() => {
                audioEngine.stopSquish();
                this.customerInspecting = null;
                this._renderCustomers();
            }, 1450);
        }

        // Check Level Up!
        const newLevelInfo = this._getPlayerLevelInfo();
        if (newLevelInfo.level > oldLevel) {
            const lvlDef = PLAYER_LEVELS.find((l) => l.level === newLevelInfo.level);
            const bonus = lvlDef?.rewardCoins || 50;
            this.state.coins += bonus;
            audioEngine.playLevelUpFanfare();
            this._showToast(
                `NAIK KE LEVEL ${newLevelInfo.level}! (+${bonus} Koin) ${lvlDef?.unlockSummary || ''}`,
                'success'
            );
        } else {
            audioEngine.playCashRegister(evalResult.grade === 'perfect');
        }

        this._spawnCoinFloat(`+${totalCoins} Koin`, `+${earnedXp} XP`);

        if (newLevelInfo.level === oldLevel) {
            const bonusText = slot.multiStyleDemo && !byAutoCashier
                ? ' (+Combo ASMR!)'
                : slot.squishedDemo && !byAutoCashier
                    ? ' (+Tip Remas)'
                    : '';
            this._showToast(
                `${byAutoCashier ? '[Kasir] ' : ''}Laku! ${customer.name} beli ${squishy.name} +${totalCoins} Koin${bonusText}`,
                evalResult.grade === 'perfect' ? 'success' : 'info'
            );
        }

        this.spawnTimer = Math.min(this.spawnTimer, 1.8);
        this.renderAll();
        this._scheduleSave();
    }

    _buyFromSupplier(itemId, qty = 1) {
        const squishy = getSquishyById(itemId);
        const lvl = this._getPlayerLevelInfo().level;
        if (squishy.unlockLevel > lvl) {
            this._showToast(`Layani lebih banyak pembeli untuk naik ke Level ${squishy.unlockLevel}!`, 'warn');
            return;
        }
        const totalCost = squishy.buyPrice * qty;
        if (this.state.coins < totalCost) {
            audioEngine.playSoftReject();
            this._showToast(`Saldo kurang! Butuh ${totalCost} koin.`, 'warn');
            return;
        }

        this.state.coins -= totalCost;
        this.state.inventory[itemId] = (this.state.inventory[itemId] || 0) + qty;
        audioEngine.playPop(1.2);
        this._showToast(`Paket ${qty}× ${squishy.name} masuk ke Gudang!`, 'success');
        this.renderAll();
        this._scheduleSave();
    }

    _placeInventoryItem(itemId, preferredZone = 'main') {
        if (!this.state.inventory[itemId] || this.state.inventory[itemId] <= 0) return false;

        let targetArr = preferredZone === 'glass' ? this.state.glassShelves : this.state.shelves;
        let zoneUsed = preferredZone;
        let emptyIdx = targetArr.findIndex((s) => s === null);

        if (emptyIdx === -1 && preferredZone === 'glass') {
            targetArr = this.state.shelves;
            zoneUsed = 'main';
            emptyIdx = targetArr.findIndex((s) => s === null);
        }

        if (emptyIdx === -1) {
            this._showToast('Meja pajangan penuh! Jual dulu atau perluas lapakmu.', 'warn');
            return false;
        }

        this.state.inventory[itemId] -= 1;
        if (this.state.inventory[itemId] <= 0) delete this.state.inventory[itemId];
        targetArr[emptyIdx] = { itemId, squishedDemo: false, multiStyleDemo: false };
        audioEngine.playPop(zoneUsed === 'glass' ? 1.3 : 1.05);

        this.renderAll();
        this._scheduleSave();
        return true;
    }

    _autoArrangeAll() {
        let placed = 0;
        const itemIds = Object.keys(this.state.inventory);
        itemIds.sort((a, b) => getSquishyById(b).sellPrice - getSquishyById(a).sellPrice);

        for (const id of itemIds) {
            while ((this.state.inventory[id] || 0) > 0) {
                const glassIdx = this.state.glassShelves.findIndex((s) => s === null);
                const mainIdx = this.state.shelves.findIndex((s) => s === null);
                if (glassIdx !== -1) {
                    this.state.glassShelves[glassIdx] = { itemId: id, squishedDemo: false, multiStyleDemo: false };
                } else if (mainIdx !== -1) {
                    this.state.shelves[mainIdx] = { itemId: id, squishedDemo: false, multiStyleDemo: false };
                } else {
                    break;
                }
                this.state.inventory[id] -= 1;
                if (this.state.inventory[id] <= 0) delete this.state.inventory[id];
                placed++;
            }
        }

        if (placed > 0) {
            audioEngine.playPop(1.22);
            this._showToast(`${placed} squishy langsung dipajang ke meja!`, 'success');
            this.renderAll();
            this._scheduleSave();
        } else {
            this._showToast('Meja sudah penuh atau gudang kosong.', 'info');
        }
    }

    _purchaseUpgrade(key) {
        let cost = 0;
        let successMsg = '';

        if (key === 'shopLevel') {
            const next = SHOP_LEVELS[this.state.upgrades.shopLevel];
            if (!next) return;
            cost = next.cost;
            if (this.state.coins < cost) return this._notEnoughCoins(cost);
            this.state.coins -= cost;
            this.state.upgrades.shopLevel = next.level;
            this.state.shopName = next.name;
            this._syncShelfCapacities();
            successMsg = `Mantap! Sekarang naik kelas jadi ${next.name} (${next.slots} slot)!`;
        } else if (key === 'glassLevel') {
            const next = GLASS_CASE_LEVELS[this.state.upgrades.glassLevel + 1];
            if (!next) return;
            cost = next.cost;
            if (this.state.coins < cost) return this._notEnoughCoins(cost);
            this.state.coins -= cost;
            this.state.upgrades.glassLevel = next.level;
            this._syncShelfCapacities();
            successMsg = `${next.name} terpasang di lapak! Harga jual di kaca +${Math.round(next.priceBonus * 100)}%!`;
        } else if (key === 'autoCashierLevel') {
            const next = AUTO_CASHIER_LEVELS[this.state.upgrades.autoCashierLevel + 1];
            if (!next) return;
            cost = next.cost;
            if (this.state.coins < cost) return this._notEnoughCoins(cost);
            this.state.coins -= cost;
            this.state.upgrades.autoCashierLevel = next.level;
            this.autoCashierProgress = 0;
            successMsg = `${next.name} siap bantu jaga lapak!`;
        } else if (key === 'ambienceLevel') {
            const next = AMBIENCE_LEVELS[this.state.upgrades.ambienceLevel + 1];
            if (!next) return;
            cost = next.cost;
            if (this.state.coins < cost) return this._notEnoughCoins(cost);
            this.state.coins -= cost;
            this.state.upgrades.ambienceLevel = next.level;
            successMsg = `${next.name} dipasang! Pembeli makin betah.`;
        }

        audioEngine.playUpgradeChime();
        this._showToast(successMsg, 'success');
        this.renderAll();
        this._scheduleSave();
    }

    _notEnoughCoins(cost) {
        audioEngine.playSoftReject();
        this._showToast(`Koin belum cukup! Butuh ${cost} koin.`, 'warn');
    }

    // ==================== 8-STYLE SQUISH TEST STUDIO ====================
    openSquishModal(context) {
        const squishy = getSquishyById(context.itemId);
        const scent = SCENTS[squishy.scent];
        const rise = RISE_TIERS[squishy.rise];
        const brand = BRANDS[squishy.brand || 'common'];
        const sizeMeta = SIZES[squishy.size || 'medium'];
        const playerLvl = this._getPlayerLevelInfo().level;

        this.squishModalContext = context;
        this.state.stats.squishTests += 1;

        this.el.squishTitle.textContent = squishy.name;
        this.el.squishSubtitle.textContent = squishy.description;
        this.el.squishBadges.innerHTML = `
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-extrabold" style="background:${brand.bg};color:${brand.text}">
                ${squishy.licenseType === 'licensed' ? `★ ${brand.label} (Licensed)` : 'Common'}
            </span>
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-extrabold" style="background:${sizeMeta.bg};color:${sizeMeta.text}">
                Size ${sizeMeta.label}
            </span>
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-extrabold" style="background:${scent.softBg};color:${scent.textColor}">
                ${scent.label}
            </span>
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-extrabold" style="background:${rise.badgeBg};color:${rise.badgeText}">
                ${rise.label} (~${squishy.riseSeconds.toFixed(1)}s)
            </span>
        `;

        const customer = this._getSelectedCustomer();
        if (context.mode === 'supplier') {
            const unlocked = squishy.unlockLevel <= playerLvl;
            const canAfford = this.state.coins >= squishy.buyPrice;
            this.el.squishContextInfo.innerHTML = unlocked
                ? `<div class="text-xs font-semibold text-[#5C493E] bg-[#F7EFE4] px-3 py-2 rounded-xl">Coba 8 gaya remas ASMR (Tusuk, Cubit, Genggam, Tarik, Giling, Pelintir, Geprek, Kocok) sebelum beli!</div>`
                : `<div class="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl">Terbuka otomatis saat mencapai <strong>Level ${squishy.unlockLevel}</strong> (layani pembeli untuk dapat XP!).</div>`;
            this.el.squishPrimaryCta.textContent = unlocked ? `Beli 1× (${squishy.buyPrice} Koin)` : `Terkunci (Butuh Lv.${squishy.unlockLevel})`;
            this.el.squishPrimaryCta.disabled = !unlocked || !canAfford;
            this.el.squishPrimaryCta.onclick = () => {
                this._buyFromSupplier(squishy.id, 1);
                this.closeSquishModal();
            };
        } else if (context.mode === 'shelf') {
            if (customer) {
                const evalRes = evaluateMatch(customer, squishy);
                const boxTone = evalRes.grade === 'perfect'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : evalRes.grade === 'partial'
                        ? 'bg-amber-50 border-amber-300 text-amber-900'
                        : 'bg-rose-50 border-rose-300 text-rose-900';
                this.el.squishContextInfo.innerHTML = `
                    <div class="p-2.5 rounded-xl border ${boxTone} text-xs">
                        <div class="font-extrabold">Pesanan ${customer.name}: ${evalRes.label}</div>
                        <div class="mt-0.5 opacity-90">${evalRes.reasons.join(' • ')}</div>
                        <div class="mt-1 font-bold text-[#B45309]">Coba minimal 2 Gaya Remas untuk dapat +28% Tip Combo ASMR!</div>
                    </div>
                `;
                this.el.squishPrimaryCta.textContent = `Kasih ke ${customer.name}`;
                this.el.squishPrimaryCta.disabled = false;
                this.el.squishPrimaryCta.onclick = () => {
                    this.closeSquishModal();
                    this._completeSale(customer, context.zone, context.index, false);
                };
            } else {
                this.el.squishContextInfo.innerHTML = '';
                this.el.squishPrimaryCta.textContent = 'Selesai Uji Remas';
                this.el.squishPrimaryCta.disabled = false;
                this.el.squishPrimaryCta.onclick = () => this.closeSquishModal();
            }
        } else {
            this.el.squishContextInfo.innerHTML = '';
            this.el.squishPrimaryCta.textContent = 'Pajang ke Meja Rak';
            this.el.squishPrimaryCta.disabled = false;
            this.el.squishPrimaryCta.onclick = () => {
                this._placeInventoryItem(squishy.id, 'main');
                this.closeSquishModal();
            };
        }

        this.el.squishModal.classList.remove('hidden');
        this.squishController.setSquishy(squishy);
        this._setSquishMode(this.activeSquishMode);
        this.squishController.start();
    }

    closeSquishModal() {
        this.squishController?.stop();
        this.el.squishModal.classList.add('hidden');
        this.squishModalContext = null;
        this._renderShelves();
        this._renderGlassCase();
    }

    _updateSquishTelemetry(t) {
        if (this.el.squishDepthFill) this.el.squishDepthFill.style.width = `${t.squishPercent}%`;
        if (this.el.squishDepthVal) this.el.squishDepthVal.textContent = `${t.squishPercent}%`;

        if (this.el.squishComboTag) {
            if (t.modesTriedCount >= 2) {
                this.el.squishComboTag.textContent = `Combo ${t.modesTriedCount} Gaya! (+28% Tip)`;
            } else {
                this.el.squishComboTag.textContent = `${t.modesTriedCount}/8 Gaya Dicoba`;
            }
        }

        if (this.el.squishRiseTimer) {
            const shown = t.isRecovering
                ? t.recoveryElapsed
                : t.lastRecordedRiseTime > 0
                    ? t.lastRecordedRiseTime
                    : 0;
            this.el.squishRiseTimer.textContent = `${shown.toFixed(2)} dtk`;
        }

        if (this.el.squishRiseStatus) {
            const modeObj = SQUISH_MODES.find((m) => m.id === t.mode);
            const label = modeObj ? modeObj.label : 'Remas';
            if (t.isPressing) {
                this.el.squishRiseStatus.textContent = `${label} aktif (${t.squishPercent}%) — Lepas untuk lihat slow rising!`;
            } else if (t.isRecovering) {
                this.el.squishRiseStatus.textContent = 'Busa pelan-pelan mengembang kembali ke bentuk semula...';
            } else if (t.lastRecordedRiseTime > 0) {
                this.el.squishRiseStatus.textContent = `Pulih utuh dalam ${t.lastRecordedRiseTime.toFixed(1)} detik! Coba gaya lain di atas!`;
            } else {
                this.el.squishRiseStatus.textContent = 'Pilih salah satu dari 8 gaya remas di atas lalu sentuh squishy!';
            }
        }

        if (this.squishModalContext?.mode === 'shelf') {
            const arr = this.squishModalContext.zone === 'glass' ? this.state.glassShelves : this.state.shelves;
            const slot = arr[this.squishModalContext.index];
            if (slot) {
                if (t.hasCompletedFullTest) slot.squishedDemo = true;
                if (t.modesTriedCount >= 2) slot.multiStyleDemo = true;
            }
        }

        if (this.el.squishWaveBars) {
            const active = (t.isPressing || t.isRecovering) && this.state.soundEnabled;
            this.el.squishWaveBars.classList.toggle('is-active', active);
        }
    }

    // ==================== RENDERERS ====================
    renderAll() {
        this._renderHud();
        this._renderBackdrop();
        this._renderCustomers();
        this._renderAutoCashierWidget();
        this._renderRackViewTabs();
        this._renderGlassCase();
        this._renderShelves();
        this._renderDockTabs();
        this._renderDockContent();
    }

    _renderHud() {
        const shopSpec = SHOP_LEVELS[this.state.upgrades.shopLevel - 1];
        const lvl = this._getPlayerLevelInfo();
        const unlockedCount = SQUISHY_CATALOG.filter((s) => s.unlockLevel <= lvl.level).length;

        this.el.shopNameBadge.textContent = shopSpec.name;
        this.el.playerLevelBadge.textContent = `Lv.${lvl.level}`;
        if (this.el.xpBar) this.el.xpBar.style.width = `${lvl.progressPct}%`;
        if (this.el.xpText) {
            this.el.xpText.textContent = lvl.isMax ? 'MAX' : `${lvl.xpInLevel}/${lvl.xpNeededForNext}`;
        }

        const formattedCoins = this.state.coins.toLocaleString('id-ID');
        this.el.coins.textContent = formattedCoins;
        if (this.el.phoneCoins) this.el.phoneCoins.textContent = formattedCoins;
        if (this.el.phoneLevelBadge) {
            this.el.phoneLevelBadge.textContent = `Lv.${lvl.level} • ${unlockedCount}/50 Terbuka`;
        }

        this.el.reputation.textContent = this.state.reputation.toFixed(1);
        this.el.day.textContent = `Hari ${this.state.day}`;
        this.el.clock.textContent = this.state.dayClosed ? 'TUTUP' : this._formatGameClock(':');
        if (this.el.phoneClock) this.el.phoneClock.textContent = this._formatGameClock('.');
        this.el.saveStatus.textContent = this.saveStatus;

        if (this.el.comboWrap) {
            this.el.comboWrap.classList.toggle('hidden', this.state.combo < 2);
            this.el.combo.textContent = `${this.state.combo}×`;
        }

        if (this.el.soundBtn) {
            this.el.soundBtn.innerHTML = `${this.state.soundEnabled ? ICONS.soundOn : ICONS.soundOff}<span class="hidden sm:inline">${this.state.soundEnabled ? 'ASMR' : 'Mute'}</span>`;
            this.el.soundBtn.classList.toggle('bg-[#E05338]', this.state.soundEnabled);
            this.el.soundBtn.classList.toggle('border-[#E05338]', this.state.soundEnabled);
        }
    }

    _renderBackdrop() {
        const level = this.state.upgrades.shopLevel;
        this.lastBackdropBucket = this.state.dayProgress >= 78 ? 2 : this.state.dayProgress >= 52 ? 1 : 0;
        this.el.sceneBackdrop.innerHTML = renderShopBackdropSvg(level, this.state.dayProgress);
    }

    _renderCustomers() {
        // Priority 1: Show customer holding & squeezing the squishy they just bought!
        if (this.customerInspecting) {
            const { customer, squishy, reactionText } = this.customerInspecting;
            const thumb = getSquishyThumbnail(squishy, 128);
            this.el.activeCustomerStage.innerHTML = `
                <div class="flex-none -mb-1">
                    ${renderCustomerHoldingSquishy(customer.avatar, thumb, squishy.size)}
                </div>
                <div class="speech-card flex-1 max-w-md mb-3 rounded-2xl p-2.5 sm:p-3.5 border-[#16A34A] bg-[#F0FDF4]">
                    <div class="flex items-center justify-between gap-2">
                        <span class="font-extrabold text-xs sm:text-sm text-[#166534]">${customer.name} lagi nyobain ${squishy.name}!</span>
                        <span class="px-2 py-0.5 rounded-md bg-[#16A34A] text-white text-[10px] font-extrabold">Terjual!</span>
                    </div>
                    <p class="text-xs sm:text-[13.5px] font-bold text-[#14532D] leading-snug mt-1">
                        "${reactionText}"
                    </p>
                </div>
            `;
            return;
        }

        if (this.state.dayClosed) {
            this.el.customerQueuePills.innerHTML = '';
            this.el.activeCustomerStage.innerHTML = `
                <div class="mb-4 px-4 py-3 rounded-xl bg-[#1F1713]/90 text-[#F5E8DA] text-xs font-bold border border-white/15 text-center">
                    Lapak tutup (21:00). Tekan "Buka Lapak Besok" kalau sudah siap jualan lagi!
                </div>
            `;
            return;
        }

        if (this.customers.length === 0) {
            this.el.customerQueuePills.innerHTML = '';
            this.el.activeCustomerStage.innerHTML = `
                <div class="mb-4 px-4 py-2.5 rounded-xl bg-[#1F1713]/80 backdrop-blur-xs text-[#F5E8DA] text-xs font-bold border border-white/15">
                    Menunggu pembeli lewat... Pastikan mejamu terisi squishy ya!
                </div>
            `;
            return;
        }

        const selected = this._getSelectedCustomer();

        if (this.customers.length > 1) {
            this.el.customerQueuePills.innerHTML = this.customers.map((c, idx) => {
                const active = selected && c.uid === selected.uid;
                return `
                    <button type="button" data-customer-uid="${c.uid}"
                        class="flex items-center gap-1.5 pl-1 pr-2.5 py-0.5 rounded-full text-[11px] font-extrabold transition-all cursor-pointer ${
                            active
                                ? 'bg-[#FFFDF9] text-[#1F2329] ring-2 ring-[#EE4D2D] shadow-md'
                                : 'bg-[#1F1713]/80 text-[#E5D5C5] hover:bg-[#1F1713]'
                        }">
                        ${renderCustomerMiniAvatar(c.avatar, c.isVip)}
                        <span>#${idx + 1} ${c.name.split(' ')[0]}</span>
                    </button>
                `;
            }).join('');
        } else {
            this.el.customerQueuePills.innerHTML = '';
        }

        if (!selected) return;
        const pct = Math.max(0, Math.min(100, (selected.patience / selected.maxPatience) * 100));
        const barColor = pct < 28 ? '#DC2626' : pct < 55 ? '#D97706' : '#16A34A';

        const chipsHtml = selected.chips.map((ch) => {
            if (ch.kind === 'scent') {
                const s = SCENTS[ch.value];
                return `<span class="text-[11px] font-extrabold px-2 py-0.5 rounded-md" style="background:${s.softBg};color:${s.textColor}">${ch.label}</span>`;
            }
            if (ch.kind === 'ultra' || ch.kind === 'licensed') {
                return `<span class="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[#EADBFF] text-[#571FA3]">${ch.label}</span>`;
            }
            if (ch.kind === 'size') {
                return `<span class="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[#E0F2FE] text-[#075985]">${ch.label}</span>`;
            }
            if (ch.kind === 'common') {
                return `<span class="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[#EFECE8] text-[#574C46]">${ch.label}</span>`;
            }
            return `<span class="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[#FFE0EB] text-[#A61B50]">${ch.label}</span>`;
        }).join('');

        this.el.activeCustomerStage.innerHTML = `
            <div class="customer-bob flex-none -mb-1">
                ${renderStandingCustomerSvg(selected.avatar, pct / 100, selected.isVip)}
            </div>
            <div class="speech-card flex-1 max-w-md mb-3 rounded-2xl p-2.5 sm:p-3.5">
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-1.5 min-w-0">
                        ${selected.isVip ? `<span class="px-1.5 py-0.5 rounded bg-[#F5B82E] text-[#3B2100] text-[10px] font-extrabold uppercase">Sultan</span>` : ''}
                        <span class="font-extrabold text-xs sm:text-sm text-[#1F2329] truncate">${selected.name}</span>
                        <span class="text-[11px] text-[#717680] font-semibold hidden sm:inline">• ${selected.role || 'Pembeli'}</span>
                    </div>
                    <span class="text-[10px] font-extrabold text-[#B45309] bg-[#FEF3C7] px-2 py-0.5 rounded-md shrink-0">Tap Kasih ↓</span>
                </div>
                <p class="text-xs sm:text-[13.5px] font-semibold text-[#1F2329] leading-snug mt-1">
                    "${selected.requestText}"
                </p>
                <div class="flex flex-wrap gap-1.5 mt-2">${chipsHtml}</div>
                <div class="mt-2 h-1.5 w-full bg-[#ECE6DF] rounded-full overflow-hidden">
                    <div data-patience-bar="${selected.uid}" class="h-full rounded-full transition-[width] duration-200" style="width:${pct}%;background:${barColor}"></div>
                </div>
            </div>
        `;
    }

    _renderAutoCashierWidget() {
        const spec = AUTO_CASHIER_LEVELS[this.state.upgrades.autoCashierLevel];
        if (!spec || spec.level === 0) {
            this.el.autoCashierWidget.innerHTML = '';
            return;
        }

        this.el.autoCashierWidget.innerHTML = `
            <div class="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-white bg-[#1F1713]/85 backdrop-blur-xs border border-white/20 pl-1.5 pr-2.5 py-1 rounded-full shadow-md">
                <span class="relative flex items-center justify-center w-5 h-5">
                    <svg viewBox="0 0 24 24" class="w-5 h-5 -rotate-90">
                        <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="3"/>
                        <circle id="auto-cashier-ring" cx="12" cy="12" r="9" fill="none" stroke="#4ADE80" stroke-width="3"
                            stroke-dasharray="56.5" stroke-dashoffset="56.5" stroke-linecap="round"/>
                    </svg>
                </span>
                <span>${spec.level === 1 ? 'Mbak Sari' : 'Kasir POS'}</span>
                <span id="auto-cashier-status" class="text-[10px] font-semibold text-[#A7F3D0]">Siaga</span>
            </div>
        `;
    }

    _updateAutoCashierRing(spec, working) {
        const ring = document.getElementById('auto-cashier-ring');
        const status = document.getElementById('auto-cashier-status');
        if (!ring || !status) return;
        const circumference = 56.5;
        const progress = Math.min(1, this.autoCashierProgress / spec.intervalSec);
        ring.style.strokeDashoffset = String(circumference * (1 - progress));
        status.textContent = working ? 'Melayani...' : 'Siaga';
    }

    _renderRackViewTabs() {
        const glassUnlocked = this.state.upgrades.glassLevel > 0;
        const glassOccupied = this.state.glassShelves.filter(Boolean).length;
        if (this.el.btnRackGlass) {
            this.el.btnRackGlass.innerHTML = glassUnlocked
                ? `${ICONS.glass} <span>Etalase Kaca (${glassOccupied}/${this.state.glassShelves.length})</span>`
                : `${ICONS.lock} <span>Etalase Kaca</span>`;
        }

        this.el.rackViewBtns.forEach((btn) => {
            const active = btn.dataset.rackView === this.rackView;
            btn.className = active
                ? 'rack-view-btn px-3 py-1 rounded-lg text-xs font-extrabold bg-[#FFF8EE] text-[#4A2B13] shadow-xs cursor-pointer flex items-center gap-1'
                : 'rack-view-btn px-3 py-1 rounded-lg text-xs font-bold bg-[#543219]/75 text-[#EAD5C0] hover:bg-[#543219] cursor-pointer flex items-center gap-1';
        });
    }

    _renderSlotCard(slot, zone, index) {
        const isGlass = zone === 'glass';

        if (!slot) {
            return `
                <button type="button" data-slot-index="${index}"
                    class="group flex flex-col items-center justify-center p-3 rounded-xl border-2 border-dashed min-h-[144px] transition-all cursor-pointer ${
                        isGlass
                            ? 'border-[#6AB7E6] bg-white/55 hover:bg-white/85 text-[#1F5E87]'
                            : 'border-[#9E7147] bg-[#F5E4CE]/65 hover:bg-[#FFF8EE] text-[#6E4726]'
                    }">
                    <span class="w-9 h-9 rounded-full flex items-center justify-center bg-white/80 border border-current/25 text-lg font-extrabold group-hover:scale-105 transition-transform">+</span>
                    <span class="text-xs font-extrabold mt-1.5">Isi Pajangan</span>
                </button>
            `;
        }

        const squishy = getSquishyById(slot.itemId);
        const scent = SCENTS[squishy.scent];
        const rise = RISE_TIERS[squishy.rise];
        const brand = BRANDS[squishy.brand || 'common'];
        const sizeMeta = SIZES[squishy.size || 'medium'];
        const thumb = getSquishyThumbnail(squishy, 136);
        const imgSizeClass = squishy.size === 'jumbo' ? 'w-[74px] h-[74px]' : squishy.size === 'mini' ? 'w-12 h-12 my-2' : 'w-16 h-16';
        const glassSpec = GLASS_CASE_LEVELS[this.state.upgrades.glassLevel];
        const shopSpec = SHOP_LEVELS[this.state.upgrades.shopLevel - 1];
        const displayPrice = Math.round(
            squishy.sellPrice * (1 + (shopSpec?.priceBonus || 0)) * (isGlass ? 1 + (glassSpec?.priceBonus || 0.35) : 1)
        );

        const selectedCustomer = this._getSelectedCustomer();
        const matchGrade = selectedCustomer ? evaluateMatch(selectedCustomer, squishy).grade : null;
        const canMoveGlass = !isGlass && this.state.upgrades.glassLevel > 0 && this.state.glassShelves.some((s) => s === null);

        return `
            <div data-slot-index="${index}"
                class="${isGlass ? 'glass-slot-card' : 'wooden-tray-slot'} relative flex flex-col p-2.5 rounded-xl transition-transform cursor-pointer">
                <div class="flex items-center justify-between gap-1">
                    ${matchGrade === 'perfect'
                        ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-[#16A34A] text-white">Cocok!</span>`
                        : `<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-[#F5ECE0] text-[#785333]">${displayPrice} Koin</span>`
                    }
                    <div class="flex items-center gap-1">
                        ${slot.multiStyleDemo
                            ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-[#DCFCE7] text-[#15803D]" title="Bonus Combo ASMR +28%">+28%</span>`
                            : slot.squishedDemo
                                ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-[#FEF3C7] text-[#B45309]" title="Bonus Tip ASMR +15%">+Tip</span>`
                                : ''
                        }
                        ${canMoveGlass ? `
                            <button type="button" data-slot-action="move-glass" data-slot-index="${index}" title="Pindah ke Etalase Kaca"
                                class="w-6 h-6 rounded-md bg-sky-100 text-sky-700 hover:bg-sky-200 flex items-center justify-center text-[11px] font-extrabold cursor-pointer">
                                ❖
                            </button>
                        ` : ''}
                        <button type="button" data-slot-action="return" data-slot-index="${index}" title="Simpan ke Gudang"
                            class="w-6 h-6 rounded-md bg-[#F3EFEA] text-[#6E5D53] hover:bg-[#E5DDD4] flex items-center justify-center text-xs font-bold cursor-pointer">
                            ↩
                        </button>
                    </div>
                </div>

                <div class="flex flex-col items-center my-1">
                    <img src="${thumb}" alt="${squishy.name}" class="${imgSizeClass} object-contain" />
                    <div class="text-xs font-extrabold text-[#1F2329] text-center leading-tight line-clamp-1 mt-0.5">${squishy.name}</div>
                    <div class="flex flex-wrap items-center justify-center gap-1 mt-1">
                        <span class="px-1.5 py-0.2 rounded text-[9px] font-extrabold" style="background:${brand.bg};color:${brand.text}">${brand.label}</span>
                        <span class="px-1.5 py-0.2 rounded text-[9px] font-bold" style="background:${sizeMeta.bg};color:${sizeMeta.text}">${sizeMeta.label}</span>
                    </div>
                    <div class="flex items-center gap-1 mt-0.5">
                        <span class="w-2 h-2 rounded-full shrink-0" style="background:${scent.color}"></span>
                        <span class="text-[10px] font-bold text-[#5C534E] truncate">${scent.label} • ${rise.shortLabel}</span>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-1.5 mt-auto pt-1.5">
                    <button type="button" data-slot-action="test" data-slot-index="${index}"
                        class="btn-tactile btn-squish-amber py-1.5 px-2 rounded-lg text-[11px] font-extrabold cursor-pointer text-center">
                        Remas
                    </button>
                    <button type="button" data-slot-action="sell" data-slot-index="${index}"
                        class="btn-tactile btn-sell-green py-1.5 px-2 rounded-lg text-[11px] font-extrabold cursor-pointer text-center">
                        Kasih
                    </button>
                </div>
            </div>
        `;
    }

    _renderShelves() {
        const occupied = this.state.shelves.filter(Boolean).length;
        this.el.mainShelfCount.textContent = `(${occupied}/${this.state.shelves.length})`;

        if (this.rackView === 'glass') {
            this.el.mainShelvesWrap.classList.add('hidden');
            return;
        }
        this.el.mainShelvesWrap.classList.remove('hidden');
        this.el.mainShelvesGrid.innerHTML = this.state.shelves
            .map((slot, idx) => this._renderSlotCard(slot, 'main', idx))
            .join('');
    }

    _renderGlassCase() {
        const glassLevel = this.state.upgrades.glassLevel;
        const spec = GLASS_CASE_LEVELS[glassLevel];

        if (glassLevel === 0) {
            if (this.rackView !== 'glass') {
                this.el.glassCaseSection.innerHTML = '';
                return;
            }
            this.el.glassCaseSection.innerHTML = `
                <div class="rounded-2xl border-2 border-[#7CC4EE] bg-[#EDF8FF] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                        <div class="font-extrabold text-sm text-[#164263] flex items-center gap-1.5">
                            ${ICONS.lock} Belum Punya Etalase Kaca
                        </div>
                        <p class="text-xs text-[#3D6785] mt-0.5">Beli Etalase Kaca Aluminium supaya squishy bebas debu, <strong>harga jual +35%</strong>, dan didatangi Kolektor Sultan!</p>
                    </div>
                    <button type="button" data-jump-upgrades
                        class="btn-tactile btn-primary-orange px-4 py-2.5 rounded-xl text-xs font-extrabold shrink-0 cursor-pointer">
                        Beli di Upgrade (${GLASS_CASE_LEVELS[1].cost} Koin)
                    </button>
                </div>
            `;
            return;
        }

        this.el.glassCaseSection.innerHTML = `
            <div class="glass-showcase-box rounded-2xl p-3">
                <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center gap-1.5">
                        <span class="text-[#165A8A]">${ICONS.glass}</span>
                        <h3 class="font-extrabold text-xs sm:text-sm text-[#133F61]">${spec.name}</h3>
                        <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-[#FDE68A] text-[#78350F]">+${Math.round(spec.priceBonus * 100)}% Harga</span>
                    </div>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5">
                    ${this.state.glassShelves.map((slot, idx) => this._renderSlotCard(slot, 'glass', idx)).join('')}
                </div>
            </div>
        `;
    }

    _renderDockTabs() {
        const totalStock = Object.values(this.state.inventory).reduce((a, b) => a + b, 0);
        this.el.stockBadgeCount.textContent = String(totalStock);
        if (this.el.mobileStockBadge) this.el.mobileStockBadge.textContent = String(totalStock);

        const affordableUpgrade = this._getUpgradesList().some((u) => !u.maxed && this.state.coins >= u.cost);
        this.el.upgradeDot.classList.toggle('hidden', !affordableUpgrade);
        if (this.el.mobileUpgradeDot) this.el.mobileUpgradeDot.classList.toggle('hidden', !affordableUpgrade);

        this.el.tabButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.dockTab === this.activeTab);
        });
    }

    _renderDockContent() {
        if (this.activeTab === 'stock') {
            this._renderStockTab();
        } else if (this.activeTab === 'supplier') {
            this._renderSupplierTab();
        } else {
            this._renderUpgradesTab();
        }
    }

    _renderStockTab() {
        const entries = Object.entries(this.state.inventory).filter(([, qty]) => qty > 0);
        const hasGlass = this.state.upgrades.glassLevel > 0;

        if (entries.length === 0) {
            this.el.dockContent.innerHTML = `
                <div class="bg-white rounded-2xl border border-[#E5E7EB] p-6 text-center mt-2">
                    <div class="w-12 h-12 rounded-2xl bg-[#FFF1EE] text-[#EE4D2D] flex items-center justify-center mx-auto mb-2.5">${ICONS.box}</div>
                    <h4 class="font-extrabold text-sm text-[#1F2329]">Kardus Gudang Kosong</h4>
                    <p class="text-xs text-[#6B7280] mt-1 mb-4">Kulakan dari 50 koleksi squishy di tab Belanja dulu yuk!</p>
                    <button type="button" data-jump-supplier
                        class="btn-tactile btn-primary-orange px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer">
                        Belanja Stok Sekarang
                    </button>
                </div>
            `;
            return;
        }

        const cards = entries.map(([itemId, qty]) => {
            const sq = getSquishyById(itemId);
            const scent = SCENTS[sq.scent];
            const rise = RISE_TIERS[sq.rise];
            return `
                <div class="p-3 rounded-xl bg-white border border-[#E5E7EB] flex items-center gap-3">
                    <div class="relative shrink-0 bg-[#F9FAFB] rounded-xl p-1 border border-[#F3F4F6]">
                        <img src="${getSquishyThumbnail(sq, 96)}" alt="${sq.name}" class="w-14 h-14 object-contain" />
                        <span class="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#1F2329] text-white">×${qty}</span>
                    </div>
                    <div class="min-w-0 flex-1">
                        <div class="font-extrabold text-xs sm:text-sm text-[#1F2329] truncate">${sq.name}</div>
                        <div class="flex flex-wrap gap-1 mt-1">
                            <span class="text-[10px] font-bold px-2 py-0.5 rounded" style="background:${scent.softBg};color:${scent.textColor}">${scent.label}</span>
                            <span class="text-[10px] font-bold px-2 py-0.5 rounded" style="background:${rise.badgeBg};color:${rise.badgeText}">${rise.shortLabel}</span>
                        </div>
                        <div class="flex flex-wrap gap-1.5 mt-2">
                            <button type="button" data-place-item="${sq.id}" data-place-zone="main"
                                class="px-3 py-1.5 rounded-lg text-[11px] font-extrabold bg-[#EE4D2D] text-white hover:bg-[#D73E1F] cursor-pointer">
                                + Pajang Meja
                            </button>
                            ${hasGlass ? `
                                <button type="button" data-place-item="${sq.id}" data-place-zone="glass"
                                    class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold bg-[#0284C7] text-white hover:bg-[#0369A1] cursor-pointer">
                                    + Etalase
                                </button>
                            ` : ''}
                            <button type="button" data-squish-test-id="${sq.id}" data-test-mode="stock"
                                class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-[#FEF3C7] text-[#92400E] cursor-pointer">
                                Remas
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        this.el.dockContent.innerHTML = `
            <div class="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-[#E5E7EB]">
                <span class="text-xs font-bold text-[#4B5563]">Stok siap dipajang</span>
                <button type="button" data-auto-arrange
                    class="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-[#16A34A] text-white hover:bg-[#15803D] cursor-pointer">
                    Pajang Semua
                </button>
            </div>
            <div class="space-y-2">${cards}</div>
        `;
    }

    _renderSupplierTab() {
        const lvlInfo = this._getPlayerLevelInfo();
        const filters = [
            { id: 'all', label: 'Semua (50)' },
            { id: 'unlocked', label: `Terbuka (${SQUISHY_CATALOG.filter((s) => s.unlockLevel <= lvlInfo.level).length})` },
            { id: 'licensed', label: 'Licensed' },
            { id: 'common', label: 'Common' },
            { id: 'mini', label: 'Mini' },
            { id: 'medium', label: 'Medium' },
            { id: 'jumbo', label: 'Jumbo' },
            { id: 'slow', label: 'Slow Rising' },
        ];

        const filtered = SQUISHY_CATALOG.filter((sq) => {
            if (this.supplierFilter === 'all') return true;
            if (this.supplierFilter === 'unlocked') return sq.unlockLevel <= lvlInfo.level;
            if (this.supplierFilter === 'licensed' || this.supplierFilter === 'common') return sq.licenseType === this.supplierFilter;
            if (this.supplierFilter === 'mini' || this.supplierFilter === 'medium' || this.supplierFilter === 'jumbo') return sq.size === this.supplierFilter;
            if (this.supplierFilter === 'slow') return RISE_TIERS[sq.rise].isSlowRising;
            return sq.category === this.supplierFilter;
        });

        const filterHtml = filters.map((f) => `
            <button type="button" data-supplier-filter="${f.id}"
                class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer ${
                    this.supplierFilter === f.id
                        ? 'bg-[#EE4D2D] text-white'
                        : 'bg-white border border-[#E5E7EB] text-[#4B5563]'
                }">
                ${f.label}
            </button>
        `).join('');

        const levelBanner = `
            <div class="bg-white border border-[#E5E7EB] rounded-xl p-2.5">
                <div class="flex items-center justify-between text-[11px] font-extrabold text-[#1F2329]">
                    <span>Level ${lvlInfo.level} • ${lvlInfo.title}</span>
                    <span class="text-[#16A34A]">${lvlInfo.isMax ? 'MAX LEVEL' : `${lvlInfo.xpInLevel}/${lvlInfo.xpNeededForNext} XP`}</span>
                </div>
                <div class="mt-1.5 h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden">
                    <div class="h-full bg-[#16A34A] rounded-full" style="width:${lvlInfo.progressPct}%"></div>
                </div>
                <div class="text-[10.5px] text-[#6B7280] mt-1">
                    ${lvlInfo.isMax ? 'Semua 50 squishy sudah terbuka!' : `Layani pembeli buat buka: <strong>${lvlInfo.nextUnlockSummary}</strong>`}
                </div>
            </div>
        `;

        const listHtml = filtered.map((sq) => {
            const scent = SCENTS[sq.scent];
            const rise = RISE_TIERS[sq.rise];
            const brand = BRANDS[sq.brand || 'common'];
            const sizeMeta = SIZES[sq.size || 'medium'];
            const unlocked = sq.unlockLevel <= lvlInfo.level;
            const canBuy1 = unlocked && this.state.coins >= sq.buyPrice;
            const canBuy3 = unlocked && this.state.coins >= sq.buyPrice * 3;
            const ownedCount = this.state.inventory[sq.id] || 0;

            return `
                <div class="p-3 rounded-xl border ${unlocked ? 'bg-white border-[#E5E7EB]' : 'bg-[#ECEEF1] border-dashed border-[#CBD5E1] opacity-90'}">
                    <div class="flex items-start gap-3">
                        <div class="bg-[#F9FAFB] rounded-xl p-1 border border-[#F3F4F6] shrink-0">
                            <img src="${getSquishyThumbnail(sq, 96)}" alt="${sq.name}" class="w-14 h-14 object-contain ${unlocked ? '' : 'grayscale-[50%]'}" />
                        </div>
                        <div class="min-w-0 flex-1">
                            <div class="flex items-center justify-between gap-1">
                                <h4 class="font-extrabold text-xs sm:text-sm text-[#1F2329] truncate">${sq.name}</h4>
                                ${ownedCount > 0 ? `<span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#F3F4F6] text-[#374151]">Gudang: ${ownedCount}</span>` : ''}
                            </div>
                            <div class="flex flex-wrap gap-1 mt-1">
                                <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded" style="background:${brand.bg};color:${brand.text}">${sq.licenseType === 'licensed' ? `★ ${brand.label}` : 'Common'}</span>
                                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded" style="background:${sizeMeta.bg};color:${sizeMeta.text}">${sizeMeta.label}</span>
                                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded" style="background:${scent.softBg};color:${scent.textColor}">${scent.label}</span>
                                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded" style="background:${rise.badgeBg};color:${rise.badgeText}">${rise.shortLabel}</span>
                            </div>
                            <div class="flex items-center justify-between text-[11px] mt-1.5">
                                <span class="text-[#6B7280]">Modal: <strong class="text-[#1F2329]">${sq.buyPrice}</strong></span>
                                <span class="text-[#16A34A] font-extrabold">Jual ~${sq.sellPrice}</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-[#F3F4F6]">
                        <button type="button" data-squish-test-id="${sq.id}" data-test-mode="supplier"
                            class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold bg-[#FEF3C7] text-[#92400E] hover:bg-[#FDE68A] cursor-pointer">
                            8 Gaya Remas
                        </button>
                        ${unlocked ? `
                            <div class="flex items-center gap-1.5">
                                <button type="button" data-buy-id="${sq.id}" data-buy-qty="1" ${!canBuy1 ? 'disabled' : ''}
                                    class="btn-tactile btn-primary-orange px-3 py-1.5 rounded-lg text-[11px] font-extrabold disabled:opacity-40 cursor-pointer">
                                    Beli +1 (${sq.buyPrice})
                                </button>
                                <button type="button" data-buy-id="${sq.id}" data-buy-qty="3" ${!canBuy3 ? 'disabled' : ''}
                                    class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold bg-[#1F2329] text-white disabled:opacity-35 cursor-pointer">
                                    ×3
                                </button>
                            </div>
                        ` : `
                            <span class="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#64748B]">
                                ${ICONS.lock} Buka di Lv.${sq.unlockLevel}
                            </span>
                        `}
                    </div>
                </div>
            `;
        }).join('');

        this.el.dockContent.innerHTML = `
            ${levelBanner}
            <div class="flex flex-wrap gap-1.5">${filterHtml}</div>
            <div class="space-y-2">${listHtml}</div>
        `;
    }

    _getUpgradesList() {
        const u = this.state.upgrades;
        const nextShop = SHOP_LEVELS[u.shopLevel];
        const nextGlass = GLASS_CASE_LEVELS[u.glassLevel + 1];
        const nextCashier = AUTO_CASHIER_LEVELS[u.autoCashierLevel + 1];
        const nextAmbience = AMBIENCE_LEVELS[u.ambienceLevel + 1];

        return [
            {
                key: 'shopLevel',
                icon: ICONS.shop,
                accentBg: 'bg-[#FFF1EE] text-[#EE4D2D]',
                category: 'Perluas Tempat',
                currentLabel: `Lv.${u.shopLevel}`,
                nextTitle: nextShop ? nextShop.name : 'Toko Pusat Maksimal',
                nextDesc: nextShop ? nextShop.subtitle : '16 slot pajangan & bonus harga +35% aktif!',
                cost: nextShop ? nextShop.cost : 0,
                maxed: !nextShop,
            },
            {
                key: 'glassLevel',
                icon: ICONS.glass,
                accentBg: 'bg-sky-100 text-sky-700',
                category: 'Etalase Kaca',
                currentLabel: u.glassLevel === 0 ? 'Belum Ada' : `Lv.${u.glassLevel}`,
                nextTitle: nextGlass ? nextGlass.name : 'Etalase Lampu Sorot Aktif',
                nextDesc: nextGlass ? nextGlass.subtitle : '6 slot etalase kaca +60% harga jual sudah aktif!',
                cost: nextGlass ? nextGlass.cost : 0,
                maxed: !nextGlass,
            },
            {
                key: 'autoCashierLevel',
                icon: ICONS.robot,
                accentBg: 'bg-emerald-100 text-emerald-700',
                category: 'Kasir Otomatis',
                currentLabel: u.autoCashierLevel === 0 ? 'Jaga Sendiri' : `Lv.${u.autoCashierLevel}`,
                nextTitle: nextCashier ? nextCashier.name : 'Kasir POS Maksimal',
                nextDesc: nextCashier ? nextCashier.subtitle : 'Melayani pembeli otomatis dengan kecepatan penuh!',
                cost: nextCashier ? nextCashier.cost : 0,
                maxed: !nextCashier,
            },
            {
                key: 'ambienceLevel',
                icon: ICONS.sparkle,
                accentBg: 'bg-purple-100 text-purple-700',
                category: 'Fasilitas Lapak',
                currentLabel: `Lv.${u.ambienceLevel}`,
                nextTitle: nextAmbience ? nextAmbience.name : 'Fasilitas Lengkap',
                nextDesc: nextAmbience ? nextAmbience.subtitle : 'Pembeli sangat sabar & bintang cepat naik!',
                cost: nextAmbience ? nextAmbience.cost : 0,
                maxed: !nextAmbience,
            },
        ];
    }

    _renderUpgradesTab() {
        const upgrades = this._getUpgradesList();
        const lvl = this._getPlayerLevelInfo();
        this.el.dockContent.innerHTML = `
            <div class="bg-[#EEFBF3] border border-[#BBF7D0] text-[#166534] rounded-xl p-2.5 text-[11px] font-bold">
                Katalog 50 Squishy sekarang otomatis terbuka sesuai <strong>Poin Level</strong> dari melayani pembeli (saat ini Lv.${lvl.level}). Upgrade di bawah khusus perluasan lapak, etalase &amp; kasir!
            </div>
            <div class="space-y-2">
                ${upgrades.map((item) => {
                    const canAfford = !item.maxed && this.state.coins >= item.cost;
                    return `
                        <div class="p-3.5 rounded-xl bg-white border ${canAfford ? 'border-[#EE4D2D]' : 'border-[#E5E7EB]'}">
                            <div class="flex items-start gap-3">
                                <div class="w-10 h-10 rounded-xl ${item.accentBg} flex items-center justify-center shrink-0">${item.icon}</div>
                                <div class="min-w-0 flex-1">
                                    <div class="flex items-center justify-between gap-1">
                                        <span class="text-[10px] font-extrabold uppercase tracking-wide text-[#6B7280]">${item.category}</span>
                                        <span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#F3F4F6] text-[#374151]">${item.currentLabel}</span>
                                    </div>
                                    <h4 class="font-extrabold text-sm text-[#1F2329] mt-0.5">${item.nextTitle}</h4>
                                    <p class="text-xs text-[#6B7280] leading-snug mt-0.5">${item.nextDesc}</p>
                                </div>
                            </div>
                            <div class="mt-3 pt-2.5 border-t border-[#F3F4F6] flex justify-end">
                                ${item.maxed ? `
                                    <span class="inline-flex items-center gap-1 text-xs font-extrabold text-[#16A34A]">${ICONS.check} Sudah Mentok</span>
                                ` : `
                                    <button type="button" data-upgrade-key="${item.key}" ${!canAfford ? 'disabled' : ''}
                                        class="btn-tactile ${canAfford ? 'btn-primary-orange' : 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'} px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">
                                        Upgrade • ${item.cost.toLocaleString('id-ID')} Koin
                                    </button>
                                `}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    _showToast(message, type = 'info') {
        const colors = {
            success: 'bg-[#166534] text-white border-[#14532D]',
            warn: 'bg-[#B45309] text-white border-[#92400E]',
            info: 'bg-[#1F2329] text-white border-[#111827]',
        };
        const toast = document.createElement('div');
        toast.className = `toast-pop px-3.5 py-2 rounded-xl border text-xs font-bold shadow-lg ${colors[type] || colors.info}`;
        toast.textContent = message;
        this.el.toastLayer.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('opacity-0', '-translate-y-1');
            setTimeout(() => toast.remove(), 250);
        }, 2800);
    }

    _spawnCoinFloat(text, subtext = '') {
        const el = document.createElement('div');
        el.className = 'coin-float-pop pointer-events-none flex flex-col items-center';
        el.innerHTML = `
            <span class="font-display font-bold text-xl text-[#FBBF24] drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]">${text}</span>
            ${subtext ? `<span class="text-[11px] font-extrabold text-white bg-[#16A34A] px-2.5 py-0.5 rounded-full shadow">${subtext}</span>` : ''}
        `;
        this.el.floatingCoinsLayer.appendChild(el);
        setTimeout(() => el.remove(), 1350);
    }
}
