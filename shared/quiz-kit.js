/* =========================================================
   태양계 행성탐험대 - 초·중·고 수준별 퀴즈 & 보상 이벤트 공통 모듈
   - 외부 API 호출 없이 내부 문제 은행(초16 · 중16 · 고16 = 총 48문항)으로 안전하게 동작
   - 선택한 학교급만 localStorage에 저장 (학생 개인정보 일절 없음)
   ========================================================= */

(function (global) {
    const LEVEL_KEY = 'planet_quiz_level_v1';

    const LEVEL_META = {
        elementary: {
            id: 'elementary',
            label: '초등학교',
            shortLabel: '초등',
            badge: '🌱 초등학교 퀴즈',
            desc: '행성 순서·크기·대표 특징 기초'
        },
        middle: {
            id: 'middle',
            label: '중학교',
            shortLabel: '중등',
            badge: '🔭 중학교 퀴즈',
            desc: '지구형·목성형 행성과 대기·표면 특징'
        },
        high: {
            id: 'high',
            label: '고등학교',
            shortLabel: '고등',
            badge: '🌌 고등학교 퀴즈',
            desc: '태양계 형성·탈출 속도·자전·스펙트럼 심화'
        }
    };

    const QUIZ_BANK = {
        elementary: [
            {
                q: '태양에서 가장 가까운 첫 번째 행성은 무엇일까요?',
                choices: ['수성', '금성', '화성', '지구'],
                answer: 0,
                explain: '태양에서 가까운 순서대로 수성-금성-지구-화성-목성-토성-천왕성-해왕성입니다.'
            },
            {
                q: '태양계 8개 행성 중에서 크기가 가장 큰 행성은 무엇일까요?',
                choices: ['지구', '토성', '목성', '해왕성'],
                answer: 2,
                explain: '목성은 지름이 지구의 약 11배나 되는 태양계에서 가장 큰 행성입니다.'
            },
            {
                q: '아름다운 얼음과 암석 조각으로 이루어진 크고 뚜렷한 고리를 가진 행성은?',
                choices: ['화성', '토성', '금성', '수성'],
                answer: 1,
                explain: '토성은 망원경으로 보았을 때 가장 크고 선명한 고리가 둘러싸고 있는 행성입니다.'
            },
            {
                q: '표면에 붉은 흙(산화철)이 많아 "붉은 행성"이라고 불리는 행성은?',
                choices: ['금성', '수성', '목성', '화성'],
                answer: 3,
                explain: '화성은 표면의 암석과 흙에 녹슨 철 성분이 많아 전체적으로 붉게 보입니다.'
            },
            {
                q: '태양계 행성 중 태양에서 가장 멀리 떨어져 있는 행성은 무엇일까요?',
                choices: ['천왕성', '해왕성', '토성', '목성'],
                answer: 1,
                explain: '해왕성은 태양계 8개 행성 중 여덟 번째로 태양에서 가장 먼 행성입니다.'
            },
            {
                q: '태양계에서 액체 상태의 물이 풍부하고 생명체가 살고 있는 행성은?',
                choices: ['화성', '금성', '지구', '천왕성'],
                answer: 2,
                explain: '지구는 태양과의 거리가 알맞아 액체 상태의 바다와 생명체가 존재합니다.'
            },
            {
                q: '태양계 행성 중 크기가 가장 작은 행성은 무엇일까요?',
                choices: ['수성', '화성', '금성', '해왕성'],
                answer: 0,
                explain: '수성은 태양에 가장 가깝고 크기와 질량도 태양계 행성 중 가장 작습니다.'
            },
            {
                q: '지구의 바로 안쪽(태양 쪽) 궤도를 돌며 밤하늘에서 매우 밝게 빛나는 행성은?',
                choices: ['화성', '금성', '목성', '토성'],
                answer: 1,
                explain: '금성은 두꺼운 구름이 햇빛을 강하게 반사해 달 다음으로 밝은 "샛별"로 보입니다.'
            },
            {
                q: '태양에서 세 번째로 가까운 행성은 무엇일까요?',
                choices: ['금성', '화성', '지구', '수성'],
                answer: 2,
                explain: '수성(1) - 금성(2) - 지구(3) 순서로 지구는 세 번째 행성입니다.'
            },
            {
                q: '표면에 운석 구덩이(크레이터)가 가득해 달의 모습과 매우 비슷한 행성은?',
                choices: ['수성', '목성', '토성', '해왕성'],
                answer: 0,
                explain: '수성은 대기와 물이 거의 없어 오래전에 생긴 운석 구덩이가 그대로 남아 있습니다.'
            },
            {
                q: '화려한 가로 줄무늬와 거대한 붉은 소용돌이(대적점)가 있는 행성은?',
                choices: ['화성', '금성', '목성', '천왕성'],
                answer: 2,
                explain: '목성은 빠른 자전으로 생긴 가로 줄무늬와 거대한 폭풍인 대적점이 유명합니다.'
            },
            {
                q: '맑은 청록색을 띠며 옆으로 누워서 굴러가듯 도는 행성은 무엇일까요?',
                choices: ['천왕성', '토성', '금성', '화성'],
                answer: 0,
                explain: '천왕성은 청록빛 대기를 가지고 있으며 자전축이 옆으로 크게 누워 있습니다.'
            },
            {
                q: '깊고 선명한 파란색을 띠며 매우 강한 바람이 부는 여덟 번째 행성은?',
                choices: ['지구', '해왕성', '목성', '금성'],
                answer: 1,
                explain: '해왕성은 깊은 코발트 파란색을 띠며 태양계에서 가장 강한 폭풍이 붑니다.'
            },
            {
                q: '다음 중 태양에 더 가까운 순서대로 바르게 나열한 것은?',
                choices: ['수성 - 지구 - 금성', '수성 - 금성 - 지구', '금성 - 수성 - 지구', '지구 - 화성 - 금성'],
                answer: 1,
                explain: '태양에서 가까운 순서는 수성 → 금성 → 지구 → 화성입니다.'
            },
            {
                q: '지구의 자연 위성은 몇 개일까요?',
                choices: ['0개', '1개(달)', '2개', '4개'],
                answer: 1,
                explain: '지구는 단 하나의 자연 위성인 달을 가지고 있습니다.'
            },
            {
                q: '태양계 행성 중에서 표면 온도가 가장 뜨거운 행성은 무엇일까요?',
                choices: ['수성', '금성', '화성', '목성'],
                answer: 1,
                explain: '금성은 두꺼운 이산화 탄소 대기의 온실 효과 때문에 수성보다도 훨씬 뜨겁습니다.'
            }
        ],
        middle: [
            {
                q: '지구형 행성(수·금·지·화)의 공통적인 특징으로 옳은 것은?',
                choices: ['평균 밀도가 크고 단단한 암석 표면이 있다', '모두 크고 뚜렷한 고리를 가진다', '주로 수소와 헬륨 기체로 이루어져 있다', '크기가 매우 크고 위성이 수십 개 이상이다'],
                answer: 0,
                explain: '지구형 행성은 암석·금속으로 이루어져 크기는 작지만 평균 밀도가 크고 고리가 없습니다.'
            },
            {
                q: '목성형 행성(목·토·천·해)의 특징으로 옳지 않은 것은?',
                choices: ['반지름과 질량이 크다', '평균 밀도가 작다', '모두 고리와 많은 위성을 가진다', '단단한 암석으로 된 지표면이 있다'],
                answer: 3,
                explain: '목성형 행성은 주로 기체(수소·헬륨 등)로 이루어져 단단한 암석 지표면이 없습니다.'
            },
            {
                q: '금성이 수성보다 태양에서 더 먼데도 표면 온도가 약 460℃로 더 높은 이유는?',
                choices: ['화산 폭발이 멈추지 않아서', '두꺼운 이산화 탄소 대기의 강한 온실 효과 때문에', '자전 속도가 매우 빨라서', '고리가 햇빛을 모아 주어서'],
                answer: 1,
                explain: '금성의 두꺼운 이산화 탄소 대기(지구 대기압의 약 90배)가 강한 온실 효과를 일으킵니다.'
            },
            {
                q: '수성에서 낮과 밤의 표면 온도 차이가 태양계에서 가장 큰 까닭은?',
                choices: ['태양계에서 가장 크기 때문에', '대기가 거의 없어 열을 가두지 못하기 때문에', '고리가 햇빛을 가리기 때문에', '바다가 너무 깊기 때문에'],
                answer: 1,
                explain: '수성은 중력이 작아 대기가 거의 없으므로 낮에는 430℃, 밤에는 영하 180℃까지 급변합니다.'
            },
            {
                q: '화성의 북극과 남극에 있으며 계절에 따라 크기가 변하는 하얀 얼음 지대는?',
                choices: ['대적점', '극관', '크레이터', '카시니 간극'],
                answer: 1,
                explain: '화성의 극관은 물과 드라이아이스가 얼어붙은 곳으로, 계절 변화에 따라 크기가 달라집니다.'
            },
            {
                q: '태양계 8개 행성 중 평균 밀도가 물(1 g/cm³)보다도 작아 물에 뜰 정도인 행성은?',
                choices: ['수성', '지구', '토성', '해왕성'],
                answer: 2,
                explain: '토성은 평균 밀도가 약 0.69 g/cm³로 태양계 행성 중 가장 작습니다.'
            },
            {
                q: '목성에 가로 줄무늬와 거대한 대적점이 뚜렷하게 나타나는 주된 원인은?',
                choices: ['매우 빠른 자전과 활발한 대기 운동', '단단한 암석 지각의 충돌', '태양과 가장 가까운 거리', '대기가 거의 없는 진공 상태'],
                answer: 0,
                explain: '목성은 약 10시간 만에 한 바퀴를 도는 빠른 자전 때문에 대기가 가로 줄무늬를 이룹니다.'
            },
            {
                q: '천왕성이 다른 행성들과 구별되는 가장 독특한 자전 특징은 무엇일까요?',
                choices: ['자전을 전혀 하지 않는다', '자전축이 공전 궤도면과 거의 나란하게 약 98도 누워 있다', '지구보다 10배 빠르게 서서 돈다', '자전축이 기울어져 있지 않다'],
                answer: 1,
                explain: '천왕성은 자전축이 약 98도 기울어져 있어 옆으로 누워 굴러가는 것처럼 자전합니다.'
            },
            {
                q: '천왕성과 해왕성이 청록색이나 깊은 파란색을 띠는 주된 이유는?',
                choices: ['표면 전체가 액체 바다여서', '대기 속 메테인 기체가 붉은빛을 흡수하고 푸른빛을 반사해서', '암석에 구리 성분이 많아서', '고리에서 파란 빛이 나와서'],
                answer: 1,
                explain: '메테인(CH₄) 대기가 태양 빛 중 붉은 파장을 흡수하고 푸른빛을 반사해 푸르게 보입니다.'
            },
            {
                q: '다음 중 위성과 고리가 모두 없는 행성끼리 바르게 짝지은 것은?',
                choices: ['수성, 금성', '지구, 화성', '목성, 토성', '천왕성, 해왕성'],
                answer: 0,
                explain: '수성과 금성은 위성과 고리가 모두 없으며, 지구는 달(1개), 화성은 2개의 위성이 있습니다.'
            },
            {
                q: '과거 화성에 액체 상태의 물이 흘렀을 것으로 추정하는 근거는 무엇일까요?',
                choices: ['두꺼운 황산 구름층', '강물이 흐른 흔적인 협곡과 삼각주 지형', '거대한 대흑점 폭풍', '화려한 얼음 고리'],
                answer: 1,
                explain: '화성 표면 곳곳에서 과거 물이 흘러 깎아 만든 협곡과 삼각주 지형이 발견되었습니다.'
            },
            {
                q: '해왕성에서 관측되는 어두운 타원 모양의 거대한 대기 소용돌이를 무엇이라 할까요?',
                choices: ['대적점', '극관', '대흑점', '올림푸스 산'],
                answer: 2,
                explain: '목성의 붉은 소용돌이는 대적점, 해왕성의 어두운 소용돌이는 대흑점이라고 부릅니다.'
            },
            {
                q: '지구 표면에 수성이나 달처럼 오래된 운석 구덩이가 거의 남아 있지 않은 이유는?',
                choices: ['지구에는 운석이 한 번도 안 떨어져서', '물과 대기의 풍화·침식 작용과 지각 변동이 활발해서', '지구의 중력이 너무 약해서', '지구가 기체로 이루어져 있어서'],
                answer: 1,
                explain: '지구는 대기가 작은 운석을 태워 없애고, 물·바람의 침식과 지각 변동으로 지형이 계속 변합니다.'
            },
            {
                q: '목성에서 갈릴레이가 망원경으로 처음 발견한 4대 위성에 속하지 않는 것은?',
                choices: ['이오', '유로파', '가니메데', '트리톤'],
                answer: 3,
                explain: '목성의 4대 위성은 이오·유로파·가니메데·칼리스토이며, 트리톤은 해왕성의 큰 위성입니다.'
            },
            {
                q: '토성의 고리를 이루고 있는 주된 물질은 무엇일까요?',
                choices: ['단단한 하나의 금속 원판', '수많은 얼음 조각과 암석 부스러기', '붉은 산화철 모래 기둥', '액체 상태의 물결'],
                answer: 1,
                explain: '토성의 고리는 수많은 얼음 알갱이와 암석 조각들이 토성 주위를 공전하며 이루는 띠입니다.'
            },
            {
                q: '태양계 행성을 크기(반지름)가 작은 것부터 큰 순서대로 나열할 때 가장 먼저 오는 두 행성은?',
                choices: ['수성 - 화성', '수성 - 금성', '금성 - 지구', '화성 - 지구'],
                answer: 0,
                explain: '크기 순서는 수성 < 화성 < 금성 < 지구 < 해왕성 < 천왕성 < 토성 < 목성입니다.'
            }
        ],
        high: [
            {
                q: '태양계 형성 초기에 동결선(snow line) 안쪽에서 지구형 행성이 만들어진 주된 이유는?',
                choices: ['온도가 높아 녹는점이 높은 암석·금속 성분만 응축되었기 때문', '수소와 헬륨이 안쪽에만 모여 있었기 때문', '태양의 중력이 바깥쪽에만 작용했기 때문', '얼음이 안쪽에서 먼저 뭉쳤기 때문'],
                answer: 0,
                explain: '동결선 안쪽은 온도가 높아 물·메테인 같은 휘발성 물질은 기체로 남고, 규산염 암석과 철·니켈만 뭉쳤습니다.'
            },
            {
                q: '목성형 행성이 가벼운 수소와 헬륨 기체를 두껍게 붙잡아 둘 수 있었던 핵심 원인은?',
                choices: ['태양에 가까워 온도가 높았기 때문', '큰 질량으로 탈출 속도가 크고, 낮은 온도로 기체 분자 운동 속도가 느렸기 때문', '자전 속도가 매우 느렸기 때문', '강한 화산 활동이 계속되었기 때문'],
                answer: 1,
                explain: '탈출 속도가 크고 표면 온도가 낮아 가벼운 H₂, He 기체가 우주 공간으로 빠져나가지 못했습니다.'
            },
            {
                q: '금성의 자전 방향과 공전 방향에 대한 설명으로 옳은 것은?',
                choices: ['공전 방향과 같은 서→동으로 빠르게 자전한다', '공전 방향과 반대인 동→서로 매우 느리게 역행 자전한다', '자전과 공전이 모두 동→서 방향이다', '자전 주기가 10시간으로 매우 짧다'],
                answer: 1,
                explain: '금성은 다른 행성들과 달리 동에서 서로 역행 자전하며, 자전 주기(약 243일)가 공전 주기(약 225일)보다 깁니다.'
            },
            {
                q: '케플러 제3법칙(조화의 법칙)에 따르면 태양에서 멀리 떨어진 행성일수록 공전 주기와 공전 속도는?',
                choices: ['공전 주기는 길어지고 평균 공전 속도는 느려진다', '공전 주기는 짧아지고 공전 속도는 빨라진다', '공전 주기와 속도 모두 일정하다', '공전 주기는 길어지고 공전 속도는 빨라진다'],
                answer: 0,
                explain: 'P² ∝ a³ 관계에 따라 궤도 긴반지름(a)이 클수록 공전 주기(P)는 길어지고 공전 속도는 느려집니다.'
            },
            {
                q: '지구에서 관측할 때 내행성(수성·금성)에서만 나타날 수 있는 현상은?',
                choices: ['충(opposition)의 위치에 온다', '최대 이각을 가지며 초승달·그믐달 모양을 포함한 모든 위상 변화를 보인다', '자정에 남중한다', '지구보다 공전 궤도 반지름이 크다'],
                answer: 1,
                explain: '내행성은 태양과 일정 각도(최대 이각) 이상 멀어지지 않아 한밤중에는 보이지 않으며, 외행성과 달리 초승달·그믐달 모양의 위상도 나타납니다.'
            },
            {
                q: '수성의 평균 밀도(약 5.4 g/cm³)가 크기에 비해 매우 큰 이유로 가장 타당한 것은?',
                choices: ['두꺼운 얼음 맨틀을 가지고 있기 때문', '행성 내부에서 철·니켈 금속 핵이 차지하는 비율이 매우 크기 때문', '고밀도 이산화 탄소 대기가 눌려 있기 때문', '빠른 자전으로 압축되었기 때문'],
                answer: 1,
                explain: '수성은 반지름의 약 80% 이상을 차지하는 거대한 철·니켈 핵을 가져 평균 밀도가 지구와 비슷하게 높습니다.'
            },
            {
                q: '목성의 갈릴레이 위성 중 화산 활동이 태양계에서 가장 활발한 위성과 그 주된 에너지원은?',
                choices: ['유로파 - 태양 복사 에너지', '이오 - 목성의 강한 기조력(조석 가열)', '가니메데 - 핵융합 반응', '칼리스토 - 대기 온실 효과'],
                answer: 1,
                explain: '목성에 가장 가까운 이오는 목성과 이웃 위성들의 중력 변화로 생기는 조석 가열 때문에 격렬한 화산 활동이 일어납니다.'
            },
            {
                q: '토성의 가장 큰 위성 타이탄(Titan)이 천문학에서 특히 주목받는 이유는?',
                choices: ['질소 중심의 두꺼운 대기와 액체 메테인 호수가 존재하기 때문', '태양계에서 가장 밝은 별이기 때문', '단단한 고리가 타이탄을 둘러싸고 있기 때문', '표면 온도가 500℃ 이상이기 때문'],
                answer: 0,
                explain: '타이탄은 위성 중 유일하게 짙은 대기를 가지고 있으며, 표면에는 액체 메테인·에테인 강과 호수가 순환합니다.'
            },
            {
                q: '토성 고리의 A고리와 B고리 사이에서 어둡게 비어 보이는 틈의 이름과 원인은?',
                choices: ['로슈 한계 - 태양풍 충돌', '카시니 간극 - 토성 위성 미마스와의 궤도 공명', '대적점 - 고속 제트 기류', '반 앨런대 - 자기장 포획'],
                answer: 1,
                explain: '카시니 간극은 위성 미마스(Mimas)와의 2:1 궤도 공명 효과로 고리 입자들이 밀려나 형성된 틈입니다.'
            },
            {
                q: '해왕성의 큰 위성 트리톤(Triton)이 본래 카이퍼 벨트 천체였을 것으로 추정되는 근거는?',
                choices: ['해왕성의 자전 방향과 반대(역행)로 공전하기 때문', '태양계에서 가장 밀도가 낮기 때문', '해왕성보다 질량이 크기 때문', '화산이 전혀 없기 때문'],
                answer: 0,
                explain: '트리톤은 해왕성의 자전 방향과 반대로 도는 역행 공전을 하므로, 외부에서 중력에 포획된 카이퍼 벨트 천체로 추정됩니다.'
            },
            {
                q: '지구와 금성은 크기와 질량이 비슷한데, 지구에서 대기 중 이산화 탄소가 크게 줄어든 주된 이유는?',
                choices: ['지구의 중력이 약해 우주로 날아갔기 때문', '액체 상태의 바다에 녹아 탄산염 암석(석회암)으로 고정되었기 때문', '달이 이산화 탄소를 흡수했기 때문', '지구 자전이 멈추었기 때문'],
                answer: 1,
                explain: '지구는 원시 바다에 CO₂가 용해되어 탄산염 퇴적암으로 고정되고 광합성이 진행되면서 온실 효과가 적절히 유지되었습니다.'
            },
            {
                q: '목성형 행성들이 토성뿐 아니라 모두 고리를 가지게 되는 물리적 경계 개념은?',
                choices: ['슈바르츠실트 반지름', '로슈 한계(Roche limit)', '허블 상수', '찬드라세카르 한계'],
                answer: 1,
                explain: '로슈 한계 안쪽에 들어온 위성이나 천체는 행성의 기조력에 의해 부서져 고리를 형성할 수 있습니다.'
            },
            {
                q: '태양계 행성 중 내부에서 방출하는 열에너지가 태양으로부터 받는 에너지보다 커서 강한 대기 폭풍이 발달하는 대표 행성은?',
                choices: ['수성과 화성', '목성과 해왕성', '금성과 지구', '수성과 금성'],
                answer: 1,
                explain: '목성·토성·해왕성은 중력 수축 등에 의한 내부 열원 방출이 활발해 대류와 고속 제트 기류, 거대 폭풍이 잘 발달합니다.'
            },
            {
                q: '화성 대기압이 지구의 약 1% 이하로 매우 희박해지고 물이 액체로 유지되기 어려워진 주요 원인으로 꼽히는 것은?',
                choices: ['질량이 작아 중력이 약하고, 고유 자기장이 약해져 태양풍에 대기를 잃음', '태양에 너무 가까워 모든 암석이 녹음', '자전 주기가 100년 이상으로 길어짐', '고리가 대기를 모두 흡수함'],
                answer: 0,
                explain: '화성은 질량이 작아 탈출 속도가 낮고, 내부 핵 냉각으로 전역 자기장이 사라지면서 태양풍에 대기를 점차 잃었습니다.'
            },
            {
                q: '천왕성의 계절 변화가 극단적으로 나타나는 이유(극지방에서 약 42년간 낮과 밤이 지속)는?',
                choices: ['공전 궤도가 완벽한 원이기 때문', '자전축 기울기가 약 98도로 공전 궤도면에 거의 누워 있기 때문', '대기에 산소가 너무 많기 때문', '태양과 가장 가깝기 때문'],
                answer: 1,
                explain: '약 84년의 공전 주기 동안 자전축이 98도 누워 있어, 한 극지방이 약 42년 동안 계속 태양을 향하고 반대편은 밤이 지속됩니다.'
            },
            {
                q: '목성형 행성의 편평도(적도 반지름이 극 반지름보다 부푼 정도)가 지구형 행성보다 큰 이유는?',
                choices: ['기체로 이루어져 있고 자전 속도가 매우 빠르기 때문', '태양과의 거리가 멀어 중력이 0이기 때문', '고리의 무게가 극지방을 누르기 때문', '대기압이 매우 낮기 때문'],
                answer: 0,
                explain: '유체(기체) 상태의 거대 행성이 10~17시간 정도로 빠르게 자전하면 적도 쪽 원심력이 커져 납작하게 부풀어 오릅니다.'
            }
        ]
    };

    // 직전 출제 문제만 연속 중복 방지하며, 선택한 수준 안에서 매번 완전 무작위 출제
    const lastQuestionIdxByLevel = {
        elementary: -1,
        middle: -1,
        high: -1
    };

    function getLevel() {
        try {
            const saved = localStorage.getItem(LEVEL_KEY);
            if (saved && LEVEL_META[saved]) return saved;
        } catch (_) {}
        return 'middle'; // 기본값: 중학교
    }

    function setLevel(levelId) {
        const valid = LEVEL_META[levelId] ? levelId : 'middle';
        try {
            localStorage.setItem(LEVEL_KEY, valid);
        } catch (_) {}
        return valid;
    }

    function getLevelInfo(levelId) {
        return LEVEL_META[levelId || getLevel()] || LEVEL_META.middle;
    }

    function nextQuestion(levelId) {
        const lv = levelId && QUIZ_BANK[levelId] ? levelId : getLevel();
        const pool = QUIZ_BANK[lv];
        let pickedIdx = Math.floor(Math.random() * pool.length);
        if (pool.length > 1 && pickedIdx === lastQuestionIdxByLevel[lv]) {
            pickedIdx = (pickedIdx + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length;
        }
        lastQuestionIdxByLevel[lv] = pickedIdx;

        // 보기 순서도 매번 무작위로 섞어 출제
        const base = pool[pickedIdx];
        const indexed = base.choices.map((text, idx) => ({ text, isAnswer: idx === base.answer }));
        for (let i = indexed.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
        }
        return {
            q: base.q,
            choices: indexed.map(c => c.text),
            answer: indexed.findIndex(c => c.isAnswer),
            explain: base.explain
        };
    }

    let modalEl = null;
    let isOpen = false;
    let activeHandlers = null;

    // 현재 플레이 중인 한 판의 퀴즈 기록 (브라우저 저장소에 남기지 않고 메모리에서만 유지)
    let sessionStats = {
        total: 0,
        correct: 0,
        wrongItems: []
    };

    function resetSession() {
        sessionStats = {
            total: 0,
            correct: 0,
            wrongItems: []
        };
    }

    function getSessionSummary() {
        const rate = sessionStats.total > 0
            ? Math.round((sessionStats.correct / sessionStats.total) * 100)
            : 0;
        return {
            total: sessionStats.total,
            correct: sessionStats.correct,
            rate,
            wrongItems: sessionStats.wrongItems.slice()
        };
    }

    function renderReviewBox(containerEl, maxItems = 3) {
        if (!containerEl) return;
        const summary = getSessionSummary();
        containerEl.innerHTML = '';

        if (summary.total === 0) {
            containerEl.classList.add('hidden');
            return;
        }

        containerEl.classList.remove('hidden');

        const header = document.createElement('div');
        header.className = 'quiz-review-header';

        const title = document.createElement('span');
        title.className = 'quiz-review-title';
        title.textContent = '🧠 이번 판 퀴즈 결과';

        const badge = document.createElement('span');
        badge.className = 'quiz-review-badge';
        badge.textContent = `${summary.correct} / ${summary.total} 정답 (${summary.rate}%)`;

        header.appendChild(title);
        header.appendChild(badge);
        containerEl.appendChild(header);

        if (summary.wrongItems.length === 0) {
            const perfect = document.createElement('p');
            perfect.className = 'quiz-review-perfect';
            perfect.textContent = '🌟 이번 판 퀴즈를 모두 맞혔어요! 완벽한 태양계 탐험가입니다!';
            containerEl.appendChild(perfect);
            return;
        }

        const sub = document.createElement('p');
        sub.className = 'quiz-review-sub';
        sub.textContent = '💡 틀린 문제 1줄 복습';
        containerEl.appendChild(sub);

        const list = document.createElement('ul');
        list.className = 'quiz-review-list';

        summary.wrongItems.slice(0, maxItems).forEach(entry => {
            const li = document.createElement('li');
            li.className = 'quiz-review-item';

            const qEl = document.createElement('div');
            qEl.className = 'quiz-review-q';
            qEl.textContent = `• Q. ${entry.q}`;

            const aEl = document.createElement('div');
            aEl.className = 'quiz-review-a';
            aEl.textContent = `→ ${entry.explain}`;

            li.appendChild(qEl);
            li.appendChild(aEl);
            list.appendChild(li);
        });

        containerEl.appendChild(list);
    }

    function triggerStageEffect(stageEl, kind) {
        if (!stageEl) return;
        const classMap = {
            shake: 'stage-shake',
            good: 'stage-flash-good',
            bad: 'stage-flash-bad'
        };
        const cls = classMap[kind];
        if (!cls) return;

        stageEl.classList.remove(cls);
        void stageEl.offsetWidth;
        stageEl.classList.add(cls);
        setTimeout(() => stageEl.classList.remove(cls), 460);
    }

    function ensureQuizModal() {
        if (modalEl) return modalEl;

        const wrap = document.createElement('div');
        wrap.id = 'planet-quiz-modal';
        wrap.className = 'space-modal hidden';
        wrap.setAttribute('role', 'dialog');
        wrap.setAttribute('aria-modal', 'true');
        wrap.innerHTML = `
            <div class="space-modal-card quiz-modal-card">
                <div class="quiz-modal-top">
                    <span class="quiz-level-badge"></span>
                    <span class="quiz-trigger-badge"></span>
                </div>
                <h2 class="quiz-modal-heading">🛸 우주 돌발 퀴즈!</h2>
                <div class="quiz-stakes-row">
                    <span class="quiz-stake reward"></span>
                    <span class="quiz-stake penalty"></span>
                </div>
                <p class="quiz-question-text"></p>
                <div class="quiz-choices-list"></div>
                <div class="quiz-feedback-box hidden">
                    <p class="quiz-feedback-title"></p>
                    <p class="quiz-feedback-explain"></p>
                </div>
                <div class="space-modal-actions">
                    <button type="button" class="pixel-btn quiz-continue-btn hidden">▶ 게임으로 돌아가기</button>
                </div>
            </div>
        `;
        document.body.appendChild(wrap);
        modalEl = wrap;
        return wrap;
    }

    /**
     * 게임 도중 퀴즈 모달을 띄웁니다.
     * @param {Object} opts
     * @param {string} opts.triggerText - 퀴즈 발동 사유 (예: '행성 10회 합치기 달성!')
     * @param {string} opts.rewardText - 정답 보상 안내
     * @param {string} opts.penaltyText - 오답 페널티 안내
     * @param {Function} opts.onCorrect - 정답 후 모달을 닫을 때 호출
     * @param {Function} opts.onWrong - 오답 후 모달을 닫을 때 호출
     */
    function openQuiz(opts) {
        if (isOpen) return false;
        isOpen = true;

        const levelInfo = getLevelInfo();
        const item = nextQuestion(levelInfo.id);
        const modal = ensureQuizModal();

        const levelBadgeEl = modal.querySelector('.quiz-level-badge');
        const triggerBadgeEl = modal.querySelector('.quiz-trigger-badge');
        const rewardEl = modal.querySelector('.quiz-stake.reward');
        const penaltyEl = modal.querySelector('.quiz-stake.penalty');
        const questionEl = modal.querySelector('.quiz-question-text');
        const choicesEl = modal.querySelector('.quiz-choices-list');
        const feedbackBox = modal.querySelector('.quiz-feedback-box');
        const feedbackTitle = modal.querySelector('.quiz-feedback-title');
        const feedbackExplain = modal.querySelector('.quiz-feedback-explain');
        const continueBtn = modal.querySelector('.quiz-continue-btn');

        levelBadgeEl.textContent = levelInfo.badge;
        triggerBadgeEl.textContent = opts.triggerText || '돌발 이벤트';
        rewardEl.textContent = `🎁 정답: ${opts.rewardText || '보너스 이벤트'}`;
        penaltyEl.textContent = `⚠️ 오답: ${opts.penaltyText || '가벼운 페널티'}`;
        questionEl.textContent = `Q. ${item.q}`;

        feedbackBox.className = 'quiz-feedback-box hidden';
        continueBtn.classList.add('hidden');
        choicesEl.innerHTML = '';

        let answered = false;
        let isCorrect = false;
        const numLabels = ['①', '②', '③', '④'];

        item.choices.forEach((choiceText, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'quiz-choice-btn';
            btn.innerHTML = `<span class="quiz-choice-num">${numLabels[idx]}</span><span class="quiz-choice-text">${choiceText}</span>`;

            btn.addEventListener('click', () => {
                if (answered) return;
                answered = true;
                isCorrect = idx === item.answer;

                sessionStats.total += 1;
                if (isCorrect) {
                    sessionStats.correct += 1;
                } else {
                    sessionStats.wrongItems.push({
                        q: item.q,
                        answerText: item.choices[item.answer],
                        explain: item.explain
                    });
                }

                const allBtns = choicesEl.querySelectorAll('.quiz-choice-btn');
                allBtns.forEach((b, bIdx) => {
                    b.disabled = true;
                    if (bIdx === item.answer) b.classList.add('correct');
                    else if (bIdx === idx && !isCorrect) b.classList.add('wrong');
                });

                if (global.GameFX) {
                    global.GameFX.play(isCorrect ? 'clear' : 'gameover');
                }

                feedbackBox.classList.remove('hidden');
                feedbackBox.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
                feedbackTitle.textContent = isCorrect
                    ? `🎉 정답입니다! (${opts.rewardText})`
                    : `😢 아쉽네요! 정답은 ${numLabels[item.answer]}번 (${opts.penaltyText})`;
                feedbackExplain.textContent = `💡 해설: ${item.explain}`;
                continueBtn.textContent = isCorrect ? '✨ 보상 받고 계속하기' : '▶ 게임으로 돌아가기';
                continueBtn.classList.remove('hidden');
            });

            choicesEl.appendChild(btn);
        });

        activeHandlers = () => {
            modal.classList.add('hidden');
            isOpen = false;
            const cb = isCorrect ? opts.onCorrect : opts.onWrong;
            if (typeof cb === 'function') cb();
        };

        continueBtn.onclick = activeHandlers;
        modal.classList.remove('hidden');
        return true;
    }

    function isQuizOpen() {
        return isOpen;
    }

    global.QuizKit = {
        LEVEL_META,
        getLevel,
        setLevel,
        getLevelInfo,
        openQuiz,
        isQuizOpen,
        resetSession,
        getSessionSummary,
        renderReviewBox,
        triggerStageEffect
    };
})(window);
