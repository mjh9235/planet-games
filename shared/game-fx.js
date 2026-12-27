/* =========================================================
   태양계 행성탐험대 - 공통 게임 효과 & 학습 도감 모듈
   - Web Audio API 우주 효과음 (외부 파일/API 없음)
   - 최고 점수(BEST) & 행성 발견 스탬프 (현재 기기 localStorage 전용, 개인정보 없음)
   - 플로팅 점수·콤보 연출, 별점 ★★★ 평가, 게임 중 행성 과학 설명 모달, 모바일 접이식 패널
   ========================================================= */

(function (global) {
    const SOUND_KEY = 'planet_explorer_sound_on';
    const DISCOVERED_KEY = 'planet_explorer_discovered_v1';
    const QUIZ_STATS_KEY = 'planet_explorer_quiz_stats_v1';
    const ACHIEVE_KEY = 'planet_explorer_achievements_v1';
    let audioCtx = null;
    let soundEnabled = true;

    try {
        const saved = localStorage.getItem(SOUND_KEY);
        if (saved === 'false') soundEnabled = false;
    } catch (_) {
        soundEnabled = true;
    }

    function getAudioCtx() {
        if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) audioCtx = new Ctx();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
        }
        return audioCtx;
    }

    function tone(freq, duration, type = 'triangle', volume = 0.1, delay = 0) {
        if (!soundEnabled) return;
        const ctx = getAudioCtx();
        if (!ctx) return;

        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
    }

    function play(kind) {
        if (!soundEnabled) return;
        switch (kind) {
            case 'drop':
                tone(320, 0.08, 'sine', 0.09);
                break;
            case 'shoot':
                tone(460, 0.07, 'triangle', 0.09);
                tone(620, 0.06, 'triangle', 0.07, 0.04);
                break;
            case 'merge':
                tone(440, 0.09, 'triangle', 0.11);
                tone(660, 0.11, 'triangle', 0.11, 0.06);
                break;
            case 'pop':
                tone(520, 0.07, 'sine', 0.1);
                tone(780, 0.09, 'triangle', 0.09, 0.05);
                break;
            case 'combo':
                tone(523, 0.08, 'triangle', 0.11);
                tone(659, 0.08, 'triangle', 0.11, 0.06);
                tone(784, 0.12, 'triangle', 0.12, 0.12);
                break;
            case 'clear':
                tone(523, 0.1, 'triangle', 0.12);
                tone(659, 0.1, 'triangle', 0.12, 0.08);
                tone(784, 0.1, 'triangle', 0.12, 0.16);
                tone(1046, 0.18, 'triangle', 0.13, 0.24);
                break;
            case 'gameover':
                tone(360, 0.14, 'sawtooth', 0.07);
                tone(280, 0.16, 'sawtooth', 0.07, 0.12);
                tone(200, 0.24, 'sawtooth', 0.07, 0.26);
                break;
            default:
                tone(440, 0.06, 'sine', 0.08);
        }
    }

    function bindSoundButton(btnEl) {
        if (!btnEl) return;
        const render = () => {
            btnEl.textContent = soundEnabled ? '🔊' : '🔇';
            btnEl.title = soundEnabled ? '효과음 끄기' : '효과음 켜기';
            btnEl.setAttribute('aria-label', soundEnabled ? '효과음 끄기' : '효과음 켜기');
            btnEl.classList.toggle('muted', !soundEnabled);
        };
        render();
        btnEl.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            try {
                localStorage.setItem(SOUND_KEY, String(soundEnabled));
            } catch (_) {}
            render();
            if (soundEnabled) play('pop');
        });
    }

    function getBest(gameKey) {
        try {
            const val = parseInt(localStorage.getItem(`planet_best_${gameKey}`) || '0', 10);
            return Number.isFinite(val) && val > 0 ? val : 0;
        } catch (_) {
            return 0;
        }
    }

    function updateBest(gameKey, score, badgeEl) {
        let best = getBest(gameKey);
        let isNew = false;
        if (score > best) {
            best = score;
            isNew = true;
            try {
                localStorage.setItem(`planet_best_${gameKey}`, String(best));
            } catch (_) {}
        }
        if (badgeEl) {
            badgeEl.textContent = `최고 ${best.toLocaleString()}`;
        }
        return { best, isNew };
    }

    function popScore(scoreEl) {
        if (!scoreEl) return;
        scoreEl.classList.remove('score-pop');
        void scoreEl.offsetWidth;
        scoreEl.classList.add('score-pop');
    }

    /* =========================================================
       안 1: 현장 플로팅 점수·콤보 & 종료 별점(★★★)
       ========================================================= */
    function spawnFloatingText(containerEl, xPx, yPx, text, color = '#fde047') {
        if (!containerEl) return;
        const el = document.createElement('div');
        el.className = 'floating-score-text';
        el.textContent = text;
        el.style.left = `${xPx}px`;
        el.style.top = `${yPx}px`;
        el.style.color = color;
        containerEl.appendChild(el);
        setTimeout(() => el.remove(), 920);
    }

    function getStarRating(gameKey, score) {
        const thresholds = {
            merge: [300, 1200],
            bubble: [400, 1500],
            pang: [800, 2200]
        };
        const [mid, high] = thresholds[gameKey] || [500, 1500];
        if (score >= high) {
            return { stars: 3, text: '★ ★ ★', title: '은하 마스터 등급!' };
        }
        if (score >= mid) {
            return { stars: 2, text: '★ ★ ☆', title: '우수 우주 조종사!' };
        }
        return { stars: 1, text: '★ ☆ ☆', title: '수습 행성 탐험가!' };
    }

    /* =========================================================
       안 2: 모바일 접이식 사이드 패널 초기화 (데스크톱은 항상 펼침)
       ========================================================= */
    function initMobileCollapsibles() {
        const panels = document.querySelectorAll('.game-side-col .side-panel[data-collapsible="true"]');
        panels.forEach(panel => {
            const titleEl = panel.querySelector('.side-panel-title');
            if (!titleEl) return;
            panel.classList.add('mobile-collapsible', 'mobile-collapsed');

            titleEl.addEventListener('click', () => {
                if (window.innerWidth >= 860) return;
                panel.classList.toggle('mobile-collapsed');
            });
        });
    }

    /* =========================================================
       안 3: 태양계 행성 발견 스탬프 & 게임 중 중2 과학 도감 모달
       ========================================================= */
    function getDiscoveredPlanets() {
        try {
            const raw = localStorage.getItem(DISCOVERED_KEY);
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr : [];
        } catch (_) {
            return [];
        }
    }

    function discoverPlanet(planetId) {
        if (!planetId) return false;
        const list = getDiscoveredPlanets();
        if (list.includes(planetId)) return false;
        list.push(planetId);
        try {
            localStorage.setItem(DISCOVERED_KEY, JSON.stringify(list));
        } catch (_) {}
        if (list.length >= 8) {
            unlockAchievement('all_planets');
        }
        return true;
    }

    function getQuizLifetimeStats() {
        try {
            const raw = localStorage.getItem(QUIZ_STATS_KEY);
            const parsed = raw ? JSON.parse(raw) : null;
            const total = parsed && Number.isFinite(parsed.total) ? parsed.total : 0;
            const correct = parsed && Number.isFinite(parsed.correct) ? parsed.correct : 0;
            const rate = total > 0 ? Math.round((correct / total) * 100) : 0;
            return { total, correct, rate };
        } catch (_) {
            return { total: 0, correct: 0, rate: 0 };
        }
    }

    function recordQuizResult(isCorrect) {
        const stats = getQuizLifetimeStats();
        stats.total += 1;
        if (isCorrect) stats.correct += 1;
        try {
            localStorage.setItem(QUIZ_STATS_KEY, JSON.stringify({ total: stats.total, correct: stats.correct }));
        } catch (_) {}
        if (stats.correct >= 3) {
            unlockAchievement('quiz_3');
        }
        return getQuizLifetimeStats();
    }

    function getAchievements() {
        try {
            const raw = localStorage.getItem(ACHIEVE_KEY);
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr : [];
        } catch (_) {
            return [];
        }
    }

    function unlockAchievement(id) {
        if (!id) return false;
        const list = getAchievements();
        if (list.includes(id)) return false;
        list.push(id);
        try {
            localStorage.setItem(ACHIEVE_KEY, JSON.stringify(list));
        } catch (_) {}
        return true;
    }

    function getExplorerRank() {
        const ach = getAchievements().length;
        const found = getDiscoveredPlanets().length;
        const score = ach * 2 + (found >= 8 ? 2 : (found >= 4 ? 1 : 0));
        if (score >= 9) return '은하 마스터';
        if (score >= 6) return '태양계 사령관';
        if (score >= 3) return '우주 항해사';
        return '수습 탐험가';
    }

    /**
     * 모든 환경(모바일·태블릿·데스크톱·브라우저 확대/축소)에서
     * 스크롤 없이 한 화면(viewport) 안에 게임 보드 전체가 딱 들어오도록 실시간 자동 맞춤
     */
    function bindViewportFit(stageEl, aspectW, aspectH, minWidthPx = 200) {
        if (!stageEl || !stageEl.parentElement) return;

        let rafId = null;
        const applyFit = () => {
            rafId = null;
            const parent = stageEl.parentElement;
            if (!parent) return;

            const parentW = parent.clientWidth;
            if (parentW <= 0) return;

            // 스크롤 위치에 영향받지 않도록 페이지 최상단 기준 스테이지 시작 Y 좌표 계산
            const stageTop = stageEl.getBoundingClientRect().top + window.scrollY;
            const viewportH = window.visualViewport ? window.visualViewport.height : window.innerHeight;
            const bottomMargin = 14;
            const availH = Math.max(180, viewportH - stageTop - bottomMargin);

            const ratio = aspectW / aspectH;
            const maxWByHeight = availH * ratio;
            const targetW = Math.floor(Math.max(Math.min(minWidthPx, parentW), Math.min(parentW, maxWByHeight)));

            stageEl.style.width = `${targetW}px`;
            stageEl.style.marginLeft = 'auto';
            stageEl.style.marginRight = 'auto';
        };

        const scheduleFit = () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(applyFit);
        };

        scheduleFit();
        window.addEventListener('resize', scheduleFit, { passive: true });
        window.addEventListener('orientationchange', () => setTimeout(scheduleFit, 120), { passive: true });
        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', scheduleFit, { passive: true });
        }
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(scheduleFit).catch(() => {});
        }
        if (typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(scheduleFit);
            ro.observe(stageEl.parentElement);
        }
    }

    // 게임 화면 어디서든 행성을 클릭하면 중2 과학 3문단 상세 모달을 열어주는 공용 모달
    let sharedModalEl = null;
    let onModalCloseCb = null;

    function ensureSharedPlanetModal() {
        if (sharedModalEl) return sharedModalEl;
        const wrap = document.createElement('div');
        wrap.id = 'shared-planet-modal';
        wrap.className = 'space-modal hidden';
        wrap.setAttribute('role', 'dialog');
        wrap.setAttribute('aria-modal', 'true');
        wrap.innerHTML = `
            <div class="space-modal-card shared-planet-modal-card">
                <button type="button" class="shared-planet-close" aria-label="닫기">✕</button>
                <div class="shared-planet-header">
                    <div class="shared-planet-icon"></div>
                    <div>
                        <span class="shared-planet-badge"></span>
                        <h3 class="shared-planet-name"></h3>
                    </div>
                </div>
                <div class="shared-planet-tags"></div>
                <div class="shared-planet-body"></div>
                <div class="space-modal-actions">
                    <button type="button" class="pixel-btn small shared-planet-ok">닫고 게임으로 돌아가기</button>
                </div>
            </div>
        `;
        document.body.appendChild(wrap);

        const close = () => {
            wrap.classList.add('hidden');
            if (typeof onModalCloseCb === 'function') {
                const cb = onModalCloseCb;
                onModalCloseCb = null;
                cb();
            }
        };

        wrap.querySelector('.shared-planet-close').addEventListener('click', close);
        wrap.querySelector('.shared-planet-ok').addEventListener('click', close);
        wrap.addEventListener('click', (e) => {
            if (e.target === wrap) close();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !wrap.classList.contains('hidden')) close();
        });

        sharedModalEl = wrap;
        return wrap;
    }

    function openPlanetInfoModal(planetId, onClose) {
        if (!global.PlanetKit || !global.PlanetKit.SOLAR_PLANETS) return;
        const planet = global.PlanetKit.SOLAR_PLANETS.find(p => p.id === planetId)
            || (global.PlanetKit.MERGE_PLANETS || []).find(p => p.id === planetId);
        if (!planet) return;

        const modal = ensureSharedPlanetModal();
        onModalCloseCb = onClose || null;

        modal.querySelector('.shared-planet-icon').innerHTML = planet.createSvg('w-full h-full');
        modal.querySelector('.shared-planet-badge').textContent = planet.order > 0
            ? `${planet.order}번째 행성 · ${planet.type || '태양계 행성'}`
            : (planet.type || '태양계의 중심 · 항성');
        modal.querySelector('.shared-planet-name').textContent = planet.order > 0
            ? `${planet.order}. ${planet.name}`
            : `☀️ ${planet.name}`;
        modal.querySelector('.shared-planet-tags').innerHTML = (planet.tags || [])
            .map(tag => `<span class="shared-planet-chip">#${tag}</span>`)
            .join('');
        modal.querySelector('.shared-planet-body').innerHTML = (planet.details || [planet.desc])
            .map(p => `<p>${p}</p>`)
            .join('');

        modal.classList.remove('hidden');
    }

    global.GameFX = {
        play,
        bindSoundButton,
        getBest,
        updateBest,
        popScore,
        spawnFloatingText,
        getStarRating,
        initMobileCollapsibles,
        getDiscoveredPlanets,
        discoverPlanet,
        getQuizLifetimeStats,
        recordQuizResult,
        getAchievements,
        unlockAchievement,
        getExplorerRank,
        bindViewportFit,
        openPlanetInfoModal
    };
})(window);
