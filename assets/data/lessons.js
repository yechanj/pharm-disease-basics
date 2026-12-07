/* =========================================================
   강의 메타데이터
   - 새 강의 추가: PHARM_LESSONS 배열에 항목 한 줄 등록
   - category 는 "core" 또는 "everyday"
   - no 는 해당 카테고리(폴더) 안에서의 순번
   ========================================================= */
window.PHARM_CATEGORIES = [
  {
    id: "core",
    name: "Core Disease",
    ko: "핵심 만성질환",
    desc: "약국·병원에서 가장 자주 만나는 만성질환. 병태생리부터 약물 선택까지 깊게 이해합니다.",
    icon: "🫀"
  },
  {
    id: "everyday",
    name: "Everyday Disease",
    ko: "일상적인 질환",
    desc: "감기·두통·소화불량처럼 일상에서 흔히 접하고 상담하게 되는 질환을 다룹니다.",
    icon: "🩹"
  }
];

window.PHARM_LESSONS = [
  {
    no: 1,
    category: "core",
    href: "lessons/core/01.html",
    title: "고혈압",
    desc: "혈압 ≈ Cardiac Output × Vascular Resistance라는 지도로 고혈압의 구조를 이해하고, 무증상인데도 치료하는 이유, 진단 기준 차이(대한고혈압학회·ESC·ACC/AHA), 생활습관과 6대 혈압약이 무엇을 건드리는지까지.",
    tags: ["혈압 생리", "RAAS", "약물 지도", "진단 기준", "약사 상담"],
    status: "ready"
  },
  {
    no: 2,
    category: "core",
    href: "lessons/core/02.html",
    title: "당뇨병",
    desc: "“단 걸 많이 먹어서 생기는 병”이라는 오해를 넘어, 정상 혈당 조절 → insulin resistance·β-cell dysfunction → 진단(HbA1c) → 합병증 → 약이 어느 장기를 고치는가를 하나의 모델로. 저혈당 위험까지.",
    tags: ["혈당 생리", "Insulin resistance", "HbA1c", "약물 장기지도", "저혈당"],
    status: "ready"
  },
  {
    no: 3,
    category: "core",
    href: "lessons/core/03.html",
    title: "이상지질혈증",
    desc: "“LDL은 나쁘고 HDL은 좋다”를 넘어, 지질이 왜 lipoprotein에 실려 다니고 → LDL이 왜 동맥벽을 망가뜨리며 → non-HDL·apoB·Lp(a)로 무엇을 읽고 → statin·ezetimibe·PCSK9이 어디에 작용하는지를 하나의 흐름으로.",
    tags: ["lipoprotein", "동맥경화", "LDL/non-HDL", "statin 기전", "ASCVD 위험"],
    status: "ready"
  },
  {
    no: 4,
    category: "core",
    href: "lessons/core/04.html",
    title: "비만",
    desc: "“덜 먹고 많이 움직이면 된다”를 넘어, 에너지 균형 → 뇌의 식욕 조절(leptin·ghrelin·GLP-1) → 지방조직 기능 이상 → 합병증 → 감량 후 보상반응 → 비만치료제(GLP-1/GIP·NB·PT·orlistat)가 건드리는 시스템까지.",
    tags: ["에너지 균형", "식욕 조절", "내장지방", "BMI 한계", "비만치료제"],
    status: "ready"
  },
  {
    no: 5,
    category: "core",
    href: "lessons/core/05.html",
    title: "대사증후군",
    desc: "앞 4강(고혈압·당뇨·이상지질혈증·비만)을 하나로 묶는 통합 강의. 복부비만+insulin resistance라는 공통 뿌리, 5개 중 3개 진단의 의미(위험은 연속적), LDL이 기준에 없는 이유, CKM continuum, 그리고 ‘전용 약이 없는’ 요소별 치료까지.",
    tags: ["통합", "insulin resistance", "5개 중 3개", "CKM", "요소별 치료"],
    status: "ready"
  },
  {
    no: 6,
    category: "core",
    href: "lessons/core/06.html",
    title: "지방간 (MASLD)",
    desc: "술이 아니라 대사 이상이 만드는 지방간. 간 지방대사의 균형(FFA·DNL vs 산화·VLDL) → insulin resistance → steatosis vs MASH → 왜 fibrosis가 예후의 핵심인지 → FIB-4 단계적 진단 → 체중·대사 관리와 resmetirom·semaglutide까지.",
    tags: ["MASLD/MASH", "간 지방대사", "섬유화", "FIB-4", "resmetirom"],
    status: "ready"
  },
  {
    no: 7,
    category: "core",
    href: "lessons/core/07.html",
    title: "통풍 (Gout)",
    desc: "“요산이 높은 병”을 넘어 Hyperuricemia → Crystal deposition → Gout flare의 3단계로 이해하고, 급성 염증 끄기(NSAID·colchicine·steroid)와 장기적으로 결정을 녹이는 요산저하치료(allopurinol·treat-to-target)를 혼동하지 않게. HLA-B*58:01·ULT 초기 발작까지.",
    tags: ["요산/결정/염증", "colchicine", "allopurinol", "treat-to-target", "HLA-B*58:01"],
    status: "ready"
  },
  {
    no: 8,
    category: "core",
    href: "lessons/core/08.html",
    title: "동맥경화",
    desc: "고혈압·당뇨·이상지질혈증·비만이 결국 만나는 동맥벽. LDL(apoB)의 retention → foam cell → plaque → rupture → 혈전으로 이어지는 흐름, ‘많이 좁아야 위험’이라는 오해, stable vs vulnerable plaque, CAC의 의미, statin과 antiplatelet의 역할 차이까지.",
    tags: ["apoB retention", "foam cell/plaque", "rupture→혈전", "CAC", "statin vs 항혈소판"],
    status: "ready"
  },
  {
    no: 9,
    category: "core",
    href: "lessons/core/09.html",
    title: "협심증과 심근경색",
    desc: "제8강 동맥경화 plaque가 만들어진 다음. 심근 O₂ 공급과 수요의 불균형 → stable angina, plaque rupture + 혈전 → ACS(UA·NSTEMI·STEMI)의 흐름을 이해하고, troponin·ECG의 역할, 'Time is muscle', nitroglycerin·aspirin·P2Y12·statin의 각자 다른 목표까지.",
    tags: ["O₂ 균형", "stable vs ACS", "troponin", "DAPT", "reperfusion"],
    status: "ready"
  },
  {
    no: 10,
    category: "core",
    href: "lessons/core/10.html",
    title: "뇌졸중",
    desc: "제9강 심근경색과 같은 혈관 사고이지만 이번엔 뇌. 허혈성(막힘)과 출혈성(터짐)의 치료 방향이 반대라는 것, ischemic penumbra와 Time is Brain, 4.5시간 IV thrombolysis·LVO에서 thrombectomy, 그리고 재발예방에서 원인에 따라 antiplatelet vs anticoagulant를 구분하는 것까지.",
    tags: ["허혈성 vs 출혈성", "penumbra", "BE-FAST", "thrombolysis", "antiplatelet vs anticoagulant"],
    status: "ready"
  },
  {
    no: 11,
    category: "core",
    href: "lessons/core/11.html",
    title: "위염",
    desc: "\"속쓰림 = 위산 과다\"라는 단순 공식을 깨는 강의. 정상 위 점막 방어기전(prostaglandin·mucus·bicarbonate)이 무너지는 세 가지 길 — H. pylori·NSAID·자가면역 — 과 Correa cascade, 그리고 PPI가 왜 위염의 원인치료가 아닌지까지.",
    tags: ["점막 방어", "H. pylori / Correa cascade", "NSAID gastropathy", "autoimmune / B12", "PPI·P-CAB·제균"],
    status: "ready"
  },
  {
    no: 12,
    category: "core",
    href: "lessons/core/12.html",
    title: "위식도역류질환 (GERD)",
    desc: "\"역류성 식도염 = 위산 과다\"를 깨는 강의. LES·TLESR·횡격막의 역류 방어 시스템, 내시경이 정상인데도 GERD인 NERD, PPI가 식전에 효과적인 이유, P-CAB과의 차이, refractory GERD 평가 흐름까지. 2025 Seoul update 반영.",
    tags: ["역류 방어 시스템", "TLESR / NERD", "PPI 타이밍", "P-CAB", "Barrett esophagus"],
    status: "ready"
  },
  {
    no: 13,
    category: "core",
    href: "lessons/core/13.html",
    title: "소화성궤양 (PUD)",
    desc: "H. pylori와 NSAID가 어떻게 위·십이지장 점막을 파고드는지, 출혈·천공이 왜 단순 통증보다 무서운지, PPI로 healing 환경을 만드는 것과 제균으로 원인을 제거하는 것이 왜 함께 필요한지까지. Test of cure와 NSAID gastroprotection 결정도 다룹니다.",
    tags: ["H. pylori + NSAID", "공격-방어 불균형", "출혈·천공·폐색", "PPI healing", "제균 + test of cure"],
    status: "ready"
  },
  {
    no: 14,
    category: "core",
    href: "lessons/core/14.html",
    title: "과민성장증후군 (IBS)",
    desc: "내시경이 정상인데 왜 이렇게 아픈가? Disorder of Gut-Brain Interaction으로서의 IBS — visceral hypersensitivity, 병태생리 4요소, Bristol Scale로 아형 분류, Rome IV 진단, Low-FODMAP 3단계, IBS-C/D 약물, 그리고 TCA가 \"항우울제\"가 아닌 neuromodulator인 이유까지. 검사 정상 ≠ 증상 가짜.",
    tags: ["gut-brain interaction", "visceral hypersensitivity", "Rome IV", "Low-FODMAP", "IBS-C/D 약물"],
    status: "ready"
  },
  {
    no: 15,
    category: "core",
    href: "lessons/core/15.html",
    title: "변비 (Constipation)",
    desc: "\"며칠 못 봤다\"가 변비의 전부가 아닙니다. 변이 대장을 천천히 지나가는 transit 문제와, 직장까지 온 변을 내보내지 못하는 배출장애를 구분하고 — 변비 유발 약물, Rome IV, red flag, fiber·PEG·자극성 하제·linaclotide·prucalopride의 기전 차이, opioid 변비와 PAMORA, 그리고 완하제보다 biofeedback이 필요한 환자까지.",
    tags: ["transit vs outlet", "약물 유발 변비", "PEG·완하제 기전", "OIC·PAMORA", "biofeedback"],
    status: "ready"
  },
  {
    no: 16,
    category: "core",
    href: "lessons/core/16.html",
    title: "설사 (Diarrhea)",
    desc: "\"설사는 빨리 멈춰야 한다\"를 넘어, 장의 수분 균형과 SGLT1 → osmotic·secretory·inflammatory·motility 네 기전 → 감염성·약물성 설사와 C. difficile → 탈수와 ORS가 물보다 나은 이유 → loperamide를 써도 되는 환자와 피해야 하는 환자 → 항생제가 대부분 필요 없는 이유와 STEC → 4주 이상 지속되는 만성설사 감별까지.",
    tags: ["4가지 기전", "ORS·SGLT1", "loperamide safety gate", "C. difficile", "만성설사 감별"],
    status: "ready"
  },
  {
    no: 17,
    category: "core",
    href: "lessons/core/17.html",
    title: "담석증 (Gallstone Disease)",
    desc: "\"돌이 있다\"보다 \"돌이 어디를 막았나\". 담즙 생성·저장과 CCK → cholesterol·pigment stone이 생기는 이유와 약물 위험인자 → 담낭관을 잠깐 막으면 산통, 계속 막으면 담낭염, 총담관이면 황달, 감염이 더해지면 담관염, 팽대부면 췌장염 → 초음파·MRCP·EUS·ERCP의 역할 → 담낭절제술과 ERCP가 서로 다른 것을 치료하는 이유, UDCA의 현실까지.",
    tags: ["돌의 위치 = 진단", "산통 vs 담낭염", "담관염·source control", "US→MRCP/EUS→ERCP", "담낭절제술 vs ERCP"],
    status: "ready"
  },
  {
    no: 18,
    category: "core",
    href: "lessons/core/18.html",
    title: "간염 (Hepatitis)",
    desc: "\"간수치가 높다\"에서 끝내지 않기. AST/ALT는 손상, albumin·INR은 기능이라는 구분 → bilirubin과 황달 → A형(급성만)·B형(만성 가능, 억제)·C형(만성 흔함, 완치)의 차이 → HBV 혈청검사 읽기와 cccDNA, tenofovir·entecavir·besifovir → 면역억제 전 HBV 재활성화 → HCV 검사와 DAA의 표적·상호작용까지.",
    tags: ["손상 vs 기능", "A·B·C 비교", "HBV 혈청검사", "cccDNA·억제 치료", "HBV 재활성화", "DAA·상호작용"],
    status: "ready"
  },
  {
    no: 19,
    category: "core",
    href: "lessons/core/19.html",
    title: "간경변 (Cirrhosis)",
    desc: "\"간수치가 정상인데 왜 간이 나쁘죠?\" 섬유화와 재생결절 → 문맥고혈압(정맥류·비장·복수·shunt)과 간기능 저하라는 두 축 → \"몸에 물은 많은데 혈관은 부족한\" 복수의 역설과 spironolactone·furosemide → SBP · lactulose·rifaximin과 간성뇌증 · 간신증후군과 terlipressin → Child–Pugh, carvedilol, TIPS, 그리고 NSAID·진정제를 피해야 하는 이유까지. 소화기 파트 완결.",
    tags: ["문맥고혈압", "복수의 역설·이뇨제", "간성뇌증·lactulose", "HRS-AKI", "Child–Pugh", "약물 안전성"],
    status: "ready"
  },
  {
    no: 20,
    category: "core",
    href: "lessons/core/20.html",
    title: "감기 (Common Cold)",
    desc: "Part 3 호흡기·알레르기의 시작. \"노란 콧물 = 세균\"이라는 오해를 넘어, 점액·섬모·선천면역 → 콧물(분비)·코막힘(혈관 부종)·기침(신경반사)·발열(PGE₂ set point)이 각각 다른 기전인 이유 → 항히스타민제·pseudoephedrine·진해제·점액용해제가 어디에 작용하는지 → 세균성 합병증을 의심할 때, 그리고 고령자의 항콜린 부담까지 종합감기약을 성분으로 읽는 법.",
    tags: ["증상별 기전", "노란 콧물 ≠ 세균", "항히스타민·비충혈제거제", "진해제 vs 점액용해제", "종합감기약 성분 해석"],
    status: "ready"
  },
  {
    no: 21,
    category: "core",
    href: "lessons/core/21.html",
    title: "인플루엔자 (Influenza)",
    desc: "\"독감 = 심한 감기\"가 아니다. HA·NA와 바이러스 생활사 → oseltamivir(방출 차단)와 baloxavir(cap-snatching 차단)가 막는 단계 → 왜 일찍 써야 하고 \"48시간\"은 왜 경계선이 아닌지 → 이차 세균성 폐렴과 double worsening → drift·shift와 매년 백신 → 노출 후 예방과 요양병원 집단발생, 신기능 감량·다가 양이온 상호작용까지.",
    tags: ["HA·NA·생활사", "oseltamivir vs baloxavir", "치료 시기·48시간", "drift·shift·백신", "요양병원 집단발생"],
    status: "ready"
  },
  {
    no: 22,
    category: "core",
    href: "lessons/core/22.html",
    title: "폐렴 (Pneumonia)",
    desc: "\"열이 없으니 폐렴이 아니다\"를 넘어, 폐포가 삼출물로 차는 과정 → V/Q mismatch·shunt와 저산소증 → CAP·HAP·VAP와 HCAP 폐기 → 흡인성 폐렴 vs pneumonitis → 배양·감수성·colonization → empiric → de-escalation → β-lactam·macrolide·FQ·광범위 항생제의 범위와 빈틈, cefepime 신경독성·daptomycin까지 요양병원 약사의 처방 검토.",
    tags: ["V/Q mismatch·저산소", "CAP vs HAP", "흡인성 폐렴", "배양·AST·de-escalation", "항균범위와 빈틈"],
    status: "ready"
  },
  {
    no: 23,
    category: "core",
    href: "lessons/core/23.html",
    title: "알레르기비염 (Allergic Rhinitis)",
    desc: "알레르기 면역학 입문. 면역관용 → 감작(Th2·IL-4/13·IgE class switching·FcεRI) → 재노출 시 IgE cross-linking과 탈과립 → early vs late phase → \"항히스타민제를 먹어도 코가 막히는\" 이유와 비강 스테로이드 · 분무 방향 · montelukast의 boxed warning · specific IgE 양성 ≠ 알레르기 · 면역치료 · 비염과 천식을 잇는 type 2 염증까지.",
    tags: ["IgE·mast cell", "early vs late phase", "항히스타민 vs 비강 스테로이드", "감작 ≠ 알레르기", "면역치료·type 2"],
    status: "ready"
  },
  {
    no: 24,
    category: "core",
    href: "lessons/core/24.html",
    title: "천식 (Asthma)",
    desc: "기도 염증 → 기도 과민성 → 가변적 호기 기류 제한. 평활근 수축 · 부종 · 점액이라는 세 가지 협착 원인과 β₂/M3 스위치, 왜 내쉬기가 어려운가(air trapping · silent chest), 폐기능검사 읽기(FEV₁/FVC · 12% + 200 mL), \"느낌 없는\" ICS가 중심인 이유, SABA 단독·LABA 단독이 안 되는 이유와 AIR · MART, formoterol vs salmeterol, 흡입기 사용법과 폐 침착, 급성 악화와 PaCO₂, 생물학제제까지.",
    tags: ["기도 과민성", "FEV₁/FVC · BDR", "ICS 중심 · SABA 단독 X", "AIR · MART", "흡입기 · 생물학제제"],
    status: "ready"
  },
  {
    no: 7,
    category: "everyday",
    href: "lessons/everyday/07.html",
    title: "다래끼 (Stye · Hordeolum)",
    desc: "\"아픈가? 국소적인가, 눈꺼풀 전체로 퍼지는가?\" 다래끼·콩다래끼·결막염 구별, 온찜질이 핵심인 이유, 짜면 안 되는 이유, 항생제 안약이 필수가 아닌 이유, OTC 다래끼 연고의 성분, 안와주위염 Red Flag까지.",
    tags: ["다래끼 vs 콩다래끼", "온찜질 원리", "짜지 않기", "항생제 필수 아님", "Cellulitis Red Flag"],
    status: "ready"
  },
  {
    no: 6,
    category: "everyday",
    href: "lessons/everyday/06.html",
    title: "결막염 (Conjunctivitis)",
    desc: "\"눈이 빨갛다\"보다 먼저 통증·눈부심·시력저하를 확인하는 Red Eye Triage. 바이러스성·세균성·알레르기성 감별, \"눈곱 = 항생제 안약\" 공식의 오류, 콘택트렌즈와 각막염, 스테로이드 안약 주의, 점안법까지.",
    tags: ["Red Eye Triage", "바이러스·세균·알레르기", "항생제 안약 오해", "렌즈·각막염", "점안법"],
    status: "ready"
  },
  {
    no: 5,
    category: "everyday",
    href: "lessons/everyday/05.html",
    title: "알레르기비염",
    desc: "\"가렵나요? 반복되나요?\" 감기와 구별하는 증상 조합과 반복 pattern, 항히스타민제가 코막힘에 약한 이유와 비강 스테로이드(INCS)를 우선하는 상황, septum을 피하는 비강분무법, 코막힘 스프레이의 rebound congestion, 알레르기 검사·면역치료까지.",
    tags: ["가려움·반복성", "항히스타민 vs INCS", "비강분무 technique", "Rebound congestion", "면역치료"],
    status: "ready"
  },
  {
    no: 4,
    category: "everyday",
    href: "lessons/everyday/04.html",
    title: "수족구병 (HFMD)",
    desc: "\"손·발의 발진보다 먼저 — 입안 통증 때문에 아이가 물을 마실 수 있는가?\" Enterovirus 원인·전파·수두·헤르팡기나 감별, 탈수 예방이 핵심인 이유, Aspirin 금기, 등원 기준(질병관리청·CDC)까지.",
    tags: ["HFMD·enterovirus", "손발입 감별", "탈수 예방", "Aspirin 금기", "등원 기준"],
    status: "ready"
  },
  {
    no: 3,
    category: "everyday",
    href: "lessons/everyday/03.html",
    title: "급성 장염·감염성 설사",
    desc: "\"설사를 멈추는 것보다 탈수를 막는 것이 먼저.\" 물설사와 혈변을 동반한 설사의 구별, ORS와 SGLT1 원리, Loperamide를 피해야 하는 경우, STEC와 HUS, 노로바이러스 예방까지. 장염 상담의 순서: 탈수 → 혈변·발열 → 위험요인 → 약물.",
    tags: ["탈수·ORS", "Watery vs Inflammatory", "Loperamide 금기", "STEC·HUS", "노로바이러스"],
    status: "ready"
  },
  {
    no: 1,
    category: "everyday",
    href: "lessons/everyday/01.html",
    title: "감기 (Common Cold)",
    desc: "감기를 하나의 바이러스가 아닌 상기도 바이러스 감염으로 이해하고, 독감·알레르기비염·부비동염 감별, 콧물 색과 항생제, 증상별 감기약 선택, 그리고 ‘그냥 감기’로 넘기면 안 되는 Red Flag까지.",
    tags: ["상기도 감염", "감별진단", "항생제 X", "증상별 약", "Red Flag"],
    status: "ready"
  },
  {
    no: 2,
    category: "everyday",
    href: "lessons/everyday/02.html",
    title: "독감 (Influenza)",
    desc: "감기와의 증상 패턴 구별, 항바이러스제를 빨리 고려해야 하는 사람, ‘48시간이 지났으니 소용없다’는 오해 교정, 고위험군·전염 시기·2026–2027절기 예방접종, 폐렴 등 합병증 Red Flag까지.",
    tags: ["influenza", "항바이러스제", "48시간 오해", "고위험군", "예방접종"],
    status: "ready"
  }
];

/* ---------- 허브 렌더링 ---------- */
(function () {
  function lessonCard(l) {
    var ready = l.status === "ready";
    var tags = (l.tags || []).map(function (t) { return "<span class='lc-tag'>" + t + "</span>"; }).join("");
    var statusTxt = ready ? "학습 시작 →" : "준비 중";
    var cls = "lesson-card" + (ready ? "" : " disabled");
    var href = ready ? l.href : "#";
    return (
      "<a class='" + cls + "' href='" + href + "'>" +
        "<div class='lc-no'>제" + l.no + "강</div>" +
        "<h3>" + l.title + "</h3>" +
        "<p>" + l.desc + "</p>" +
        (tags ? "<div class='lc-tags'>" + tags + "</div>" : "") +
        "<div class='lc-status'>" + statusTxt + "</div>" +
      "</a>"
    );
  }

  function emptyCard(cat) {
    return (
      "<div class='lesson-card disabled'>" +
        "<div class='lc-no'>준비 중</div>" +
        "<h3>곧 추가됩니다</h3>" +
        "<p>" + cat.name + " 강의가 순차적으로 업로드됩니다.</p>" +
        "<div class='lc-status'>준비 중</div>" +
      "</div>"
    );
  }

  window.PHARM_renderHub = function (folderSel, gridSel) {
    var folderMount = document.querySelector(folderSel);
    var gridMount = document.querySelector(gridSel);
    if (!folderMount || !gridMount) return;
    var cats = window.PHARM_CATEGORIES || [];
    var lessons = window.PHARM_LESSONS || [];

    function countReady(id) {
      return lessons.filter(function (l) { return l.category === id && l.status === "ready"; }).length;
    }

    // 폴더 선택 카드
    folderMount.innerHTML = cats.map(function (c) {
      var n = countReady(c.id);
      var badge = n > 0 ? (n + "개 강의") : "준비 중";
      return (
        "<button class='folder-card' data-cat='" + c.id + "' type='button'>" +
          "<div class='folder-card__ico'>" + c.icon + "</div>" +
          "<div class='folder-card__body'>" +
            "<div class='folder-card__name'>" + c.name + "</div>" +
            "<div class='folder-card__ko'>" + c.ko + "</div>" +
            "<p>" + c.desc + "</p>" +
            "<span class='folder-card__badge'>" + badge + "</span>" +
          "</div>" +
        "</button>"
      );
    }).join("");

    function renderGrid(catId) {
      var cat = cats.filter(function (c) { return c.id === catId; })[0];
      var items = lessons.filter(function (l) { return l.category === catId; })
        .sort(function (a, b) { return a.no - b.no; });
      var cards = items.length ? items.map(lessonCard).join("") : emptyCard(cat || { name: "" });
      gridMount.innerHTML =
        "<div class='grid-head'><span class='grid-head__ico'>" + (cat ? cat.icon : "") + "</span>" +
        "<span>" + (cat ? cat.name + " · " + cat.ko : "") + "</span></div>" +
        "<div class='lesson-grid'>" + cards + "</div>";
      folderMount.querySelectorAll(".folder-card").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-cat") === catId);
      });
    }

    folderMount.querySelectorAll(".folder-card").forEach(function (b) {
      b.addEventListener("click", function () { renderGrid(b.getAttribute("data-cat")); });
    });

    // 기본 선택: core
    renderGrid((cats[0] || {}).id || "core");
  };
})();
