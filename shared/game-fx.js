/* =========================================================
   태양계 행성탐험대 - 공통 게임 효과 모듈 (효과음 & 최고 점수)
   - 외부 파일이나 API 없이 Web Audio API로 경쾌한 우주 효과음을 생성합니다.
   - 최고 점수는 현재 기기 브라우저(localStorage)에만 저장되며 개인정보를 수집하지 않습니다.
   ========================================================= */

(function (global) {
    const SOUND_KEY = 'planet_explorer_sound_on';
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

    global.GameFX = {
        play,
        bindSoundButton,
        getBest,
        updateBest,
        popScore
    };
})(window);
