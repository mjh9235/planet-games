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
            type: '지구형 행성',
            color: '#9ca3af',
            particleColor: '#cbd5e1',
            desc: '크레이터가 가득한 회색 암석 행성',
            compare: { radiusKm: '2,440 km', sizePx: 20, temp: '-180 ~ 430℃', density: '5.43 g/cm³', moons: '0개', ring: '없음' },
            tags: ['태양에 가장 가까움', '운석 구덩이 다수', '일교차 매우 큼'],
            details: [
                '수성은 태양에서 가장 가까운 궤도를 도는 지구형 행성으로, 태양계 8개 행성 가운데 크기와 질량이 가장 작습니다. 단단한 암석과 철로 이루어진 표면 위에는 수십억 년 동안 운석이 충돌해 생긴 크고 작은 운석 구덩이(크레이터)가 가득해 달의 표면과 매우 비슷하게 보입니다.',
                '수성은 중력이 작아 대기를 붙잡아 두지 못하므로 대기와 물이 거의 없습니다. 바람이나 물에 의한 풍화·침식 작용이 일어나지 않아 오래전에 생긴 운석 구덩이가 지금까지 그대로 남아 있습니다.',
                '또한 열을 가두어 주는 대기가 없기 때문에 태양 빛을 받는 낮에는 약 430℃까지 뜨거워지지만, 밤에는 영하 180℃ 아래로 떨어져 낮과 밤의 표면 온도 차이가 태양계에서 가장 큽니다. 수성에는 위성과 고리가 모두 없습니다.'
            ],
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('mer');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_base" cx="30%" cy="28%" r="74%">
                            <stop offset="0%" stop-color="#f1f5f9"/>
                            <stop offset="45%" stop-color="#94a3b8"/>
                            <stop offset="82%" stop-color="#475569"/>
                            <stop offset="100%" stop-color="#1e293b"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="42"/></clipPath>
                    </defs>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="42" fill="url(#${u}_base)"/>
                        <!-- 깊이감 있는 다중 운석 구덩이(크레이터) -->
                        <circle cx="33" cy="36" r="10" fill="#475569"/>
                        <circle cx="31.5" cy="34.5" r="8" fill="#94a3b8"/>
                        <circle cx="64" cy="44" r="12" fill="#334155"/>
                        <circle cx="62" cy="42" r="9.5" fill="#64748b"/>
                        <circle cx="46" cy="69" r="8.5" fill="#334155"/>
                        <circle cx="44.5" cy="67.5" r="6.5" fill="#64748b"/>
                        <circle cx="24" cy="59" r="5" fill="#334155"/>
                        <circle cx="56" cy="22" r="5.5" fill="#64748b"/>
                        <!-- 천문 리얼리즘 초승달 입체 음영 -->
                        <path d="M62 12 A42 42 0 0 1 20 82 A38 38 0 0 0 62 12 Z" fill="rgba(2,6,23,0.42)"/>
                    </g>
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(226,232,240,0.48)" stroke-width="1.8"/>
                </svg>`;
            }
        },
        {
            id: 'venus',
            name: '금성',
            order: 2,
            sizeOrder: 3,
            type: '지구형 행성',
            color: '#f5c26b',
            particleColor: '#fde68a',
            desc: '두꺼운 황금빛 구름으로 덮인 행성',
            compare: { radiusKm: '6,052 km', sizePx: 30, temp: '약 460℃', density: '5.24 g/cm³', moons: '0개', ring: '없음' },
            tags: ['가장 뜨거운 행성', '두꺼운 CO₂ 대기', '강한 온실 효과'],
            details: [
                '금성은 태양에서 두 번째로 가까운 지구형 행성으로, 크기와 질량이 지구와 가장 비슷해 지구의 쌍둥이 행성이라고 불리기도 합니다. 두꺼운 황산 구름층이 햇빛을 강하게 반사하기 때문에 지구 밤하늘에서 달 다음으로 가장 밝게 빛나는 행성(샛별)으로 관측됩니다.',
                '금성의 대기는 대부분 두꺼운 이산화 탄소로 이루어져 있으며, 지표면의 대기압은 지구의 약 90배에 달합니다. 이 두꺼운 이산화 탄소 대기가 열을 강하게 가두는 온실 효과를 일으켜, 수성보다 태양에서 더 멀리 떨어져 있는데도 표면 온도가 약 460℃로 태양계 행성 중 가장 높습니다.',
                '구름 아래의 표면은 단단한 암석으로 되어 있으며 넓은 용암 평원과 수많은 화산 지형이 펼쳐져 있습니다. 금성은 다른 행성들과 달리 동쪽에서 서쪽으로 자전하며, 위성과 고리가 없습니다.'
            ],
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('ven');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_base" cx="32%" cy="28%" r="74%">
                            <stop offset="0%" stop-color="#fffbeb"/>
                            <stop offset="42%" stop-color="#fbbf24"/>
                            <stop offset="80%" stop-color="#b45309"/>
                            <stop offset="100%" stop-color="#78350f"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="42"/></clipPath>
                    </defs>
                    <circle cx="50" cy="50" r="45" fill="rgba(251,191,36,0.16)"/>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="42" fill="url(#${u}_base)"/>
                        <!-- 두꺼운 황산 구름 소용돌이 띠 -->
                        <path d="M4 30 Q30 16 55 30 T98 26" fill="none" stroke="#fef3c7" stroke-width="9" opacity="0.55"/>
                        <path d="M2 50 Q35 64 62 46 T98 52" fill="none" stroke="#fde68a" stroke-width="10" opacity="0.48"/>
                        <path d="M6 70 Q40 58 68 74 T96 68" fill="none" stroke="#92400e" stroke-width="8" opacity="0.45"/>
                        <path d="M62 10 A42 42 0 0 1 18 82 A38 38 0 0 0 62 10 Z" fill="rgba(45,18,5,0.38)"/>
                    </g>
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(226,232,240,0.48)" stroke-width="1.8"/>
                </svg>`;
            }
        },
        {
            id: 'earth',
            name: '지구',
            order: 3,
            sizeOrder: 4,
            type: '지구형 행성',
            color: '#2563eb',
            particleColor: '#38bdf8',
            desc: '푸른 바다와 초록 대륙, 흰 구름이 있는 행성',
            compare: { radiusKm: '6,371 km', sizePx: 32, temp: '약 15℃', density: '5.51 g/cm³', moons: '1개 (달)', ring: '없음' },
            tags: ['액체 상태의 물', '생명체 존재', '위성 1개(달)'],
            details: [
                '지구는 태양에서 세 번째에 위치한 지구형 행성으로, 태양계에서 생명체가 살아가고 있는 유일한 행성입니다. 태양으로부터 알맞은 거리에 떨어져 있어 표면의 약 70%가 액체 상태의 물(바다)로 덮여 있으며, 우주에서 보면 푸른 바다와 초록빛 대륙, 흰 구름이 어우러져 보입니다.',
                '지구의 대기는 질소와 산소 등으로 이루어져 있어 생명체의 호흡을 돕고, 우주에서 날아오는 유해한 빛과 작은 운석을 막아 줍니다. 또한 적당한 온실 효과 덕분에 낮과 밤의 온도 차이가 크지 않아 생물이 살기에 알맞은 환경이 유지됩니다.',
                '물과 대기가 끊임없이 순환하며 풍화·침식 작용과 지각 변동을 일으키기 때문에, 수성이나 달과 달리 오래된 운석 구덩이가 거의 남아 있지 않습니다. 지구는 고리가 없으며, 단 하나의 자연 위성인 달을 가지고 있습니다.'
            ],
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('ear');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_ocean" cx="30%" cy="28%" r="74%">
                            <stop offset="0%" stop-color="#60a5fa"/>
                            <stop offset="45%" stop-color="#2563eb"/>
                            <stop offset="84%" stop-color="#1e40af"/>
                            <stop offset="100%" stop-color="#172554"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="42"/></clipPath>
                    </defs>
                    <circle cx="50" cy="50" r="45" fill="rgba(56,189,248,0.2)"/>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="42" fill="url(#${u}_ocean)"/>
                        <!-- 대륙 & 남극 빙하 -->
                        <path d="M20 24 C30 17, 45 20, 48 31 C50 39, 41 45, 35 47 C26 49, 18 41, 17 33 Z" fill="#22c55e"/>
                        <path d="M35 53 C44 51, 52 60, 49 72 C46 80, 36 82, 31 74 C27 66, 29 56, 35 53 Z" fill="#16a34a"/>
                        <path d="M58 24 C70 20, 84 28, 86 41 C87 50, 78 58, 68 55 C60 53, 55 43, 56 34 Z" fill="#22c55e"/>
                        <ellipse cx="50" cy="90" rx="18" ry="5" fill="#f8fafc" opacity="0.9"/>
                        <!-- 흰 구름 띠 -->
                        <ellipse cx="42" cy="24" rx="18" ry="4" fill="#ffffff" opacity="0.72" transform="rotate(-10 42 24)"/>
                        <ellipse cx="66" cy="48" rx="19" ry="4.5" fill="#ffffff" opacity="0.65" transform="rotate(8 66 48)"/>
                        <path d="M62 10 A42 42 0 0 1 18 82 A38 38 0 0 0 62 10 Z" fill="rgba(2,6,23,0.42)"/>
                    </g>
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(226,232,240,0.48)" stroke-width="1.8"/>
                </svg>`;
            }
        },
        {
            id: 'mars',
            name: '화성',
            order: 4,
            sizeOrder: 2,
            type: '지구형 행성',
            color: '#dc2626',
            particleColor: '#f87171',
            desc: '붉은 사막과 하얀 극관이 특징인 행성',
            compare: { radiusKm: '3,390 km', sizePx: 24, temp: '약 -63℃', density: '3.93 g/cm³', moons: '2개', ring: '없음' },
            tags: ['붉은 산화철 표면', '하얀 극관 변화', '물 흐른 흔적'],
            details: [
                '화성은 태양에서 네 번째에 위치한 지구형 행성으로, 지표면의 흙과 암석에 산화 철(녹슨 철) 성분이 많이 포함되어 있어 전체적으로 붉은빛을 띱니다. 지구의 절반 정도 크기이며, 태양계에서 가장 높은 화산인 올림푸스 산과 거대한 마리네리스 협곡이 있습니다.',
                '화성의 대기는 매우 희박하고 대부분 이산화 탄소로 이루어져 있습니다. 북극과 남극에는 물과 드라이아이스가 얼어붙어 하얗게 보이는 "극관"이 있으며, 화성도 지구처럼 자전축이 기울어져 있어 계절 변화에 따라 극관의 크기가 커졌다 작아졌다 합니다.',
                '표면 곳곳에서 과거에 강물이 흘렀던 협곡과 삼각주 지형이 발견되어, 먼 옛날에는 화성에도 액체 상태의 물이 흘렀을 것으로 추정됩니다. 화성은 고리가 없고 포보스와 데이모스라는 작은 위성 2개를 가지고 있습니다.'
            ],
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('mar');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_base" cx="30%" cy="28%" r="74%">
                            <stop offset="0%" stop-color="#fdba74"/>
                            <stop offset="38%" stop-color="#ea580c"/>
                            <stop offset="78%" stop-color="#991b1b"/>
                            <stop offset="100%" stop-color="#450a0a"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="42"/></clipPath>
                    </defs>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="42" fill="url(#${u}_base)"/>
                        <!-- 마리네리스 대협곡 & 올림푸스 화산 지형 -->
                        <path d="M18 48 Q45 40 76 52" fill="none" stroke="#450a0a" stroke-width="5" stroke-linecap="round" opacity="0.65"/>
                        <circle cx="34" cy="36" r="6" fill="#7c2d12" opacity="0.6"/>
                        <!-- 북극·남극 하얀 극관 -->
                        <ellipse cx="50" cy="11" rx="18" ry="6" fill="#f8fafc" opacity="0.95"/>
                        <ellipse cx="50" cy="90" rx="12" ry="4" fill="#f8fafc" opacity="0.8"/>
                        <path d="M62 10 A42 42 0 0 1 18 82 A38 38 0 0 0 62 10 Z" fill="rgba(20,5,5,0.4)"/>
                    </g>
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(226,232,240,0.48)" stroke-width="1.8"/>
                </svg>`;
            }
        },
        {
            id: 'jupiter',
            name: '목성',
            order: 5,
            sizeOrder: 8,
            type: '목성형 행성',
            color: '#ea8c55',
            particleColor: '#fdba74',
            desc: '화려한 줄무늬와 붉은 대적점이 있는 가장 큰 행성',
            compare: { radiusKm: '69,911 km', sizePx: 70, temp: '약 -110℃', density: '1.33 g/cm³', moons: '95개 이상', ring: '희미함' },
            tags: ['태양계 최대 크기', '가로 줄무늬·대적점', '수많은 위성'],
            details: [
                '목성은 태양계에서 크기와 질량이 가장 큰 목성형 행성으로, 지름이 지구의 약 11배에 달합니다. 지구형 행성과 달리 단단한 암석 표면이 없고 주로 수소와 헬륨 같은 가벼운 기체로 이루어져 있어, 크기는 매우 크지만 평균 밀도는 작습니다.',
                '목성은 약 10시간 만에 한 바퀴를 돌 정도로 자전 속도가 매우 빠릅니다. 이 빠른 자전 때문에 대기가 적도와 나란한 방향으로 길게 늘어나 화려한 가로 줄무늬를 이루며, 남반구에는 지구보다도 큰 거대한 대기 소용돌이인 "대적점"이 수백 년째 관측되고 있습니다.',
                '또한 목성은 어둡고 희미한 고리를 가지고 있으며, 갈릴레이가 망원경으로 처음 발견한 4대 위성(이오, 유로파, 가니메데, 칼리스토)을 포함해 수많은 위성을 거느리고 있습니다.'
            ],
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('jup');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="42"/></clipPath>
                    </defs>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="42" fill="#f3dfc1"/>
                        <!-- 다층 목성 가로 대기 띠 -->
                        <rect x="6" y="10" width="88" height="8" fill="#9a4e26"/>
                        <rect x="6" y="18" width="88" height="6" fill="#f8ebd4"/>
                        <rect x="6" y="24" width="88" height="9" fill="#c26532"/>
                        <rect x="6" y="33" width="88" height="7" fill="#faefd9"/>
                        <rect x="6" y="40" width="88" height="9" fill="#d98245"/>
                        <rect x="6" y="49" width="88" height="12" fill="#a84422"/>
                        <rect x="6" y="61" width="88" height="8" fill="#f0d3aa"/>
                        <rect x="6" y="69" width="88" height="10" fill="#8b3d1e"/>
                        <rect x="6" y="79" width="88" height="13" fill="#cfa274"/>
                        <!-- 붉은 대적점 (Great Red Spot) -->
                        <ellipse cx="62" cy="56" rx="13" ry="8" fill="#b91c1c" stroke="#fed7aa" stroke-width="1.8"/>
                        <ellipse cx="62" cy="56" rx="7" ry="4" fill="#ef4444"/>
                        <path d="M62 10 A42 42 0 0 1 18 82 A38 38 0 0 0 62 10 Z" fill="rgba(20,8,2,0.45)"/>
                    </g>
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(226,232,240,0.48)" stroke-width="1.8"/>
                </svg>`;
            }
        },
        {
            id: 'saturn',
            name: '토성',
            order: 6,
            sizeOrder: 7,
            type: '목성형 행성',
            color: '#eab308',
            particleColor: '#fde047',
            desc: '아름다운 얼음 고리를 두른 황금빛 행성',
            compare: { radiusKm: '58,232 km', sizePx: 68, temp: '약 -140℃', density: '0.69 g/cm³', moons: '146개 이상', ring: '매우 뚜렷' },
            tags: ['화려한 얼음 고리', '밀도 가장 작음', '빠른 자전 줄무늬'],
            details: [
                '토성은 목성 다음으로 큰 목성형 행성으로, 주로 수소와 헬륨 기체로 이루어져 있습니다. 태양계 8개 행성 중에서 평균 밀도가 가장 작아 물의 밀도(1 g/cm³)보다도 낮기 때문에, 만약 토성을 담을 수 있는 거대한 바다가 있다면 물 위에 뜰 정도입니다.',
                '토성의 가장 뚜렷한 특징은 적도 둘레를 넓게 감싸고 있는 크고 아름다운 고리입니다. 이 고리는 하나의 단단한 판이 아니라 수많은 얼음 조각과 암석 부스러기가 토성 주위를 빠르게 공전하면서 이루는 띠입니다.',
                '목성과 마찬가지로 자전 속도가 매우 빨라 대기에 연한 황금빛 가로 줄무늬가 나타나고, 적도 부분이 살짝 부풀어 오른 납작한 모양을 띱니다. 두꺼운 대기를 가진 타이탄을 비롯해 매우 많은 위성을 가지고 있습니다.'
            ],
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('sat');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_body" cx="32%" cy="28%" r="74%">
                            <stop offset="0%" stop-color="#fef9c3"/>
                            <stop offset="48%" stop-color="#e5b963"/>
                            <stop offset="85%" stop-color="#a16207"/>
                            <stop offset="100%" stop-color="#713f12"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="25"/></clipPath>
                    </defs>
                    <!-- 토성 고리 뒤쪽 (카시니 간극 포함) -->
                    <g transform="rotate(-22 50 50)">
                        <path d="M3 50 A47 14 0 0 1 97 50" fill="none" stroke="#eab308" stroke-width="6.5" opacity="0.8"/>
                        <path d="M12 50 A38 11 0 0 1 88 50" fill="none" stroke="#1e1b4b" stroke-width="2" opacity="0.85"/>
                        <path d="M16 50 A34 9.5 0 0 1 84 50" fill="none" stroke="#fef08a" stroke-width="3.5" opacity="0.8"/>
                    </g>
                    <!-- 토성 본체 & 고리 그림자 -->
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="25" fill="url(#${u}_body)"/>
                        <rect x="20" y="34" width="60" height="5" fill="#ca8a04" opacity="0.38"/>
                        <rect x="20" y="45" width="60" height="5" fill="#fef9c3" opacity="0.35"/>
                        <path d="M22 56 Q50 65 78 52" fill="none" stroke="rgba(15,10,5,0.45)" stroke-width="5"/>
                    </g>
                    <circle cx="50" cy="50" r="25" fill="none" stroke="rgba(226,232,240,0.48)" stroke-width="1.8"/>
                    <!-- 토성 고리 앞쪽 (카시니 간극 포함) -->
                    <g transform="rotate(-22 50 50)">
                        <path d="M3 50 A47 14 0 0 0 97 50" fill="none" stroke="#f59e0b" stroke-width="6.5" opacity="0.92"/>
                        <path d="M12 50 A38 11 0 0 0 88 50" fill="none" stroke="#0f172a" stroke-width="2.2" opacity="0.9"/>
                        <path d="M16 50 A34 9.5 0 0 0 84 50" fill="none" stroke="#fef08a" stroke-width="3.5" opacity="0.95"/>
                    </g>
                </svg>`;
            }
        },
        {
            id: 'uranus',
            name: '천왕성',
            order: 7,
            sizeOrder: 6,
            type: '목성형 행성',
            color: '#67e8f9',
            particleColor: '#a5f3fc',
            desc: '청록빛 얼음 대기와 얇은 고리를 가진 행성',
            compare: { radiusKm: '25,362 km', sizePx: 48, temp: '약 -195℃', density: '1.27 g/cm³', moons: '28개 이상', ring: '얇은 세로 고리' },
            tags: ['청록빛 메테인 대기', '누워 도는 자전축', '얇은 세로 고리'],
            details: [
                '천왕성은 태양에서 일곱 번째에 위치한 목성형 행성으로, 주로 수소와 헬륨에 메테인 기체가 섞인 대기를 가지고 있습니다. 대기 속의 메테인 성분이 태양 빛 중 붉은빛을 흡수하고 푸른빛을 반사하기 때문에 맑은 청록색으로 보입니다.',
                '천왕성의 가장 독특한 특징은 자전축이 공전 궤도면과 거의 나란하게 약 98도나 기울어져 있다는 점입니다. 이 때문에 다른 행성들처럼 서서 도는 것이 아니라, 옆으로 누워서 굴러가는 것처럼 자전합니다.',
                '태양에서 매우 멀리 떨어져 있어 표면 온도가 영하 200℃ 이하로 매우 차갑고, 행성 주변에는 어둡고 얇은 고리와 여러 개의 위성이 있습니다.'
            ],
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('ura');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_base" cx="32%" cy="28%" r="74%">
                            <stop offset="0%" stop-color="#ecfeff"/>
                            <stop offset="48%" stop-color="#67e8f9"/>
                            <stop offset="84%" stop-color="#0891b2"/>
                            <stop offset="100%" stop-color="#164e63"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="32"/></clipPath>
                    </defs>
                    <!-- 천왕성의 98도 누운 자전축 수직 이중 고리 (뒤쪽) -->
                    <g transform="rotate(82 50 50)">
                        <path d="M4 50 A46 11 0 0 1 96 50" fill="none" stroke="#a5f3fc" stroke-width="2.5" opacity="0.65"/>
                        <path d="M10 50 A40 9 0 0 1 90 50" fill="none" stroke="#cffafe" stroke-width="1.4" opacity="0.5"/>
                    </g>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="32" fill="url(#${u}_base)"/>
                        <path d="M58 18 A32 32 0 0 1 26 76 A28 28 0 0 0 58 18 Z" fill="rgba(8,47,73,0.4)"/>
                    </g>
                    <circle cx="50" cy="50" r="32" fill="none" stroke="rgba(226,232,240,0.48)" stroke-width="1.8"/>
                    <!-- 천왕성의 98도 수직 이중 고리 (앞쪽) -->
                    <g transform="rotate(82 50 50)">
                        <path d="M4 50 A46 11 0 0 0 96 50" fill="none" stroke="#cffafe" stroke-width="2.8" opacity="0.9"/>
                        <path d="M10 50 A40 9 0 0 0 90 50" fill="none" stroke="#e0f2fe" stroke-width="1.4" opacity="0.75"/>
                    </g>
                </svg>`;
            }
        },
        {
            id: 'neptune',
            name: '해왕성',
            order: 8,
            sizeOrder: 5,
            type: '목성형 행성',
            color: '#2563eb',
            particleColor: '#60a5fa',
            desc: '깊은 파란빛과 강한 폭풍(대흑점)이 있는 행성',
            compare: { radiusKm: '24,622 km', sizePx: 44, temp: '약 -200℃', density: '1.64 g/cm³', moons: '16개 이상', ring: '얇음' },
            tags: ['가장 먼 행성', '깊은 파란빛', '강한 바람·대흑점'],
            details: [
                '해왕성은 태양계에서 태양으로부터 가장 멀리 떨어져 있는 목성형 행성입니다. 천왕성과 크기와 성분이 비슷하지만, 대기 속 메테인 등의 영향으로 훨씬 깊고 선명한 코발트 파란색을 띱니다.',
                '태양에서 매우 멀어 햇빛이 약하지만 행성 내부의 열과 활발한 대기 운동 때문에 태양계에서 가장 빠른 강풍이 붑니다. 이러한 거대한 대기 소용돌이는 어두운 타원 모양의 "대흑점"으로 관측되기도 합니다.',
                '해왕성 역시 다른 목성형 행성들과 마찬가지로 얇은 고리를 가지고 있으며, 행성의 자전 방향과 반대로 공전하는 큰 위성 트리톤을 포함해 여러 개의 위성을 거느리고 있습니다.'
            ],
            createSvg: function (className = 'planet-svg') {
                const u = nextUid('nep');
                return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <radialGradient id="${u}_base" cx="30%" cy="28%" r="74%">
                            <stop offset="0%" stop-color="#60a5fa"/>
                            <stop offset="42%" stop-color="#2563eb"/>
                            <stop offset="80%" stop-color="#1e3a8a"/>
                            <stop offset="100%" stop-color="#0f172a"/>
                        </radialGradient>
                        <clipPath id="${u}_clip"><circle cx="50" cy="50" r="42"/></clipPath>
                    </defs>
                    <circle cx="50" cy="50" r="45" fill="rgba(37,99,235,0.22)"/>
                    <g clip-path="url(#${u}_clip)">
                        <circle cx="50" cy="50" r="42" fill="url(#${u}_base)"/>
                        <!-- 해왕성 고속 제트기류 권운 띠 -->
                        <path d="M8 32 Q46 26 92 34" fill="none" stroke="#93c5fd" stroke-width="4" opacity="0.55"/>
                        <path d="M16 44 Q46 40 78 46" fill="none" stroke="#e0f2fe" stroke-width="3" opacity="0.78"/>
                        <!-- 대흑점 (Great Dark Spot) -->
                        <ellipse cx="40" cy="56" rx="12" ry="7" fill="#0f172a" opacity="0.82"/>
                        <ellipse cx="44" cy="51" rx="7" ry="2.2" fill="#e0f2fe" opacity="0.85"/>
                        <path d="M62 10 A42 42 0 0 1 18 82 A38 38 0 0 0 62 10 Z" fill="rgba(2,6,23,0.45)"/>
                    </g>
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(226,232,240,0.48)" stroke-width="1.8"/>
                </svg>`;
            }
        }
    ];

    /**
     * 행성 합치기 게임용: 실제 행성 크기 순서 (작은 행성 -> 큰 행성)
     * 수성 → 화성 → 금성 → 지구 → 해왕성 → 천왕성 → 토성 → 목성
     *
     * 탄성(restitution) 및 물리 밀도(physicsDensity)는 실제 행성의 과학적 특징을 반영했습니다:
     * - 지구형 행성(수성·화성·금성·지구): 단단한 암석·금속 표면과 높은 밀도 → 탄성이 낮아 묵직하게 착지
     * - 목성형 행성(해왕성·천왕성·토성·목성): 가벼운 가스·얼음 대기와 낮은 밀도 → 탄성이 높아 통통 튐
     *   (특히 평균 밀도가 0.69 g/cm³로 가장 낮은 토성이 가장 가볍고 탄력 있게 튐)
     */
    const MERGE_ORDER_IDS = ['mercury', 'mars', 'venus', 'earth', 'neptune', 'uranus', 'saturn', 'jupiter'];
    const MERGE_RADII = [16, 21, 26, 31, 38, 45, 52, 60];
    const MERGE_SCORES = [10, 20, 40, 80, 160, 320, 640, 1280];
    const MERGE_PHYSICS = {
        // 지구형 행성: 단단한 암석·금속 → 묵직하게 착지 (낮은 탄성)
        mercury: { restitution: 0.12, physicsDensity: 0.0020, frictionAir: 0.012, bounceLabel: '단단한 암석(묵직)' },
        mars:    { restitution: 0.18, physicsDensity: 0.0017, frictionAir: 0.011, bounceLabel: '산화철 암석' },
        venus:   { restitution: 0.25, physicsDensity: 0.0016, frictionAir: 0.010, bounceLabel: '두꺼운 대기 쿠션' },
        earth:   { restitution: 0.32, physicsDensity: 0.0016, frictionAir: 0.009, bounceLabel: '바다·대기 탄력' },
        // 목성형 행성: 가벼운 가스·얼음 거인 → 과하지 않으면서도 경쾌하게 통통 튐
        neptune: { restitution: 0.48, physicsDensity: 0.0012, frictionAir: 0.008, bounceLabel: '얼음 거인(탄력)' },
        uranus:  { restitution: 0.54, physicsDensity: 0.0011, frictionAir: 0.007, bounceLabel: '가벼운 얼음·가스' },
        saturn:  { restitution: 0.64, physicsDensity: 0.0009, frictionAir: 0.006, bounceLabel: '최저 밀도(통통한 탄성)' },
        jupiter: { restitution: 0.58, physicsDensity: 0.0011, frictionAir: 0.007, bounceLabel: '거대 가스구(높은 탄성)' }
    };

    const MERGE_PLANETS = MERGE_ORDER_IDS.map((id, idx) => {
        const base = SOLAR_PLANETS.find(p => p.id === id);
        const phys = MERGE_PHYSICS[id];
        return {
            ...base,
            radius: MERGE_RADII[idx],
            score: MERGE_SCORES[idx],
            restitution: phys.restitution,
            physicsDensity: phys.physicsDensity,
            frictionAir: phys.frictionAir,
            bounceLabel: phys.bounceLabel,
            // 고리가 있는 토성(r=25)·천왕성(r=32)도 고리를 무시하고 원형 본체가 물리 충돌 반지름과 정확히 접하도록 비율 계산 (50 / SVG 원 반지름)
            drawScale: id === 'saturn' ? 2.0 : (id === 'uranus' ? 1.5625 : 1.1905)
        };
    });

    // 행성 합치기 최종 진화 단계(9단계): 태양 (목성 + 목성 -> 태양)
    const SUN_STAR = {
        id: 'sun',
        name: '태양',
        order: 0,
        sizeOrder: 9,
        type: '항성 (태양계의 중심)',
        color: '#f59e0b',
        particleColor: '#fde047',
        desc: '스스로 빛과 열을 내는 태양계 중심의 거대한 항성',
        tags: ['태양계 중심 항성', '수소 핵융합', '흑점·코로나'],
        details: [
            '태양은 행성이 아니라 스스로 빛과 열을 내는 "항성(별)"으로, 태양계 전체 질량의 약 99.8%를 차지하는 거대한 천체입니다. 주로 수소와 헬륨 기체로 이루어져 있으며, 중심부에서 일어나는 수소 핵융합 반응으로 엄청난 에너지를 만들어 냅니다.',
            '태양의 밝은 표면(광구)은 온도가 약 6,000℃에 이르며, 내부 대류 현상 때문에 쌀알을 뿌려 놓은 듯한 "쌀알 무늬"와 주변보다 온도가 낮아 어둡게 보이는 "흑점"이 관측됩니다.',
            '표면 바깥쪽에는 붉은 불꽃처럼 솟아오르는 홍염과, 개기 일식 때 진줏빛으로 넓게 퍼져 보이는 초고온 대기층 "코로나"가 태양을 감싸고 있습니다. 태양의 강력한 중력이 수성부터 해왕성까지 모든 행성을 공전 궤도에 붙잡아 둡니다.'
        ],
        radius: 72,
        score: 2560,
        restitution: 0.50,
        physicsDensity: 0.0013,
        frictionAir: 0.007,
        bounceLabel: '초고온 플라스마 항성',
        drawScale: 1.1905,
        createSvg: function (className = 'planet-svg') {
            const u = nextUid('sun');
            return `<svg width="100" height="100" viewBox="0 0 100 100" class="${className}" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="${u}_corona" cx="50%" cy="50%" r="50%">
                        <stop offset="72%" stop-color="#f59e0b" stop-opacity="0.55"/>
                        <stop offset="88%" stop-color="#fbbf24" stop-opacity="0.24"/>
                        <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
                    </radialGradient>
                    <radialGradient id="${u}_core" cx="38%" cy="34%" r="68%">
                        <stop offset="0%" stop-color="#fffbeb"/>
                        <stop offset="32%" stop-color="#fde047"/>
                        <stop offset="68%" stop-color="#f97316"/>
                        <stop offset="92%" stop-color="#dc2626"/>
                        <stop offset="100%" stop-color="#991b1b"/>
                    </radialGradient>
                    <clipPath id="${u}_clip"><circle cx="50" cy="50" r="42"/></clipPath>
                </defs>
                <!-- 은은한 태양 코로나 광채 -->
                <circle cx="50" cy="50" r="49" fill="url(#${u}_corona)"/>
                <g clip-path="url(#${u}_clip)">
                    <circle cx="50" cy="50" r="42" fill="url(#${u}_core)"/>
                    <!-- 태양 표면 플라스마 대류 무늬 -->
                    <path d="M12 34 Q36 22 60 36 T92 32" fill="none" stroke="#fef08a" stroke-width="4.5" opacity="0.42"/>
                    <path d="M8 56 Q34 68 62 52 T94 58" fill="none" stroke="#fed7aa" stroke-width="4" opacity="0.35"/>
                    <path d="M18 74 Q48 64 80 76" fill="none" stroke="#ea580c" stroke-width="5" opacity="0.38"/>
                    <!-- 태양 흑점 (Sunspots) -->
                    <ellipse cx="62" cy="44" rx="5.2" ry="3.8" fill="#7c2d12" opacity="0.72" transform="rotate(-15 62 44)"/>
                    <ellipse cx="62" cy="44" rx="2.6" ry="1.9" fill="#450a0a" opacity="0.88" transform="rotate(-15 62 44)"/>
                    <ellipse cx="36" cy="60" rx="3.8" ry="2.6" fill="#7c2d12" opacity="0.65" transform="rotate(12 36 60)"/>
                    <ellipse cx="36" cy="60" rx="1.8" ry="1.2" fill="#450a0a" opacity="0.82" transform="rotate(12 36 60)"/>
                    <!-- 천문 리얼리즘 주연 감광(Limb Darkening) 음영 -->
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(124,45,18,0.42)" stroke-width="6"/>
                </g>
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(254,240,138,0.72)" stroke-width="1.8"/>
            </svg>`;
        }
    };

    MERGE_PLANETS.push(SUN_STAR);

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
