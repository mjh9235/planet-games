/* =========================================================
   태양계 8개 행성 공통 데이터 & 실제 모습 반영 SVG 생성기
   - 모든 행성 이름은 순수 한글로만 표기합니다.
   - 실제 행성의 색감, 대기 띠, 대적점, 극관, 고리, 입체 음영을 반영했습니다.
   ========================================================= */

(function (global) {
    let svgUidCounter = 0;

    /**
     * 고유한 SVG ID 접두사를 생성합니다.
     * 같은 행성이 화면에 여러 번 그려져도 그라데이션 ID가 충돌하지 않도록 합니다.
     */
    function nextUid(prefix) {
        svgUidCounter += 1;
        return `${prefix}_${svgUidCounter}`;
    }

    /**
     * 태양계 8개 행성 기본 목록 (태양에서 가까운 순서: 수-금-지-화-목-토-천-해)
     */
    const SOLAR_PLANETS = [
        {
            id: 'mercury',
            name: '수성',
            order: 1,
            sizeOrder: 1,
            color: '#9ca3af',
            particleColor: '#cbd5e1',
            desc: '크레이터가 가득한 회색 암석 행성',
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('mer');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_base" cx="35%" cy="30%" r="70%">
                            <stop offset="0%" stop-color="#e2e8f0"/>
                            <stop offset="48%" stop-color="#9ca3af"/>
                            <stop offset="85%" stop-color="#64748b"/>
                            <stop offset="100%" stop-color="#334155"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="42"/></clipPath>
                    </defs>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="42" fill="url(#${u}_base)"/>
                        <!-- 수성 특유의 크고 작은 운석 구덩이(크레이터) -->
                        <circle cx="34" cy="36" r="8.5" fill="#64748b" opacity="0.7"/>
                        <circle cx="32.5" cy="34.5" r="7" fill="#94a3b8" opacity="0.55"/>
                        <circle cx="64" cy="44" r="10.5" fill="#475569" opacity="0.65"/>
                        <circle cx="62" cy="42.5" r="8.2" fill="#7c8799" opacity="0.45"/>
                        <circle cx="48" cy="68" r="7" fill="#475569" opacity="0.68"/>
                        <circle cx="47" cy="67" r="5" fill="#828d9e" opacity="0.45"/>
                        <circle cx="27" cy="60" r="4.5" fill="#475569" opacity="0.6"/>
                        <circle cx="56" cy="24" r="4" fill="#64748b" opacity="0.55"/>
                        <circle cx="72" cy="66" r="4.5" fill="#334155" opacity="0.6"/>
                    </g>
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
                </svg>`;
            }
        },
        {
            id: 'venus',
            name: '금성',
            order: 2,
            sizeOrder: 3,
            color: '#f5c26b',
            particleColor: '#fde68a',
            desc: '두꺼운 황금빛 구름으로 덮인 행성',
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('ven');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_base" cx="34%" cy="30%" r="72%">
                            <stop offset="0%" stop-color="#fef3c7"/>
                            <stop offset="45%" stop-color="#f6c453"/>
                            <stop offset="82%" stop-color="#d97706"/>
                            <stop offset="100%" stop-color="#92400e"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="42"/></clipPath>
                    </defs>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="42" fill="url(#${u}_base)"/>
                        <!-- 두꺼운 황산 구름 소용돌이 띠 -->
                        <path d="M5 34 Q32 22 55 32 T96 28" fill="none" stroke="#fef9c3" stroke-width="8" opacity="0.45"/>
                        <path d="M4 52 Q36 62 62 48 T98 54" fill="none" stroke="#fde68a" stroke-width="9" opacity="0.42"/>
                        <path d="M6 69 Q38 60 65 73 T96 68" fill="none" stroke="#b45309" stroke-width="7" opacity="0.38"/>
                        <path d="M12 21 Q48 14 88 22" fill="none" stroke="#fffbeb" stroke-width="5" opacity="0.35"/>
                    </g>
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(254,243,199,0.45)" stroke-width="2"/>
                </svg>`;
            }
        },
        {
            id: 'earth',
            name: '지구',
            order: 3,
            sizeOrder: 4,
            color: '#2563eb',
            particleColor: '#38bdf8',
            desc: '푸른 바다와 초록 대륙, 흰 구름이 있는 행성',
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('ear');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_ocean" cx="35%" cy="30%" r="72%">
                            <stop offset="0%" stop-color="#60a5fa"/>
                            <stop offset="48%" stop-color="#2563eb"/>
                            <stop offset="85%" stop-color="#1d4ed8"/>
                            <stop offset="100%" stop-color="#1e3a8a"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="42"/></clipPath>
                    </defs>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="42" fill="url(#${u}_ocean)"/>
                        <!-- 대륙 표현 -->
                        <path d="M22 25 C31 18, 45 21, 48 31 C50 39, 41 45, 36 47 C27 49, 19 42, 18 34 Z" fill="#22c55e"/>
                        <path d="M35 53 C44 51, 52 60, 49 71 C46 80, 36 82, 31 75 C27 67, 29 56, 35 53 Z" fill="#16a34a"/>
                        <path d="M58 26 C68 22, 82 28, 84 40 C85 49, 77 56, 68 54 C60 52, 55 43, 56 34 Z" fill="#22c55e"/>
                        <path d="M67 62 C75 60, 81 66, 78 73 C74 78, 66 76, 64 70 Z" fill="#4ade80"/>
                        <!-- 흰 구름 소용돌이 -->
                        <ellipse cx="42" cy="24" rx="16" ry="4" fill="#ffffff" opacity="0.65" transform="rotate(-10 42 24)"/>
                        <ellipse cx="66" cy="48" rx="18" ry="4.5" fill="#ffffff" opacity="0.6" transform="rotate(8 66 48)"/>
                        <ellipse cx="34" cy="68" rx="14" ry="3.5" fill="#ffffff" opacity="0.55" transform="rotate(-6 34 68)"/>
                        <!-- 입체 그림자 -->
                        <circle cx="62" cy="60" r="42" fill="rgba(7, 16, 52, 0.25)"/>
                    </g>
                    <!-- 푸른 대기광 -->
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(125,211,252,0.75)" stroke-width="2.2"/>
                </svg>`;
            }
        },
        {
            id: 'mars',
            name: '화성',
            order: 4,
            sizeOrder: 2,
            color: '#dc2626',
            particleColor: '#f87171',
            desc: '붉은 사막과 하얀 극관이 특징인 행성',
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('mar');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_base" cx="35%" cy="30%" r="72%">
                            <stop offset="0%" stop-color="#fb923c"/>
                            <stop offset="40%" stop-color="#ea580c"/>
                            <stop offset="78%" stop-color="#b91c1c"/>
                            <stop offset="100%" stop-color="#7f1d1d"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="42"/></clipPath>
                    </defs>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="42" fill="url(#${u}_base)"/>
                        <!-- 화성의 어두운 현무암 지대와 협곡 -->
                        <path d="M18 46 Q42 36 66 49 T88 44 Q76 62 52 60 T20 57 Z" fill="#7f1d1d" opacity="0.5"/>
                        <circle cx="34" cy="66" r="7" fill="#991b1b" opacity="0.55"/>
                        <circle cx="66" cy="32" r="5.5" fill="#991b1b" opacity="0.45"/>
                        <!-- 북극·남극의 하얀 극관(얼음) -->
                        <ellipse cx="50" cy="11" rx="16" ry="5.5" fill="#f8fafc" opacity="0.92"/>
                        <ellipse cx="50" cy="90" rx="11" ry="3.5" fill="#f8fafc" opacity="0.72"/>
                    </g>
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(254,202,202,0.35)" stroke-width="1.6"/>
                </svg>`;
            }
        },
        {
            id: 'jupiter',
            name: '목성',
            order: 5,
            sizeOrder: 8,
            color: '#ea8c55',
            particleColor: '#fdba74',
            desc: '화려한 줄무늬와 붉은 대적점이 있는 가장 큰 행성',
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('jup');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_shade" cx="32%" cy="28%" r="74%">
                            <stop offset="0%" stop-color="rgba(255,255,255,0.22)"/>
                            <stop offset="65%" stop-color="rgba(0,0,0,0)"/>
                            <stop offset="100%" stop-color="rgba(35,14,5,0.52)"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="42"/></clipPath>
                    </defs>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="42" fill="#e7c697"/>
                        <!-- 목성 가로 대기 띠 -->
                        <rect x="6" y="12" width="88" height="9" fill="#b4693e"/>
                        <rect x="6" y="21" width="88" height="8" fill="#f5e1c0"/>
                        <rect x="6" y="29" width="88" height="10" fill="#c9733d"/>
                        <rect x="6" y="39" width="88" height="10" fill="#f7e8ce"/>
                        <rect x="6" y="49" width="88" height="12" fill="#ba5c2e"/>
                        <rect x="6" y="61" width="88" height="9" fill="#efd4ad"/>
                        <rect x="6" y="70" width="88" height="10" fill="#9e522c"/>
                        <rect x="6" y="80" width="88" height="12" fill="#d8b084"/>
                        <!-- 목성의 상징: 붉은 대적점 (Great Red Spot) -->
                        <ellipse cx="62" cy="58" rx="11.5" ry="7" fill="#c2410c" stroke="#fed7aa" stroke-width="1.6"/>
                        <ellipse cx="62" cy="58" rx="6" ry="3.2" fill="#ef4444" opacity="0.7"/>
                        <!-- 구형 입체 음영 -->
                        <circle cx="50" cy="50" r="42" fill="url(#${u}_shade)"/>
                    </g>
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(254,215,170,0.4)" stroke-width="1.6"/>
                </svg>`;
            }
        },
        {
            id: 'saturn',
            name: '토성',
            order: 6,
            sizeOrder: 7,
            color: '#eab308',
            particleColor: '#fde047',
            desc: '아름다운 얼음 고리를 두른 황금빛 행성',
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('sat');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_body" cx="35%" cy="30%" r="72%">
                            <stop offset="0%" stop-color="#fef08a"/>
                            <stop offset="50%" stop-color="#e5b963"/>
                            <stop offset="85%" stop-color="#b47f32"/>
                            <stop offset="100%" stop-color="#784f18"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="27"/></clipPath>
                    </defs>
                    <!-- 토성 고리 (행성 뒤쪽 절반) -->
                    <g transform="rotate(-22 50 50)">
                        <path d="M5 50 A45 14 0 0 1 95 50" fill="none" stroke="#fcd34d" stroke-width="7" opacity="0.78"/>
                        <path d="M12 50 A38 11 0 0 1 88 50" fill="none" stroke="#fef3c7" stroke-width="2.5" opacity="0.75"/>
                    </g>
                    <!-- 토성 본체 -->
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="27" fill="url(#${u}_body)"/>
                        <rect x="20" y="34" width="60" height="5" fill="#ca8a04" opacity="0.35"/>
                        <rect x="20" y="46" width="60" height="6" fill="#fef9c3" opacity="0.32"/>
                        <rect x="20" y="57" width="60" height="5" fill="#92400e" opacity="0.32"/>
                    </g>
                    <circle cx="50" cy="50" r="27" fill="none" stroke="rgba(254,240,138,0.45)" stroke-width="1.2"/>
                    <!-- 토성 고리 (행성 앞쪽 절반) -->
                    <g transform="rotate(-22 50 50)">
                        <path d="M5 50 A45 14 0 0 0 95 50" fill="none" stroke="#f59e0b" stroke-width="7.5" opacity="0.9"/>
                        <path d="M10 50 A40 12 0 0 0 90 50" fill="none" stroke="#fef08a" stroke-width="2.8" opacity="0.92"/>
                        <path d="M17 50 A33 9.5 0 0 0 83 50" fill="none" stroke="#92400e" stroke-width="1.3" opacity="0.6"/>
                    </g>
                </svg>`;
            }
        },
        {
            id: 'uranus',
            name: '천왕성',
            order: 7,
            sizeOrder: 6,
            color: '#67e8f9',
            particleColor: '#a5f3fc',
            desc: '청록빛 얼음 대기와 얇은 고리를 가진 행성',
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('ura');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_base" cx="35%" cy="30%" r="72%">
                            <stop offset="0%" stop-color="#cffafe"/>
                            <stop offset="48%" stop-color="#67e8f9"/>
                            <stop offset="84%" stop-color="#0891b2"/>
                            <stop offset="100%" stop-color="#155e75"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="35"/></clipPath>
                    </defs>
                    <!-- 천왕성의 기울어진 얇은 고리 (뒤쪽) -->
                    <g transform="rotate(68 50 50)">
                        <path d="M7 50 A43 11 0 0 1 93 50" fill="none" stroke="#a5f3fc" stroke-width="2.4" opacity="0.55"/>
                    </g>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="35" fill="url(#${u}_base)"/>
                        <path d="M12 42 Q50 36 88 42" fill="none" stroke="#ecfeff" stroke-width="4" opacity="0.38"/>
                        <path d="M12 60 Q50 66 88 60" fill="none" stroke="#06b6d4" stroke-width="4" opacity="0.35"/>
                    </g>
                    <circle cx="50" cy="50" r="35" fill="none" stroke="rgba(207,250,254,0.65)" stroke-width="1.6"/>
                    <!-- 천왕성의 기울어진 얇은 고리 (앞쪽) -->
                    <g transform="rotate(68 50 50)">
                        <path d="M7 50 A43 11 0 0 0 93 50" fill="none" stroke="#cffafe" stroke-width="2.6" opacity="0.8"/>
                    </g>
                </svg>`;
            }
        },
        {
            id: 'neptune',
            name: '해왕성',
            order: 8,
            sizeOrder: 5,
            color: '#2563eb',
            particleColor: '#60a5fa',
            desc: '깊은 파란빛과 강한 폭풍(대흑점)이 있는 행성',
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('nep');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_base" cx="35%" cy="30%" r="72%">
                            <stop offset="0%" stop-color="#60a5fa"/>
                            <stop offset="42%" stop-color="#2563eb"/>
                            <stop offset="80%" stop-color="#1d4ed8"/>
                            <stop offset="100%" stop-color="#172554"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="42"/></clipPath>
                    </defs>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="42" fill="url(#${u}_base)"/>
                        <!-- 해왕성 대기 띠 및 흰 권운 -->
                        <path d="M8 34 Q46 28 92 35" fill="none" stroke="#93c5fd" stroke-width="4.5" opacity="0.48"/>
                        <path d="M8 66 Q50 72 92 64" fill="none" stroke="#1e3a8a" stroke-width="6" opacity="0.45"/>
                        <path d="M22 46 Q46 43 68 47" fill="none" stroke="#e0f2fe" stroke-width="3" opacity="0.65"/>
                        <!-- 대흑점 (Great Dark Spot) -->
                        <ellipse cx="40" cy="56" rx="10" ry="6" fill="#172554" opacity="0.72"/>
                        <ellipse cx="43" cy="52" rx="6" ry="2" fill="#dbeafe" opacity="0.7"/>
                    </g>
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(147,197,253,0.6)" stroke-width="1.8"/>
                </svg>`;
            }
        }
    ];

    /**
     * 행성 합치기 게임용: 실제 행성 크기 순서 (작은 행성 -> 큰 행성)
     * 수성 → 화성 → 금성 → 지구 → 해왕성 → 천왕성 → 토성 → 목성
     */
    const MERGE_ORDER_IDS = ['mercury', 'mars', 'venus', 'earth', 'neptune', 'uranus', 'saturn', 'jupiter'];
    const MERGE_RADII = [16, 21, 26, 31, 38, 45, 52, 60];
    const MERGE_SCORES = [10, 20, 40, 80, 160, 320, 640, 1280];

    const MERGE_PLANETS = MERGE_ORDER_IDS.map((id, idx) => {
        const base = SOLAR_PLANETS.find(p => p.id === id);
        return {
            ...base,
            radius: MERGE_RADII[idx],
            score: MERGE_SCORES[idx],
            // 토성/천왕성은 고리가 바깥으로 살짝 나오므로 캔버스 렌더링 시 살짝 크게 그림
            drawScale: id === 'saturn' ? 1.48 : (id === 'uranus' ? 1.24 : 1.18)
        };
    });

    /**
     * SVG 문자열을 Canvas에서 바로 그릴 수 있는 Image 객체로 미리 로드합니다.
     */
    function preloadPlanetImages(planetList) {
        return planetList.map(planet => {
            const img = new Image();
            const svgString = planet.createSvg('planet-svg');
            img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
            return img;
        });
    }

    /**
     * 모든 페이지 배경에 반짝이는 픽셀 별들을 생성합니다.
     */
    function initStarfield(count = 75) {
        let field = document.getElementById('starfield');
        if (!field) {
            field = document.createElement('div');
            field.id = 'starfield';
            document.body.prepend(field);
        }
        field.innerHTML = '';

        for (let i = 0; i < count; i++) {
            const star = document.createElement('div');
            star.className = 'space-star';
            const size = Math.random() < 0.75 ? 2 : 3;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.setProperty('--dur', `${(Math.random() * 3 + 1.5).toFixed(2)}s`);
            star.style.animationDelay = `${(Math.random() * 3).toFixed(2)}s`;

            // 일부 별에 푸른빛/노란빛 부여
            const tint = Math.random();
            if (tint > 0.85) star.style.background = '#fde047';
            else if (tint > 0.7) star.style.background = '#7dd3fc';

            field.appendChild(star);
        }
    }

    global.PlanetKit = {
        SOLAR_PLANETS,
        MERGE_PLANETS,
        preloadPlanetImages,
        initStarfield
    };
})(window);
