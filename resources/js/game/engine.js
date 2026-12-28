import {
    AMBIENCE_LEVELS,
    AUTO_CASHIER_LEVELS,
    BRANDS,
    DAILY_EVENTS,
    GLASS_CASE_LEVELS,
    PLAYER_LEVELS,
    RISE_TIERS,
    SCENTS,
    SCENT_BAR_LEVELS,
    SHOP_LEVELS,
    SIZES,
    SQUISHY_CATALOG,
    SQUISH_BENCH_LEVELS,
    SQUISH_MODES,
    SUPPLIER_VIP_LEVELS,
    VIP_LOUNGE_LEVELS,
    evaluateMatch,
    generateCustomer,
    generateDailyMissions,
    getDailyEventById,
    getLevelInfoByXp,
    getSquishyById,
    pickDailyEvent,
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

const STORAGE_KEY = 'shopkins_squishy_blue_v5';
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
        shopName: 'Shopkins Squishy',
        coins: 135,
        xp: 0,
        day: 1,
        dayProgress: 0,
        dayClosed: false,
        dailyEventId: 'sunny_boutique',
        dailyMissions: generateDailyMissions(1, 'sunny_boutique'),
        reputation: 1.0,
        combo: 0,
        todayStats: {
            sold: 0,
            earned: 0,
            xp: 0,
            perfect: 0,
            squishTests: 0,
            heroSold: 0,
            licensedSold: 0,
            glassSold: 0,
            slowSold: 0,
            bestCombo: 0,
        },
        upgrades: {
            shopLevel: 1,
            glassLevel: 1,
            autoCashierLevel: 0,
            ambienceLevel: 0,
            vipLoungeLevel: 0,
            squishBenchLevel: 0,
            supplierVipLevel: 0,
            scentBarLevel: 0,
        },
        inventory: {},
        shelves: [
            { itemId: 'blueberry_bun', squishedDemo: false, multiStyleDemo: false },
            { itemId: 'donat_vanilla', squishedDemo: false, multiStyleDemo: false },
            { itemId: 'cupcake_cokelat', squishedDemo: false, multiStyleDemo: false },
            null,
            null,
            null,
        ],
        glassShelves: [
            { itemId: 'spiderman_mask', squishedDemo: false, multiStyleDemo: false },
            null,
            null,
            null,
            null,
            null,
        ],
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
        this.isPaused = false;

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
        this.saveStatus = 'Saved';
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
        this._sanitizeCatalogReferences();
        this._syncShelfCapacities();
        audioEngine.setEnabled(this.state.soundEnabled);

        if (this.customers.length === 0 && !this.state.dayClosed) {
            this._spawnCustomer(true);
        }

        this._renderStartScreenInfo();
        this.renderAll();
        this._startGameLoop();
    }

    // Ensures any saved item IDs from older versions map cleanly to current catalog
    _sanitizeCatalogReferences() {
        const validIds = new Set(SQUISHY_CATALOG.map((s) => s.id));
        const cleanInventory = {};
        Object.entries(this.state.inventory || {}).forEach(([id, qty]) => {
            if (validIds.has(id) && qty > 0) cleanInventory[id] = qty;
        });
        this.state.inventory = cleanInventory;
        this.state.shelves = (this.state.shelves || []).map((s) => (s && validIds.has(s.itemId) ? s : null));
        this.state.glassShelves = (this.state.glassShelves || []).map((s) => (s && validIds.has(s.itemId) ? s : null));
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
            dayEndEventName: document.getElementById('day-end-event-name'),
            dayEndMissionsSummary: document.getElementById('day-end-missions-summary'),

            btnSceneEventPill: document.getElementById('btn-scene-event-pill'),
            sceneEventDot: document.getElementById('scene-event-dot'),
            sceneEventLabel: document.getElementById('scene-event-label'),
            btnDailyMissions: document.getElementById('btn-daily-missions'),
            missionsPillCount: document.getElementById('missions-pill-count'),
            dailyMissionsModal: document.getElementById('daily-missions-modal'),
            missionsCloseBtn: document.getElementById('missions-close-btn'),
            missionsModalDayLabel: document.getElementById('missions-modal-day-label'),
            missionsModalProgress: document.getElementById('missions-modal-progress'),
            dailyEventCard: document.getElementById('daily-event-card'),
            dailyMissionsList: document.getElementById('daily-missions-list'),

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
            pauseBtn: document.getElementById('btn-toggle-pause'),
            pausedOverlay: document.getElementById('shop-paused-overlay'),
            resumeBtn: document.getElementById('btn-resume-shop'),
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
            this.el.startSaveSummary.innerHTML = `Saved Shop: <strong>${shopSpec.name}</strong> • Lv.${lvl.level} • Day ${this.state.day} • <strong>${this.state.coins.toLocaleString('en-US')} Coins</strong>`;
            this.el.btnStartPlay.textContent = `CONTINUE DAY ${this.state.day}`;
        } else {
            this.el.startSaveSummary.innerHTML = `Start with <strong>135 Coins</strong> &amp; 4 Starter Squishies (including Spider-Man!). Reach Lv.20 to unlock all 50!`;
            this.el.btnStartPlay.textContent = 'OPEN SHOP NOW';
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
                ? 'squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-extrabold bg-[#2563EB] text-white shadow-2xs cursor-pointer'
                : 'squish-mode-btn py-1.5 px-1 rounded-lg text-[11px] font-bold bg-white text-[#1E3A8A] hover:bg-[#EFF6FF] cursor-pointer';
        });
    }

    _triggerEndOfDay() {
        this.isPaused = false;
        this.state.dayClosed = true;
        this.state.dayProgress = 100;
        this.customers = [];
        this.selectedCustomerUid = null;
        audioEngine.playDayEndBell();

        const lvl = this._getPlayerLevelInfo();
        const eventSpec = getDailyEventById(this.state.dailyEventId);
        const doneCount = (this.state.dailyMissions || []).filter((m) => m.progress >= m.target).length;
        if (this.el.dayEndEventName) this.el.dayEndEventName.textContent = eventSpec.name;
        if (this.el.dayEndMissionsSummary) this.el.dayEndMissionsSummary.textContent = `${doneCount}/${(this.state.dailyMissions || []).length} Quests`;
        this.el.dayEndTitle.textContent = `Day ${this.state.day} Summary`;
        this.el.dayEndSold.textContent = String(this.state.todayStats.sold);
        this.el.dayEndCoins.textContent = `+${this.state.todayStats.earned.toLocaleString('en-US')}`;
        this.el.dayEndXp.textContent = `+${this.state.todayStats.xp} XP`;
        this.el.dayEndLevelLabel.textContent = `Level ${lvl.level} — ${lvl.title}`;
        this.el.dayEndXpLabel.textContent = lvl.isMax ? 'MAX LEVEL' : `${lvl.xpInLevel}/${lvl.xpNeededForNext} XP`;
        this.el.dayEndXpBar.style.width = `${lvl.progressPct}%`;
        this.el.dayEndNextUnlock.textContent = lvl.isMax
            ? 'All 50 Squishies Unlocked!'
            : `Next Lv.${lvl.level + 1}: ${lvl.nextUnlockSummary} (+${lvl.nextRewardCoins} Coins)`;
        this.el.btnDayEndNext.textContent = `Start Day ${this.state.day + 1} →`;

        this.el.dayEndModal.classList.remove('hidden');
        this.renderAll();
        this._scheduleSave();
    }

    _startNextDay() {
        this.state.day += 1;
        this.state.dayProgress = 0;
        this.state.dayClosed = false;
        const nextEvent = pickDailyEvent(this.state.day, this.state.dailyEventId);
        this.state.dailyEventId = nextEvent.id;
        this.state.dailyMissions = generateDailyMissions(this.state.day, nextEvent.id);
        this.state.todayStats = {
            sold: 0,
            earned: 0,
            xp: 0,
            perfect: 0,
            squishTests: 0,
            heroSold: 0,
            licensedSold: 0,
            glassSold: 0,
            slowSold: 0,
            bestCombo: 0,
        };
        this.spawnTimer = 1.0;

        this.el.dayEndModal.classList.add('hidden');
        audioEngine.playShopBell();
        this._spawnCustomer(false);
        this._showToast(`Day ${this.state.day} • ${nextEvent.name}: ${nextEvent.bonusSummary}`, 'success');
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

        this.el.btnDailyMissions?.addEventListener('click', () => {
            audioEngine.playPop(1.12);
            this.openMissionsModal();
        });
        this.el.btnSceneEventPill?.addEventListener('click', () => {
            audioEngine.playPop(1.12);
            this.openMissionsModal();
        });
        this.el.pauseBtn?.addEventListener('click', () => this.togglePause());
        this.el.resumeBtn?.addEventListener('click', () => this.togglePause(false));
        this.el.missionsCloseBtn?.addEventListener('click', () => this.closeMissionsModal());
        this.el.dailyMissionsModal?.addEventListener('click', (e) => {
            if (e.target === this.el.dailyMissionsModal) this.closeMissionsModal();
        });
        this.el.dailyMissionsList?.addEventListener('click', (e) => {
            const claimBtn = e.target.closest('[data-claim-mission]');
            if (claimBtn) this._claimDailyMission(claimBtn.dataset.claimMission);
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
            if (!window.confirm('Reset shop back to Day 1 & Level 1? Current coins and upgrades will be cleared.')) {
                return;
            }
            this.state = createInitialState();
            this.isPaused = false;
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
            this._showToast('Shop reset to Day 1!', 'info');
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
            if (this.state.dayClosed) this.el.dayEndModal.classList.remove('hidden');
        });
        this.el.phoneBackdrop?.addEventListener('click', () => {
            this._closeMobilePhone();
            if (this.state.dayClosed) this.el.dayEndModal.classList.remove('hidden');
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
                if (!this.el.dailyMissionsModal.classList.contains('hidden')) {
                    this.closeMissionsModal();
                } else if (!this.el.squishModal.classList.contains('hidden')) {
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

        this.el.activeCustomerStage.addEventListener('click', (e) => {
            const quickPlace = e.target.closest('[data-quick-place]');
            if (quickPlace) {
                this._placeInventoryItem(quickPlace.dataset.quickPlace, 'main');
                return;
            }
            const quickBuy = e.target.closest('[data-quick-buy]');
            if (quickBuy) {
                this._buyFromSupplier(quickBuy.dataset.quickBuy, 1);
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
                shopName: 'Shopkins Squishy',
                dailyEventId: loaded.dailyEventId || fresh.dailyEventId,
                dailyMissions: Array.isArray(loaded.dailyMissions) && loaded.dailyMissions.length > 0
                    ? loaded.dailyMissions
                    : fresh.dailyMissions,
                todayStats: { ...fresh.todayStats, ...(loaded.todayStats || {}) },
                upgrades: {
                    ...fresh.upgrades,
                    ...(loaded.upgrades || {}),
                    glassLevel: Math.max(1, loaded.upgrades?.glassLevel || 1),
                },
                stats: { ...fresh.stats, ...(loaded.stats || {}) },
                inventory: loaded.inventory || fresh.inventory,
                shelves: Array.isArray(loaded.shelves) ? loaded.shelves : fresh.shelves,
                glassShelves: Array.isArray(loaded.glassShelves) ? loaded.glassShelves : fresh.glassShelves,
            };
        }
    }

    _scheduleSave() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        if (this.isStaticHost) {
            this.saveStatus = 'Saved';
            if (this.el.saveStatus) this.el.saveStatus.textContent = this.saveStatus;
            return;
        }
        this.saveStatus = 'Saving...';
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
                this.saveStatus = res.ok ? 'Saved' : 'Saved Locally';
            } catch (_) {
                this.saveStatus = 'Saved Locally';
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
        if (!this.isStarted || this.state.dayClosed || this.isPaused) return;
        const inSquishModal = !this.el.squishModal.classList.contains('hidden');
        if (inSquishModal) return;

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
        const eventSpec = getDailyEventById(this.state.dailyEventId);
        if (this.customers.length < shopSpec.maxCustomers) {
            this.spawnTimer -= dt;
            if (this.spawnTimer <= 0) {
                this._spawnCustomer(false);
                const baseInterval = 5.5 * (1 - (ambience?.spawnSpeedup || 0)) * (eventSpec.spawnSpeedMult || 1);
                this.spawnTimer = Math.max(2.0, baseInterval + Math.random() * 2.0);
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
                bar.style.backgroundColor = pct < 28 ? '#DC2626' : pct < 55 ? '#F59E0B' : '#2563EB';
            }
            if (c.patience <= 0) {
                this.customers.splice(i, 1);
                customerLeft = true;
                this.state.combo = 0;
                this.state.reputation = Math.max(1.0, Number((this.state.reputation - 0.1).toFixed(2)));
                audioEngine.playSoftReject();
                this._showToast(`${c.name} left after waiting too long.`, 'warn');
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
            vipLoungeLevel: this.state.upgrades.vipLoungeLevel || 0,
            stockedIds,
            dailyEventId: this.state.dailyEventId,
        });

        if (isInitial && this.state.stats.totalSold === 0) {
            customer.name = 'Aura';
            customer.isVip = false;
            customer.requestText = 'Mau Blueberry Milk Bun-nya satu ya.';
            customer.criteria = { itemId: 'blueberry_bun' };
            customer.chips = [
                { kind: 'item', value: 'blueberry_bun', label: 'Blueberry Milk Bun' },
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
                this._showToast('Stock is empty! Order squishies from the Catalog.', 'info');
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
                this._showToast('No buyer waiting at the counter right now.', 'info');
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
                this._showToast('Glass Case is full!', 'warn');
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
            this._showToast(`${customer.name}: "Maaf, bukan yang itu yang aku cari."`, 'warn');
            this._renderHud();
            return;
        }

        const oldLevel = this._getPlayerLevelInfo().level;
        const shopSpec = SHOP_LEVELS[this.state.upgrades.shopLevel - 1];
        const glassSpec = GLASS_CASE_LEVELS[this.state.upgrades.glassLevel];
        const cashierSpec = AUTO_CASHIER_LEVELS[this.state.upgrades.autoCashierLevel];
        const vipSpec = VIP_LOUNGE_LEVELS[this.state.upgrades.vipLoungeLevel || 0];
        const benchSpec = SQUISH_BENCH_LEVELS[this.state.upgrades.squishBenchLevel || 0];
        const scentSpec = SCENT_BAR_LEVELS[this.state.upgrades.scentBarLevel || 0];
        const eventSpec = getDailyEventById(this.state.dailyEventId);

        let price = squishy.sellPrice * evalResult.multiplier;
        price *= 1 + (shopSpec?.priceBonus || 0) + (scentSpec?.saleBonus || 0);
        if (zone === 'glass') price *= 1 + (glassSpec?.priceBonus || 0.35) + (eventSpec.glassBonusExtra || 0);
        if (squishy.category === 'hero' && eventSpec.heroPriceBonus) price *= 1 + eventSpec.heroPriceBonus;
        if (squishy.licenseType === 'licensed' && eventSpec.licensedPriceBonus) price *= 1 + eventSpec.licensedPriceBonus;
        if (customer.isVip) price *= 1.35 + (vipSpec?.vipPriceBonus || 0);

        let tip = Math.round(price * evalResult.tipRatio);
        if (!byAutoCashier) {
            if (slot.multiStyleDemo) {
                tip += Math.round(price * (0.28 + (eventSpec.squishTipExtra || 0) + (benchSpec?.squishTipBonus || 0)));
            } else if (slot.squishedDemo) {
                tip += Math.round(price * (0.15 + (eventSpec.squishTipExtra || 0) + (benchSpec?.squishTipBonus || 0)));
            }
        }
        if (byAutoCashier && cashierSpec?.tipBonus) tip += Math.round(price * cashierSpec.tipBonus);

        let earnedXp = (evalResult.grade === 'perfect' ? 14 : 8) + (eventSpec.xpBonusPerSale || 0) + (scentSpec?.xpBonus || 0);
        if (customer.isVip) earnedXp += 8;
        if (slot.multiStyleDemo && !byAutoCashier) earnedXp += 4;
        if ((slot.squishedDemo || slot.multiStyleDemo) && !byAutoCashier) earnedXp += (benchSpec?.squishXpBonus || 0);

        if (evalResult.grade === 'perfect') {
            this.state.combo += 1;
            tip += Math.min(25, this.state.combo * 3);
            this.state.stats.perfectSales += 1;
            this.state.todayStats.perfect = (this.state.todayStats.perfect || 0) + 1;
            this.state.todayStats.bestCombo = Math.max(this.state.todayStats.bestCombo || 0, this.state.combo);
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
        if (squishy.category === 'hero') this.state.todayStats.heroSold = (this.state.todayStats.heroSold || 0) + 1;
        if (squishy.licenseType === 'licensed') this.state.todayStats.licensedSold = (this.state.todayStats.licensedSold || 0) + 1;
        if (zone === 'glass') this.state.todayStats.glassSold = (this.state.todayStats.glassSold || 0) + 1;
        if (RISE_TIERS[squishy.rise]?.isSlowRising) this.state.todayStats.slowSold = (this.state.todayStats.slowSold || 0) + 1;
        this._syncDailyMissionsProgress(true);

        arr[index] = null;
        this.customers = this.customers.filter((c) => c.uid !== customer.uid);
        this.selectedCustomerUid = this.customers[0]?.uid || null;

        // Customer holds & squishes the squishy right on the counter!
        if (!byAutoCashier) {
            const reactions = evalResult.grade === 'perfect'
                ? [
                    `Wah empuk banget ${squishy.name}-nya, makasih ya!`,
                    `Suka banget, slow rising-nya pas! Aku ambil ya.`,
                    `Bagus banget aslinya, makasih!`,
                ]
                : [
                    `Boleh deh yang ini juga lucu, makasih ya.`,
                    `Oke aku ambil yang ini aja, makasih!`,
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

        const newLevelInfo = this._getPlayerLevelInfo();
        if (newLevelInfo.level > oldLevel) {
            const lvlDef = PLAYER_LEVELS.find((l) => l.level === newLevelInfo.level);
            const bonus = lvlDef?.rewardCoins || 50;
            this.state.coins += bonus;
            audioEngine.playLevelUpFanfare();
            this._showToast(
                `LEVEL UP TO LV.${newLevelInfo.level}! (+${bonus} Coins) ${lvlDef?.unlockSummary || ''}`,
                'success'
            );
        } else {
            audioEngine.playCashRegister(evalResult.grade === 'perfect');
        }

        this._spawnCoinFloat(`+${totalCoins} Coins`, `+${earnedXp} XP`);

        if (newLevelInfo.level === oldLevel) {
            const bonusText = slot.multiStyleDemo && !byAutoCashier
                ? ' (+ASMR Combo!)'
                : slot.squishedDemo && !byAutoCashier
                    ? ' (+Squish Tip)'
                    : '';
            this._showToast(
                `${byAutoCashier ? '[Auto] ' : ''}Sold ${squishy.name} to ${customer.name} (+${totalCoins} Coins${bonusText})`,
                evalResult.grade === 'perfect' ? 'success' : 'info'
            );
        }

        this.spawnTimer = Math.min(this.spawnTimer, 1.8);
        this.renderAll();
        this._scheduleSave();
    }

    _getEffectiveBuyPrice(squishy) {
        const eventSpec = getDailyEventById(this.state.dailyEventId);
        const supplierSpec = SUPPLIER_VIP_LEVELS[this.state.upgrades.supplierVipLevel || 0];
        const totalDiscount = (eventSpec.supplierDiscount || 0) + (supplierSpec?.discount || 0);
        if (totalDiscount > 0) {
            return Math.max(8, Math.round(squishy.buyPrice * Math.max(0.5, 1 - totalDiscount)));
        }
        return squishy.buyPrice;
    }

    togglePause(forceState = null) {
        if (!this.isStarted || this.state.dayClosed) return;
        this.isPaused = forceState !== null ? Boolean(forceState) : !this.isPaused;
        audioEngine.playPop(this.isPaused ? 0.9 : 1.2);
        this._renderHud();
        this._showToast(this.isPaused ? 'Game paused.' : 'Shop resumed!', 'info');
    }

    _syncDailyMissionsProgress(notifyOnComplete = false) {
        const missions = this.state.dailyMissions || [];
        const ts = this.state.todayStats || {};
        missions.forEach((m) => {
            const wasDone = m.progress >= m.target;
            const val = ts[m.metric] || 0;
            m.progress = Math.min(m.target, val);
            if (!wasDone && m.progress >= m.target && !m.claimed && notifyOnComplete) {
                audioEngine.playUpgradeChime();
                this._showToast(`Quest Complete: "${m.title}" — Tap Quests to claim +${m.rewardCoins} Coins!`, 'success');
            }
        });
    }

    _claimDailyMission(missionId) {
        const mission = (this.state.dailyMissions || []).find((m) => m.id === missionId);
        if (!mission || mission.claimed || mission.progress < mission.target) return;

        const oldLevel = this._getPlayerLevelInfo().level;
        mission.claimed = true;
        this.state.coins += mission.rewardCoins;
        this.state.xp = (this.state.xp || 0) + mission.rewardXp;
        this.state.todayStats.earned += mission.rewardCoins;
        this.state.todayStats.xp += mission.rewardXp;

        const newLevelInfo = this._getPlayerLevelInfo();
        if (newLevelInfo.level > oldLevel) {
            const lvlDef = PLAYER_LEVELS.find((l) => l.level === newLevelInfo.level);
            const bonus = lvlDef?.rewardCoins || 50;
            this.state.coins += bonus;
            audioEngine.playLevelUpFanfare();
            this._showToast(`LEVEL UP TO LV.${newLevelInfo.level}! (+${bonus} Coins)`, 'success');
        } else {
            audioEngine.playCashRegister(true);
        }

        this._spawnCoinFloat(`+${mission.rewardCoins} Coins`, `+${mission.rewardXp} XP`);
        this.openMissionsModal();
        this.renderAll();
        this._scheduleSave();
    }

    openMissionsModal() {
        this._syncDailyMissionsProgress(false);
        const eventSpec = getDailyEventById(this.state.dailyEventId);
        const missions = this.state.dailyMissions || [];
        const doneCount = missions.filter((m) => m.progress >= m.target).length;

        if (this.el.missionsModalDayLabel) {
            this.el.missionsModalDayLabel.textContent = `Day ${this.state.day} • Shop Bulletin`;
        }
        if (this.el.missionsModalProgress) {
            this.el.missionsModalProgress.textContent = `${doneCount}/${missions.length} Completed`;
        }

        if (this.el.dailyEventCard) {
            this.el.dailyEventCard.innerHTML = `
                <div class="flex items-start justify-between gap-2">
                    <div>
                        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider" style="background:${eventSpec.badgeBg};color:${eventSpec.badgeText}">
                            ${ICONS.sparkle} Active Shop Atmosphere
                        </span>
                        <h4 class="font-display font-bold text-base text-[#0F172A] mt-1">${eventSpec.name}</h4>
                        <div class="text-[11px] font-semibold text-[#64748B]">Visual Mood: ${eventSpec.atmosphereLabel}</div>
                    </div>
                </div>
                <p class="mt-2 px-3 py-2 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-bold text-[#1E3A8A]">
                    ${eventSpec.bonusSummary}
                </p>
            `;
        }

        if (this.el.dailyMissionsList) {
            this.el.dailyMissionsList.innerHTML = missions.map((m) => {
                const pct = Math.min(100, Math.round((m.progress / m.target) * 100));
                const isDone = m.progress >= m.target;
                return `
                    <div class="rounded-xl border ${m.claimed ? 'border-[#CBD5E1] bg-[#F8FAFC] opacity-75' : isDone ? 'border-[#2563EB] bg-[#EFF6FF]' : 'border-[#E2E8F0] bg-white'} p-3">
                        <div class="flex items-start justify-between gap-2">
                            <div class="min-w-0">
                                <div class="font-extrabold text-xs sm:text-sm text-[#0F172A]">${m.title}</div>
                                <div class="text-[11px] font-semibold text-[#475569] mt-0.5">${m.description}</div>
                            </div>
                            <div class="text-right shrink-0">
                                <div class="text-[11px] font-extrabold text-[#B45309]">+${m.rewardCoins} Coins</div>
                                <div class="text-[10px] font-bold text-[#2563EB]">+${m.rewardXp} XP</div>
                            </div>
                        </div>
                        <div class="flex items-center gap-2 mt-2.5">
                            <div class="flex-1 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                                <div class="h-full ${isDone ? 'bg-[#10B981]' : 'bg-[#2563EB]'} rounded-full transition-[width] duration-200" style="width:${pct}%"></div>
                            </div>
                            <span class="text-[11px] font-extrabold text-[#0F172A] shrink-0">${m.progress}/${m.target}</span>
                            ${m.claimed
                                ? `<span class="px-2.5 py-1 rounded-lg text-[10.5px] font-extrabold bg-[#E2E8F0] text-[#475569]">Claimed</span>`
                                : isDone
                                    ? `<button type="button" data-claim-mission="${m.id}" class="btn-tactile btn-primary-blue px-3 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer">Claim</button>`
                                    : ''
                            }
                        </div>
                    </div>
                `;
            }).join('');
        }

        this.el.dailyMissionsModal?.classList.remove('hidden');
    }

    closeMissionsModal() {
        this.el.dailyMissionsModal?.classList.add('hidden');
    }

    _buyFromSupplier(itemId, qty = 1) {
        const squishy = getSquishyById(itemId);
        const lvl = this._getPlayerLevelInfo().level;
        if (squishy.unlockLevel > lvl) {
            this._showToast(`Serve more buyers to reach Level ${squishy.unlockLevel}!`, 'warn');
            return;
        }
        const unitPrice = this._getEffectiveBuyPrice(squishy);
        const totalCost = unitPrice * qty;
        if (this.state.coins < totalCost) {
            audioEngine.playSoftReject();
            this._showToast(`Not enough coins! Need ${totalCost} coins.`, 'warn');
            return;
        }

        this.state.coins -= totalCost;
        let placedDisplay = 0;
        let toStock = 0;

        for (let i = 0; i < qty; i++) {
            const mainIdx = this.state.shelves.findIndex((s) => s === null);
            if (mainIdx !== -1) {
                this.state.shelves[mainIdx] = { itemId, squishedDemo: false, multiStyleDemo: false };
                placedDisplay++;
                continue;
            }
            const glassIdx = this.state.glassShelves.findIndex((s) => s === null);
            if (glassIdx !== -1) {
                this.state.glassShelves[glassIdx] = { itemId, squishedDemo: false, multiStyleDemo: false };
                placedDisplay++;
                continue;
            }
            this.state.inventory[itemId] = (this.state.inventory[itemId] || 0) + 1;
            toStock++;
        }

        audioEngine.playPop(placedDisplay > 0 ? 1.25 : 1.08);
        if (placedDisplay > 0 && toStock === 0) {
            this._showToast(`Bought ${qty}× ${squishy.name} — placed directly on showcase!`, 'success');
        } else if (placedDisplay > 0 && toStock > 0) {
            this._showToast(`Placed ${placedDisplay}× on showcase & ${toStock}× in Stock (display full)!`, 'success');
        } else {
            this._showToast(`Display full! ${qty}× ${squishy.name} stored in Stock.`, 'info');
        }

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
            this._showToast('Display table is full! Sell items or expand your shop.', 'warn');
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
            this._showToast(`Placed ${placed} squishies onto the display!`, 'success');
            this.renderAll();
            this._scheduleSave();
        } else {
            this._showToast('Display is already full or Stock is empty.', 'info');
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
            this.state.shopName = 'Shopkins Squishy';
            this._syncShelfCapacities();
            successMsg = `Upgraded to ${next.name} (${next.slots} slots)!`;
        } else if (key === 'glassLevel') {
            const next = GLASS_CASE_LEVELS[this.state.upgrades.glassLevel + 1];
            if (!next) return;
            cost = next.cost;
            if (this.state.coins < cost) return this._notEnoughCoins(cost);
            this.state.coins -= cost;
            this.state.upgrades.glassLevel = next.level;
            this._syncShelfCapacities();
            successMsg = `${next.name} unlocked! (+${Math.round(next.priceBonus * 100)}% sell price)`;
        } else if (key === 'autoCashierLevel') {
            const next = AUTO_CASHIER_LEVELS[this.state.upgrades.autoCashierLevel + 1];
            if (!next) return;
            cost = next.cost;
            if (this.state.coins < cost) return this._notEnoughCoins(cost);
            this.state.coins -= cost;
            this.state.upgrades.autoCashierLevel = next.level;
            this.autoCashierProgress = 0;
            successMsg = `${next.name} is now active at the counter!`;
        } else if (key === 'ambienceLevel') {
            const next = AMBIENCE_LEVELS[this.state.upgrades.ambienceLevel + 1];
            if (!next) return;
            cost = next.cost;
            if (this.state.coins < cost) return this._notEnoughCoins(cost);
            this.state.coins -= cost;
            this.state.upgrades.ambienceLevel = next.level;
            successMsg = `${next.name} installed!`;
        } else if (key === 'vipLoungeLevel') {
            const next = VIP_LOUNGE_LEVELS[(this.state.upgrades.vipLoungeLevel || 0) + 1];
            if (!next) return;
            cost = next.cost;
            if (this.state.coins < cost) return this._notEnoughCoins(cost);
            this.state.coins -= cost;
            this.state.upgrades.vipLoungeLevel = next.level;
            successMsg = `${next.name} opened for VIPs!`;
        } else if (key === 'squishBenchLevel') {
            const next = SQUISH_BENCH_LEVELS[(this.state.upgrades.squishBenchLevel || 0) + 1];
            if (!next) return;
            cost = next.cost;
            if (this.state.coins < cost) return this._notEnoughCoins(cost);
            this.state.coins -= cost;
            this.state.upgrades.squishBenchLevel = next.level;
            successMsg = `${next.name} ready for ASMR squish tips!`;
        } else if (key === 'supplierVipLevel') {
            const next = SUPPLIER_VIP_LEVELS[(this.state.upgrades.supplierVipLevel || 0) + 1];
            if (!next) return;
            cost = next.cost;
            if (this.state.coins < cost) return this._notEnoughCoins(cost);
            this.state.coins -= cost;
            this.state.upgrades.supplierVipLevel = next.level;
            successMsg = `${next.name} active (-${Math.round(next.discount * 100)}% Catalog prices)!`;
        } else if (key === 'scentBarLevel') {
            const next = SCENT_BAR_LEVELS[(this.state.upgrades.scentBarLevel || 0) + 1];
            if (!next) return;
            cost = next.cost;
            if (this.state.coins < cost) return this._notEnoughCoins(cost);
            this.state.coins -= cost;
            this.state.upgrades.scentBarLevel = next.level;
            successMsg = `${next.name} upgraded! (+Coins & XP every sale!)`;
        }

        audioEngine.playUpgradeChime();
        this._showToast(successMsg, 'success');
        this.renderAll();
        this._scheduleSave();
    }

    _notEnoughCoins(cost) {
        audioEngine.playSoftReject();
        this._showToast(`Not enough coins! Need ${cost} coins.`, 'warn');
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
        this.state.todayStats.squishTests = (this.state.todayStats.squishTests || 0) + 1;
        this._syncDailyMissionsProgress(true);

        this.el.squishTitle.textContent = squishy.name;
        this.el.squishSubtitle.textContent = squishy.description;
        this.el.squishBadges.innerHTML = `
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-extrabold" style="background:${brand.bg};color:${brand.text}">
                ${squishy.licenseType === 'licensed' ? `★ ${brand.label} (Licensed)` : 'Common'}
            </span>
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-extrabold" style="background:${sizeMeta.bg};color:${sizeMeta.text}">
                ${sizeMeta.label}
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
            const buyCost = this._getEffectiveBuyPrice(squishy);
            const canAfford = this.state.coins >= buyCost;
            this.el.squishContextInfo.innerHTML = unlocked
                ? `<div class="text-xs font-semibold text-[#1E3A8A] bg-[#EFF6FF] px-3 py-2 rounded-xl">Test all 8 ASMR squish styles before ordering!</div>`
                : `<div class="text-xs font-bold text-[#1E40AF] bg-[#DBEAFE] border border-[#93C5FD] px-3 py-2 rounded-xl">Unlocks automatically at <strong>Level ${squishy.unlockLevel}</strong> (serve customers to gain XP!).</div>`;
            this.el.squishPrimaryCta.textContent = unlocked ? `Buy 1× (${buyCost} Coins)` : `Locked (Lv.${squishy.unlockLevel})`;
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
                        <div class="font-extrabold">Buyer ${customer.name}: ${evalRes.label}</div>
                        <div class="mt-0.5 opacity-90">${evalRes.reasons.join(' • ')}</div>
                        <div class="mt-1 font-bold text-[#1D4ED8]">Try 2+ Squish Styles for a +28% ASMR Combo Tip!</div>
                    </div>
                `;
                this.el.squishPrimaryCta.textContent = `Give to ${customer.name}`;
                this.el.squishPrimaryCta.disabled = false;
                this.el.squishPrimaryCta.onclick = () => {
                    this.closeSquishModal();
                    this._completeSale(customer, context.zone, context.index, false);
                };
            } else {
                this.el.squishContextInfo.innerHTML = '';
                this.el.squishPrimaryCta.textContent = 'Done Squishing';
                this.el.squishPrimaryCta.disabled = false;
                this.el.squishPrimaryCta.onclick = () => this.closeSquishModal();
            }
        } else {
            this.el.squishContextInfo.innerHTML = '';
            this.el.squishPrimaryCta.textContent = 'Place on Display Table';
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
                this.el.squishComboTag.textContent = `${t.modesTriedCount} Styles Combo! (+28% Tip)`;
            } else {
                this.el.squishComboTag.textContent = `${t.modesTriedCount}/8 Styles Tried`;
            }
        }

        if (this.el.squishRiseTimer) {
            const shown = t.isRecovering
                ? t.recoveryElapsed
                : t.lastRecordedRiseTime > 0
                    ? t.lastRecordedRiseTime
                    : 0;
            this.el.squishRiseTimer.textContent = `${shown.toFixed(2)}s`;
        }

        if (this.el.squishRiseStatus) {
            const modeObj = SQUISH_MODES.find((m) => m.id === t.mode);
            const label = modeObj ? modeObj.label : 'Squish';
            if (t.isPressing) {
                this.el.squishRiseStatus.textContent = `${label} active (${t.squishPercent}%) — Release to watch slow rising!`;
            } else if (t.isRecovering) {
                this.el.squishRiseStatus.textContent = 'Slowly rising back to original shape...';
            } else if (t.lastRecordedRiseTime > 0) {
                this.el.squishRiseStatus.textContent = `Recovered in ${t.lastRecordedRiseTime.toFixed(1)}s! Try another style above!`;
            } else {
                this.el.squishRiseStatus.textContent = 'Pick any of the 8 squish styles above and press the squishy!';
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

        this.el.shopNameBadge.textContent = 'Shopkins Squishy';
        this.el.playerLevelBadge.textContent = `Lv.${lvl.level}`;
        if (this.el.xpBar) this.el.xpBar.style.width = `${lvl.progressPct}%`;
        if (this.el.xpText) {
            this.el.xpText.textContent = lvl.isMax ? 'MAX' : `${lvl.xpInLevel}/${lvl.xpNeededForNext}`;
        }

        const formattedCoins = this.state.coins.toLocaleString('en-US');
        this.el.coins.textContent = formattedCoins;
        if (this.el.phoneCoins) this.el.phoneCoins.textContent = formattedCoins;
        if (this.el.phoneLevelBadge) {
            this.el.phoneLevelBadge.textContent = `Lv.${lvl.level} • ${unlockedCount}/50 Unlocked`;
        }

        this.el.reputation.textContent = this.state.reputation.toFixed(1);
        this.el.day.textContent = `Day ${this.state.day}`;
        this.el.clock.textContent = this.state.dayClosed ? 'CLOSED' : this.isPaused ? 'PAUSED' : this._formatGameClock(':');
        if (this.el.phoneClock) this.el.phoneClock.textContent = this._formatGameClock('.');
        this.el.saveStatus.textContent = this.saveStatus;

        if (this.el.pauseBtn) {
            this.el.pauseBtn.innerHTML = this.isPaused
                ? `${ICONS.play}<span>Resume</span>`
                : `${ICONS.pause}<span class="hidden sm:inline">Pause</span>`;
            this.el.pauseBtn.className = this.isPaused
                ? 'inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl text-[10.5px] sm:text-[11px] font-extrabold border border-[#F59E0B] bg-[#F59E0B] text-[#0F172A] cursor-pointer'
                : 'inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl text-[10.5px] sm:text-[11px] font-extrabold border border-[#3B82F6] bg-[#1E3A8A] text-white hover:bg-[#2563EB] cursor-pointer';
        }
        if (this.el.pausedOverlay) {
            this.el.pausedOverlay.classList.toggle('hidden', !this.isPaused);
        }

        if (this.el.comboWrap) {
            this.el.comboWrap.classList.toggle('hidden', this.state.combo < 2);
            this.el.combo.textContent = `${this.state.combo}×`;
        }

        if (this.el.soundBtn) {
            this.el.soundBtn.innerHTML = `${this.state.soundEnabled ? ICONS.soundOn : ICONS.soundOff}<span class="hidden sm:inline">${this.state.soundEnabled ? 'ASMR' : 'Muted'}</span>`;
            this.el.soundBtn.classList.toggle('bg-[#2563EB]', this.state.soundEnabled);
            this.el.soundBtn.classList.toggle('border-[#60A5FA]', this.state.soundEnabled);
        }

        const eventSpec = getDailyEventById(this.state.dailyEventId);
        if (this.el.sceneEventLabel) this.el.sceneEventLabel.textContent = eventSpec.shortBadge;
        if (this.el.sceneEventDot) this.el.sceneEventDot.style.backgroundColor = eventSpec.badgeText;

        this._syncDailyMissionsProgress(false);
        const missions = this.state.dailyMissions || [];
        const completedCount = missions.filter((m) => m.progress >= m.target).length;
        const claimableCount = missions.filter((m) => m.progress >= m.target && !m.claimed).length;
        if (this.el.missionsPillCount) {
            this.el.missionsPillCount.textContent = claimableCount > 0 ? `${claimableCount} Claim!` : `${completedCount}/${missions.length}`;
            this.el.missionsPillCount.className = claimableCount > 0
                ? 'px-1.5 py-0.2 rounded-full bg-[#F59E0B] text-[#0F172A] text-[10px] font-extrabold animate-pulse'
                : 'px-1.5 py-0.2 rounded-full bg-[#2563EB] text-white text-[10px]';
        }
    }

    _renderBackdrop() {
        const level = this.state.upgrades.shopLevel;
        this.lastBackdropBucket = this.state.dayProgress >= 78 ? 2 : this.state.dayProgress >= 52 ? 1 : 0;
        this.el.sceneBackdrop.innerHTML = renderShopBackdropSvg(level, this.state.dayProgress, this.state.dailyEventId);
    }

    _renderCustomers() {
        if (this.customerInspecting) {
            const { customer, squishy, reactionText } = this.customerInspecting;
            const thumb = getSquishyThumbnail(squishy, 128);
            this.el.activeCustomerStage.innerHTML = `
                <div class="flex-none -mb-1">
                    ${renderCustomerHoldingSquishy(customer.avatar, thumb, squishy.size)}
                </div>
                <div class="speech-card flex-1 max-w-md mb-3 rounded-2xl p-2.5 sm:p-3.5 border-[#2563EB] bg-[#EFF6FF]">
                    <div class="flex items-center justify-between gap-2">
                        <span class="font-extrabold text-xs sm:text-sm text-[#1E3A8A]">${customer.name}</span>
                        <span class="px-2 py-0.5 rounded-md bg-[#2563EB] text-white text-[10px] font-extrabold">Sold!</span>
                    </div>
                    <p class="text-xs sm:text-[13.5px] font-bold text-[#0F172A] leading-snug mt-1">
                        "${reactionText}"
                    </p>
                </div>
            `;
            return;
        }

        if (this.state.dayClosed) {
            this.el.customerQueuePills.innerHTML = '';
            this.el.activeCustomerStage.innerHTML = `
                <div class="mb-4 px-4 py-3 rounded-xl bg-[#0F172A]/90 text-[#DBEAFE] text-xs font-bold border border-[#3B82F6]/40 text-center">
                    Shop closed for the night (21:00). Start the next day whenever you are ready!
                </div>
            `;
            return;
        }

        if (this.customers.length === 0) {
            this.el.customerQueuePills.innerHTML = '';
            this.el.activeCustomerStage.innerHTML = `
                <div class="mb-4 px-4 py-2.5 rounded-xl bg-[#0F172A]/85 backdrop-blur-xs text-[#DBEAFE] text-xs font-bold border border-[#60A5FA]/30">
                    Waiting for buyers... Keep your blue display table stocked!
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
                                ? 'bg-white text-[#0F172A] ring-2 ring-[#2563EB] shadow-md'
                                : 'bg-[#0F172A]/80 text-[#DBEAFE] hover:bg-[#0F172A]'
                        }">
                        ${renderCustomerMiniAvatar(c.avatar, c.isVip)}
                        <span>#${idx + 1} ${c.name}</span>
                    </button>
                `;
            }).join('');
        } else {
            this.el.customerQueuePills.innerHTML = '';
        }

        if (!selected) return;
        const pct = Math.max(0, Math.min(100, (selected.patience / selected.maxPatience) * 100));
        const barColor = pct < 28 ? '#DC2626' : pct < 55 ? '#F59E0B' : '#2563EB';
        const quickOpt = this._findQuickFulfillOption(selected);

        let quickActionHtml = '';
        if (!quickOpt.readyOnDisplay) {
            if (quickOpt.inStockItem) {
                quickActionHtml = `
                    <button type="button" data-quick-place="${quickOpt.inStockItem.id}"
                        class="btn-tactile btn-primary-blue mt-2 w-full py-1.5 px-2.5 rounded-lg text-[11px] font-extrabold cursor-pointer flex items-center justify-center gap-1">
                        <span>Place from Stock: ${quickOpt.inStockItem.name}</span>
                    </button>
                `;
            } else if (quickOpt.catalogItem) {
                const canAfford = this.state.coins >= quickOpt.unitCost;
                const unlocked = quickOpt.catalogItem.unlockLevel <= this._getPlayerLevelInfo().level;
                quickActionHtml = `
                    <button type="button" data-quick-buy="${quickOpt.catalogItem.id}" ${(!canAfford || !unlocked) ? 'disabled' : ''}
                        class="btn-tactile btn-primary-blue mt-2 w-full py-1.5 px-2.5 rounded-lg text-[11px] font-extrabold disabled:opacity-45 cursor-pointer flex items-center justify-between gap-2">
                        <span class="truncate">+ Quick Buy: ${quickOpt.catalogItem.name}</span>
                        <span class="px-1.5 py-0.5 rounded bg-white/20 shrink-0">${quickOpt.unitCost} Coins</span>
                    </button>
                `;
            }
        }

        this.el.activeCustomerStage.innerHTML = `
            <div class="customer-bob flex-none -mb-1">
                ${renderStandingCustomerSvg(selected.avatar, pct / 100, selected.isVip)}
            </div>
            <div class="speech-card flex-1 max-w-md mb-3 rounded-2xl p-2.5 sm:p-3.5">
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-1.5 min-w-0">
                        ${selected.isVip ? `<span class="px-1.5 py-0.5 rounded bg-[#F5B82E] text-[#3B2100] text-[10px] font-extrabold uppercase">VIP</span>` : ''}
                        <span class="font-extrabold text-xs sm:text-sm text-[#0F172A] truncate">${selected.name}</span>
                    </div>
                    ${quickOpt.readyOnDisplay
                        ? `<span class="text-[10px] font-extrabold text-[#1D4ED8] bg-[#EFF6FF] px-2 py-0.5 rounded-md shrink-0">Tap Give ↓</span>`
                        : `<span class="text-[10px] font-extrabold text-[#B45309] bg-[#FEF3C7] px-2 py-0.5 rounded-md shrink-0">Not on Display</span>`
                    }
                </div>
                <p class="text-xs sm:text-[13.5px] font-semibold text-[#0F172A] leading-snug mt-1">
                    "${selected.requestText}"
                </p>
                ${quickActionHtml}
                <div class="mt-2 h-1.5 w-full bg-[#E2E8F0] rounded-full overflow-hidden">
                    <div data-patience-bar="${selected.uid}" class="h-full rounded-full transition-[width] duration-200" style="width:${pct}%;background:${barColor}"></div>
                </div>
            </div>
        `;
    }

    _findQuickFulfillOption(customer) {
        const displayed = [...this.state.shelves, ...this.state.glassShelves].filter(Boolean);
        const hasMatchOnDisplay = displayed.some(
            (slot) => evaluateMatch(customer, getSquishyById(slot.itemId)).grade === 'perfect'
        );
        if (hasMatchOnDisplay) return { readyOnDisplay: true };

        for (const [itemId, qty] of Object.entries(this.state.inventory || {})) {
            if (qty > 0) {
                const sq = getSquishyById(itemId);
                if (evaluateMatch(customer, sq).grade === 'perfect') {
                    return { readyOnDisplay: false, inStockItem: sq };
                }
            }
        }

        const playerLvl = this._getPlayerLevelInfo().level;
        if (customer.criteria?.itemId) {
            const exact = getSquishyById(customer.criteria.itemId);
            return {
                readyOnDisplay: false,
                catalogItem: exact,
                unitCost: this._getEffectiveBuyPrice(exact),
            };
        }

        const matchingUnlocked = SQUISHY_CATALOG
            .filter((sq) => sq.unlockLevel <= playerLvl && evaluateMatch(customer, sq).grade === 'perfect')
            .sort((a, b) => this._getEffectiveBuyPrice(a) - this._getEffectiveBuyPrice(b));

        const pick = matchingUnlocked[0] || null;
        return {
            readyOnDisplay: false,
            catalogItem: pick,
            unitCost: pick ? this._getEffectiveBuyPrice(pick) : 0,
        };
    }

    _renderAutoCashierWidget() {
        const spec = AUTO_CASHIER_LEVELS[this.state.upgrades.autoCashierLevel];
        if (!spec || spec.level === 0) {
            this.el.autoCashierWidget.innerHTML = '';
            return;
        }

        this.el.autoCashierWidget.innerHTML = `
            <div class="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-white bg-[#0F172A]/85 backdrop-blur-xs border border-[#60A5FA]/40 pl-1.5 pr-2.5 py-1 rounded-full shadow-md">
                <span class="relative flex items-center justify-center w-5 h-5">
                    <svg viewBox="0 0 24 24" class="w-5 h-5 -rotate-90">
                        <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="3"/>
                        <circle id="auto-cashier-ring" cx="12" cy="12" r="9" fill="none" stroke="#38BDF8" stroke-width="3"
                            stroke-dasharray="56.5" stroke-dashoffset="56.5" stroke-linecap="round"/>
                    </svg>
                </span>
                <span>${spec.level === 1 ? 'Auto-Cashier' : 'Smart POS'}</span>
                <span id="auto-cashier-status" class="text-[10px] font-semibold text-[#93C5FD]">Ready</span>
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
        status.textContent = working ? 'Serving...' : 'Ready';
    }

    _renderRackViewTabs() {
        const glassUnlocked = this.state.upgrades.glassLevel > 0;
        const glassOccupied = this.state.glassShelves.filter(Boolean).length;
        if (this.el.btnRackGlass) {
            this.el.btnRackGlass.innerHTML = glassUnlocked
                ? `${ICONS.glass} <span>Glass Case (${glassOccupied}/${this.state.glassShelves.length})</span>`
                : `${ICONS.lock} <span>Glass Case</span>`;
        }

        this.el.rackViewBtns.forEach((btn) => {
            const active = btn.dataset.rackView === this.rackView;
            btn.className = active
                ? 'rack-view-btn px-3 py-1 rounded-lg text-xs font-extrabold bg-white text-[#1E3A8A] shadow-xs cursor-pointer flex items-center gap-1'
                : 'rack-view-btn px-3 py-1 rounded-lg text-xs font-bold bg-[#1E3A8A]/75 text-[#DBEAFE] hover:bg-[#1E3A8A] cursor-pointer flex items-center gap-1';
        });
    }

    _renderSlotCard(slot, zone, index) {
        const isGlass = zone === 'glass';

        if (!slot) {
            return `
                <button type="button" data-slot-index="${index}"
                    class="group flex flex-col items-center justify-center p-3 rounded-xl border-2 border-dashed min-h-[148px] transition-all cursor-pointer ${
                        isGlass
                            ? 'border-[#38BDF8] bg-white/60 hover:bg-white/90 text-[#0369A1]'
                            : 'border-[#60A5FA] bg-white/55 hover:bg-white/90 text-[#1D4ED8]'
                    }">
                    <span class="w-9 h-9 rounded-full flex items-center justify-center bg-white border border-current/25 text-lg font-extrabold group-hover:scale-105 transition-transform">+</span>
                    <span class="text-xs font-extrabold mt-1.5">Add Squishy</span>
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
                class="${isGlass ? 'glass-slot-card' : 'blue-tray-slot'} relative flex flex-col p-2.5 rounded-xl transition-transform cursor-pointer">
                <div class="flex items-center justify-between gap-1">
                    ${matchGrade === 'perfect'
                        ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-[#2563EB] text-white">Match!</span>`
                        : `<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-[#EFF6FF] text-[#1E40AF]">${displayPrice} Coins</span>`
                    }
                    <div class="flex items-center gap-1">
                        ${slot.multiStyleDemo
                            ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-[#DBEAFE] text-[#1D4ED8]" title="ASMR Combo +28%">+28%</span>`
                            : slot.squishedDemo
                                ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-[#E0F2FE] text-[#0369A1]" title="Squish Tip +15%">+Tip</span>`
                                : ''
                        }
                        ${canMoveGlass ? `
                            <button type="button" data-slot-action="move-glass" data-slot-index="${index}" title="Move to Glass Case"
                                class="w-6 h-6 rounded-md bg-sky-100 text-sky-700 hover:bg-sky-200 flex items-center justify-center text-[11px] font-extrabold cursor-pointer">
                                ❖
                            </button>
                        ` : ''}
                        <button type="button" data-slot-action="return" data-slot-index="${index}" title="Return to Stock"
                            class="w-6 h-6 rounded-md bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] flex items-center justify-center text-xs font-bold cursor-pointer">
                            ↩
                        </button>
                    </div>
                </div>

                <div class="flex flex-col items-center my-1">
                    <img src="${thumb}" alt="${squishy.name}" class="${imgSizeClass} object-contain" />
                    <div class="text-xs font-extrabold text-[#0F172A] text-center leading-tight line-clamp-1 mt-0.5">${squishy.name}</div>
                    <div class="flex flex-wrap items-center justify-center gap-1 mt-1">
                        <span class="px-1.5 py-0.2 rounded text-[9px] font-extrabold" style="background:${brand.bg};color:${brand.text}">${brand.label}</span>
                        <span class="px-1.5 py-0.2 rounded text-[9px] font-bold" style="background:${sizeMeta.bg};color:${sizeMeta.text}">${sizeMeta.label}</span>
                    </div>
                    <div class="flex items-center gap-1 mt-0.5">
                        <span class="w-2 h-2 rounded-full shrink-0" style="background:${scent.color}"></span>
                        <span class="text-[10px] font-bold text-[#475569] truncate">${scent.label} • ${rise.shortLabel}</span>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-1.5 mt-auto pt-1.5">
                    <button type="button" data-slot-action="test" data-slot-index="${index}"
                        class="btn-tactile btn-squish-sky py-1.5 px-2 rounded-lg text-[11px] font-extrabold cursor-pointer text-center">
                        Squish
                    </button>
                    <button type="button" data-slot-action="sell" data-slot-index="${index}"
                        class="btn-tactile btn-primary-blue py-1.5 px-2 rounded-lg text-[11px] font-extrabold cursor-pointer text-center">
                        Give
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
                <div class="rounded-2xl border-2 border-[#38BDF8] bg-[#F0F9FF] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                        <div class="font-extrabold text-sm text-[#0C4A6E] flex items-center gap-1.5">
                            ${ICONS.lock} Crystal Glass Showcase Locked
                        </div>
                        <p class="text-xs text-[#0369A1] mt-0.5">Unlock the Glass Showcase for <strong>+35% sell price</strong> and attract VIP Grail Buyers!</p>
                    </div>
                    <button type="button" data-jump-upgrades
                        class="btn-tactile btn-primary-blue px-4 py-2.5 rounded-xl text-xs font-extrabold shrink-0 cursor-pointer">
                        Unlock in Upgrades (${GLASS_CASE_LEVELS[1].cost} Coins)
                    </button>
                </div>
            `;
            return;
        }

        this.el.glassCaseSection.innerHTML = `
            <div class="glass-showcase-box rounded-2xl p-3">
                <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center gap-1.5">
                        <span class="text-[#0369A1]">${ICONS.glass}</span>
                        <h3 class="font-extrabold text-xs sm:text-sm text-[#0C4A6E]">${spec.name}</h3>
                        <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-[#2563EB] text-white">+${Math.round(spec.priceBonus * 100)}% Price</span>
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
                <div class="bg-white rounded-2xl border border-[#E2E8F0] p-6 text-center mt-2">
                    <div class="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mx-auto mb-2.5">${ICONS.box}</div>
                    <h4 class="font-extrabold text-sm text-[#0F172A]">Stockroom Empty</h4>
                    <p class="text-xs text-[#64748B] mt-1 mb-4">Order from 50 boutique &amp; Marvel squishies in the Catalog tab!</p>
                    <button type="button" data-jump-supplier
                        class="btn-tactile btn-primary-blue px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer">
                        Open Catalog
                    </button>
                </div>
            `;
            return;
        }

        const cards = entries.map(([itemId, qty]) => {
            const sq = getSquishyById(itemId);
            const brand = BRANDS[sq.brand || 'common'];
            const sizeMeta = SIZES[sq.size || 'medium'];
            return `
                <div class="p-3 rounded-xl bg-white border border-[#E2E8F0] flex items-center gap-3">
                    <div class="relative shrink-0 bg-[#F8FAFC] rounded-xl p-1 border border-[#E2E8F0]">
                        <img src="${getSquishyThumbnail(sq, 96)}" alt="${sq.name}" class="w-14 h-14 object-contain" />
                        <span class="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#1E3A8A] text-white">×${qty}</span>
                    </div>
                    <div class="min-w-0 flex-1">
                        <div class="font-extrabold text-xs sm:text-sm text-[#0F172A] truncate">${sq.name}</div>
                        <div class="flex flex-wrap gap-1 mt-1">
                            <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded" style="background:${brand.bg};color:${brand.text}">${brand.label}</span>
                            <span class="text-[10px] font-bold px-1.5 py-0.5 rounded" style="background:${sizeMeta.bg};color:${sizeMeta.text}">${sizeMeta.label}</span>
                        </div>
                        <div class="flex flex-wrap gap-1.5 mt-2">
                            <button type="button" data-place-item="${sq.id}" data-place-zone="main"
                                class="px-3 py-1.5 rounded-lg text-[11px] font-extrabold bg-[#2563EB] text-white hover:bg-[#1D4ED8] cursor-pointer">
                                + Table
                            </button>
                            ${hasGlass ? `
                                <button type="button" data-place-item="${sq.id}" data-place-zone="glass"
                                    class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold bg-[#0284C7] text-white hover:bg-[#0369A1] cursor-pointer">
                                    + Glass
                                </button>
                            ` : ''}
                            <button type="button" data-squish-test-id="${sq.id}" data-test-mode="stock"
                                class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold bg-[#EFF6FF] text-[#1D4ED8] cursor-pointer">
                                Squish
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        this.el.dockContent.innerHTML = `
            <div class="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-[#E2E8F0]">
                <span class="text-xs font-bold text-[#475569]">Ready to display</span>
                <button type="button" data-auto-arrange
                    class="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-[#2563EB] text-white hover:bg-[#1D4ED8] cursor-pointer">
                    Auto-Fill Table
                </button>
            </div>
            <div class="space-y-2">${cards}</div>
        `;
    }

    _renderSupplierTab() {
        const lvlInfo = this._getPlayerLevelInfo();
        const filters = [
            { id: 'all', label: 'All (50)' },
            { id: 'unlocked', label: `Unlocked (${SQUISHY_CATALOG.filter((s) => s.unlockLevel <= lvlInfo.level).length})` },
            { id: 'hero', label: 'Marvel Heroes' },
            { id: 'licensed', label: 'Licensed' },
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
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-white border border-[#E2E8F0] text-[#475569]'
                }">
                ${f.label}
            </button>
        `).join('');

        const levelBanner = `
            <div class="bg-white border border-[#BFDBFE] rounded-xl p-2.5">
                <div class="flex items-center justify-between text-[11px] font-extrabold text-[#0F172A]">
                    <span>Level ${lvlInfo.level} • ${lvlInfo.title}</span>
                    <span class="text-[#2563EB]">${lvlInfo.isMax ? 'MAX LEVEL' : `${lvlInfo.xpInLevel}/${lvlInfo.xpNeededForNext} XP`}</span>
                </div>
                <div class="mt-1.5 h-1.5 bg-[#DBEAFE] rounded-full overflow-hidden">
                    <div class="h-full bg-[#2563EB] rounded-full" style="width:${lvlInfo.progressPct}%"></div>
                </div>
                <div class="text-[10.5px] text-[#64748B] mt-1">
                    ${lvlInfo.isMax ? 'All 50 squishies unlocked!' : `Serve buyers to unlock: <strong>${lvlInfo.nextUnlockSummary}</strong>`}
                </div>
            </div>
        `;

        const listHtml = filtered.map((sq) => {
            const scent = SCENTS[sq.scent];
            const rise = RISE_TIERS[sq.rise];
            const brand = BRANDS[sq.brand || 'common'];
            const sizeMeta = SIZES[sq.size || 'medium'];
            const unlocked = sq.unlockLevel <= lvlInfo.level;
            const unitCost = this._getEffectiveBuyPrice(sq);
            const hasDiscount = unitCost < sq.buyPrice;
            const discountPct = hasDiscount ? Math.round((1 - unitCost / sq.buyPrice) * 100) : 0;
            const canBuy1 = unlocked && this.state.coins >= unitCost;
            const canBuy3 = unlocked && this.state.coins >= unitCost * 3;
            const ownedCount = this.state.inventory[sq.id] || 0;

            return `
                <div class="p-3 rounded-xl border ${unlocked ? 'bg-white border-[#E2E8F0]' : 'bg-[#E2E8F0]/65 border-dashed border-[#CBD5E1] opacity-90'}">
                    <div class="flex items-start gap-3">
                        <div class="bg-[#F8FAFC] rounded-xl p-1 border border-[#E2E8F0] shrink-0">
                            <img src="${getSquishyThumbnail(sq, 96)}" alt="${sq.name}" class="w-14 h-14 object-contain ${unlocked ? '' : 'grayscale-[50%]'}" />
                        </div>
                        <div class="min-w-0 flex-1">
                            <div class="flex items-center justify-between gap-1">
                                <h4 class="font-extrabold text-xs sm:text-sm text-[#0F172A] truncate">${sq.name}</h4>
                                ${ownedCount > 0 ? `<span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#EFF6FF] text-[#1D4ED8]">In Stock: ${ownedCount}</span>` : ''}
                            </div>
                            <div class="flex flex-wrap gap-1 mt-1">
                                <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded" style="background:${brand.bg};color:${brand.text}">${sq.licenseType === 'licensed' ? `★ ${brand.label}` : 'Common'}</span>
                                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded" style="background:${sizeMeta.bg};color:${sizeMeta.text}">${sizeMeta.label}</span>
                                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded" style="background:${scent.softBg};color:${scent.textColor}">${scent.label}</span>
                                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded" style="background:${rise.badgeBg};color:${rise.badgeText}">${rise.shortLabel}</span>
                            </div>
                            <div class="flex items-center justify-between text-[11px] mt-1.5">
                                <span class="text-[#64748B]">Cost: <strong class="text-[#0F172A]">${unitCost}</strong>${hasDiscount ? ` <span class="line-through text-[10px] opacity-60">${sq.buyPrice}</span> <span class="px-1 rounded bg-[#CFFAFE] text-[#0E7490] text-[9px] font-extrabold">-${discountPct}%</span>` : ''}</span>
                                <span class="text-[#2563EB] font-extrabold">Sell ~${sq.sellPrice}</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-[#F1F5F9]">
                        <button type="button" data-squish-test-id="${sq.id}" data-test-mode="supplier"
                            class="px-3 py-1.5 rounded-lg text-[11px] font-extrabold bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE] cursor-pointer">
                            Squish
                        </button>
                        ${unlocked ? `
                            <div class="flex items-center gap-1.5">
                                <button type="button" data-buy-id="${sq.id}" data-buy-qty="1" ${!canBuy1 ? 'disabled' : ''}
                                    class="btn-tactile btn-primary-blue px-3 py-1.5 rounded-lg text-[11px] font-extrabold disabled:opacity-40 cursor-pointer">
                                    Buy +1 (${unitCost})
                                </button>
                                <button type="button" data-buy-id="${sq.id}" data-buy-qty="3" ${!canBuy3 ? 'disabled' : ''}
                                    class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold bg-[#0F172A] text-white disabled:opacity-35 cursor-pointer">
                                    ×3
                                </button>
                            </div>
                        ` : `
                            <span class="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#64748B]">
                                ${ICONS.lock} Unlocks Lv.${sq.unlockLevel}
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
        const nextVip = VIP_LOUNGE_LEVELS[(u.vipLoungeLevel || 0) + 1];
        const nextBench = SQUISH_BENCH_LEVELS[(u.squishBenchLevel || 0) + 1];
        const nextSupplierVip = SUPPLIER_VIP_LEVELS[(u.supplierVipLevel || 0) + 1];
        const nextScentBar = SCENT_BAR_LEVELS[(u.scentBarLevel || 0) + 1];

        return [
            {
                key: 'shopLevel',
                icon: ICONS.shop,
                accentBg: 'bg-[#EFF6FF] text-[#2563EB]',
                category: 'Store Expansion',
                currentLabel: `Lv.${u.shopLevel}`,
                nextTitle: nextShop ? nextShop.name : 'Max Flagship Reached',
                nextDesc: nextShop ? nextShop.subtitle : '18 display slots & +35% sell price bonus active!',
                cost: nextShop ? nextShop.cost : 0,
                maxed: !nextShop,
            },
            {
                key: 'glassLevel',
                icon: ICONS.glass,
                accentBg: 'bg-sky-100 text-sky-700',
                category: 'Glass Showcase',
                currentLabel: u.glassLevel === 0 ? 'Locked' : `Lv.${u.glassLevel}`,
                nextTitle: nextGlass ? nextGlass.name : 'Royal Diamond Showcase Active',
                nextDesc: nextGlass ? nextGlass.subtitle : '14 glass slots & +75% sell price bonus active!',
                cost: nextGlass ? nextGlass.cost : 0,
                maxed: !nextGlass,
            },
            {
                key: 'autoCashierLevel',
                icon: ICONS.robot,
                accentBg: 'bg-indigo-100 text-indigo-700',
                category: 'Auto-Cashier',
                currentLabel: u.autoCashierLevel === 0 ? 'None' : `Lv.${u.autoCashierLevel}`,
                nextTitle: nextCashier ? nextCashier.name : 'AI Master Cashier Active',
                nextDesc: nextCashier ? nextCashier.subtitle : 'Lightning auto-serve every 2.2s + 25% tip!',
                cost: nextCashier ? nextCashier.cost : 0,
                maxed: !nextCashier,
            },
            {
                key: 'vipLoungeLevel',
                icon: ICONS.crown,
                accentBg: 'bg-amber-100 text-amber-700',
                category: 'VIP Collector Club',
                currentLabel: (u.vipLoungeLevel || 0) === 0 ? 'None' : `Lv.${u.vipLoungeLevel}`,
                nextTitle: nextVip ? nextVip.name : 'Diamond Celebrity Suite Active',
                nextDesc: nextVip ? nextVip.subtitle : '+35% VIP chance & VIPs pay +65% extra!',
                cost: nextVip ? nextVip.cost : 0,
                maxed: !nextVip,
            },
            {
                key: 'squishBenchLevel',
                icon: ICONS.sparkle,
                accentBg: 'bg-blue-100 text-blue-700',
                category: 'ASMR Squish Station',
                currentLabel: (u.squishBenchLevel || 0) === 0 ? 'Basic' : `Lv.${u.squishBenchLevel}`,
                nextTitle: nextBench ? nextBench.name : 'Viral ASMR Studio Booth Active',
                nextDesc: nextBench ? nextBench.subtitle : '+42% Squish Test tips & +8 Bonus XP!',
                cost: nextBench ? nextBench.cost : 0,
                maxed: !nextBench,
            },
            {
                key: 'supplierVipLevel',
                icon: ICONS.tag,
                accentBg: 'bg-teal-100 text-teal-700',
                category: 'Wholesale VIP Card',
                currentLabel: (u.supplierVipLevel || 0) === 0 ? 'Standard' : `Lv.${u.supplierVipLevel}`,
                nextTitle: nextSupplierVip ? nextSupplierVip.name : 'Gold Factory Direct Active',
                nextDesc: nextSupplierVip ? nextSupplierVip.subtitle : 'Permanent 25% OFF all 50 Catalog items!',
                cost: nextSupplierVip ? nextSupplierVip.cost : 0,
                maxed: !nextSupplierVip,
            },
            {
                key: 'scentBarLevel',
                icon: ICONS.gift,
                accentBg: 'bg-violet-100 text-violet-700',
                category: 'Aroma & Gift Wrap',
                currentLabel: (u.scentBarLevel || 0) === 0 ? 'Basic' : `Lv.${u.scentBarLevel}`,
                nextTitle: nextScentBar ? nextScentBar.name : 'Luxury Gift Box Bar Active',
                nextDesc: nextScentBar ? nextScentBar.subtitle : '+28% sell price & +10 Bonus XP per sale!',
                cost: nextScentBar ? nextScentBar.cost : 0,
                maxed: !nextScentBar,
            },
            {
                key: 'ambienceLevel',
                icon: ICONS.sparkle,
                accentBg: 'bg-cyan-100 text-cyan-700',
                category: 'Boutique Decor',
                currentLabel: `Lv.${u.ambienceLevel}`,
                nextTitle: nextAmbience ? nextAmbience.name : 'Sapphire Lounge & Mist Active',
                nextDesc: nextAmbience ? nextAmbience.subtitle : '+85% buyer patience & +50% faster arrivals!',
                cost: nextAmbience ? nextAmbience.cost : 0,
                maxed: !nextAmbience,
            },
        ];
    }

    _renderUpgradesTab() {
        const upgrades = this._getUpgradesList();
        const lvl = this._getPlayerLevelInfo();
        this.el.dockContent.innerHTML = `
            <div class="bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E3A8A] rounded-xl p-2.5 text-[11px] font-bold">
                All 50 Squishies unlock automatically as you serve buyers and gain <strong>Level XP</strong> (currently Lv.${lvl.level}). Use coins below to expand your blue boutique!
            </div>
            <div class="space-y-2">
                ${upgrades.map((item) => {
                    const canAfford = !item.maxed && this.state.coins >= item.cost;
                    return `
                        <div class="p-3.5 rounded-xl bg-white border ${canAfford ? 'border-[#2563EB]' : 'border-[#E2E8F0]'}">
                            <div class="flex items-start gap-3">
                                <div class="w-10 h-10 rounded-xl ${item.accentBg} flex items-center justify-center shrink-0">${item.icon}</div>
                                <div class="min-w-0 flex-1">
                                    <div class="flex items-center justify-between gap-1">
                                        <span class="text-[10px] font-extrabold uppercase tracking-wide text-[#64748B]">${item.category}</span>
                                        <span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#F1F5F9] text-[#334155]">${item.currentLabel}</span>
                                    </div>
                                    <h4 class="font-extrabold text-sm text-[#0F172A] mt-0.5">${item.nextTitle}</h4>
                                    <p class="text-xs text-[#64748B] leading-snug mt-0.5">${item.nextDesc}</p>
                                </div>
                            </div>
                            <div class="mt-3 pt-2.5 border-t border-[#F1F5F9] flex justify-end">
                                ${item.maxed ? `
                                    <span class="inline-flex items-center gap-1 text-xs font-extrabold text-[#2563EB]">${ICONS.check} Maxed Out</span>
                                ` : `
                                    <button type="button" data-upgrade-key="${item.key}" ${!canAfford ? 'disabled' : ''}
                                        class="btn-tactile ${canAfford ? 'btn-primary-blue' : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'} px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer">
                                        Upgrade • ${item.cost.toLocaleString('en-US')} Coins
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
            success: 'bg-[#1D4ED8] text-white border-[#1E3A8A]',
            warn: 'bg-[#B45309] text-white border-[#92400E]',
            info: 'bg-[#0F172A] text-white border-[#1E293B]',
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
            <span class="font-display font-bold text-xl text-[#FDE047] drop-shadow-[0_2px_4px_rgba(15,23,42,0.9)]">${text}</span>
            ${subtext ? `<span class="text-[11px] font-extrabold text-white bg-[#2563EB] px-2.5 py-0.5 rounded-full shadow">${subtext}</span>` : ''}
        `;
        this.el.floatingCoinsLayer.appendChild(el);
        setTimeout(() => el.remove(), 1350);
    }
}
